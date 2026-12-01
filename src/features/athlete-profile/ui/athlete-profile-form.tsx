'use client'

import { useActionState } from 'react'

import { saveAthleteProfile } from '../api/save-athlete-profile'
import type { SaveAthleteProfileState } from '../model/types'

const initialState: SaveAthleteProfileState={
    success: false
}

interface NumberFieldProps{
    id: string
    name: string
    label: string
    placeholder: string
    unit: string
    min: string
    max: string
    step: string
    error?: string|undefined
    hint?: string
}

function NumberField({
    id,
    name,
    label,
    placeholder,
    unit,
    min,
    max,
    step,
    error,
    hint
}: NumberFieldProps){
    const errorId=`${id}-error`
    const hintId=`${id}-hint`

    return(
        <div className="form-field">
            <label htmlFor={id} className="form-label">
                <span>{label}</span>
            </label>
            <div className="form-input-wrap">
                <input
                    id={id}
                    name={name}
                    type="number"
                    min={min}
                    max={max}
                    step={step}
                    placeholder={placeholder}
                    required
                    aria-invalid={Boolean(error)}
                    aria-describedby={[error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined}
                    className="form-input"
                />
                <span className="form-input__unit">{unit}</span>
            </div>
            {error && <p id={errorId} className="form-error">{error}</p>}
            {hint && <p id={hintId} className="form-hint">{hint}</p>}
        </div>
    )
}

export function AthleteProfileForm(){
    const [state, formAction, isPending]=useActionState(saveAthleteProfile, initialState)

    return(
        <main className="profile-page">
            <div className="profile-layout">
                <section className="profile-intro" aria-labelledby="profile-page-title">
                    <p className="eyebrow">Athlete data / 02 — establish your baseline</p>
                    <h1 id="profile-page-title" className="profile-intro__title">
                        Your body.
                        <br />
                        <span>Your starting point.</span>
                    </h1>
                    <p className="profile-intro__description">
                        A few details help us put your training history into context.
                        Nothing here is set in stone — your profile can evolve as you do.
                    </p>

                    <div className="profile-context">
                        <span className="profile-context__label">Selected discipline</span>
                        <div className="profile-context__value">
                            <span className="profile-context__symbol" aria-hidden="true">↗</span>
                            <span>Powerlifting</span>
                        </div>
                        <p className="profile-context__meta">Squat / Bench / Deadlift</p>
                    </div>

                    <div className="profile-progress" aria-label="Onboarding step 2 of 3">
                        <span className="profile-progress__segment profile-progress__segment--active" />
                        <span className="profile-progress__segment profile-progress__segment--active" />
                        <span className="profile-progress__segment" />
                        <span className="profile-progress__text">02 / 03 · Profile</span>
                    </div>
                </section>

                <section className="profile-form-panel" aria-labelledby="profile-form-title">
                    <div className="profile-form__header">
                        <div>
                            <span className="profile-form__section-index">Your details / A</span>
                            <h2 id="profile-form-title" className="profile-form__heading">Athlete profile</h2>
                            <p className="profile-form__subheading">Personal metrics and training rhythm.</p>
                        </div>
                        <span className="profile-form__unit-note">METRIC UNITS</span>
                    </div>

                    <form action={formAction} className="profile-form__body">
                        <div className="form-grid">
                            <NumberField
                                id="bodyWeightKg"
                                name="bodyWeightKg"
                                label="Body weight"
                                placeholder="73.5"
                                unit="KG"
                                min="0.01"
                                max="500"
                                step="0.01"
                                error={state.errors?.bodyWeightKg?.[0]}
                            />
                            <NumberField
                                id="heightCm"
                                name="heightCm"
                                label="Height"
                                placeholder="173"
                                unit="CM"
                                min="1"
                                max="300"
                                step="1"
                                error={state.errors?.heightCm?.[0]}
                            />
                            <NumberField
                                id="trainingExperienceMonths"
                                name="trainingExperienceMonths"
                                label="Training experience"
                                placeholder="36"
                                unit="MONTHS"
                                min="0"
                                max="1200"
                                step="1"
                                error={state.errors?.trainingExperienceMonths?.[0]}
                                hint="Total time spent training, not just time in a gym."
                            />
                            <NumberField
                                id="sessionsPerWeek"
                                name="sessionsPerWeek"
                                label="Sessions per week"
                                placeholder="4"
                                unit="SESSIONS"
                                min="1"
                                max="7"
                                step="1"
                                error={state.errors?.sessionsPerWeek?.[0]}
                            />
                        </div>

                        <div className="goal-section">
                            <h3 className="goal-section__heading">What are you training for?</h3>
                            <p className="goal-section__description">
                                Choose the outcome that should guide your programming.
                            </p>

                            <div className="goal-grid">
                                <label className="goal-option">
                                    <input
                                        type="radio"
                                        name="primaryGoal"
                                        value="strength"
                                        defaultChecked
                                        className="goal-option__input"
                                    />
                                    <span className="goal-option__surface">
                                        <span className="goal-option__top">
                                            <span className="goal-option__title">Build strength</span>
                                            <span className="goal-option__indicator" aria-hidden="true" />
                                        </span>
                                        <span className="goal-option__description">
                                            Improve your numbers across the main lifts.
                                        </span>
                                    </span>
                                </label>

                                <label className="goal-option">
                                    <input
                                        type="radio"
                                        name="primaryGoal"
                                        value="competition_prep"
                                        className="goal-option__input"
                                    />
                                    <span className="goal-option__surface">
                                        <span className="goal-option__top">
                                            <span className="goal-option__title">Competition prep</span>
                                            <span className="goal-option__indicator" aria-hidden="true" />
                                        </span>
                                        <span className="goal-option__description">
                                            Structure training around a meet and peak performance.
                                        </span>
                                    </span>
                                </label>
                            </div>
                            {state.errors?.primaryGoal?.[0] && (
                                <p className="form-error">{state.errors.primaryGoal[0]}</p>
                            )}
                        </div>

                        <div className="profile-form__actions">
                            <button type="submit" disabled={isPending} className="primary-button">
                                <span>{isPending ? 'Saving your profile…' : 'Save profile & continue'}</span>
                                <span className="primary-button__arrow" aria-hidden="true">↗</span>
                            </button>
                        </div>

                        {state.message && (
                            <p
                                role={state.success ? 'status' : 'alert'}
                                className={`form-status ${state.success ? 'form-status--success' : 'form-status--error'}`}
                            >
                                {state.message}
                            </p>
                        )}

                        <p className="profile-form__privacy">
                            Your details are used to contextualize training recommendations and progression.
                        </p>
                    </form>
                </section>
            </div>
        </main>
    )
}
