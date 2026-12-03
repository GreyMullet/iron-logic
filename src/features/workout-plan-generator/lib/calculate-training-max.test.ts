import { describe, expect, it } from "vitest"
import { calculateTrainingMax } from "./calculate-training-max"

describe("calculateTrainingMax", ()=>{

    it("calculates Training Max with default coefficient", ()=>{
        expect(calculateTrainingMax(180)).toBe(162)
    })

    it("calculates Training Max with custom coefficient", ()=>{
        expect(calculateTrainingMax(140, 0.75)).toBe(105)
    })

    it("allows coefficient equal to 1", ()=>{
        expect(calculateTrainingMax(100, 1)).toBe(100)
    })

    it("calculates Training Max for Deadlift", ()=>{
        expect(calculateTrainingMax(210, 0.9)).toBe(189)
    })

    it.each([0, -100, NaN, Infinity, -Infinity])(
        "rejects invalid oneRepMax: %s",
        value=>{
            expect(()=>calculateTrainingMax(value)).toThrow("Invalid one rep")
        }
    )

    it.each([0, -0.5, 1.01, NaN, Infinity, -Infinity])(
        "rejects invalid coefficient: %s",
        value=>{
            expect(()=>calculateTrainingMax(180, value)).toThrow("Invalid coef")
        }
    )

})
