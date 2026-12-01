import { Suspense } from 'react'

import {
    Dashboard,
    DashboardFallback
} from '@/widgets/dashboard'

export default function DashboardPage(){
    return(
        <Suspense fallback={<DashboardFallback />}>
            <Dashboard />
        </Suspense>
    )
}