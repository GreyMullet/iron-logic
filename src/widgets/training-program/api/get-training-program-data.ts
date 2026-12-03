import { and, asc, eq, inArray } from "drizzle-orm"

import { db } from "@/shared/lib/db"
import {
    trainingPrograms,
    workoutPlans,
    plannedExercises,
    plannedSets,
    exercises
} from "@/shared/lib/db/schema"

export async function getTrainingProgramData(programId: string){
    const userId=process.env.DEMO_USER_ID

    if (!userId){
        throw new Error("DEMO_USER_ID is not configured")
    }

    const [program]=await db
        .select({
            id: trainingPrograms.id,
            title: trainingPrograms.title,
            trainingStyle: trainingPrograms.trainingStyle,
            primaryGoal: trainingPrograms.primaryGoal,
            durationWeeks: trainingPrograms.durationWeeks,
            sessionsPerWeek: trainingPrograms.sessionsPerWeek,
            status: trainingPrograms.status,
            algorithmVersion: trainingPrograms.algorithmVersion,
            generatedAt: trainingPrograms.generatedAt
        })
        .from(trainingPrograms)
        .where(
            and(
                eq(trainingPrograms.id, programId),
                eq(trainingPrograms.profileId, userId)
            )
        )
        .limit(1)

    if (!program){
        return null
    }

    const plans=await db
        .select({
            id: workoutPlans.id,
            weekNumber: workoutPlans.weekNumber,
            dayNumber: workoutPlans.dayNumber,
            title: workoutPlans.title,
            status: workoutPlans.status
        })
        .from(workoutPlans)
        .where(eq(workoutPlans.programId, program.id))
        .orderBy(
            asc(workoutPlans.weekNumber),
            asc(workoutPlans.dayNumber)
        )

    const planIds=plans.map(plan=>plan.id)

    const plannedExerciseRows=planIds.length>0
        ? await db
            .select({
                id: plannedExercises.id,
                planId: plannedExercises.planId,
                exerciseId: plannedExercises.exerciseId,
                exerciseName: exercises.name,
                exerciseRole: exercises.exerciseRole,
                movementPattern: exercises.movementPattern,
                selectionReason: plannedExercises.selectionReason,
                prescriptionReason: plannedExercises.prescriptionReason,
                order: plannedExercises.order
            })
            .from(plannedExercises)
            .innerJoin(
                exercises,
                eq(plannedExercises.exerciseId, exercises.id)
            )
            .where(inArray(plannedExercises.planId, planIds))
            .orderBy(asc(plannedExercises.order))
        : []

    const plannedExerciseIds=plannedExerciseRows.map(
        exercise=>exercise.id
    )

    const plannedSetRows=plannedExerciseIds.length>0
        ? await db
            .select({
                id: plannedSets.id,
                plannedExerciseId: plannedSets.plannedExerciseId,
                order: plannedSets.order,
                weightKg: plannedSets.weightKg,
                reps: plannedSets.reps,
                targetRpe: plannedSets.targetRpe,
                restSeconds: plannedSets.restSeconds,
                type: plannedSets.type
            })
            .from(plannedSets)
            .where(inArray(
                plannedSets.plannedExerciseId,
                plannedExerciseIds
            ))
            .orderBy(asc(plannedSets.order))
        : []

    const workoutPlansData=plans.map(plan=>({
        ...plan,
        exercises: plannedExerciseRows
            .filter(exercise=>exercise.planId===plan.id)
            .map(exercise=>({
                ...exercise,
                sets: plannedSetRows.filter(
                    set=>set.plannedExerciseId===exercise.id
                )
            }))
    }))

    return {
        ...program,
        workoutPlans: workoutPlansData
    }
}