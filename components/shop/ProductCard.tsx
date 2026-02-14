'use client'

import Link from 'next/link'
import { formatPrice } from '@/lib/utils'
import { Button } from '@/components/ui/Button'

interface Product {
    id: string
    title: string
    price: number
    images: string[]
    inventory: number
    slug: string
}

interface ProductCardProps {
    product: Product
    onAddToCart?: (productId: string) => void
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
    return (
        <div className="group bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
            <Link href={`/shop/product/${product.slug}`}>
                <div className="relative aspect-square bg-gray-50 dark:bg-gray-900 group-hover:bg-marine-50/30 transition-colors flex items-center justify-center p-8">
                    {/* Placeholder for real product image if images array is empty or fails */}
                    <div className="text-6xl transform group-hover:scale-110 transition-transform duration-500 drop-shadow-lg">
                        {/* Dynamic Icon based on product name if no image */}
                        <span className="opacity-80">
                            {product.title.toLowerCase().includes('wifi') ? '📶' :
                                product.title.toLowerCase().includes('sensor') ? '🌡️' :
                                    product.title.toLowerCase().includes('arduino') ? '🤖' :
                                        product.title.toLowerCase().includes('pi') ? '🥧' :
                                            product.title.toLowerCase().includes('kit') ? '🛠️' : '📦'}
                        </span>
                    </div>

                    {product.inventory === 0 && (
                        <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold tracking-wide shadow-md">
                            OUT OF STOCK
                        </div>
                    )}

                    <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center">
                        <span className="bg-white/90 dark:bg-gray-800/90 backdrop-blur text-marine-600 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                            View Details
                        </span>
                    </div>
                </div>
            </Link>
            <div className="p-5">
                <Link href={`/shop/product/${product.slug}`}>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-marine-600 transition-colors line-clamp-1">
                        {product.title}
                    </h3>
                    <p className="text-sm text-gray-500 mb-4 line-clamp-2 min-h-[40px]">
                        Professional grade component for marine & IoT applications.
                    </p>
                </Link>
                <div className="flex items-center justify-between pt-4 border-t border-gray-50 dark:border-gray-700">
                    <span className="text-xl font-bold text-gray-900 dark:text-white">
                        {formatPrice(product.price)}
                    </span>
                    <Button
                        size="sm"
                        onClick={() => onAddToCart?.(product.id)}
                        disabled={product.inventory === 0}
                        className="rounded-full px-5 shadow-none hover:shadow-md"
                    >
                        Add to Cart
                    </Button>
                </div>
            </div>
        </div>
    )
}
