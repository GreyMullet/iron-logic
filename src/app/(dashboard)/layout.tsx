import { Suspense, type ReactNode } from 'react'

import{
    AppHeader,
    AppNavigation,
    AppFooter
} from '@/widgets/app-shell'

interface DashboardLayoutProps{
    children: ReactNode
}

export default function DashboardLayout({
    children
}: DashboardLayoutProps){
    return(
        <div className="app-shell">
            <div className="site-container">
                <AppHeader />

                <Suspense fallback={null}>
                    <AppNavigation />
                </Suspense>

                <div className="flex flex-1 flex-col">
                    {children}
                </div>

                <AppFooter />
            </div>
        </div>
    )
}
