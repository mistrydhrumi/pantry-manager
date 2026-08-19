import { useState, useMemo } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useItems } from '@/hooks/useItems'
import { useDebounce } from '@/hooks/useDebounce'
import ItemForm from '@/components/ItemForm'
import ItemCard from '@/components/ItemCard'
import StockSummary from '@/components/StockSummary'
import SearchFilterBar from '@/components/SearchFilterBar'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ImportDialog from '@/components/ImportDialog'

export default function Dashboard() {
    const { items, loading, error, addItem, updateItem, deleteItem, bulkAddItems } = useItems()
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('All')
    const [addOpen, setAddOpen] = useState(false)
    const debouncedSearch = useDebounce(search, 350)
    const [stockFilter, setStockFilter] = useState('all')

    const filteredItems = useMemo(() => {
        return items.filter((item) => {
            const matchesSearch = item.name.toLowerCase().includes(debouncedSearch.toLowerCase())
            const matchesCategory = category === 'All' || item.category === category
            const matchesStock =
                stockFilter === 'all' ||
                (stockFilter === 'in' && item.quantity > 0) ||
                (stockFilter === 'out' && item.quantity === 0)
            return matchesSearch && matchesCategory && matchesStock
        })
    }, [items, debouncedSearch, category, stockFilter])

    const handleAdd = async (data) => {
        await addItem(data)
        setAddOpen(false)
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-6 space-y-6">
                <div>
                    <h1 className="font-display text-3xl font-semibold">Your Pantry</h1>
                    <p className="text-muted-foreground text-sm mt-1">Track what you have, before you run out.</p>
                </div>

                <StockSummary items={items} stockFilter={stockFilter} setStockFilter={setStockFilter} />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <SearchFilterBar search={search} setSearch={setSearch} category={category} setCategory={setCategory} />
                    <div className='flex gap-2'>
                        <ImportDialog onImport={bulkAddItems} />
                        <Dialog open={addOpen} onOpenChange={setAddOpen}>
                            <DialogTrigger asChild>
                                <Button>+ Add Item</Button>
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader><DialogTitle>Add New Item</DialogTitle></DialogHeader>
                                <ItemForm onSubmit={handleAdd} onCancel={() => setAddOpen(false)} />
                            </DialogContent>
                        </Dialog>
                    </div>
                </div>

                {loading && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {[1, 2, 3].map((i) => <Skeleton key={i} className="h-40 w-full" />)}
                    </div>
                )}

                {!loading && error && (
                    <p className="text-red-500 text-center py-8">{error}</p>
                )}

                {!loading && !error && filteredItems.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground">
                        {items.length === 0
                            ? 'No items yet. Add your first pantry item!'
                            : stockFilter === 'out'
                                ? 'Nothing is out of stock right now — nice.'
                                : 'No items match your search/filter.'}
                    </div>
                )}

                {!loading && !error && filteredItems.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filteredItems.map((item) => (
                            <ItemCard key={item.id} item={item} onUpdate={updateItem} onDelete={deleteItem} />
                        ))}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    )
}