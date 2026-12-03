import { describe, expect, it } from "vitest"

import type { Exercise } from "@/entities/exercise"
import type { BaselineRecord } from "./resolve-baseline"

import { powerlifting3DaysTemplate } from "../../../entities/training-program/model/templates/powerlifting-3-days"
import { generateWorkoutPlan } from "./generate-workout-plan"

const exercises: Exercise[]=[
    {
        id: "main-squat",
        name: "Barbell Squat",
        description: null,
        muscleGroups: ["quadriceps", "glutes"],
        equipment: ["barbell"],
        exerciseRole: "main_lift",
        movementPattern: "squat",
        isActive: true
    },
    {
        id: "main-bench",
        name: "Bench Press",
        description: null,
        muscleGroups: ["chest", "triceps"],
        equipment: ["barbell"],
        exerciseRole: "main_lift",
        movementPattern: "horizontal_push",
        isActive: true
    },
    {
        id: "accessory-row",
        name: "Seated Row",
        description: null,
        muscleGroups: ["back"],
        equipment: ["machine"],
        exerciseRole: "accessory",
        movementPattern: "horizontal_pull",
        isActive: true
    },
    {
        id: "main-deadlift",
        name: "Deadlift",
        description: null,
        muscleGroups: ["back", "legs"],
        equipment: ["barbell"],
        exerciseRole: "main_lift",
        movementPattern: "hip_hinge",
        isActive: true
    },
    {
        id: "accessory-shoulder-press",
        name: "Shoulder Press",
        description: null,
        muscleGroups: ["shoulders"],
        equipment: ["dumbbell"],
        exerciseRole: "accessory",
        movementPattern: "vertical_push",
        isActive: true
    },
    {
        id: "accessory-pulldown",
        name: "Lat Pulldown",
        description: null,
        muscleGroups: ["back"],
        equipment: ["machine"],
        exerciseRole: "accessory",
        movementPattern: "vertical_pull",
        isActive: true
    },
    {
        id: "accessory-core",
        name: "Plank",
        description: null,
        muscleGroups: ["core"],
        equipment: [],
        exerciseRole: "accessory",
        movementPattern: "core",
        isActive: true
    },
    {
        id: "variation-squat",
        name: "Paused Squat",
        description: null,
        muscleGroups: ["quadriceps", "glutes"],
        equipment: ["barbell"],
        exerciseRole: "variation",
        movementPattern: "squat",
        isActive: true
    },
    {
        id: "variation-bench",
        name: "Close Grip Bench Press",
        description: null,
        muscleGroups: ["chest", "triceps"],
        equipment: ["barbell"],
        exerciseRole: "variation",
        movementPattern: "horizontal_push",
        isActive: true
    },
    {
        id: "variation-deadlift",
        name: "Romanian Deadlift",
        description: null,
        muscleGroups: ["hamstrings", "glutes"],
        equipment: ["barbell"],
        exerciseRole: "variation",
        movementPattern: "hip_hinge",
        isActive: true
    }
]

const baselines: BaselineRecord[]=[
    {
        exerciseId: "main-squat",
        measuredAt: new Date("2026-12-01"),
        estimatedOneRepMaxKg: 180
    },
    {
        exerciseId: "main-bench",
        measuredAt: new Date("2026-12-01"),
        estimatedOneRepMaxKg: 120
    },
    {
        exerciseId: "main-deadlift",
        measuredAt: new Date("2026-12-01"),
        estimatedOneRepMaxKg: 220
    }
]

function createTemplate(){
    return powerlifting3DaysTemplate({
        name: "Powerlifting Test Program",
        durationWeeks: 4
    })
}

describe("generateWorkoutPlan", ()=>{

    it("generates program metadata correctly", ()=>{
        const result=generateWorkoutPlan(
            createTemplate(),
            exercises,
            baselines
        )

        expect(result).toMatchObject({
            title: "Powerlifting Test Program",
            trainingStyle: "powerlifting",
            primaryGoal: "strength",
            sessionsPerWeek: 3,
            durationWeeks: 4,
            algorithmVersion: "1.0.0"
        })
    })

    it("generates correct number of workouts", ()=>{
        const result=generateWorkoutPlan(
            createTemplate(),
            exercises,
            baselines
        )

        expect(result.workoutPlans).toHaveLength(12)
    })

    it("generates workouts for every week and day", ()=>{
        const result=generateWorkoutPlan(
            createTemplate(),
            exercises,
            baselines
        )

        expect(
            result.workoutPlans.map(plan=>[
                plan.weekNumber,
                plan.dayNumber
            ])
        ).toEqual(
            Array.from({ length: 4 }, (_, weekIndex)=>
                [1, 2, 3].map(dayNumber=>[
                    weekIndex+1,
                    dayNumber
                ])
            ).flat()
        )
    })

    it("selects exercises in the correct order", ()=>{
        const result=generateWorkoutPlan(
            createTemplate(),
            exercises,
            baselines
        )

        const firstWorkout=result.workoutPlans[0]

        expect(
            firstWorkout.exercises.map(exercise=>exercise.exerciseId)
        ).toEqual([
            "main-squat",
            "main-bench",
            "accessory-row"
        ])
    })

    it("calculates working weights and creates working sets", () => {
        const result=generateWorkoutPlan(
            createTemplate(),
            exercises,
            baselines
        )

        const squat=result.workoutPlans[0].exercises[0]

        expect(squat.sets).toHaveLength(4)

        expect(squat.sets[0]).toMatchObject({
            order: 1,
            weightKg: 120,
            reps: 5,
            targetRpe: null,
            restSeconds: 180,
            type: "working"
        })
    })

    it("generates RPE-based sets without weight", ()=>{
        const result=generateWorkoutPlan(
            createTemplate(),
            exercises,
            baselines
        )

        const row=result.workoutPlans[0].exercises[2]

        expect(row.sets).toHaveLength(3)

        expect(row.sets[0]).toMatchObject({
            weightKg: null,
            targetRpe: 8,
            reps: 8,
            type: "working"
        })
    })

    it("uses main lift baseline for variation exercises", ()=>{
        const result=generateWorkoutPlan(
            createTemplate(),
            exercises,
            baselines
        )

        const variationWorkout=result.workoutPlans[2]
        const pausedSquat=variationWorkout.exercises[0]

        expect(pausedSquat.exerciseId).toBe("variation-squat")

        expect(pausedSquat.sets[0]).toMatchObject({
            weightKg: 105,
            reps: 6
        })
    })

    it("supports custom calculation options", ()=>{
        const result=generateWorkoutPlan(
            createTemplate(),
            exercises,
            baselines,
            {
                trainingMaxCoefficient: 0.8,
                weightIncrement: 1.25
            }
        )

        const squat=result.workoutPlans[0].exercises[0]

        expect(squat.sets[0].weightKg).toBe(107.5)
    })

    it("throws when a required exercise is unavailable", ()=>{
        const availableExercises=exercises.filter(
            exercise=>exercise.id!=="accessory-pulldown"
        )

        expect(()=>
            generateWorkoutPlan(
                createTemplate(),
                availableExercises,
                baselines
            )
        ).toThrow("No active exercise found")
    })

    it("throws when a required baseline is missing", ()=>{
        const incompleteBaselines=baselines.filter(
            baseline=>baseline.exerciseId!=="main-squat"
        )

        expect(()=>
            generateWorkoutPlan(
                createTemplate(),
                exercises,
                incompleteBaselines
            )
        ).toThrow("No valid baseline found")
    })
})
