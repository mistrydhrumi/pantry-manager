import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Upload } from 'lucide-react'
import { toast } from 'sonner'

export default function ImportDialog({ onImport }) {
    const [open, setOpen] = useState(false)
    const [importing, setImporting] = useState(false)

    const handleFile = async (e) => {
        const file = e.target.files?.[0]
        if (!file) return

        setImporting(true)
        try {
            let parsed
            try {
                const text = await file.text()
                parsed = JSON.parse(text)
            } catch {
                toast.error('Invalid JSON file format')
                return
            }

            const list = Array.isArray(parsed) ? parsed : [parsed]

            // basic validation: normalize and keep only rows with a name and category
            //in this first claude do one try and catch block but antigarvity do small try and catch block as well as json has one catch block 
            const valid = list
                .map((item) => ({
                    //trim white splace and better field normalization
                    name: typeof item.name === 'string' ? item.name.trim() : item.name,
                    category: typeof item.category === 'string' ? item.category.trim() : item.category,
                    quantity: item.quantity !== undefined && !isNaN(Number(item.quantity)) ? Number(item.quantity) : 0,
                    expiration_date: item.expiration_date || item.expirationDate || null,
                }))
                .filter((item) => item.name && item.category)

            if (valid.length === 0) {
                toast.error('No valid items found in file')
                return
            }

            if (typeof onImport === 'function') {
                await onImport(valid)
                setOpen(false)
            } else {
                toast.error('Import function not available')
            }
        } catch (err) {
            console.error('Import failed:', err)
            toast.error(err?.message || 'Failed to import items')
        } finally {
            setImporting(false)
            if (e.target) {
                e.target.value = ''
            }
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant="outline" className="gap-2">
                    <Upload className="h-4 w-4" />
                    Import
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader><DialogTitle>Import Items from JSON</DialogTitle></DialogHeader>
                <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                        Upload a JSON file exported from your Supabase table (or any array of items
                        with <code className="text-xs bg-muted px-1 py-0.5 rounded">name</code>,{' '}
                        <code className="text-xs bg-muted px-1 py-0.5 rounded">category</code>,{' '}
                        <code className="text-xs bg-muted px-1 py-0.5 rounded">quantity</code>, and{' '}
                        <code className="text-xs bg-muted px-1 py-0.5 rounded">expiration_date</code>).
                    </p>
                    <input
                        type="file"
                        accept=".json,application/json"
                        onChange={handleFile}
                        disabled={importing}
                        className="block w-full text-sm border rounded-md p-2 border-border"
                    />
                    {importing && <p className="text-sm text-muted-foreground">Importing...</p>}
                </div>
            </DialogContent>
        </Dialog>
    )
}