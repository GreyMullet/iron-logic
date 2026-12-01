interface DashboardMetricProps{
    label: string
    value: string
}

export function DashboardMetric({
    label,
    value
}: DashboardMetricProps){
    return(
        <div className="rounded-xl border border-[#dedfd5] bg-[#fafaf5] p-5 dark:border-white/10 dark:bg-[#171e19]">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#92998d] dark:text-[#859184]">
                {label}
            </p>

            <p className="mt-3 text-2xl font-semibold tracking-tight text-[#273628] dark:text-[#edf2e8]">
                {value}
            </p>
        </div>
    )
}
