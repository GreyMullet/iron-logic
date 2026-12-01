"use client"

import { useActionState, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'

import { createExerciseBaseline } from '../api/create-exercise-baseline'
import type { CreateExerciseBaselineState } from '../model/types'

interface StrengthBaselineFormProps{
    exercises: {
        id: string
        name: string
    }[],
    history: {
        id: string
        exerciseId: string
        exerciseName: string
        weightKg: number
        reps: number
        estimatedOneRepMaxKg: number
        formula: 'epley'|'brzycki'
        measuredAt: Date
        notes: string|null
    }[]
}

const initialState: CreateExerciseBaselineState={
    success: false
}

const inputClass=`
    w-full min-h-[52px] rounded-xl border border-[#d9ddd0]
    bg-white px-4 py-3 text-sm text-[#20291f]
    outline-none transition-all duration-200
    placeholder:text-[#a0a69a]
    hover:border-[#aab49b]
    focus:border-[#718b40] focus:ring-4 focus:ring-[#9dbb64]/15
    dark:border-white/10 dark:bg-[#202820]
    dark:text-[#edf2e8] dark:placeholder:text-[#788477]
    dark:hover:border-white/20
    dark:focus:border-[#c5e65b]
`

const labelClass=`
    block text-[11px] font-bold uppercase
    tracking-[0.13em] text-[#626c5d]
    dark:text-[#a4ae9e]
`

const dateFormatter=new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short'
})

