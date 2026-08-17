export default function Logo({ className = '' }) {
    return (
        <div className={`flex items-center gap-2 ${className}`}>
            <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
                <path d="M10 14h20l-1.5 20a3 3 0 01-3 2.7H14.5a3 3 0 01-3-2.7L10 14z" fill="hsl(140 30% 24%)" />
                <rect x="14" y="6" width="12" height="6" rx="2" fill="hsl(38 75% 55%)" />
                <path d="M15 20h10M15 25h10M15 30h6" stroke="hsl(40 33% 97%)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="font-display text-xl font-semibold tracking-tight text-primary">
                PantryPal
            </span>
        </div>
    )
}