import type { Exercise } from "@/entities/exercise"
import type { TrainingTemplate } from "@/entities/training-program/model/training-template"

import type { BaselineRecord } from "./resolve-baseline"
import { resolveBaseline } from "./resolve-baseline"
import { selectExercise } from "./select-exercise"
import { calculateExerciseLoad } from "./calculate-exercise-load"

interface GenerateWorkoutPlanOptions{
    weightIncrement?: number
    trainingMaxCoefficient?: number
    algorithmVersion?: string
}

export interface GeneratedPlannedSet{
    order: number
    weightKg: number|null
    reps: number
    targetRpe: number|null
    restSeconds: number
    type: "working"
}

export interface GeneratedPlannedExercise{
    exerciseId: string
    selectionReason: string
    prescriptionReason: string
    order: number
    sets: GeneratedPlannedSet[]
}

export interface GeneratedWorkoutPlan{
    weekNumber: number
    dayNumber: number
    title: string
    exercises: GeneratedPlannedExercise[]
}

export interface GeneratedTrainingProgram{
    title: string
    trainingStyle: TrainingTemplate["trainingStyle"]
    primaryGoal: TrainingTemplate["primaryGoal"]
    sessionsPerWeek: number
    durationWeeks: number
    algorithmVersion: string
    workoutPlans: GeneratedWorkoutPlan[]
}

export function generateWorkoutPlan(
    template: TrainingTemplate,
    exercises: Exercise[],
    baselines: BaselineRecord[],
    options: GenerateWorkoutPlanOptions={}
): GeneratedTrainingProgram{

    const loadOptions={
        weightIncrement: options.weightIncrement ?? 2.5,
        trainingMaxCoefficient:
            options.trainingMaxCoefficient ?? 0.9
    }

    const workoutPlans: GeneratedWorkoutPlan[]=[]

    for(
        let weekNumber=1;
        weekNumber<=template.durationWeeks;
        weekNumber++
    ){
        for (const day of template.workoutDays){

            const plannedExercises=day.exercises.map(
                templateExercise=>{

                    const selectedExercise=selectExercise(
                        exercises,
                        templateExercise
                    )

                    const baseline=
                        templateExercise.loadMode==="percentage"
                            ? resolveBaseline({
                                selectedExercise,
                                exercises,
                                baselines
                            })
                            : undefined

                    const load=calculateExerciseLoad(
                        templateExercise,
                        baseline,
                        loadOptions
                    )

                    const sets: GeneratedPlannedSet[]=
                        Array.from(
                            { length: templateExercise.sets },
                            (_, index)=>({
                                order: index+1,
                                weightKg: load.weightKg,
                                reps: templateExercise.repsMin,
                                targetRpe: load.targetRpe ?? null,
                                restSeconds: templateExercise.restSeconds,
                                type: "working"
                            })
                        )

                    return {
                        exerciseId: selectedExercise.id,
                        selectionReason:
                            `Selected active exercise matching role ` +
                            `"${selectedExercise.exerciseRole}" and movement ` +
                            `pattern "${selectedExercise.movementPattern}".`,
                        prescriptionReason: load.prescriptionReason,
                        order: templateExercise.order,
                        sets
                    }
                }
            )

            workoutPlans.push({
                weekNumber,
                dayNumber: day.dayNumber,
                title: day.name,
                exercises: plannedExercises
            })
        }
    }

    return {
        title: template.name,
        trainingStyle: template.trainingStyle,
        primaryGoal: template.primaryGoal,
        sessionsPerWeek: template.sessionsPerWeek,
        durationWeeks: template.durationWeeks,
        algorithmVersion: options.algorithmVersion ?? "1.0.0",
        workoutPlans
    }
}
