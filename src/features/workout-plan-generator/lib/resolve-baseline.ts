import type { Exercise } from "@/entities/exercise"
import type { ExerciseBaseline } from "@/entities/athlete-profile/model/types"

type OneRepMaxBaseline=Extract<
    ExerciseBaseline,
    { type: "one_rep_max" }
>

export type BaselineRecord=Pick<
    OneRepMaxBaseline,
    "exerciseId"|"measuredAt"|"estimatedOneRepMaxKg"
>

interface ResolveBaselineParams{
    selectedExercise: Exercise
    exercises: Exercise[]
    baselines: BaselineRecord[]
}

function findLatestBaseline(
    baselines: BaselineRecord[],
    exerciseIds: string[]
): BaselineRecord|undefined{
    const ids=new Set(exerciseIds)

    return baselines
        .filter(baseline=>
            ids.has(baseline.exerciseId) &&
            Number.isFinite(baseline.estimatedOneRepMaxKg) &&
            baseline.estimatedOneRepMaxKg>0
        )
        .sort(
            (a, b)=>
                b.measuredAt.getTime()-a.measuredAt.getTime()
        )[0]
}

export function resolveBaseline({
    selectedExercise,
    exercises,
    baselines
}: ResolveBaselineParams): BaselineRecord{

    const directBaseline=findLatestBaseline(
        baselines,
        [selectedExercise.id]
    )

    if (directBaseline){
        return directBaseline
    }

    if (selectedExercise.exerciseRole==="variation"){
        const mainLiftIds=exercises
            .filter(exercise=>
                exercise.isActive &&
                exercise.exerciseRole==="main_lift" &&
                exercise.movementPattern===selectedExercise.movementPattern
            )
            .map(exercise=>exercise.id)

        const fallbackBaseline=findLatestBaseline(
            baselines,
            mainLiftIds
        )

        if (fallbackBaseline){
            return fallbackBaseline
        }
    }

    throw new Error(
        `No valid baseline found for exercise "${selectedExercise.name}"`
    )
}
