export interface WorkoutSet{
    id: string
    order: number
    reps: number
    rpe?: number
    type: "warmup"|"working"
    weightKg: number
}

export interface WorkoutExercise{
    id: string
    exerciseId: string
    order: number
    notes?: string
    sets: WorkoutSet[]
}

export interface Workout{
    id: string
    userId: string
    planId?: string
    startedAt: Date
    finishedAt?: Date
    status: "in_progress"|"completed"|"cancelled"
    notes?: string
    exercises: WorkoutExercise[]
}