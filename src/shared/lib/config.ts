export type ProgramStyle=
    | 'powerlifting'
    | 'bodybuilding'
    | 'hybrid'

interface ProgramType{
    type: ProgramStyle
    title: string
    description: string
    available: boolean
}

export const programTypes: ProgramType[]=[
    {
        type: 'powerlifting',
        title: 'Powerlifting',
        description:
            'Build maximum strength through squat, bench press and deadlift. Track your progress and optimize every training session.',
        available: true
    },
    {
        type: 'bodybuilding',
        title: 'Bodybuilding',
        description:
            'Focus on muscle hypertrophy, training volume and progressive overload. Build muscle with structured workout programs.',
        available: false
    },
    {
        type: 'hybrid',
        title: 'Hybrid Training',
        description:
            'Combine strength development, endurance and conditioning. Build a balanced and versatile athletic performance.',
        available: false
    }
]