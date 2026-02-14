'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { useCart } from '@/lib/store'

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const cart = useCart()
    const [mounted, setMounted] = useState(false)

    // Prevent hydration mismatch
    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return null // or a loading skeleton
    }

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 dark:border-gray-800 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="flex items-center space-x-3 group">
                        <div className="w-10 h-10 bg-marine-600 rounded-lg flex items-center justify-center text-white text-xl shadow-lg shadow-marine-600/20 group-hover:scale-105 transition-transform">
                            ⚓
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl font-bold text-gray-900 dark:text-white leading-none tracking-tight">MARINE</span>
                            <span className="text-xs font-medium text-marine-600 dark:text-marine-400 tracking-widest uppercase">Design & IoT</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/#services" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-marine-600 transition-colors">
                            Services
                        </Link>
                        <Link href="/#portfolio" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-marine-600 transition-colors">
                            Portfolio
                        </Link>
                        <Link href="/#about" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-marine-600 transition-colors">
                            About
                        </Link>
                        <Link href="/#contact" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-marine-600 transition-colors">
                            Contact
                        </Link>
                        <div className="flex items-center space-x-4 pl-4 border-l border-gray-200 dark:border-gray-700">
                            <Link href="/shop">
                                <Button variant="primary" size="sm" className="shadow-md shadow-marine-600/20">Shop</Button>
                            </Link>
                            <button
                                onClick={cart.toggleCart}
                                className="relative p-2 text-gray-600 hover:text-marine-600 transition-colors"
                                aria-label="Shopping Cart"
                            >
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                </svg>
                                {cart.totalItems() > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-marine-600 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full ring-2 ring-white dark:ring-gray-900 animate-scale-in">
                                        {cart.totalItems()}
                                    </span>
                                )}
                            </button>
                            <Link href="/auth/login">
                                <Button variant="ghost" size="sm" className="text-gray-600 hover:text-marine-600 hover:bg-marine-50">Login</Button>
                            </Link>
                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        className="md:hidden text-gray-600 hover:text-marine-600 transition-colors"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            {isOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="md:hidden bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 animate-fade-in">
                    <div className="px-4 py-4 space-y-3">
                        <Link href="/#services" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:text-marine-600 hover:bg-marine-50 dark:hover:bg-gray-800">
                            Services
                        </Link>
                        <Link href="/#portfolio" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:text-marine-600 hover:bg-marine-50 dark:hover:bg-gray-800">
                            Portfolio
                        </Link>
                        <Link href="/#about" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:text-marine-600 hover:bg-marine-50 dark:hover:bg-gray-800">
                            About
                        </Link>
                        <Link href="/#contact" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-200 hover:text-marine-600 hover:bg-marine-50 dark:hover:bg-gray-800">
                            Contact
                        </Link>
                        <div className="pt-4 mt-2 border-t border-gray-100 dark:border-gray-800 flex flex-col space-y-3">
                            <Link href="/shop" className="w-full">
                                <Button variant="primary" size="md" className="w-full justify-center">Visit Shop</Button>
                            </Link>
                            <Link href="/auth/login" className="w-full">
                                <Button variant="outline" size="md" className="w-full justify-center">Login</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    )
}
