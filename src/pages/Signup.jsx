import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { signupSchema } from '@/lib/validations'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import Logo from '@/components/Logo'

export default function Signup() {
    const { signUp } = useAuth()
    const navigate = useNavigate()
    const [serverError, setServerError] = useState('')
    const [successMsg, setSuccessMsg] = useState('')
    const [loading, setLoading] = useState(false)

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({ resolver: zodResolver(signupSchema) })

    const onSubmit = async (formData) => {
        setServerError('')
        setLoading(true)
        try {
            await signUp(formData.email, formData.password)
            setSuccessMsg('Account created! Check your email to confirm, then log in.')
            setTimeout(() => navigate('/login'), 2000)
        } catch (err) {
            setServerError(err.message || 'Failed to sign up')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex items-center justify-center min-h-screen px-4 bg-secondary/40">
            <div className="w-full max-w-md space-y-6">
                <div className="flex justify-center">
                    <Logo />
                </div>

                <Card className="border-2 border-border shadow-lg">
                    <CardContent className="pt-8 pb-8 pl-8 pr-8">
                        <h1 className="font-display text-2xl font-semibold text-center mb-1">Create your account</h1>
                        <p className="text-sm text-muted-foreground text-center mb-6">
                            Start tracking your pantry today
                        </p>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="you@example.com" {...register('email')} />
                                {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input id="password" type="password" placeholder="••••••••" {...register('password')} />
                                {errors.password && <p className="text-sm text-destructive">{errors.password.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword">Confirm Password</Label>
                                <Input id="confirmPassword" type="password" placeholder="••••••••" {...register('confirmPassword')} />
                                {errors.confirmPassword && <p className="text-sm text-destructive">{errors.confirmPassword.message}</p>}
                            </div>

                            {serverError && (
                                <p className="text-sm text-destructive bg-destructive/10 rounded-md px-3 py-2">
                                    {serverError}
                                </p>
                            )}
                            {successMsg && (
                                <p className="text-sm text-primary bg-primary/10 rounded-md px-3 py-2">
                                    {successMsg}
                                </p>
                            )}

                            <Button type="submit" className="w-full" disabled={loading}>
                                {loading ? 'Creating account...' : 'Sign Up'}
                            </Button>
                        </form>

                        <p className="text-sm text-center mt-6 text-muted-foreground">
                            Already have an account?{' '}
                            <Link to="/login" className="text-primary font-medium underline underline-offset-2">
                                Login
                            </Link>
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}