'use client'

const THEME_STORAGE_KEY='ironlogic-theme'

export function ThemeToggle(){
    function toggleTheme(){
        const root=document.documentElement

        const nextTheme=root.classList.contains('dark')
            ? 'light'
            : 'dark'

        root.classList.toggle('dark', nextTheme==='dark')
        root.dataset.theme=nextTheme

        try{
            window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme)
        } catch{}
    }

    return(
        <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            title="Toggle color theme"
        >
            <span
                className="theme-toggle__icon theme-toggle__icon--sun"
                aria-hidden="true"
            >
                <svg viewBox="0 0 24 24" fill="none">
                    <circle
                        cx="12"
                        cy="12"
                        r="3.6"
                        stroke="currentColor"
                        strokeWidth="1.6"
                    />
                    <path
                        d="M12 2.5v2.2M12 19.3v2.2M21.5 12h-2.2M4.7 12H2.5m16.22-6.72-1.56 1.56M6.84 17.16l-1.56 1.56m13.44 0-1.56-1.56M6.84 6.84 5.28 5.28"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                    />
                </svg>
            </span>

            <span
                className="theme-toggle__icon theme-toggle__icon--moon"
                aria-hidden="true"
            >
                <svg viewBox="0 0 24 24" fill="none">
                    <path
                        d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </span>

            <span className="theme-toggle__label theme-toggle__label--dark">
                Dark mode
            </span>

            <span className="theme-toggle__label theme-toggle__label--light">
                Light mode
            </span>
        </button>
    )
}