import Link from 'next/link'

import type { ProgramStyle } from '@/shared/lib/config'

interface ProgramCardProps{
    title: string
    description: string
    available: boolean
    href: string
    index: string
    variant: ProgramStyle
}

function ProgramArtwork({ variant }: { variant: ProgramStyle }){
    if (variant==='powerlifting'){
        return(
            <svg viewBox="0 0 320 112" fill="none" aria-hidden="true">
                <path className="program-card__art-line" d="M28 56H292" />
                <path className="program-card__art-line" d="M66 31V81M78 24V88M90 34V78M230 34V78M242 24V88M254 31V81" />
                <path className="program-card__art-line" d="M28 45V67M292 45V67" />
                <path className="program-card__art-line" d="M112 44H208M112 68H208" opacity=".26" />
                <circle className="program-card__art-accent" cx="160" cy="56" r="4" />
                <path className="program-card__art-line" d="M160 12V34M160 78V100" opacity=".35" />
                <path className="program-card__art-line" d="M153 18H167M153 94H167" opacity=".35" />
            </svg>
        )
    }

    if (variant==='bodybuilding'){
        return(
            <svg viewBox="0 0 320 112" fill="none" aria-hidden="true">
                <path className="program-card__art-line" d="M160 14C130 14 112 31 112 56S130 98 160 98 208 81 208 56 190 14 160 14Z" />
                <path className="program-card__art-line" d="M160 27C139 27 126 39 126 56S139 85 160 85 194 73 194 56 181 27 160 27Z" />
                <path className="program-card__art-line" d="M160 40C149 40 141 46 141 56S149 72 160 72 179 66 179 56 171 40 160 40Z" />
                <path className="program-card__art-line" d="M38 56H103M217 56H282" opacity=".35" />
                <circle className="program-card__art-accent" cx="160" cy="56" r="4" />
                <path className="program-card__art-line" d="M51 48V64M59 52V60M261 52V60M269 48V64" />
            </svg>
        )
    }

    return(
        <svg viewBox="0 0 320 112" fill="none" aria-hidden="true">
            <path className="program-card__art-line" d="M22 83H298" opacity=".3" />
            <path className="program-card__art-line" d="M22 56H298" opacity=".14" />
            <path className="program-card__art-line" d="M22 29H298" opacity=".14" />
            <path className="program-card__art-line" d="M34 70 78 70 104 39 138 39 163 75 190 75 222 26 250 26 284 51" />
            <path className="program-card__art-line" d="M34 70 78 70 104 39 138 39 163 75 190 75 222 26 250 26 284 51" strokeDasharray="3 6" opacity=".45" />
            <circle className="program-card__art-accent" cx="222" cy="26" r="4" />
            <circle cx="104" cy="39" r="3" fill="currentColor" />
            <circle cx="163" cy="75" r="3" fill="currentColor" />
        </svg>
    )
}

export function ProgramCard({
    title,
    description,
    available,
    href,
    index,
    variant
}: ProgramCardProps){
    const content=(
        <article className={`program-card ${available ? 'program-card--available' : 'program-card--unavailable'}`}>
            <div className="program-card__topline">
                <span className="program-card__index">{index} / DISCIPLINE</span>
                <span className="program-card__status">
                    <span className="program-card__status-dot" aria-hidden="true" />
                    {available ? 'Ready to configure' : 'In development'}
                </span>
            </div>

            <div className="program-card__art">
                <ProgramArtwork variant={variant} />
            </div>

            <div>
                <h2 className="program-card__title">{title}</h2>
                <p className="program-card__description">{description}</p>
            </div>

            <div className="program-card__footer">
                <span className="program-card__action">
                    {available ? 'Build this training path' : 'Not available yet'}
                </span>
                <span className="program-card__arrow" aria-hidden="true">
                    {available ? '↗' : '—'}
                </span>
            </div>
        </article>
    )

    if (!available){
        return(
            <div className="program-card-link" aria-disabled="true">
                {content}
            </div>
        )
    }

    return(
        <Link href={href} className="program-card-link">
            {content}
        </Link>
    )
}
