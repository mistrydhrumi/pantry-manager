import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { getUnit } from '@/lib/units'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import ItemForm from './ItemForm'

export default function ItemCard({ item, onUpdate, onDelete }) {
    const [editOpen, setEditOpen] = useState(false)
    const outOfStock = item.quantity === 0

    const handleEdit = async (data) => {
        await onUpdate(item.id, data)
        setEditOpen(false)
    }

    const changeQty = (delta) => {
        const newQty = Math.max(0, item.quantity + delta)
        onUpdate(item.id, { quantity: newQty })
    }

    return (
        <Card>
            <CardContent className="p-4 space-y-3">
                <div className="flex items-start justify-between">
                    <div>
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">{item.category}</p>
                    </div>
                    <Badge variant={outOfStock ? 'destructive' : 'default'}>
                        {outOfStock ? 'Out of Stock' : 'In Stock'}
                    </Badge>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline" onClick={() => changeQty(-1)}>-</Button>
                        <span className="w-14 text-center text-sm">{item.quantity} {getUnit(item.category)}</span>
                        <Button size="sm" variant="outline" onClick={() => changeQty(1)}>+</Button>
                    </div>
                    {item.expiration_date && (
                        <span className="text-xs text-muted-foreground">Exp: {item.expiration_date}</span>
                    )}
                </div>

                <div className="flex gap-2 justify-end pt-2">
                    <Dialog open={editOpen} onOpenChange={setEditOpen}>
                        <DialogTrigger asChild>
                            <Button size="sm" variant="outline">Edit</Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader><DialogTitle>Edit Item</DialogTitle></DialogHeader>
                            <ItemForm defaultValues={item} onSubmit={handleEdit} onCancel={() => setEditOpen(false)} />
                        </DialogContent>
                    </Dialog>
                    <Button size="sm" variant="destructive" onClick={() => onDelete(item.id)}>Delete</Button>
                </div>
            </CardContent>
        </Card>
    )
}