import { FormulaType } from ".."

interface CalculateOneRepMaxParams{
    weightKg: number
    reps: number
    formula: FormulaType
}

export function calculateOneRepMax({ weightKg, reps, formula }: CalculateOneRepMaxParams): number{
    if (!Number.isFinite(weightKg) || !Number.isFinite(reps)){
        throw new Error("Values must be finite numbers")
    }

    if (weightKg<=0){
        throw new Error("Weight must be more than 0")
    }

    if (!Number.isInteger(reps) || reps<2 || reps>10){
        throw new Error('Reps must be an integer between 2 and 10')
    }

    switch (formula){
        case "brzycki":
            return Number(((weightKg*36)/(37-reps)).toFixed(2))
        case "epley":
            return Number((weightKg*(1+reps/30)).toFixed(2))
        default:
            throw new Error('Unsupported formula')
    }
}