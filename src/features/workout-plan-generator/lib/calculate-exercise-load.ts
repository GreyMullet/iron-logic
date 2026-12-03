import type { TemplateExercise } from "@/entities/training-program/model/training-template"
import type { BaselineRecord } from "./resolve-baseline"

import { calculateTrainingMax } from "./calculate-training-max"
import { calculateWorkingLoad } from "./calculate-working-load"

interface CalculateExerciseLoadOptions{
    weightIncrement?: number
    trainingMaxCoefficient?: number
}

interface PercentageLoadResult{
    loadMode: "percentage"
    weightKg: number
    trainingMaxKg: number
    intensityRatio: number
    targetRpe?: number
    prescriptionReason: string
}

interface RpeLoadResult{
    loadMode: "rpe"
    weightKg: null
    targetRpe: number
    prescriptionReason: string
}

export type ExerciseLoadResult=
    |PercentageLoadResult
    |RpeLoadResult

export function calculateExerciseLoad(
    exercise: TemplateExercise,
    baseline?: BaselineRecord,
    options: CalculateExerciseLoadOptions={}
): ExerciseLoadResult{
    if (exercise.loadMode==="rpe"){
        return {
            loadMode: "rpe",
            weightKg: null,
            targetRpe: exercise.targetRpe,
            prescriptionReason:
                `Load should be selected during workout to match target RPE ${exercise.targetRpe}.`
        }
    }

    if (!baseline){
        throw new Error(
            "Baseline is required for percentage-based load"
        )
    }

    const weightIncrement=options.weightIncrement ?? 2.5
    const trainingMaxCoefficient=
        options.trainingMaxCoefficient ?? 0.9

    const trainingMax=calculateTrainingMax(
        baseline.estimatedOneRepMaxKg,
        trainingMaxCoefficient
    )

    const weightKg=calculateWorkingLoad(
        trainingMax,
        exercise.intensityRatio,
        weightIncrement
    )

    const rawLoad=trainingMax*exercise.intensityRatio

    return {
        loadMode: "percentage",
        weightKg,
        trainingMaxKg: trainingMax,
        intensityRatio: exercise.intensityRatio,
        ...(exercise.targetRpe!==undefined
            ? { targetRpe: exercise.targetRpe }
            : {}),
        prescriptionReason:
            `Training Max ${trainingMax} kg × `+
            `${exercise.intensityRatio * 100}% = `+
            `${rawLoad.toFixed(2)} kg. `+
            `Rounded down to ${weightKg} kg.`
    }
}
