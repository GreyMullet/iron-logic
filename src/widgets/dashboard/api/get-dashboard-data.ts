import { desc, eq } from 'drizzle-orm'

import { db } from '@/shared/lib/db'
import {
    athleteProfiles,
    exerciseBaselines,
    exercises
} from '@/shared/lib/db/schema'

const DEMO_USER_ID=process.env.DEMO_USER_ID

export async function getDashboardData(){
    if (!DEMO_USER_ID){
        throw new Error('DEMO_USER_ID is not configured')
    }

    const [athleteProfileResult, baselineHistory]=await Promise.all([
        db
        .select()
        .from(athleteProfiles)
        .where(eq(athleteProfiles.userId, DEMO_USER_ID))
        .limit(1),

        db
        .select({
            id: exerciseBaselines.id,
            exerciseId: exercises.id,
            exerciseName: exercises.name,
            weightKg: exerciseBaselines.weightKg,
            reps: exerciseBaselines.reps,
            estimatedOneRepMaxKg: exerciseBaselines.estimatedOneRepMaxKg,
            formula: exerciseBaselines.formula,
            measuredAt: exerciseBaselines.measuredAt,
            notes: exerciseBaselines.notes
        })
        .from(exercises)
        .innerJoin(
            exerciseBaselines,
            eq(exerciseBaselines.exerciseId, exercises.id)
        )
        .where(eq(exerciseBaselines.userId, DEMO_USER_ID))
        .orderBy(desc(exerciseBaselines.measuredAt))
    ])

    const athleteProfile=athleteProfileResult[0] ?? null

    return {
        athleteProfile,
        baselineHistory
    }
}
