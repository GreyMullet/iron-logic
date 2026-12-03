import type { TrainingTemplate, WorkoutDayTemplate } from "../training-template"

type ThreeDaysProgParams=Pick<
    TrainingTemplate,
    "name"|"durationWeeks"
>

const squatAndBench: WorkoutDayTemplate={
    "dayNumber": 1,
    "name": "Squat & Bench",
    "exercises": [
        {
            "order": 1,
            "exerciseRole": "main_lift",
            "movementPattern": "squat",
            "sets": 4,
            "repsMin": 5,
            "repsMax": 5,
            "restSeconds": 180,
            "loadMode": "percentage",
            "intensityRatio": 0.75
        },
        {
            "order": 2,
            "exerciseRole": "main_lift",
            "movementPattern": "horizontal_push",
            "sets": 4,
            "repsMin": 6,
            "repsMax": 6,
            "restSeconds": 150,
            "loadMode": "percentage",
            "intensityRatio": 0.7
        },
        {
            "order": 3,
            "exerciseRole": "accessory",
            "movementPattern": "horizontal_pull",
            "sets": 3,
            "repsMin": 8,
            "repsMax": 10,
            "restSeconds": 90,
            "loadMode": "rpe",
            "targetRpe": 8
        }
    ]
}

const deadLift: WorkoutDayTemplate={
    "dayNumber": 2,
    "name": "Deadlift & Accessories",
    "exercises": [
        {
            "order": 1,
            "exerciseRole": "main_lift",
            "movementPattern": "hip_hinge",
            "sets": 3,
            "repsMin": 4,
            "repsMax": 4,
            "restSeconds": 210,
            "loadMode": "percentage",
            "intensityRatio": 0.75
        },
        {
            "order": 2,
            "exerciseRole": "accessory",
            "movementPattern": "vertical_push",
            "sets": 3,
            "repsMin": 6,
            "repsMax": 8,
            "restSeconds": 120,
            "loadMode": "rpe",
            "targetRpe": 7
        },
        {
            "order": 3,
            "exerciseRole": "accessory",
            "movementPattern": "vertical_pull",
            "sets": 3,
            "repsMin": 8,
            "repsMax": 12,
            "restSeconds": 90,
            "loadMode": "rpe",
            "targetRpe": 8
        },
        {
            "order": 4,
            "exerciseRole": "accessory",
            "movementPattern": "core",
            "sets": 3,
            "repsMin": 10,
            "repsMax": 15,
            "restSeconds": 60,
            "loadMode": "rpe",
            "targetRpe": 7
        }
    ]
}

const variations: WorkoutDayTemplate={
    "dayNumber": 3,
    "name": "Powerlifting Variations",
    "exercises": [
        {
            "order": 1,
            "exerciseRole": "variation",
            "movementPattern": "squat",
            "sets": 3,
            "repsMin": 6,
            "repsMax": 6,
            "restSeconds": 150,
            "loadMode": "percentage",
            "intensityRatio": 0.65
        },
        {
            "order": 2,
            "exerciseRole": "variation",
            "movementPattern": "horizontal_push",
            "sets": 3,
            "repsMin": 8,
            "repsMax": 8,
            "restSeconds": 120,
            "loadMode": "percentage",
            "intensityRatio": 0.65
        },
        {
            "order": 3,
            "exerciseRole": "variation",
            "movementPattern": "hip_hinge",
            "sets": 3,
            "repsMin": 8,
            "repsMax": 8,
            "restSeconds": 120,
            "loadMode": "rpe",
            "targetRpe": 7
        },
        {
            "order": 4,
            "exerciseRole": "accessory",
            "movementPattern": "horizontal_pull",
            "sets": 3,
            "repsMin": 10,
            "repsMax": 10,
            "restSeconds": 90,
            "loadMode": "rpe",
            "targetRpe": 8
        }
    ]
}

export function powerlifting3DaysTemplate(params: ThreeDaysProgParams): TrainingTemplate{
    const workoutDays: WorkoutDayTemplate[]=[
        squatAndBench,
        deadLift,
        variations
    ]

    return {
        ...params,
        primaryGoal: "strength",
        trainingStyle: "powerlifting",
        sessionsPerWeek: 3,
        workoutDays
    }
}