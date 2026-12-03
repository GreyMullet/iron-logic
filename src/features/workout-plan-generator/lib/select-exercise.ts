import type { Exercise } from "@/entities/exercise"
import type { TemplateExercise } from "@/entities/training-program/model/training-template"

type ExerciseSelectionCriteria=Pick<
    TemplateExercise,
    "exerciseRole"|"movementPattern"
>

export function selectExercise(
    exercises: Exercise[],
    criteria: ExerciseSelectionCriteria
): Exercise{
    const selectedExercise=exercises.find(exercise=>
        exercise.isActive &&
        exercise.exerciseRole===criteria.exerciseRole &&
        exercise.movementPattern===criteria.movementPattern
    )

    if (!selectedExercise){
        throw new Error(
            `No active exercise found for role "${criteria.exerciseRole}" and movement pattern "${criteria.movementPattern}"`
        )
    }

    return selectedExercise
}