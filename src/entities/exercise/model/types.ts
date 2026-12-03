export interface Exercise{
    id: string
    name: string
    exerciseRole: ExerciseRole
    movementPattern: MovementPattern
    description: string|null
    muscleGroups: string[]
    equipment: string[]
    isActive: boolean
}

export type ExerciseRole=
    |"main_lift"
    |"variation"
    |"accessory"

export type MovementPattern=
    |"squat"
    |"horizontal_push"
    |"vertical_push"
    |"hip_hinge"
    |"horizontal_pull"
    |"vertical_pull"
    |"core"