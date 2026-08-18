import { useMemo } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

export default function StockSummary({ items, stockFilter, setStockFilter }) {
    const stats = useMemo(() => ({
        total: items.length,
        inStock: items.filter((i) => i.quantity > 0).length,
        outOfStock: items.filter((i) => i.quantity === 0).length,
    }), [items])

    const cards = [
        { key: 'all', label: 'Total Items', value: stats.total },
        { key: 'in', label: 'In Stock', value: stats.inStock },
        { key: 'out', label: 'Out of Stock', value: stats.outOfStock },
    ]

    return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {cards.map((c) => (
                <button
                    key={c.key}
                    type="button"
                    onClick={() => setStockFilter(stockFilter === c.key ? 'all' : c.key)}
                    className="text-left"
                >
                    <Card
                        className={cn(
                            "border-2 transition-colors cursor-pointer hover:border-primary/50",
                            stockFilter === c.key ? "border-primary bg-primary/5" : "border-border"
                        )}
                    >
                        <CardContent className="p-4">
                            <p className="text-sm text-muted-foreground">{c.label}</p>
                            <p className="text-2xl font-bold">{c.value}</p>
                        </CardContent>
                    </Card>
                </button>
            ))}
        </div>
    )
}