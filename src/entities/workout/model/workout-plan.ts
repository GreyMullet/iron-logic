export interface PlannedSet{
    id: string
    reps: number
    restSeconds: number
    targetRpe?: number
    order: number
    type: 'warmup'|'working'
    weightKg: number
}

export interface PlannedExercise{
    id: string
    exerciseId: string
    order: number
    sets: PlannedSet[]
}

export interface WorkoutPlan{
    id: string
    userId: string
    scheduledAt?: Date
    exercises: PlannedExercise[]
    status: "generated"|"scheduled"|"superseded"|"cancelled"
    generatedAt: Date
}