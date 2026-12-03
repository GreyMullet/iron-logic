
import { Suspense } from 'react'
import { notFound } from 'next/navigation'

import {
    getTrainingProgramData,
    TrainingProgramView
} from '@/widgets/training-program'

interface TrainingProgramPageProps{
    params: Promise<{
        programId: string
    }>
}

export default function TrainingProgramPage({
    params
}: TrainingProgramPageProps){
    return (
        <Suspense
            fallback={
                <div>
                    Загрузка тренировочной программы...
                </div>
            }
        >
            <TrainingProgramContent params={params} />
        </Suspense>
    )
}

async function TrainingProgramContent({
    params
}: TrainingProgramPageProps){
    const { programId }=await params

    const program=await getTrainingProgramData(programId)

    if (!program){
        notFound()
    }

    return(
        <TrainingProgramView program={program} />
    )
}
