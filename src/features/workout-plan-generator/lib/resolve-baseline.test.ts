import { describe, expect, it } from "vitest"
import type { Exercise } from "@/entities/exercise"
import { resolveBaseline } from "./resolve-baseline"
import type { BaselineRecord } from "./resolve-baseline"

const createExercise=(
    overrides: Partial<Exercise>={}
): Exercise=>({
    id: "squat",
    name: "Barbell Squat",
    description: null,
    muscleGroups: ["quadriceps", "glutes"],
    equipment: ["barbell"],
    exerciseRole: "main_lift",
    movementPattern: "squat",
    isActive: true,
    ...overrides
})

const createBaseline=(
    overrides: Partial<BaselineRecord>={}
): BaselineRecord=>({
    exerciseId: "squat",
    measuredAt: new Date("2026-12-01T10:00:00Z"),
    estimatedOneRepMaxKg: 180,
    ...overrides
})

describe("resolveBaseline", ()=>{
    it("returns a direct baseline for the selected exercise", ()=>{
        const squat=createExercise()

        const baseline=createBaseline()

        expect(
            resolveBaseline({
                selectedExercise: squat,
                exercises: [squat],
                baselines: [baseline]
            })
        ).toBe(baseline)
    })

    it("returns the latest baseline when multiple records exist", ()=>{
        const squat=createExercise()

        const olderBaseline=createBaseline({
            measuredAt: new Date("2026-11-20"),
            estimatedOneRepMaxKg: 170
        })

        const latestBaseline=createBaseline({
            measuredAt: new Date("2026-12-01"),
            estimatedOneRepMaxKg: 180
        })

        expect(
            resolveBaseline({
                selectedExercise: squat,
                exercises: [squat],
                baselines: [olderBaseline, latestBaseline]
            })
        ).toBe(latestBaseline)
    })

    it("prefers direct baseline over a main lift fallback", ()=>{
        const mainSquat=createExercise()

        const pausedSquat=createExercise({
            id: "paused-squat",
            name: "Paused Squat",
            exerciseRole: "variation"
        })

        const directBaseline=createBaseline({
            exerciseId: "paused-squat",
            estimatedOneRepMaxKg: 160
        })

        const mainBaseline=createBaseline({
            exerciseId: "squat",
            estimatedOneRepMaxKg: 180
        })

        expect(
            resolveBaseline({
                selectedExercise: pausedSquat,
                exercises: [mainSquat, pausedSquat],
                baselines: [mainBaseline, directBaseline]
            })
        ).toBe(directBaseline)
    })

    it("uses main lift baseline for a variation without direct baseline", ()=>{
        const mainSquat=createExercise()

        const pausedSquat=createExercise({
            id: "paused-squat",
            name: "Paused Squat",
            exerciseRole: "variation"
        })

        const baseline=createBaseline({
            exerciseId: "squat",
            estimatedOneRepMaxKg: 180
        })

        expect(
            resolveBaseline({
                selectedExercise: pausedSquat,
                exercises: [mainSquat, pausedSquat],
                baselines: [baseline]
            })
        ).toBe(baseline)
    })

    it("ignores inactive main lifts during fallback", ()=>{
        const inactiveSquat=createExercise({
            isActive: false
        })

        const pausedSquat=createExercise({
            id: "paused-squat",
            name: "Paused Squat",
            exerciseRole: "variation"
        })

        const baseline=createBaseline()

        expect(()=>
            resolveBaseline({
                selectedExercise: pausedSquat,
                exercises: [inactiveSquat, pausedSquat],
                baselines: [baseline]
            })
        ).toThrow("No valid baseline found")
    })

    it("does not use a baseline from another movement pattern", ()=>{
        const pausedSquat=createExercise({
            id: "paused-squat",
            name: "Paused Squat",
            exerciseRole: "variation"
        })

        const benchPress=createExercise({
            id: "bench",
            name: "Bench Press",
            movementPattern: "horizontal_push"
        })

        const baseline=createBaseline({
            exerciseId: "bench"
        })

        expect(()=>
            resolveBaseline({
                selectedExercise: pausedSquat,
                exercises: [benchPress, pausedSquat],
                baselines: [baseline]
            })
        ).toThrow("No valid baseline found")
    })

    it("ignores invalid one rep max values", ()=>{
        const squat=createExercise()

        const invalidBaseline=createBaseline({
            estimatedOneRepMaxKg: NaN
        })

        expect(()=>
            resolveBaseline({
                selectedExercise: squat,
                exercises: [squat],
                baselines: [invalidBaseline]
            })
        ).toThrow("No valid baseline found")
    })

    it("throws when no baseline exists", ()=>{
        const squat=createExercise()

        expect(()=>
            resolveBaseline({
                selectedExercise: squat,
                exercises: [squat],
                baselines: []
            })
        ).toThrow(
            'No valid baseline found for exercise "Barbell Squat"'
        )
    })
})
