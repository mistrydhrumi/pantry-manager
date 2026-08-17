import { z } from 'zod'

export const itemSchema = z.object({
    name: z.string().min(1, 'Item name is required'),
    category: z.string().min(1, 'Category is required'),
    quantity: z.coerce.number().min(0, 'Quantity cannot be negative'),
    expiration_date: z.string().optional(),
})

export const signupSchema = z.object({
    email: z.string().min(1, 'Email is required').email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
})

export const loginSchema = z.object({
    email: z.string().min(1, 'Email is required').email('Invalid email address'),
    password: z.string().min(1, 'Password is required'),
})

