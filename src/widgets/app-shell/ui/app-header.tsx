import Link from 'next/link'

import { ThemeToggle } from '@/features/theme-toggle'

export function AppHeader(){
    return(
        <header className="site-header">

            <Link
                href="/dashboard"
                className="brand-link"
                aria-label="Ironlogic dashboard"
            >
                <span className="brand-mark" aria-hidden="true" />

                <span className="brand-wordmark">
                    <span>IRON</span>
                    <span>LOGIC</span>
                </span>
            </Link>

            <div
                className="header-middle"
                aria-label="Training platform status"
            >
                <span className="header-middle__pulse" aria-hidden="true" />
                <span>Performance, considered</span>
            </div>

            <div className="header-actions">
                <ThemeToggle />
            </div>

        </header>
    )
}
