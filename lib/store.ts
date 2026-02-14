import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import toast from 'react-hot-toast'

export interface CartItem {
    id: string
    title: string
    price: number
    image?: string
    quantity: number
    maxQuantity: number
    slug: string
}

interface CartStore {
    items: CartItem[]
    isOpen: boolean
    addItem: (item: CartItem) => void
    removeItem: (id: string) => void
    updateQuantity: (id: string, quantity: number) => void
    clearCart: () => void
    toggleCart: () => void
    totalItems: () => number
    totalPrice: () => number
}

export const useCart = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            isOpen: false,
            addItem: (item) => {
                const currentItems = get().items
                const existingItem = currentItems.find((i) => i.id === item.id)

                if (existingItem) {
                    if (existingItem.quantity >= item.maxQuantity) {
                        toast.error('Maximum inventory reached')
                        return
                    }
                    set({
                        items: currentItems.map((i) =>
                            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
                        ),
                        isOpen: true,
                    })
                    toast.success('Cart updated')
                } else {
                    set({ items: [...currentItems, { ...item, quantity: 1 }], isOpen: true })
                    toast.success('Added to cart')
                }
            },
            removeItem: (id) => {
                set({ items: get().items.filter((i) => i.id !== id) })
                toast.success('Removed from cart')
            },
            updateQuantity: (id, quantity) => {
                const item = get().items.find((i) => i.id === id)
                if (!item) return

                if (quantity > item.maxQuantity) {
                    toast.error('Maximum inventory reached')
                    return
                }

                if (quantity < 1) {
                    get().removeItem(id)
                    return
                }

                set({
                    items: get().items.map((i) =>
                        i.id === id ? { ...i, quantity } : i
                    ),
                })
            },
            clearCart: () => set({ items: [] }),
            toggleCart: () => set({ isOpen: !get().isOpen }),
            totalItems: () => get().items.reduce((total, item) => total + item.quantity, 0),
            totalPrice: () => get().items.reduce((total, item) => total + item.price * item.quantity, 0),
        }),
        {
            name: 'cart-storage',
        }
    )
)
