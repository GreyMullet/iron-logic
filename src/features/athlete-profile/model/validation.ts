import * as z from 'zod'

const emptyToUndefined=(value: unknown)=>{
    if (
        value===null ||
        value===undefined ||
        (typeof value==='string' && value.trim()==='')
    ){
        return undefined
    }

    return value
}

export const athleteProfileFormSchema=z.object({
    bodyWeightKg: z.preprocess(
        emptyToUndefined,
        z.coerce
            .number()
            .gt(0, 'Weight must be greater than 0')
            .max(500, 'Maximum weight is 500 kg')
    ),

    heightCm: z.preprocess(
        emptyToUndefined,
        z.coerce
            .number()
            .int('Height must be an integer')
            .min(1, 'Minimum height is 1 cm')
            .max(300, 'Maximum height is 300 cm')
    ),

    trainingExperienceMonths: z.preprocess(
        emptyToUndefined,
        z.coerce
            .number()
            .int('Experience must be an integer')
            .min(0, 'Experience cannot be negative')
            .max(1200, 'Maximum experience is 1200 months')
    ),

    sessionsPerWeek: z.preprocess(
        emptyToUndefined,
        z.coerce
            .number()
            .int('Sessions must be an integer')
            .min(1, 'Minimum is 1 session')
            .max(7, 'Maximum is 7 sessions')
    ),

    primaryGoal: z.enum([
        'strength',
        'competition_prep'
    ])
})

export type AthleteProfileValidatedValues=
    z.infer<typeof athleteProfileFormSchema>