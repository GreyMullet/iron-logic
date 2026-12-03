import type { PrimaryGoal, TrainingStyle } from "@/entities/athlete-profile/model/types"
import type { ExerciseRole, MovementPattern } from "@/entities/exercise/model/types"

export interface TrainingTemplate{
    name: string
    primaryGoal: PrimaryGoal
    trainingStyle: TrainingStyle
    durationWeeks: number
    sessionsPerWeek: number
    workoutDays: WorkoutDayTemplate[]
}

interface TemplateExerciseBase{
    order: number
    exerciseRole: ExerciseRole
    movementPattern: MovementPattern
    sets: number
    repsMin: number
    repsMax: number
    restSeconds: number
}

interface PercentageLoad{
    loadMode: "percentage"
    intensityRatio: number
    targetRpe?: number  
}

interface RpeLoad{
    loadMode: "rpe"
    targetRpe: number
    intensityRatio?: never
}

export type TemplateExerciseLoad=PercentageLoad|RpeLoad

export type TemplateExercise=TemplateExerciseBase&TemplateExerciseLoad

export interface WorkoutDayTemplate{
    dayNumber: number
    name: string
    exercises: TemplateExercise[]
}