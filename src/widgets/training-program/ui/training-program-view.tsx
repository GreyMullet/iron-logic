import Link from "next/link"

import type { getTrainingProgramData } from "../api/get-training-program-data"

type ProgramData=NonNullable<
    Awaited<ReturnType<typeof getTrainingProgramData>>
>

interface TrainingProgramViewProps{
    program: ProgramData
}

const dateFormatter=new Intl.DateTimeFormat("en-US", {
    dateStyle: "long"
})

function formatLabel(value: string){
    return value
        .split("_")
        .map(word=>word.charAt(0).toUpperCase()+word.slice(1))
        .join(" ")
}

export function TrainingProgramView({
    program
}: TrainingProgramViewProps){

    const weeks=Array.from(
        { length: program.durationWeeks },
        (_, index)=>index+1
    )

    return(
        <main className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
            <header className="mb-12">
                <Link
                    href="/dashboard"
                    className="text-xs font-semibold text-[#718b40] hover:text-[#526b2b] dark:text-[#c5e65b]"
                >
                    ← Back to dashboard
                </Link>

                <div className="mb-6 mt-8 flex items-center gap-3">
                    <span className="h-px w-8 bg-[#a5bd5b] dark:bg-[#c5e65b]" />

                    <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#68745d] dark:text-[#aab69d]">
                        Ironlogic / Training program
                    </span>
                </div>

                <h1 className="text-4xl font-semibold tracking-tight text-[#20291f] sm:text-5xl dark:text-[#edf2e8]">
                    {program.title}
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-7 text-[#747d70] dark:text-[#9ca99a]">
                    Your training schedule generated using your
                    athlete profile and strength measurements.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">

                    <span className="rounded-lg bg-[#edf2e3] px-3 py-2 text-xs font-semibold text-[#526b2b] dark:bg-[#303d26] dark:text-[#c5e65b]">
                        {formatLabel(program.trainingStyle)}
                    </span>

                    <span className="rounded-lg bg-[#edf2e3] px-3 py-2 text-xs font-semibold text-[#526b2b] dark:bg-[#303d26] dark:text-[#c5e65b]">
                        {formatLabel(program.primaryGoal)}
                    </span>

                    <span className="rounded-lg bg-[#edf2e3] px-3 py-2 text-xs font-semibold text-[#526b2b] dark:bg-[#303d26] dark:text-[#c5e65b]">
                        {program.durationWeeks} weeks
                    </span>

                    <span className="rounded-lg bg-[#edf2e3] px-3 py-2 text-xs font-semibold text-[#526b2b] dark:bg-[#303d26] dark:text-[#c5e65b]">
                        {program.sessionsPerWeek} sessions / week
                    </span>

                </div>

                <p className="mt-5 text-xs text-[#92998d] dark:text-[#859184]">
                    Generated: {dateFormatter.format(program.generatedAt)}
                    {" · "}
                    Algorithm v{program.algorithmVersion}
                </p>

            </header>

            <div className="space-y-12">

                {weeks.map(weekNumber=>{

                    const weekPlans=program.workoutPlans.filter(
                        plan=>plan.weekNumber===weekNumber
                    )

                    return(
                        <section
                            key={weekNumber}
                            className="space-y-5"
                        >

                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#82964d] dark:text-[#c5e65b]">
                                    Training cycle
                                </p>

                                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#263125] dark:text-[#edf2e8]">
                                    Week {weekNumber}
                                </h2>
                            </div>

                            <div className="grid gap-5">

                                {weekPlans.map(plan=>(
                                    <article
                                        key={plan.id}
                                        className="overflow-hidden rounded-2xl border border-[#dedfd5] bg-[#fafaf5] dark:border-white/10 dark:bg-[#171e19]"
                                    >

                                        <div className="border-b border-[#e4e5dc] p-5 dark:border-white/10 sm:p-6">

                                            <div className="flex flex-wrap items-center justify-between gap-3">

                                                <div>
                                                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#82964d] dark:text-[#c5e65b]">
                                                        Training day {plan.dayNumber}
                                                    </p>

                                                    <h3 className="mt-1 text-lg font-semibold text-[#344031] dark:text-[#dfe8d8]">
                                                        {plan.title}
                                                    </h3>
                                                </div>

                                                <span className="rounded-lg bg-[#edf2e3] px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#526b2b] dark:bg-[#303d26] dark:text-[#c5e65b]">
                                                    {plan.exercises.length} exercises
                                                </span>

                                            </div>

                                        </div>

                                        <div className="divide-y divide-[#e4e5dc] dark:divide-white/10">

                                            {plan.exercises.map(exercise=>(

                                                <div
                                                    key={exercise.id}
                                                    className="p-5 sm:p-6"
                                                >

                                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">

                                                        <div>
                                                            <h4 className="text-sm font-semibold text-[#344031] dark:text-[#dfe8d8]">
                                                                {exercise.order}. {exercise.exerciseName}
                                                            </h4>

                                                            <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-[#82964d] dark:text-[#c5e65b]">
                                                                {formatLabel(exercise.exerciseRole)}
                                                                {" · "}
                                                                {formatLabel(exercise.movementPattern)}
                                                            </p>
                                                        </div>

                                                        <span className="w-fit rounded-md bg-[#f1f5e8] px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-[#718b40] dark:bg-[#303d26] dark:text-[#c5e65b]">
                                                            {exercise.sets.length} sets
                                                        </span>

                                                    </div>

                                                    <p className="mt-4 text-xs leading-6 text-[#798574] dark:text-[#a4b09d]">
                                                        {exercise.prescriptionReason}
                                                    </p>

                                                    <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-5">

                                                        {exercise.sets.map(set=>(

                                                            <div
                                                                key={set.id}
                                                                className="rounded-xl border border-[#e4e5dc] bg-white p-3 dark:border-white/10 dark:bg-[#202a21]"
                                                            >

                                                                <p className="text-[9px] font-bold uppercase tracking-widest text-[#92998d] dark:text-[#859184]">
                                                                    Set {set.order}
                                                                </p>

                                                                <p className="mt-2 text-lg font-semibold text-[#273628] dark:text-[#edf2e8]">
                                                                    {set.weightKg!==null
                                                                        ? `${set.weightKg} kg`
                                                                        : `RPE ${set.targetRpe ?? "—"}`
                                                                    }
                                                                </p>

                                                                <p className="mt-1 text-[10px] text-[#798574] dark:text-[#a4b09d]">
                                                                    {set.reps} reps
                                                                </p>

                                                                {set.weightKg!==null && set.targetRpe!==null && (
                                                                    <p className="mt-1 text-[10px] text-[#798574] dark:text-[#a4b09d]">
                                                                        RPE {set.targetRpe}
                                                                    </p>
                                                                )}

                                                                <p className="mt-2 text-[9px] text-[#92998d] dark:text-[#859184]">
                                                                    Rest: {set.restSeconds}s
                                                                </p>

                                                            </div>

                                                        ))}

                                                    </div>

                                                </div>
                                            ))}
                                        </div>
                                    </article>
                                ))}

                                {weekPlans.length===0 && (
                                    <p className="rounded-xl border border-dashed border-[#d9ddd0] p-6 text-sm text-[#92998d] dark:border-white/10 dark:text-[#859184]">
                                        No workouts generated for this week.
                                    </p>
                                )}
                            </div>
                        </section>
                    )
                })}
            </div>

            <footer className="mt-12 border-t border-[#dedfd5] pt-6 dark:border-white/10">
                <Link
                    href="/dashboard"
                    className="text-xs font-semibold text-[#718b40] hover:text-[#526b2b] dark:text-[#c5e65b]"
                >
                    ← Return to dashboard
                </Link>
            </footer>
        </main>
    )
}