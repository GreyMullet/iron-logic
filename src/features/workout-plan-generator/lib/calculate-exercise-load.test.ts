import { describe, expect, it } from "vitest"
import type { TemplateExercise } from "@/entities/training-program/model/training-template"
import type { BaselineRecord } from "./resolve-baseline"
import { calculateExerciseLoad } from "./calculate-exercise-load"

const percentageExercise: TemplateExercise={
    order: 1,
    exerciseRole: "main_lift",
    movementPattern: "squat",
    sets: 4,
    repsMin: 5,
    repsMax: 5,
    restSeconds: 180,
    loadMode: "percentage",
    intensityRatio: 0.75
}

const rpeExercise: TemplateExercise={
    order: 1,
    exerciseRole: "accessory",
    movementPattern: "horizontal_pull",
    sets: 3,
    repsMin: 8,
    repsMax: 10,
    restSeconds: 90,
    loadMode: "rpe",
    targetRpe: 8
}

const baseline: BaselineRecord={
    exerciseId: "squat",
    measuredAt: new Date("2026-12-01"),
    estimatedOneRepMaxKg: 180
}

describe("calculateExerciseLoad", ()=>{

    it("calculates working load for percentage-based exercise", ()=>{
        const result=calculateExerciseLoad(
            percentageExercise,
            baseline
        )

        expect(result).toMatchObject({
            loadMode: "percentage",
            weightKg: 120,
            trainingMaxKg: 162,
            intensityRatio: 0.75
        })
    })

    it("includes target RPE when provided", ()=>{
        const exercise: TemplateExercise={
            ...percentageExercise,
            targetRpe: 8
        }

        const result=calculateExerciseLoad(exercise, baseline)

        expect(result).toMatchObject({
            loadMode: "percentage",
            weightKg: 120,
            targetRpe: 8
        })
    })

    it("does not include targetRpe when it is not specified", ()=>{
        const result=calculateExerciseLoad(
            percentageExercise,
            baseline
        )

        expect("targetRpe" in result).toBe(false)
    })

    it("uses custom training max coefficient and weight increment", ()=>{
        const result=calculateExerciseLoad(
            percentageExercise,
            baseline,
            {
                trainingMaxCoefficient: 0.8,
                weightIncrement: 1.25
            }
        )

        expect(result).toMatchObject({
            weightKg: 107.5,
            trainingMaxKg: 144
        })
    })

    it("returns RPE-based load without requiring baseline", ()=>{
        const result=calculateExerciseLoad(rpeExercise)

        expect(result).toEqual({
            loadMode: "rpe",
            weightKg: null,
            targetRpe: 8,
            prescriptionReason:
                "Load should be selected during workout to match target RPE 8."
        })
    })

    it("throws when baseline is missing for percentage-based exercise", ()=>{
        expect(()=>
            calculateExerciseLoad(percentageExercise)
        ).toThrow("Baseline is required for percentage-based load")
    })

    it("rejects invalid baseline values", ()=>{
        const invalidBaseline: BaselineRecord={
            ...baseline,
            estimatedOneRepMaxKg: NaN
        }

        expect(()=>
            calculateExerciseLoad(
                percentageExercise,
                invalidBaseline
            )
        ).toThrow("Invalid one rep")
    })
})
