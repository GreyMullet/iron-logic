import { describe, expect, it } from 'vitest'
import { calculateOneRepMax } from './calculate-one-rep-max'
import { FormulaType } from '..'

describe("calculateOneRepMax", ()=>{
    it("check Epley for 120 kg × 5 reps", ()=>{
        expect(calculateOneRepMax({ weightKg: 120, reps: 5, formula: "epley" })).toBe(140)
    })

    it("check Brzycki for 120 kg × 5 reps", ()=>{
        expect(calculateOneRepMax({ weightKg: 120, reps: 5, formula: "brzycki" })).toBe(135)
    })

    it("zero weight", ()=>{
        expect(()=>calculateOneRepMax({ weightKg: 0, reps: 5, formula: "brzycki" })).toThrow("Weight must be more than 0")
    })

    it("one rep", ()=>{
        expect(()=>calculateOneRepMax({ weightKg: 120, reps: 1, formula: "brzycki" })).toThrow("Reps must be an integer between 2 and 10")
    })

    it("non-integer reps", ()=>{
        expect(()=>calculateOneRepMax({ weightKg: 120, reps: 5.5, formula: "brzycki" })).toThrow("Reps must be an integer between 2 and 10")
    })

    it("negative weight", ()=>{
        expect(()=>calculateOneRepMax({ weightKg: -120, reps: 5, formula: "brzycki" })).toThrow("Weight must be more than 0")
    })

    it("NAN weight", ()=>{
        expect(()=>calculateOneRepMax({ weightKg: NaN, reps: 5, formula: "brzycki" })).toThrow("Values must be finite numbers")
    })

    it("Infinity weight", ()=>{
        expect(()=>calculateOneRepMax({ weightKg: Infinity, reps: 5, formula: "brzycki" })).toThrow("Values must be finite numbers")
    })

    it("Nan reps", ()=>{
        expect(()=>calculateOneRepMax({ weightKg: 120, reps: NaN, formula: "brzycki" })).toThrow("Values must be finite numbers")
    })

    it("Unsupported formula", ()=>{
        expect(()=>calculateOneRepMax({ weightKg: 120, reps: 4, formula: 'unknown' as unknown as FormulaType })).toThrow("Unsupported formula")
    })

    it("too many reps", ()=>{
        expect(()=>calculateOneRepMax({ weightKg: 120, reps: 11, formula: "epley" })).toThrow("Reps must be an integer between 2 and 10")
    })

    it("Infinity reps", ()=>{
        expect(()=>calculateOneRepMax({ weightKg: 120, reps: Infinity, formula: "epley" })).toThrow("Values must be finite numbers")
    })

    it("rounds Epley result to two decimal places", ()=>{
        expect(calculateOneRepMax({ weightKg: 100, reps: 4, formula: "epley" })).toBe(113.33)
    })
})