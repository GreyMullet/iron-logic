import { describe, expect, it } from "vitest"
import type { Exercise } from "@/entities/exercise"
import { selectExercise } from "./select-exercise"

const createExercise=(overrides: Partial<Exercise>={}): Exercise=>({
    id: "exercise-1",
    name: "Barbell Squat",
    description: null,
    muscleGroups: ["quadriceps", "glutes"],
    equipment: ["barbell"],
    exerciseRole: "main_lift",
    movementPattern: "squat",
    isActive: true,
    ...overrides
})

describe("selectExercise", ()=>{
    const criteria={
        exerciseRole: "main_lift" as const,
        movementPattern: "squat" as const
    }

    it("selects an exercise matching role and movement pattern", ()=>{
        const squat=createExercise()

        expect(selectExercise([squat], criteria)).toBe(squat)
    })

    it("ignores inactive exercises", ()=>{
        const inactiveSquat=createExercise({
            id: "inactive",
            isActive: false
        })

        const activeSquat=createExercise({
            id: "active"
        })

        expect(
            selectExercise([inactiveSquat, activeSquat], criteria)
        ).toBe(activeSquat)
    })

    it("ignores exercises with a different role", ()=>{
        const variation=createExercise({
            exerciseRole: "variation"
        })

        expect(()=>selectExercise([variation], criteria)).toThrow()
    })

    it("ignores exercises with a different movement pattern", ()=>{
        const deadlift=createExercise({
            movementPattern: "hip_hinge"
        })

        expect(()=>selectExercise([deadlift], criteria)).toThrow()
    })

    it("throws when no matching active exercise exists", ()=>{
        const inactiveSquat=createExercise({
            isActive: false
        })

        expect(()=>selectExercise([inactiveSquat], criteria))
            .toThrow('No active exercise found')
    })

    it("returns the first matching exercise", ()=>{
        const firstSquat=createExercise({ id: "first" })
        const secondSquat=createExercise({ id: "second" })

        expect(
            selectExercise([firstSquat, secondSquat], criteria)
        ).toBe(firstSquat)
    })
})
