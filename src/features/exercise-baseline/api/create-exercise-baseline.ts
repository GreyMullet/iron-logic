"use server"

import * as z from 'zod'
import { and, eq } from 'drizzle-orm'

import type { CreateExerciseBaselineState } from '../model/types'
import { exerciseBaselineFormSchema } from '../model/validation'

import { calculateOneRepMax } from '@/entities/exercise-baseline'
import { db } from '@/shared/lib/db'
import {
    athleteProfiles,
    exerciseBaselines,
    exercises
} from '@/shared/lib/db/schema'
import { redirect } from 'next/navigation'

export async function createExerciseBaseline(
    _previousState: CreateExerciseBaselineState,
    formData: FormData
): Promise<CreateExerciseBaselineState> {
    const rawData=Object.fromEntries(formData.entries())

    const parsed=exerciseBaselineFormSchema.safeParse(rawData)

    if (!parsed.success){
        const fieldErrors=z.flattenError(parsed.error).fieldErrors

        return {
            success: false,
            message: 'Please check the entered information.',
            errors: fieldErrors
        }
    }

    const DEMO_USER_ID=process.env.DEMO_USER_ID

    if (!DEMO_USER_ID){
        return {
            success: false,
            message: 'User configuration is missing.'
        }
    }

    try{
        const [profile]=await db
            .select({
                userId: athleteProfiles.userId
            })
            .from(athleteProfiles)
            .where(eq(athleteProfiles.userId, DEMO_USER_ID))
            .limit(1)

        if (!profile){
            return {
                success: false,
                message: 'Athlete profile not found.'
            }
        }

        const [exercise]=await db
            .select({
                id: exercises.id
            })
            .from(exercises)
            .where(
                and(
                    eq(exercises.id, parsed.data.exerciseId),
                    eq(exercises.isActive, true)
                )
            )
            .limit(1)

        if (!exercise){
            return {
                success: false,
                message: 'Selected exercise is unavailable.',
                errors: {
                    exerciseId: ['Selected exercise is unavailable.']
                }
            }
        }

        const estimatedOneRepMaxKg=calculateOneRepMax({
            weightKg: parsed.data.weightKg,
            reps: parsed.data.reps,
            formula: parsed.data.formula
        })

        const dataToInsert: typeof exerciseBaselines.$inferInsert={
            ...parsed.data,
            userId: DEMO_USER_ID,
            estimatedOneRepMaxKg
        }

        await db.insert(exerciseBaselines).values(dataToInsert)

    } catch (err: unknown){
        console.error('Failed to save exercise baseline:', err)

        return {
            success: false,
            message: 'Unable to save strength measurement. Please try again.'
        }
    }

    redirect('/dashboard')
}