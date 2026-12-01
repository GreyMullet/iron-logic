import { exercises } from "@/shared/lib/db/schema"
import { loadEnvConfig } from "@next/env"

type NewExercise=typeof exercises.$inferInsert

async function main(exercisesData: NewExercise[]){
    loadEnvConfig(process.cwd())
    const { db }=await import("@/shared/lib/db")

    try{
        const inserted=await db.insert(exercises).values(exercisesData).onConflictDoNothing({ target: exercises.name }).returning({ id: exercises.id, name: exercises.name })
        console.log(inserted)
        return await db.select().from(exercises)
    } finally{
        await db.$client.end()
    }
}

const exercisesData: NewExercise[]=[
    {
        name: 'Жим лёжа',
        description: 'Классический жим штанги лёжа на горизонтальной скамье',
        muscleGroups: ['chest', 'triceps', 'front_deltoids'],
        equipment: ['barbell', 'bench', 'weight_plates']
    },
    {
        name: 'Приседания со штангой',
        description: 'Классические приседания со штангой на спине',
        muscleGroups: ['quadriceps', 'glutes', 'adductors'],
        equipment: ['barbell', 'squat_rack', 'weight_plates']
    },
    {
        name: 'Становая тяга',
        description: 'Классическая становая тяга с пола',
        muscleGroups: ['hamstrings', 'glutes', 'back'],
        equipment: ['barbell', 'weight_plates']
    },
    {
        name: 'Жим стоя',
        description: 'Жим штанги над головой стоя',
        muscleGroups: ['shoulders', 'triceps'],
        equipment: ['barbell', 'weight_plates']
    },
    {
        name: 'Пауза-жим',
        description: 'Жим лёжа с остановкой штанги на груди',
        muscleGroups: ['chest', 'triceps', 'front_deltoids'],
        equipment: ['barbell', 'bench', 'weight_plates']
    },
    {
        name: 'Присед с паузой',
        description: 'Приседание с остановкой в нижней точке',
        muscleGroups: ['quadriceps', 'glutes', 'adductors'],
        equipment: ['barbell', 'squat_rack', 'weight_plates']
    },
    {
        name: 'Румынская тяга',
        description: 'Тяговое упражнение с акцентом на заднюю поверхность бедра',
        muscleGroups: ['hamstrings', 'glutes', 'back'],
        equipment: ['barbell', 'weight_plates']
    },
    {
        name: 'Тяга штанги в наклоне',
        description: 'Горизонтальная тяга штанги к поясу в наклоне',
        muscleGroups: ['lats', 'rhomboids', 'biceps'],
        equipment: ['barbell', 'weight_plates']
    }
]

main(exercisesData)
    .then(console.log)
    .catch((error: unknown)=>{
        console.error(error)
    })