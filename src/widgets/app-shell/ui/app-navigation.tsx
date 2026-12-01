"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navigationItems=[
    {
        href: '/dashboard',
        label: 'Overview',
        number: '01'
    },
    {
        href: '/profile',
        label: 'Athlete profile',
        number: '02'
    },
    {
        href: '/strength-baseline',
        label: 'Strength baseline',
        number: '03'
    }
]

export function AppNavigation(){
    const pathname=usePathname()

    return(
        <nav
            className="border-b border-[#d9ddd0] py-3 dark:border-white/10"
            aria-label="Main navigation"
        >
            <div className="flex items-center gap-2 overflow-x-auto">

                {navigationItems.map(item=>{
                    const isActive=pathname===item.href ||
                        pathname.startsWith(`${item.href}/`)

                    return(
                        <Link
                            key={item.href}
                            href={item.href}
                            aria-current={isActive ? 'page' : undefined}
                            className={`
                                group inline-flex min-h-[44px] shrink-0
                                items-center gap-3 rounded-lg border px-4
                                transition-all duration-200
                                ${
                                    isActive
                                        ? `
                                            border-[#cbd6b8]
                                            bg-[#edf2e4]
                                            text-[#526b2b]
                                            dark:border-[#718b40]/40
                                            dark:bg-[#263321]
                                            dark:text-[#c5e65b]
                                        `
                                        : `
                                            border-transparent
                                            text-[#747d70]
                                            hover:border-[#d9ddd0]
                                            hover:bg-[#fafaf5]
                                            hover:text-[#344031]
                                            dark:text-[#9ca99a]
                                            dark:hover:border-white/10
                                            dark:hover:bg-[#202820]
                                            dark:hover:text-[#edf2e8]
                                        `
                                }
                            `}
                        >
                            <span
                                className={`
                                    font-mono text-[9px] font-semibold
                                    ${
                                        isActive
                                            ? 'text-[#82964d] dark:text-[#c5e65b]'
                                            : 'text-[#a0a697] dark:text-[#748172]'
                                    }
                                `}
                            >
                                {item.number}
                            </span>

                            <span className="text-xs font-semibold">
                                {item.label}
                            </span>

                            {isActive && (
                                <span
                                    className="ml-1 h-1.5 w-1.5 rounded-full bg-[#82964d] dark:bg-[#c5e65b]"
                                    aria-hidden="true"
                                />
                            )}
                        </Link>
                    )
                })}

            </div>
        </nav>
    )
}
