import { Suspense } from 'react'
import { asc, desc, eq } from 'drizzle-orm'

import { StrengthBaselineForm } from '@/features/exercise-baseline'
import { db } from '@/shared/lib/db'
import { exerciseBaselines, exercises } from '@/shared/lib/db/schema'

const DEMO_USER_ID=process.env.DEMO_USER_ID ?? ""

export default function StrengthBaselinePage(){
    return(
        <Suspense fallback={<StrengthBaselineFallback />}>
            <StrengthBaselineContent />
        </Suspense>
    )
}

async function StrengthBaselineContent(){
    const [availableExercises, baselineHistory]=await Promise.all([
        db
        .select({
            id: exercises.id,
            name: exercises.name
        })
        .from(exercises)
        .where(eq(exercises.isActive, true))
        .orderBy(asc(exercises.name)),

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
        .innerJoin(exerciseBaselines, eq(exerciseBaselines.exerciseId, exercises.id))
        .where(eq(exerciseBaselines.userId, DEMO_USER_ID))
        .orderBy(desc(exerciseBaselines.measuredAt))
    ])

    return(
        <StrengthBaselineForm
            exercises={availableExercises}
            history={baselineHistory}
        />
    )
}

function StrengthBaselineFallback(){
    return(
        <main className="mx-auto w-full max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
            <div className="animate-pulse space-y-6">
                <div className="h-3 w-40 rounded bg-[#dfe2d7] dark:bg-[#303a30]" />

                <div className="h-12 w-3/4 rounded bg-[#dfe2d7] dark:bg-[#303a30]" />

                <div className="h-5 w-1/2 rounded bg-[#dfe2d7] dark:bg-[#303a30]" />

                <div className="mt-10 space-y-5 rounded-2xl border border-[#dedfd5] p-8 dark:border-white/10">
                    <div className="h-10 rounded bg-[#dfe2d7] dark:bg-[#303a30]" />
                    <div className="h-14 rounded bg-[#dfe2d7] dark:bg-[#303a30]" />
                    <div className="h-14 rounded bg-[#dfe2d7] dark:bg-[#303a30]" />
                </div>
            </div>

            <span className="sr-only" role="status">
                Loading available exercises...
            </span>
        </main>
    )
}