
import { getDashboardData } from '../api/get-dashboard-data'

import { DashboardView } from './dashboard-view'

export async function Dashboard(){
    const {
        athleteProfile,
        baselineHistory
    }=await getDashboardData()

    const latestBaselines=new Map<
        string,
        (typeof baselineHistory)[number]
    >()

    baselineHistory.forEach(record=>{
        if (!latestBaselines.has(record.exerciseId)){
            latestBaselines.set(record.exerciseId, record)
        }
    })

    const strengthOverview=Array.from(latestBaselines.values())
    const recentMeasurements=baselineHistory.slice(0, 5)

    return(
        <DashboardView
            athleteProfile={athleteProfile}
            strengthOverview={strengthOverview}
            recentMeasurements={recentMeasurements}
        />
    )
}
