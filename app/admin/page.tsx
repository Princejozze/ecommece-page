'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

export default function AdminDashboard() {
    const { data: session, status } = useSession()
    const router = useRouter()

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/auth/login')
        } else if (session?.user?.role !== 'ADMIN') {
            router.push('/')
        }
    }, [session, status, router])

    if (status === 'loading') {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-marine-500"></div>
            </div>
        )
    }

    if (session?.user?.role !== 'ADMIN') {
        return null
    }

    return (
        <div className="min-h-screen bg-gray-50 pt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
                    Admin Dashboard
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                Total Users
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-marine-500">0</div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                Total Orders
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-marine-500">0</div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                Revenue
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-marine-500">$0</div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                Pending Orders
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-marine-500">0</div>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <Link href="/admin/products">
                        <Card className="hover:shadow-lg transition cursor-pointer">
                            <CardHeader>
                                <CardTitle>📦 Products</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Manage product catalog
                                </p>
                            </CardContent>
                        </Card>
                    </Link>

                    <Link href="/admin/orders">
                        <Card className="hover:shadow-lg transition cursor-pointer">
                            <CardHeader>
                                <CardTitle>🛒 Orders</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600 dark:text-gray-400">
                                    View and manage orders
                                </p>
                            </CardContent>
                        </Card>
                    </Link>

                    <Link href="/admin/users">
                        <Card className="hover:shadow-lg transition cursor-pointer">
                            <CardHeader>
                                <CardTitle>👥 Users</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Manage user accounts
                                </p>
                            </CardContent>
                        </Card>
                    </Link>

                    <Link href="/admin/categories">
                        <Card className="hover:shadow-lg transition cursor-pointer">
                            <CardHeader>
                                <CardTitle>📁 Categories</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Manage product categories
                                </p>
                            </CardContent>
                        </Card>
                    </Link>

                    <Link href="/admin/coupons">
                        <Card className="hover:shadow-lg transition cursor-pointer">
                            <CardHeader>
                                <CardTitle>🎟️ Coupons</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Create and manage coupons
                                </p>
                            </CardContent>
                        </Card>
                    </Link>

                    <Link href="/admin/messages">
                        <Card className="hover:shadow-lg transition cursor-pointer">
                            <CardHeader>
                                <CardTitle>💬 Messages</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-600 dark:text-gray-400">
                                    Customer messages
                                </p>
                            </CardContent>
                        </Card>
                    </Link>
                </div>
            </div>
        </div>
    )
}
