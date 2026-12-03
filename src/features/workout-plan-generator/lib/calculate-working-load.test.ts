import { describe, expect, it } from "vitest"

import { calculateWorkingLoad } from "./calculate-working-load"

describe("calculateWorkingLoad", ()=>{

    it("calculates and rounds working load down", ()=>{
        expect(calculateWorkingLoad(162, 0.875, 2.5)).toBe(140)
    })

    it("calculates Bench Press working load", ()=>{
        expect(calculateWorkingLoad(126, 0.85, 2.5)).toBe(105)
    })

    it("calculates Deadlift working load", ()=>{
        expect(calculateWorkingLoad(189, 0.9, 2.5)).toBe(170)
    })

    it("allows intensity equal to 1", ()=>{
        expect(calculateWorkingLoad(180, 1, 2.5)).toBe(180)
    })

    it("supports custom weight increments", ()=>{
        expect(calculateWorkingLoad(162, 0.8, 1.25)).toBe(128.75)
    })

    it.each([0, -100, NaN, Infinity, -Infinity])(
        "rejects invalid trainingMax: %s",
        value=>{
            expect(()=>calculateWorkingLoad(value, 0.85, 2.5))
                .toThrow("Invalid training max")
        }
    )

    it.each([0, -0.5, 1.01, NaN, Infinity, -Infinity])(
        "rejects invalid intensity: %s",
        value=>{
            expect(()=>calculateWorkingLoad(162, value, 2.5))
                .toThrow("Invalid intensity")
        }
    )

    it.each([0, -1, NaN, Infinity, -Infinity])(
        "rejects invalid weightIncrement: %s",
        value=>{
            expect(()=>calculateWorkingLoad(162, 0.85, value))
                .toThrow("Invalid weight increment")
        }
    )

    it("rejects a working load rounded down to zero", ()=>{
        expect(()=>calculateWorkingLoad(1, 0.1, 2.5))
            .toThrow("Invalid working load")
    })

})
