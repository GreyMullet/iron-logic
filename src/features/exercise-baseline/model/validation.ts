import * as z from 'zod'

export const exerciseBaselineFormSchema=z.object({
    exerciseId: z.uuid(),

    weightKg: z.coerce.number()
        .gt(0, "Weight must be greater than 0")
        .max(9999.99, "Maximum weight: 9999.99 kg")
        .multipleOf(0.01, "Weight must have at most 2 decimal places"),

    reps: z.coerce.number()
        .int()
        .min(2, "Minimum repetitions: 2")
        .max(10, "Maximum repetitions: 10"),

    formula: z.enum(["epley", "brzycki"])
})

export type ExerciseBaselineValidateValues=
    z.infer<typeof exerciseBaselineFormSchema>