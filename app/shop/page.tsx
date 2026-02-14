'use client'

import { useState, useEffect } from 'react'
import { ProductCard } from '@/components/shop/ProductCard'
import { Input } from '@/components/ui/Input'
import { useCart } from '@/lib/store'

interface Product {
    id: string
    title: string
    description: string
    price: number
    images: string[]
    category: {
        name: string
        slug: string
    }
    inventory: number
    slug: string
}

interface Category {
    id: string
    name: string
    slug: string
    _count: {
        products: number
    }
}

export default function ShopPage() {
    const [products, setProducts] = useState<Product[]>([])
    const [categories, setCategories] = useState<Category[]>([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

    const cart = useCart()

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true)
                // Build query string
                const params = new URLSearchParams()
                if (searchTerm) params.append('search', searchTerm)
                if (selectedCategory) params.append('category', selectedCategory)

                const [productsRes, categoriesRes] = await Promise.all([
                    fetch(`/api/products?${params.toString()}`),
                    fetch('/api/categories'),
                ])

                if (productsRes.ok) {
                    const data = await productsRes.json()
                    setProducts(data.products)
                }

                if (categoriesRes.ok) {
                    const data = await categoriesRes.json()
                    setCategories(data)
                }
            } catch (error) {
                console.error('Error fetching data:', error)
            } finally {
                setLoading(false)
            }
        }

        // Debounce search
        const timeoutId = setTimeout(() => {
            fetchData()
        }, 500)

        return () => clearTimeout(timeoutId)
    }, [searchTerm, selectedCategory])

    const handleAddToCart = (productId: string) => {
        const product = products.find(p => p.id === productId)
        if (product) {
            cart.addItem({
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.images[0],
                quantity: 1,
                maxQuantity: product.inventory,
                slug: product.slug
            })
        }
    }

    return (
        <div className="bg-white min-h-screen pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Shop Components</h1>
                        <p className="mt-2 text-gray-600 dark:text-gray-400">
                            Premium marine electronics and IoT parts
                        </p>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar Filters */}
                    <div className="w-full lg:w-64 flex-shrink-0 space-y-8">
                        <div>
                            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Search</h3>
                            <div className="relative">
                                <Input
                                    type="text"
                                    placeholder="Search products..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-10"
                                />
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Categories</h3>
                            <div className="space-y-2">
                                <button
                                    onClick={() => setSelectedCategory(null)}
                                    className={`flex items-center justify-between w-full px-3 py-2 text-sm rounded-md transition-colors ${!selectedCategory
                                        ? 'bg-marine-50 dark:bg-marine-900/20 text-marine-700 dark:text-marine-300 font-medium'
                                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                                        }`}
                                >
                                    <span>All Categories</span>
                                </button>
                                {categories.map((category) => (
                                    <button
                                        key={category.id}
                                        onClick={() => setSelectedCategory(category.slug)}
                                        className={`flex items-center justify-between w-full px-3 py-2 text-sm rounded-md transition-colors ${selectedCategory === category.slug
                                            ? 'bg-marine-50 dark:bg-marine-900/20 text-marine-700 dark:text-marine-300 font-medium'
                                            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                                            }`}
                                    >
                                        <span>{category.name}</span>
                                        <span className="bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 py-0.5 px-2 rounded-full text-xs">
                                            {category._count.products}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Product Grid */}
                    <div className="flex-1">
                        {loading ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {[...Array(6)].map((_, i) => (
                                    <div key={i} className="animate-pulse bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-100 dark:border-gray-700 h-[300px]">
                                        <div className="bg-gray-200 dark:bg-gray-700 h-40 rounded-md mb-4"></div>
                                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
                                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                                    </div>
                                ))}
                            </div>
                        ) : products.length === 0 ? (
                            <div className="text-center py-12 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-dashed border-gray-300 dark:border-gray-700">
                                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No products found</h3>
                                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                    Try adjusting your search or filter to find what you're looking for.
                                </p>
                                <button
                                    onClick={() => {
                                        setSearchTerm('')
                                        setSelectedCategory(null)
                                    }}
                                    className="mt-6 text-sm font-medium text-marine-600 hover:text-marine-500"
                                >
                                    Clear all filters
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {products.map((product) => (
                                    <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