export function StrengthBaselineForm({
    exercises,
    history
}: StrengthBaselineFormProps){
    const router=useRouter()

    const [selectedExerciseId, setSelectedExerciseId]=useState('')

    const [state, formAction, isPending]=useActionState(
        createExerciseBaseline,
        initialState
    )

    const selectedHistory=history.filter(
        record=>record.exerciseId===selectedExerciseId
    )

    const selectedExercise=exercises.find(
        exercise=>exercise.id===selectedExerciseId
    )

    useEffect(()=>{
        if (state.success){
            router.refresh()
        }
    }, [state, router])

    return (
        <main className="mx-auto w-full max-w-4xl px-5 py-12 sm:px-8 sm:py-16">

            <header className="mb-10">
                <div className="mb-6 flex items-center gap-3">
                    <span className="h-px w-8 bg-[#a5bd5b] dark:bg-[#c5e65b]" />

                    <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#68745d] dark:text-[#aab69d]">
                        Performance data / 03
                    </span>
                </div>

                <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
                    <div>
                        <h1 className="max-w-xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-[#20291f] sm:text-5xl dark:text-[#edf2e8]">
                            Establish your
                            <br />
                            <span className="text-[#82964d] dark:text-[#c5e65b]">
                                strength baseline.
                            </span>
                        </h1>

                        <p className="mt-5 max-w-md text-sm leading-7 text-[#747d70] dark:text-[#9ca99a]">
                            Record your current performance in the main lifts.
                            We will use these measurements to build your
                            personalized training progression.
                        </p>
                    </div>

                    <div className="hidden border-l border-[#d9ddd0] pl-5 pb-1 sm:block dark:border-white/10">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-[#8b9483] dark:text-[#859184]">
                            Training system
                        </p>

                        <p className="mt-2 text-sm font-semibold text-[#354332] dark:text-[#dce6d5]">
                            Powerlifting
                        </p>

                        <p className="mt-1 text-[10px] text-[#92998d] dark:text-[#859184]">
                            1RM estimation
                        </p>
                    </div>
                </div>
            </header>

            <form
                action={formAction}
                className="overflow-hidden rounded-2xl border border-[#dedfd5] bg-[#fafaf5] dark:border-white/10 dark:bg-[#171e19]"
            >

                <div className="flex items-center justify-between border-b border-[#e4e5dc] px-6 py-5 sm:px-8 dark:border-white/10">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#82964d] dark:text-[#c5e65b]">
                            Measurement entry
                        </p>

                        <h2 className="mt-1 text-lg font-semibold tracking-tight text-[#263125] dark:text-[#edf2e8]">
                            New strength record
                        </h2>
                    </div>

                    <span className="font-mono text-xs text-[#9ba293] dark:text-[#758173]">
                        01 — 01
                    </span>
                </div>

                <div className="space-y-9 p-6 sm:p-8">

                    <section>
                        <div className="mb-5">
                            <span className="font-mono text-xs text-[#9baa83] dark:text-[#879c66]">
                                01
                            </span>

                            <h3 className="mt-1 text-sm font-semibold text-[#344031] dark:text-[#dfe8d8]">
                                Select exercise
                            </h3>
                        </div>

                        <label htmlFor="exerciseId" className={labelClass}>
                            Exercise
                        </label>

                        <select
                            id="exerciseId"
                            name="exerciseId"
                            required
                            value={selectedExerciseId}
                            onChange={event=>setSelectedExerciseId(event.target.value)}
                            disabled={exercises.length===0}
                            className={`${inputClass} mt-2 appearance-none`}
                        >
                            <option value="" disabled>
                                {exercises.length
                                    ? 'Choose an exercise'
                                    : 'No active exercises available'
                                }
                            </option>

                            {exercises.map((exercise)=>(
                                <option
                                    key={exercise.id}
                                    value={exercise.id}
                                >
                                    {exercise.name}
                                </option>
                            ))}
                        </select>

                        {state.errors?.exerciseId?.[0] && (
                            <p className="mt-2 text-xs text-red-500">
                                {state.errors.exerciseId[0]}
                            </p>
                        )}

                        {exercises.length===0 && (
                            <p className="mt-2 text-xs text-[#92998d] dark:text-[#859184]">
                                Exercises need to be added to the database first.
                            </p>
                        )}
                    </section>

                    <section className="border-t border-[#e4e5dc] pt-8 dark:border-white/10">
                        <div className="mb-5">
                            <span className="font-mono text-xs text-[#9baa83] dark:text-[#879c66]">
                                02
                            </span>

                            <h3 className="mt-1 text-sm font-semibold text-[#344031] dark:text-[#dfe8d8]">
                                Performance data
                            </h3>

                            <p className="mt-1 text-xs text-[#92998d] dark:text-[#859184]">
                                Enter the weight and repetitions from one working set.
                            </p>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2">

                            <div>
                                <label htmlFor="weightKg" className={labelClass}>
                                    Weight lifted
                                </label>

                                <div className="relative mt-2">
                                    <input
                                        id="weightKg"
                                        name="weightKg"
                                        type="number"
                                        min="0.01"
                                        max="9999.99"
                                        step="0.01"
                                        placeholder="120.00"
                                        required
                                        className={inputClass}
                                    />

                                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#92998d] dark:text-[#859184]">
                                        KG
                                    </span>
                                </div>

                                {state.errors?.weightKg?.[0] && (
                                    <p className="mt-2 text-xs text-red-500">
                                        {state.errors.weightKg[0]}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="reps" className={labelClass}>
                                    Repetitions
                                </label>

                                <div className="relative mt-2">
                                    <input
                                        id="reps"
                                        name="reps"
                                        type="number"
                                        min="2"
                                        max="10"
                                        step="1"
                                        placeholder="5"
                                        required
                                        className={inputClass}
                                    />

                                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#92998d] dark:text-[#859184]">
                                        REPS
                                    </span>
                                </div>

                                {state.errors?.reps?.[0] && (
                                    <p className="mt-2 text-xs text-red-500">
                                        {state.errors.reps[0]}
                                    </p>
                                )}
                            </div>

                        </div>
                    </section>

                    <section className="border-t border-[#e4e5dc] pt-8 dark:border-white/10">
                        <div className="mb-5">
                            <span className="font-mono text-xs text-[#9baa83] dark:text-[#879c66]">
                                03
                            </span>

                            <h3 className="mt-1 text-sm font-semibold text-[#344031] dark:text-[#dfe8d8]">
                                Calculation method
                            </h3>

                            <p className="mt-1 text-xs text-[#92998d] dark:text-[#859184]">
                                Choose the formula used to estimate your one-rep max.
                            </p>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">

                            <label className="group relative cursor-pointer">
                                <input
                                    type="radio"
                                    name="formula"
                                    value="epley"
                                    defaultChecked
                                    className="peer sr-only"
                                />

                                <div className="h-full rounded-xl border border-[#dfe2d7] bg-white p-4 transition-all group-hover:border-[#aab995] peer-checked:border-[#879e52] peer-checked:bg-[#f1f5e8] peer-focus-visible:ring-2 peer-focus-visible:ring-[#9dbb64]/40 dark:border-white/10 dark:bg-[#202820] dark:group-hover:border-white/20 dark:peer-checked:border-[#c5e65b]/60 dark:peer-checked:bg-[#283321]">

                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-bold text-[#2c382a] dark:text-[#edf2e8]">
                                            Epley
                                        </span>

                                        <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#aeb7a2] peer-checked:border-[#82964d] dark:border-[#71816c] dark:peer-checked:border-[#c5e65b]">
                                            <span className="h-2 w-2 rounded-full bg-[#82964d] opacity-0 group-has-[:checked]:opacity-100 dark:bg-[#c5e65b]" />
                                        </span>
                                    </div>

                                    <p className="mt-2 font-mono text-xs text-[#798574] dark:text-[#a4b09d]">
                                        W × (1 + R / 30)
                                    </p>

                                    <p className="mt-3 text-[11px] leading-5 text-[#92998d] dark:text-[#859184]">
                                        A widely used estimation model for strength progression.
                                    </p>
                                </div>
                            </label>

                            <label className="group relative cursor-pointer">
                                <input
                                    type="radio"
                                    name="formula"
                                    value="brzycki"
                                    className="peer sr-only"
                                />

                                <div className="h-full rounded-xl border border-[#dfe2d7] bg-white p-4 transition-all group-hover:border-[#aab995] peer-checked:border-[#879e52] peer-checked:bg-[#f1f5e8] peer-focus-visible:ring-2 peer-focus-visible:ring-[#9dbb64]/40 dark:border-white/10 dark:bg-[#202820] dark:group-hover:border-white/20 dark:peer-checked:border-[#c5e65b]/60 dark:peer-checked:bg-[#283321]">

                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-bold text-[#2c382a] dark:text-[#edf2e8]">
                                            Brzycki
                                        </span>

                                        <span className="flex h-4 w-4 items-center justify-center rounded-full border border-[#aeb7a2] dark:border-[#71816c]">
                                            <span className="h-2 w-2 rounded-full bg-[#82964d] opacity-0 group-has-[:checked]:opacity-100 group-has-[:checked]:border-[#82964d] dark:bg-[#c5e65b]" />
                                        </span>
                                    </div>

                                    <p className="mt-2 font-mono text-xs text-[#798574] dark:text-[#a4b09d]">
                                        W × 36 / (37 − R)
                                    </p>

                                    <p className="mt-3 text-[11px] leading-5 text-[#92998d] dark:text-[#859184]">
                                        An alternative estimation model for submaximal sets.
                                    </p>
                                </div>
                            </label>

                        </div>

                        {state.errors?.formula?.[0] && (
                            <p className="mt-2 text-xs text-red-500">
                                {state.errors.formula[0]}
                            </p>
                        )}
                    </section>

                </div>

                <div className="border-t border-[#e4e5dc] bg-[#f3f4ec] p-6 sm:px-8 dark:border-white/10 dark:bg-[#1d261e]">

                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                        <div className="max-w-xs">
                            <p className="text-xs font-semibold text-[#44513e] dark:text-[#dce6d5]">
                                Measurement history
                            </p>

                            <p className="mt-1 text-[11px] leading-5 text-[#92998d] dark:text-[#859184]">
                                Your previous measurements are preserved and available below.
                            </p>
                        </div>

                        <button
                            type="submit"
                            disabled={isPending || exercises.length===0}
                            className="inline-flex min-h-[52px] items-center justify-between gap-8 rounded-xl bg-[#273628] px-6 text-sm font-semibold text-white transition-all hover:bg-[#3b5036] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#c5e65b] dark:text-[#253111] dark:hover:bg-[#d2f477]"
                        >
                            <span>
                                {isPending ? 'Saving measurement...' : 'Save measurement'}
                            </span>

                            <span aria-hidden="true" className="text-lg">
                                {isPending ? '···' : '↗'}
                            </span>
                        </button>

                    </div>

                    {state.message && (
                        <p
                            role={state.success ? 'status' : 'alert'}
                            className={`mt-5 text-xs leading-5 ${
                                state.success
                                    ? 'text-[#597b36] dark:text-[#c5e65b]'
                                    : 'text-red-500'
                            }`}
                        >
                            {state.message}
                        </p>
                    )}

                </div>
            </form>

            <section className="mt-8 overflow-hidden rounded-2xl border border-[#dedfd5] bg-[#fafaf5] dark:border-white/10 dark:bg-[#171e19]">

                <div className="flex items-center justify-between gap-4 border-b border-[#e4e5dc] px-6 py-5 sm:px-8 dark:border-white/10">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#82964d] dark:text-[#c5e65b]">
                            Performance records
                        </p>

                        <h2 className="mt-1 text-lg font-semibold tracking-tight text-[#263125] dark:text-[#edf2e8]">
                            Measurement history
                        </h2>
                    </div>

                    <span className="font-mono text-xs text-[#9ba293] dark:text-[#758173]">
                        {selectedHistory.length.toString().padStart(2, '0')} RECORDS
                    </span>
                </div>

                <div className="p-6 sm:p-8">

                    {selectedExerciseId ? (
                        <>
                            <div className="mb-5 flex items-center justify-between gap-4">
                                <div>
                                    <p className="text-xs font-semibold text-[#44513e] dark:text-[#dce6d5]">
                                        {selectedExercise?.name}
                                    </p>

                                    <p className="mt-1 text-[11px] text-[#92998d] dark:text-[#859184]">
                                        Previous measurements for this exercise.
                                    </p>
                                </div>
                            </div>

                            {selectedHistory.length>0 ? (
                                <div className="space-y-3">

                                    {selectedHistory.map((record)=>(
                                        <article
                                            key={record.id}
                                            className="rounded-xl border border-[#e1e4d9] bg-white p-4 transition-colors hover:border-[#c2cbaa] dark:border-white/10 dark:bg-[#202820] dark:hover:border-white/20"
                                        >

                                            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                                                <div>
                                                    <p className="text-sm font-semibold text-[#2c382a] dark:text-[#edf2e8]">
                                                        {record.weightKg.toFixed(2)} kg
                                                        <span className="mx-2 text-[#a0a697]">
                                                            ×
                                                        </span>
                                                        {record.reps} reps
                                                    </p>

                                                    <p className="mt-2 text-xs text-[#798574] dark:text-[#a4b09d]">
                                                        Estimated 1RM:
                                                        <span className="ml-1 font-semibold text-[#597b36] dark:text-[#c5e65b]">
                                                            {record.estimatedOneRepMaxKg.toFixed(2)} kg
                                                        </span>
                                                    </p>
                                                </div>

                                                <div className="flex flex-col gap-2 sm:items-end">
                                                    <span className="w-fit rounded-md bg-[#f1f5e8] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#718b40] dark:bg-[#303d26] dark:text-[#c5e65b]">
                                                        {record.formula}
                                                    </span>

                                                    <time
                                                        dateTime={record.measuredAt.toISOString()}
                                                        className="text-[11px] text-[#92998d] dark:text-[#859184]"
                                                    >
                                                        {dateFormatter.format(record.measuredAt)}
                                                    </time>
                                                </div>

                                            </div>

                                            {record.notes && (
                                                <p className="mt-4 border-t border-[#e8e9e1] pt-3 text-xs leading-5 text-[#798574] dark:border-white/10 dark:text-[#a4b09d]">
                                                    {record.notes}
                                                </p>
                                            )}

                                        </article>
                                    ))}

                                </div>
                            ) : (
                                <div className="rounded-xl border border-dashed border-[#d9ddd0] px-5 py-10 text-center dark:border-white/10">
                                    <p className="text-sm font-semibold text-[#44513e] dark:text-[#dce6d5]">
                                        No measurements yet
                                    </p>

                                    <p className="mt-2 text-xs text-[#92998d] dark:text-[#859184]">
                                        Your previous measurements for this exercise will appear here.
                                    </p>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="rounded-xl border border-dashed border-[#d9ddd0] px-5 py-10 text-center dark:border-white/10">
                            <p className="text-sm font-semibold text-[#44513e] dark:text-[#dce6d5]">
                                Select an exercise
                            </p>

                            <p className="mt-2 text-xs text-[#92998d] dark:text-[#859184]">
                                Choose an exercise above to view your measurement history.
                            </p>
                        </div>
                    )}

                </div>
            </section>

            <footer className="mt-6 flex items-center justify-between gap-4 text-[10px] uppercase tracking-widest text-[#a0a697] dark:text-[#748172]">
                <span>Ironlogic / Strength analytics</span>
                <span>Data-driven training</span>
            </footer>

        </main>
    )
}
