import Link from 'next/link'

interface EmptyStateProps{
    title: string
    description: string
    href: string
    linkText: string
}

export function EmptyState({
    title,
    description,
    href,
    linkText
}: EmptyStateProps){
    return(
        <div className="rounded-2xl border border-dashed border-[#d9ddd0] bg-[#fafaf5] px-6 py-10 text-center dark:border-white/10 dark:bg-[#171e19]">
            <p className="text-sm font-semibold text-[#44513e] dark:text-[#dce6d5]">
                {title}
            </p>

            <p className="mx-auto mt-2 max-w-sm text-xs leading-6 text-[#92998d] dark:text-[#859184]">
                {description}
            </p>

            <Link
                href={href}
                className="mt-5 inline-flex text-xs font-semibold text-[#718b40] transition-colors hover:text-[#526b2b] dark:text-[#c5e65b]"
            >
                {linkText} ↗
            </Link>
        </div>
    )
}
