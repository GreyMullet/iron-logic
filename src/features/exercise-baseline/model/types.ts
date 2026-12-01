import { ExerciseBaselineValidateValues } from "./validation"

export interface CreateExerciseBaselineState{
    success: boolean
    message?: string
    errors?: Partial<
        Record<keyof ExerciseBaselineValidateValues, string[]>
    >
}