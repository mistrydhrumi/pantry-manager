import { useMemo } from 'react'
import { Card, CardContent } from '@/components/ui/card'

export default function StockSummary({ items }) {
    const stats = useMemo(() => ({
        total: items.length,
        inStock: items.filter((i) => i.quantity > 0).length,
        outOfStock: items.filter((i) => i.quantity === 0).length,
    }), [items])

    const cards = [
        { label: 'Total Items', value: stats.total },
        { label: 'In Stock', value: stats.inStock },
        { label: 'Out of Stock', value: stats.outOfStock },
    ]

    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {cards.map((c) => (
                <Card key={c.label}>
                    <CardContent className="p-4">
                        <p className="text-sm text-muted-foreground">{c.label}</p>
                        <p className="text-2xl font-bold">{c.value}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}