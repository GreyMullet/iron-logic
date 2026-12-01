import { athleteProfiles } from '@/shared/lib/db/schema'

export type AthleteProfileFormValues=Omit<
    typeof athleteProfiles.$inferInsert,
    'userId'|'trainingStyle'|'createdAt'
>

export interface SaveAthleteProfileState{
    success: boolean
    message?: string
    errors?: Partial<
        Record<keyof AthleteProfileFormValues, string[]>
    >
}