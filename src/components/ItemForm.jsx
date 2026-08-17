import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { itemSchema } from '@/lib/validations'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { getUnit } from '@/lib/units'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const CATEGORIES = ['Vegetables', 'Fruits', 'Dairy', 'Grains', 'Meat', 'Beverages', 'Snacks', 'Other']

export default function ItemForm({ defaultValues, onSubmit, onCancel }) {
    const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(itemSchema),
        defaultValues: defaultValues || { name: '', category: '', quantity: 0, expiration_date: '' },
    })

    const category = watch('category')

    const submit = async (data) => {
        await onSubmit(data)
    }

    return (
        <form onSubmit={handleSubmit(submit)} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="name">Item Name</Label>
                <Input id="name" placeholder="e.g. Rice" {...register('name')} />
                {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select value={category} onValueChange={(val) => setValue('category', val, { shouldValidate: true })}>
                    <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                    <SelectContent>
                        {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                </Select>
                {errors.category && <p className="text-sm text-red-500">{errors.category.message}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="quantity">
                    Quantity {category && <span className="text-muted-foreground font-normal">({getUnit(category)})</span>}
                </Label>
                <Input id="quantity" type="number" min="0" {...register('quantity')} />
                {errors.quantity && <p className="text-sm text-red-500">{errors.quantity.message}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="expiration_date">Expiration Date</Label>
                <Input id="expiration_date" type="date" {...register('expiration_date')} />
            </div>

            <div className="flex gap-2 justify-end pt-2">
                {onCancel && <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>}
                <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Saving...' : 'Save Item'}
                </Button>
            </div>
        </form>
    )
}