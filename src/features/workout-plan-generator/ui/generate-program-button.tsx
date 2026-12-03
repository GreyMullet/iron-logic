"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { generateTrainingProgram } from "../api/generate-training-program"

type Feedback=
    |{
        type: "success"|"error"
        message: string
    }
    |null

export function GenerateProgramButton(){
    const router=useRouter()

    const [isLoading, setIsLoading]=useState(false)
    const [feedback, setFeedback]=useState<Feedback>(null)

    async function handleGenerate(){
        setIsLoading(true)
        setFeedback(null)

        try{
            const result=await generateTrainingProgram()

            if (!result.success){
                setFeedback({
                    type: "error",
                    message: result.message
                })

                return
            }

            setFeedback({
                type: "success",
                message:
                    `Successfully generated ${result.workoutCount} workouts.`
            })

            router.refresh()
        } catch (error: unknown){
            console.error("Generation failed:", error)

            setFeedback({
                type: "error",
                message: "Failed to generate training program."
            })
        } finally{
            setIsLoading(false)
        }
    }

    return(
        <div className="flex flex-col items-start gap-3">
            <button
                type="button"
                onClick={handleGenerate}
                disabled={isLoading}
                className="inline-flex min-h-[46px] items-center justify-center rounded-xl bg-[#273628] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#3b5036] disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#c5e65b] dark:text-[#253111] dark:hover:bg-[#d2f477]"
            >
                {isLoading
                    ? "Generating program..."
                    : "Generate program"
                }

                <span className="ml-3 text-base">
                    {isLoading ? "..." : "→"}
                </span>
            </button>

            {feedback && (
                <p
                    role={feedback.type==="error" ? "alert" : "status"}
                    className={`max-w-xs text-xs leading-5 ${
                        feedback.type === "success"
                            ? "text-green-700 dark:text-green-400"
                            : "text-red-600 dark:text-red-400"
                    }`}
                >
                    {feedback.message}
                </p>
            )}
        </div>
    )
}
