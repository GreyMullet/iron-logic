export function calculateWorkingLoad(trainingMax: number, intensity: number, weightIncrement: number){
    if (!Number.isFinite(trainingMax) || trainingMax<=0){
        throw new Error("Invalid training max")
    }

    if (!Number.isFinite(intensity) || intensity<=0 || intensity>1){
        throw new Error("Invalid intensity")
    }

    if (!Number.isFinite(weightIncrement) || weightIncrement<=0){
        throw new Error("Invalid weight increment")
    }

    const rawLoad=trainingMax*intensity
    const workingLoad=Math.floor(rawLoad/weightIncrement)*weightIncrement

    if (workingLoad<=0){
        throw new Error("Invalid working load")
    }

    return workingLoad
}   