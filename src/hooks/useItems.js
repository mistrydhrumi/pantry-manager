import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/context/AuthContext'
import { toast } from 'sonner'

export function useItems() {
    const { user } = useAuth()
    const [items, setItems] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const fetchItems = useCallback(async () => {
        if (!user) return
        setLoading(true)
        setError('')
        const { data, error } = await supabase
            .from('items')
            .select('*')
            .order('created_at', { ascending: false })

        if (error) {
            setError(error.message)
            toast.error('Failed to load items')
        } else {
            setItems(data)
        }
        setLoading(false)
    }, [user])

    useEffect(() => {
        fetchItems()
    }, [fetchItems])

    const addItem = async (item) => {
        const { data, error } = await supabase
            .from('items')
            .insert([{ ...item, user_id: user.id }])
            .select()
        if (error) { toast.error('Failed to add item'); throw error }
        setItems((prev) => [data[0], ...prev])
        toast.success('Item added')
    }

    const updateItem = async (id, updates) => {
        const { data, error } = await supabase
            .from('items')
            .update(updates)
            .eq('id', id)
            .select()
        if (error) { toast.error('Failed to update item'); throw error }
        setItems((prev) => prev.map((i) => (i.id === id ? data[0] : i)))
        toast.success('Item updated')
    }

    const deleteItem = async (id) => {
        const { error } = await supabase.from('items').delete().eq('id', id)
        if (error) { toast.error('Failed to delete item'); throw error }
        setItems((prev) => prev.filter((i) => i.id !== id))
        toast.success('Item deleted')
    }

    return { items, loading, error, addItem, updateItem, deleteItem, refetch: fetchItems }
}