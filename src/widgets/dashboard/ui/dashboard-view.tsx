import Link from 'next/link'

import { DashboardMetric } from './dashboard-metric'
import { EmptyState } from './empty-state'

import type { getDashboardData } from '../api/get-dashboard-data'

import { GenerateProgramButton } from "@/features/workout-plan-generator"

type DashboardData=Awaited<ReturnType<typeof getDashboardData>>

interface DashboardViewProps{
    athleteProfile: DashboardData['athleteProfile']
    strengthOverview: DashboardData['baselineHistory']
    recentMeasurements: DashboardData['baselineHistory']
}

const dateFormatter=new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium'
})

function formatLabel(value: string){
    return value
        .split('_')
        .map(word=>word.charAt(0).toUpperCase()+word.slice(1))
        .join(' ')
}

function formatExperience(months: number){
    const years=Math.floor(months/12)
    const remainingMonths=months % 12

    if (years===0){
        return `${months} months`
    }

    if (remainingMonths===0){
        return `${years} ${years===1 ? 'year' : 'years'}`
    }

    return `${years} yr ${remainingMonths} mo`
}

export function DashboardView({
    athleteProfile,
    strengthOverview,
    recentMeasurements
}: DashboardViewProps){
    return(
        <main className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">

            <header className="mb-12">
                <div className="mb-6 flex items-center gap-3">
                    <span className="h-px w-8 bg-[#a5bd5b] dark:bg-[#c5e65b]" />

                    <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#68745d] dark:text-[#aab69d]">
                        Ironlogic / Athlete workspace
                    </span>
                </div>

                <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-[#20291f] sm:text-5xl dark:text-[#edf2e8]">
                            Your training
                            <br />
                            <span className="text-[#82964d] dark:text-[#c5e65b]">
                                overview.
                            </span>
                        </h1>

                        <p className="mt-5 max-w-md text-sm leading-7 text-[#747d70] dark:text-[#9ca99a]">
                            Track your performance, review your strength
                            metrics and manage your athlete profile.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <Link
                            href="/profile"
                            className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-[#d9ddd0] px-5 text-xs font-semibold text-[#44513e] transition-colors hover:border-[#aab995] dark:border-white/10 dark:text-[#dce6d5] dark:hover:border-white/20"
                        >
                            Athlete profile
                        </Link>

                        <Link
                            href="/strength-baseline"
                            className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[#273628] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#3b5036] dark:bg-[#c5e65b] dark:text-[#253111] dark:hover:bg-[#d2f477]"
                        >
                            Add measurement

                            <span className="ml-3 text-base">
                                ↗
                            </span>
                        </Link>
                    </div>
                </div>
            </header>

            {athleteProfile ? (
                <>

                    <section className="mb-10">
                        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#82964d] dark:text-[#c5e65b]">
                                    Athlete information
                                </p>

                                <h2 className="mt-1 text-xl font-semibold tracking-tight text-[#263125] dark:text-[#edf2e8]">
                                    Your profile
                                </h2>
                            </div>

                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#92998d] dark:text-[#859184]">
                                Personal metrics
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">

                            <DashboardMetric
                                label="Body weight"
                                value={`${athleteProfile.bodyWeightKg.toFixed(1)} kg`}
                            />

                            <DashboardMetric
                                label="Height"
                                value={`${athleteProfile.heightCm} cm`}
                            />

                            <DashboardMetric
                                label="Training frequency"
                                value={`${athleteProfile.sessionsPerWeek} / week`}
                            />

                            <DashboardMetric
                                label="Experience"
                                value={formatExperience(
                                    athleteProfile.trainingExperienceMonths
                                )}
                            />

                        </div>

                        <div className="mt-3 grid gap-3 sm:grid-cols-2">

                            <div className="rounded-xl border border-[#dedfd5] bg-[#fafaf5] p-5 dark:border-white/10 dark:bg-[#171e19]">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-[#92998d] dark:text-[#859184]">
                                    Training style
                                </p>

                                <p className="mt-2 text-sm font-semibold text-[#344031] dark:text-[#dfe8d8]">
                                    {formatLabel(athleteProfile.trainingStyle)}
                                </p>
                            </div>

                            <div className="rounded-xl border border-[#dedfd5] bg-[#fafaf5] p-5 dark:border-white/10 dark:bg-[#171e19]">
                                <p className="text-[10px] font-bold uppercase tracking-widest text-[#92998d] dark:text-[#859184]">
                                    Primary goal
                                </p>

                                <p className="mt-2 text-sm font-semibold text-[#344031] dark:text-[#dfe8d8]">
                                    {formatLabel(athleteProfile.primaryGoal)}
                                </p>
                            </div>

                        </div>
                    </section>

                    <section className="mb-10">
                        <div className="mb-5 flex items-end justify-between gap-3">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#82964d] dark:text-[#c5e65b]">
                                    Performance analytics
                                </p>

                                <h2 className="mt-1 text-xl font-semibold tracking-tight text-[#263125] dark:text-[#edf2e8]">
                                    Strength overview
                                </h2>
                            </div>

                            <Link
                                href="/strength-baseline"
                                className="text-xs font-semibold text-[#718b40] transition-colors hover:text-[#526b2b] dark:text-[#c5e65b]"
                            >
                                View history ↗
                            </Link>
                        </div>

                        {strengthOverview.length > 0 ? (
                            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

                                {strengthOverview.map(record=>(
                                    <article
                                        key={record.id}
                                        className="rounded-2xl border border-[#dedfd5] bg-[#fafaf5] p-5 transition-colors hover:border-[#c2cbaa] dark:border-white/10 dark:bg-[#171e19] dark:hover:border-white/20"
                                    >
                                        <p className="text-xs font-semibold text-[#44513e] dark:text-[#dce6d5]">
                                            {record.exerciseName}
                                        </p>

                                        <div className="mt-5">
                                            <p className="text-3xl font-semibold tracking-tight text-[#273628] dark:text-[#edf2e8]">
                                                {record.estimatedOneRepMaxKg.toFixed(2)}

                                                <span className="ml-1 text-sm font-medium text-[#92998d] dark:text-[#859184]">
                                                    kg
                                                </span>
                                            </p>

                                            <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-[#82964d] dark:text-[#c5e65b]">
                                                Estimated 1RM
                                            </p>
                                        </div>

                                        <div className="mt-5 flex items-center justify-between border-t border-[#e4e5dc] pt-4 dark:border-white/10">
                                            <span className="text-xs text-[#798574] dark:text-[#a4b09d]">
                                                {record.weightKg} kg × {record.reps}
                                            </span>

                                            <span className="rounded-md bg-[#f1f5e8] px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-[#718b40] dark:bg-[#303d26] dark:text-[#c5e65b]">
                                                {record.formula}
                                            </span>
                                        </div>
                                    </article>
                                ))}

                            </div>
                        ) : (
                            <EmptyState
                                title="No strength measurements"
                                description="Add your first strength measurement to see your estimated one-rep max here."
                                href="/strength-baseline"
                                linkText="Add measurement"
                            />
                        )}
                    </section>

                    <section className="mb-10">
                        <div className="mb-5">
                            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#82964d] dark:text-[#c5e65b]">
                                Training records
                            </p>

                            <h2 className="mt-1 text-xl font-semibold tracking-tight text-[#263125] dark:text-[#edf2e8]">
                                Recent measurements
                            </h2>
                        </div>

                        {recentMeasurements.length > 0 ? (
                            <div className="overflow-hidden rounded-2xl border border-[#dedfd5] bg-[#fafaf5] dark:border-white/10 dark:bg-[#171e19]">

                                {recentMeasurements.map((record, index)=>(
                                    <div
                                        key={record.id}
                                        className={`flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between ${
                                            index !== recentMeasurements.length - 1
                                                ? 'border-b border-[#e4e5dc] dark:border-white/10'
                                                : ''
                                        }`}
                                    >
                                        <div>
                                            <p className="text-sm font-semibold text-[#344031] dark:text-[#dfe8d8]">
                                                {record.exerciseName}
                                            </p>

                                            <p className="mt-1 text-xs text-[#798574] dark:text-[#a4b09d]">
                                                {record.weightKg} kg × {record.reps} reps
                                            </p>
                                        </div>

                                        <div className="flex items-center justify-between gap-5 sm:justify-end">
                                            <div className="sm:text-right">
                                                <p className="text-sm font-semibold text-[#597b36] dark:text-[#c5e65b]">
                                                    {record.estimatedOneRepMaxKg.toFixed(2)} kg
                                                </p>

                                                <p className="mt-1 text-[10px] text-[#92998d] dark:text-[#859184]">
                                                    Estimated 1RM
                                                </p>
                                            </div>

                                            <time
                                                dateTime={record.measuredAt.toISOString()}
                                                className="text-[10px] text-[#92998d] dark:text-[#859184]"
                                            >
                                                {dateFormatter.format(record.measuredAt)}
                                            </time>
                                        </div>
                                    </div>
                                ))}

                            </div>
                        ) : (
                            <EmptyState
                                title="Your history is empty"
                                description="Your measurements will appear here after you record them."
                                href="/strength-baseline"
                                linkText="Create first record"
                            />
                        )}
                    </section>

                </>
            ) : (
                <EmptyState
                    title="Athlete profile not found"
                    description="Complete your athlete profile to start using your dashboard."
                    href="/profile"
                    linkText="Complete profile"
                />
            )}

            <section className="overflow-hidden rounded-2xl border border-[#dedfd5] bg-[#f3f4ec] dark:border-white/10 dark:bg-[#1d261e]">
                <div className="grid gap-6 p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8">

                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#82964d] dark:text-[#c5e65b]">
                            Next step
                        </p>

                        <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#263125] dark:text-[#edf2e8]">
                            Your training plan.
                        </h2>

                        <p className="mt-2 max-w-md text-xs leading-6 text-[#798574] dark:text-[#a4b09d]">
                            Your personalized training program will be
                            generated using your profile and strength data.
                        </p>
                    </div>

                    {athleteProfile &&
                    athleteProfile.trainingStyle === "powerlifting" &&
                    athleteProfile.primaryGoal === "strength" &&
                    athleteProfile.sessionsPerWeek === 3 ? (
                        <GenerateProgramButton />
                    ) : (
                        <div className="max-w-xs">
                            <p className="text-xs leading-6 text-[#92998d] dark:text-[#859184]">
                                The current training template requires:
                                powerlifting, strength goal and 3 sessions per week.
                            </p>

                            <Link
                                href="/profile"
                                className="mt-3 inline-flex text-xs font-semibold text-[#718b40] dark:text-[#c5e65b]"
                            >
                                Update athlete profile →
                            </Link>
                        </div>
                    )}

                </div>
            </section>

            <footer className="mt-8 flex items-center justify-between gap-4 text-[10px] uppercase tracking-widest text-[#a0a697] dark:text-[#748172]">
                <span>Ironlogic / Athlete workspace</span>
                <span>Data-driven training</span>
            </footer>

        </main>
    )
}
