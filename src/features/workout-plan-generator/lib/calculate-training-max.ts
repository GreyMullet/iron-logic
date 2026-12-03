export function calculateTrainingMax(oneRepMax: number, coef: number=0.9){
    if (!Number.isFinite(oneRepMax) || oneRepMax<=0){
        throw new Error("Invalid one rep")
    }

    if (!Number.isFinite(coef) || coef<=0 || coef>1){
        throw new Error("Invalid coef")
    }

    return oneRepMax*coef
}