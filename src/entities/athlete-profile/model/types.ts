import { FormulaType } from "@/entities/exercise-baseline"

export interface ExerciseBaselineBase{
    exerciseId: string
    measuredAt: Date
    notes?: string
}

export interface OneRepMaxBaseline extends ExerciseBaselineBase{
    type: 'one_rep_max'
    weightKg: number
    reps: number
    estimatedOneRepMaxKg: number
    formula: FormulaType
}

export interface MaxRepsBaseline extends ExerciseBaselineBase{
    type: 'max_reps'
    maxReps: number
    estimatedOneRepMaxKg?: never
    maxDurationSeconds?: never
}

export interface MaxDurationBaseline extends ExerciseBaselineBase{
    type: 'max_duration'
    maxDurationSeconds: number
    estimatedOneRepMaxKg?: never
    maxReps?: never
}

export type ExerciseBaseline=
    | OneRepMaxBaseline
    | MaxRepsBaseline
    | MaxDurationBaseline

export type PrimaryGoal=
    | "strength"
    | "competition_prep"

export type TrainingStyle=
    | "powerlifting"
    | "bodybuilding"
    | "hybrid"

export interface AthleteProfile{
    userId: string
    bodyWeightKg: number
    heightCm: number
    trainingStyle: TrainingStyle
    primaryGoal: PrimaryGoal
    trainingExperienceMonths: number
    sessionsPerWeek: number
    exerciseBaselines: ExerciseBaseline[]
}