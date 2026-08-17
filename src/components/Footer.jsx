export default function Footer() {
    return (
        <footer className="border-t mt-12">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 text-sm text-muted-foreground flex flex-col sm:flex-row items-center justify-between gap-2">
                <span>© {new Date().getFullYear()} PantryPal — keep your kitchen in check.</span>
                <span>Built with React, Supabase & shadcn/ui</span>
            </div>
        </footer>
    )
}