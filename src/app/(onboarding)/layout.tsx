import type { ReactNode } from 'react'

import { OnboardingFooter } from '@/widgets/onboarding-footer'
import { OnboardingHeader } from '@/widgets/onboarding-header'

interface OnboardingLayoutProps{
    children: ReactNode
}

export default function OnboardingLayout({
    children
}: OnboardingLayoutProps){
    return(
        <div className="app-shell">
            <div className="site-container">
                <OnboardingHeader />

                <div className="onboarding-content">
                    {children}
                </div>

                <OnboardingFooter />
            </div>
        </div>
    )
}