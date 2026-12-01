export function DashboardFallback(){
    return(
        <main className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
            <div className="animate-pulse space-y-8">

                <div className="space-y-4">
                    <div className="h-3 w-40 rounded bg-[#dfe2d7] dark:bg-[#303a30]" />

                    <div className="h-12 w-3/4 rounded bg-[#dfe2d7] dark:bg-[#303a30]" />

                    <div className="h-5 w-1/2 rounded bg-[#dfe2d7] dark:bg-[#303a30]" />
                </div>

                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {Array.from({ length: 4 }).map((_, index)=>(
                        <div
                            key={index}
                            className="h-28 rounded-xl bg-[#dfe2d7] dark:bg-[#303a30]"
                        />
                    ))}
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 3 }).map((_, index)=>(
                        <div
                            key={index}
                            className="h-48 rounded-2xl bg-[#dfe2d7] dark:bg-[#303a30]"
                        />
                    ))}
                </div>

                <div className="h-64 rounded-2xl bg-[#dfe2d7] dark:bg-[#303a30]" />

            </div>

            <span className="sr-only" role="status">
                Loading dashboard...
            </span>
        </main>
    )
}
