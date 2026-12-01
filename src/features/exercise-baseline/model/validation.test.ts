import { describe, expect, it } from 'vitest'
import { exerciseBaselineFormSchema } from './validation'

const validInput={
    exerciseId: '550e8400-e29b-41d4-a716-446655440000',
    weightKg: '120',
    reps: '5',
    formula: 'epley'
}

describe('exerciseBaselineFormSchema', ()=>{
    it('accepts valid data and coerces numeric values', ()=>{
        const result=exerciseBaselineFormSchema.parse(validInput)

        expect(result).toEqual({
            exerciseId: validInput.exerciseId,
            weightKg: 120,
            reps: 5,
            formula: 'epley'
        })
    })

    it('accepts Brzycki formula', ()=>{
        const result=exerciseBaselineFormSchema.parse({
            ...validInput,
            formula: 'brzycki'
        })

        expect(result.formula).toBe('brzycki')
    })

    it('rejects invalid UUID', ()=>{
        expect(()=>exerciseBaselineFormSchema.parse({
            ...validInput,
            exerciseId: 'invalid-uuid'
        })).toThrow()
    })

    it('rejects empty exerciseId', ()=>{
        expect(()=>exerciseBaselineFormSchema.parse({
            ...validInput,
            exerciseId: ''
        })).toThrow()
    })

    it('rejects zero weight', ()=>{
        expect(()=>exerciseBaselineFormSchema.parse({
            ...validInput,
            weightKg: '0'
        })).toThrow()
    })

    it('rejects negative weight', ()=>{
        expect(()=>exerciseBaselineFormSchema.parse({
            ...validInput,
            weightKg: '-120'
        })).toThrow()
    })

    it('rejects weight above maximum', ()=>{
        expect(()=>exerciseBaselineFormSchema.parse({
            ...validInput,
            weightKg: '10000'
        })).toThrow()
    })

    it('rejects non-numeric weight', ()=>{
        expect(()=>exerciseBaselineFormSchema.parse({
            ...validInput,
            weightKg: 'abc'
        })).toThrow()
    })

    it('rejects empty weight', ()=>{
        expect(()=>exerciseBaselineFormSchema.parse({
            ...validInput,
            weightKg: ''
        })).toThrow()
    })

    it('rejects non-integer reps', ()=>{
        expect(()=>exerciseBaselineFormSchema.parse({
            ...validInput,
            reps: '5.5'
        })).toThrow()
    })

    it('rejects reps below minimum', ()=>{
        expect(()=>exerciseBaselineFormSchema.parse({
            ...validInput,
            reps: '1'
        })).toThrow()
    })

    it('rejects reps above maximum', ()=>{
        expect(()=>exerciseBaselineFormSchema.parse({
            ...validInput,
            reps: '11'
        })).toThrow()
    })

    it('rejects empty reps', ()=>{
        expect(()=>exerciseBaselineFormSchema.parse({
            ...validInput,
            reps: ''
        })).toThrow()
    })

    it('rejects unsupported formula', ()=>{
        expect(()=>exerciseBaselineFormSchema.parse({
            ...validInput,
            formula: 'unknown'
        })).toThrow()
    })

    it('rejects empty formula', ()=>{
        expect(()=>exerciseBaselineFormSchema.parse({
            ...validInput,
            formula: ''
        })).toThrow()
    })

    it('rejects more than 2 decimal places', ()=>{
        expect(()=>exerciseBaselineFormSchema.parse({
            ...validInput,
            weightKg: 120.005 
        })).toThrow()
    })

    it('accepts 2 decimal places', ()=>{
        expect(exerciseBaselineFormSchema.parse({
            ...validInput,
            weightKg: '120.05'
        }).weightKg).toBe(120.05)
    })
})