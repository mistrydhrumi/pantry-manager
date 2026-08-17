import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

const CATEGORIES = ['All', 'Vegetables', 'Fruits', 'Dairy', 'Grains', 'Meat', 'Beverages', 'Snacks', 'Other']

export default function SearchFilterBar({ search, setSearch, category, setCategory }) {
    return (
        <div className="flex flex-col sm:flex-row gap-3">
            <Input
                placeholder="Search items..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="sm:max-w-xs"
            />
            <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="sm:max-w-[180px]"><SelectValue placeholder="Category" /></SelectTrigger>
                <SelectContent>
                    {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
            </Select>
        </div>
    )
}