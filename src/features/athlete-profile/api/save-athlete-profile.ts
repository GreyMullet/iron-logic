"use server"

import * as z from "zod"
import { athleteProfileFormSchema } from "../model/validation"
import { db } from "@/shared/lib/db"
import { athleteProfiles } from "@/shared/lib/db/schema"
import { type SaveAthleteProfileState } from "../model/types"
import { redirect } from "next/navigation"

export async function saveAthleteProfile(
    _previousState: SaveAthleteProfileState,
    formData: FormData
): Promise<SaveAthleteProfileState>{
    const rawData=Object.fromEntries(formData.entries())

    const parsed=athleteProfileFormSchema.safeParse(rawData)

    if (!parsed.success){
        const fieldErrors=z.flattenError(parsed.error).fieldErrors
        console.error(fieldErrors)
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
            message: 'No user_id'
        }
    }
    
    const dataToInsert: typeof athleteProfiles.$inferInsert={
        ...parsed.data,
        userId: DEMO_USER_ID,
        trainingStyle: 'powerlifting'
    }

    try{
        await db.insert(athleteProfiles).values(dataToInsert).onConflictDoUpdate({
            target: athleteProfiles.userId,
            set: {
                bodyWeightKg: dataToInsert.bodyWeightKg,
                heightCm: dataToInsert.heightCm,
                trainingExperienceMonths: dataToInsert.trainingExperienceMonths,
                sessionsPerWeek: dataToInsert.sessionsPerWeek,
                primaryGoal: dataToInsert.primaryGoal,
                trainingStyle: dataToInsert.trainingStyle,
            }
        })
    } catch(err: unknown){
        console.error('Failed to save athlete profile:', err)

        return {
            success: false,
            message: 'Unable to save your profile. Please try again.'
        }
    }

    redirect('/strength-baseline')
}