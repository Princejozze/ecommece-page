'use client'

import { useCart } from '@/lib/store'
import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/ui/Button'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export function Cart() {
    const cart = useCart()
    const router = useRouter()
    const [mounted, setMounted] = useState(false)

    // Prevent hydration mismatch
    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null

    if (!cart.isOpen) return null

    return (
        <div className="fixed inset-0 z-50 overflow-hidden">
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
                onClick={cart.toggleCart}
            />

            <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
                <div className="w-screen max-w-md transform transition-transform duration-300 ease-in-out bg-white dark:bg-gray-900 shadow-2xl flex flex-col h-full animate-slide-in-right">

                    <div className="flex items-center justify-between px-4 py-6 sm:px-6 border-b border-gray-100 dark:border-gray-800">
                        <h2 className="text-lg font-medium text-gray-900 dark:text-white">
                            Shopping Cart ({cart.totalItems()})
                        </h2>
                        <button
                            type="button"
                            className="text-gray-400 hover:text-gray-500"
                            onClick={cart.toggleCart}
                        >
                            <span className="sr-only">Close panel</span>
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                        {cart.items.length === 0 ? (
                            <div className="text-center py-20">
                                <div className="text-6xl mb-4">🛒</div>
                                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Your cart is empty</h3>
                                <p className="text-gray-500 mb-6">Looks like you haven't added any items yet.</p>
                                <Button onClick={cart.toggleCart} variant="outline">
                                    Continue Shopping
                                </Button>
                            </div>
                        ) : (
                            <ul className="divide-y divide-gray-100 dark:divide-gray-800">
                                {cart.items.map((item) => (
                                    <li key={item.id} className="flex py-6">
                                        <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 flex items-center justify-center text-3xl">
                                            {/* Placeholder icon since we don't have Real images yet */}
                                            {item.title.toLowerCase().includes('wifi') ? '📶' :
                                                item.title.toLowerCase().includes('sensor') ? '🌡️' :
                                                    item.title.toLowerCase().includes('arduino') ? '🤖' : '📦'}
                                        </div>

                                        <div className="ml-4 flex flex-1 flex-col">
                                            <div>
                                                <div className="flex justify-between text-base font-medium text-gray-900 dark:text-white">
                                                    <h3>
                                                        <Link href={`/shop/product/${item.slug}`} onClick={cart.toggleCart}>
                                                            {item.title}
                                                        </Link>
                                                    </h3>
                                                    <p className="ml-4">{formatPrice(item.price * item.quantity)}</p>
                                                </div>
                                                <p className="mt-1 text-sm text-gray-500">{formatPrice(item.price)} each</p>
                                            </div>
                                            <div className="flex flex-1 items-end justify-between text-sm">
                                                <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-md">
                                                    <button
                                                        onClick={() => cart.updateQuantity(item.id, item.quantity - 1)}
                                                        className="px-2 py-1 text-gray-600 hover:text-marine-600 disabled:opacity-50"
                                                        disabled={item.quantity <= 1}
                                                    >
                                                        -
                                                    </button>
                                                    <span className="px-2 py-1 text-gray-900 dark:text-white font-medium min-w-[20px] text-center">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        onClick={() => cart.updateQuantity(item.id, item.quantity + 1)}
                                                        className="px-2 py-1 text-gray-600 hover:text-marine-600 disabled:opacity-50"
                                                        disabled={item.quantity >= item.maxQuantity}
                                                    >
                                                        +
                                                    </button>
                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={() => cart.removeItem(item.id)}
                                                    className="font-medium text-red-500 hover:text-red-600"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {cart.items.length > 0 && (
                        <div className="border-t border-gray-100 dark:border-gray-800 px-4 py-6 sm:px-6 bg-gray-50 dark:bg-gray-900/50">
                            <div className="flex justify-between text-base font-medium text-gray-900 dark:text-white mb-4">
                                <p>Subtotal</p>
                                <p>{formatPrice(cart.totalPrice())}</p>
                            </div>
                            <p className="mt-0.5 text-sm text-gray-500 mb-6">
                                Shipping and taxes calculated at checkout.
                            </p>
                            <div className="space-y-3">
                                <Button
                                    className="w-full text-lg py-6 shadow-lg"
                                    size="lg"
                                    onClick={() => {
                                        cart.toggleCart()
                                        router.push('/checkout')
                                    }}
                                >
                                    Checkout
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full border-gray-200 text-gray-600 hover:bg-gray-100"
                                    onClick={cart.toggleCart}
                                >
                                    Continue Shopping
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
