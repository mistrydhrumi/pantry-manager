import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import Logo from './Logo'

export default function Header() {
    const { user, signOut } = useAuth()

    return (
        <header className="border-b bg-card/80 backdrop-blur sticky top-0 z-10">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
                <Logo />
                {user && (
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-muted-foreground hidden sm:inline">
                            {user.email}
                        </span>
                        <Button variant="outline" size="sm" onClick={signOut}>
                            Logout
                        </Button>
                    </div>
                )}
            </div>
        </header>
    )
}