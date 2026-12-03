"use server"

import { eq } from "drizzle-orm"

import { db } from "@/shared/lib/db"
import {
    athleteProfiles,
    exerciseBaselines,
    exercises,
    trainingPrograms,
    workoutPlans,
    plannedExercises,
    plannedSets
} from "@/shared/lib/db/schema"

import type { Exercise } from "@/entities/exercise"
import { powerlifting3DaysTemplate } from "@/entities/training-program/model/templates/powerlifting-3-days"

import { generateWorkoutPlan } from "../lib/generate-workout-plan"
import type { BaselineRecord } from "../lib/resolve-baseline"

type GenerateTrainingProgramResult=
    |{
        success: true
        message: string
        programId: string
        workoutCount: number
    }
    |{
        success: false
        message: string
    }

export async function generateTrainingProgram():
Promise<GenerateTrainingProgramResult>{

    const userId=process.env.DEMO_USER_ID

    if (!userId){
        return{
            success: false,
            message: "Demo user ID is not configured."
        }
    }

    try{
        const [profile]=await db
            .select({
                trainingStyle: athleteProfiles.trainingStyle,
                primaryGoal: athleteProfiles.primaryGoal,
                sessionsPerWeek: athleteProfiles.sessionsPerWeek
            })
            .from(athleteProfiles)
            .where(eq(athleteProfiles.userId, userId))
            .limit(1)

        if (!profile){
            return {
                success: false,
                message: "Athlete profile was not found."
            }
        }

        if (
            profile.trainingStyle!=="powerlifting" ||
            profile.primaryGoal!=="strength" ||
            profile.sessionsPerWeek!==3
        ){
            return {
                success: false,
                message:
                    "The current template requires powerlifting, "+
                    "strength goal and 3 sessions per week."
            }
        }

        const availableExercises: Exercise[]=await db
            .select({
                id: exercises.id,
                name: exercises.name,
                description: exercises.description,
                muscleGroups: exercises.muscleGroups,
                equipment: exercises.equipment,
                exerciseRole: exercises.exerciseRole,
                movementPattern: exercises.movementPattern,
                isActive: exercises.isActive
            })
            .from(exercises)
            .where(eq(exercises.isActive, true))

        const baselines: BaselineRecord[]=await db
            .select({
                exerciseId: exerciseBaselines.exerciseId,
                measuredAt: exerciseBaselines.measuredAt,
                estimatedOneRepMaxKg:
                    exerciseBaselines.estimatedOneRepMaxKg
            })
            .from(exerciseBaselines)
            .where(eq(exerciseBaselines.userId, userId))

        const template=powerlifting3DaysTemplate({
            name: "Powerlifting 3-Day Program",
            durationWeeks: 4
        })

        const generatedProgram=generateWorkoutPlan(
            template,
            availableExercises,
            baselines
        )

        const programId=await db.transaction(async tx=>{

            const [savedProgram]=await tx
                .insert(trainingPrograms)
                .values({
                    profileId: userId,
                    title: generatedProgram.title,
                    trainingStyle: generatedProgram.trainingStyle,
                    primaryGoal: generatedProgram.primaryGoal,
                    sessionsPerWeek: generatedProgram.sessionsPerWeek,
                    durationWeeks: generatedProgram.durationWeeks,
                    algorithmVersion: generatedProgram.algorithmVersion
                })
                .returning({
                    id: trainingPrograms.id
                })

            if (!savedProgram){
                throw new Error("Failed to create training program.")
            }

            for (const plan of generatedProgram.workoutPlans) {

                const [savedPlan]=await tx
                    .insert(workoutPlans)
                    .values({
                        userId,
                        programId: savedProgram.id,
                        weekNumber: plan.weekNumber,
                        dayNumber: plan.dayNumber,
                        title: plan.title
                    })
                    .returning({
                        id: workoutPlans.id
                    })

                if (!savedPlan){
                    throw new Error("Failed to create workout plan.")
                }

                for (const exercise of plan.exercises){

                    const [savedExercise]=await tx
                        .insert(plannedExercises)
                        .values({
                            planId: savedPlan.id,
                            exerciseId: exercise.exerciseId,
                            selectionReason: exercise.selectionReason,
                            prescriptionReason: exercise.prescriptionReason,
                            order: exercise.order
                        })
                        .returning({
                            id: plannedExercises.id
                        })

                    if (!savedExercise){
                        throw new Error("Failed to create planned exercise.")
                    }

                    if (exercise.sets.length>0){
                        await tx
                            .insert(plannedSets)
                            .values(
                                exercise.sets.map(set=>({
                                    plannedExerciseId: savedExercise.id,
                                    order: set.order,
                                    weightKg: set.weightKg,
                                    reps: set.reps,
                                    targetRpe: set.targetRpe,
                                    restSeconds: set.restSeconds,
                                    type: set.type
                                }))
                            )
                    }
                }
            }

            return savedProgram.id
        })

        return {
            success: true,
            message: "Training program generated successfully.",
            programId,
            workoutCount: generatedProgram.workoutPlans.length
        }

    } catch (error: unknown){
        console.error("Failed to generate training program:", error)

        return {
            success: false,
            message: error instanceof Error
                ? error.message
                : "Failed to generate training program."
        }
    }
}
