import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url)
        const category = searchParams.get('category')
        const search = searchParams.get('search')
        const page = parseInt(searchParams.get('page') || '1')
        const limit = parseInt(searchParams.get('limit') || '12')
        const skip = (page - 1) * limit

        const where: any = { isActive: true }

        if (category) {
            where.category = { slug: category }
        }

        if (search) {
            where.OR = [
                { title: { contains: search, mode: 'insensitive' } },
                { description: { contains: search, mode: 'insensitive' } },
            ]
        }

        let products = []
        let total = 0

        try {
            [products, total] = await Promise.all([
                prisma.product.findMany({
                    where,
                    include: { category: true },
                    skip,
                    take: limit,
                    orderBy: { createdAt: 'desc' },
                }),
                prisma.product.count({ where }),
            ])
        } catch (dbError) {
            console.warn('Database fetch failed, using fallback data:', dbError)
            // Fallback Dummy Data for Demonstration
            products = [
                {
                    id: '1',
                    title: 'Marine IoT Controller Pro',
                    description: 'Industrial grade marine IoT controller with NMEA 2000 interface.',
                    price: 299.99,
                    images: ['/images/products/iot-controller.svg'],
                    inventory: 50,
                    slug: 'marine-iot-controller',
                    category: { name: 'IoT Components', slug: 'iot' }
                },
                {
                    id: '2',
                    title: 'Precision Marine Sensor',
                    description: 'High-accuracy depth and temperature sensor for hull mounting.',
                    price: 149.50,
                    images: ['/images/products/marine-sensor.svg'],
                    inventory: 100,
                    slug: 'marine-sensor-x1',
                    category: { name: 'Sensors', slug: 'sensors' }
                },
                {
                    id: '3',
                    title: 'GPS Navigation Module',
                    description: 'High-refresh rate GPS module compatible with marine chart plotters.',
                    price: 89.99,
                    images: ['/images/products/gps-module.svg'],
                    inventory: 75,
                    slug: 'gps-module-01',
                    category: { name: 'Arduino Modules', slug: 'arduino' }
                },
                {
                    id: '4',
                    title: 'Smart Relay System',
                    description: '8-channel smart relay for vessel automation and lighting control.',
                    price: 199.00,
                    images: ['/images/products/smart-relay.svg'],
                    inventory: 30,
                    slug: 'smart-relay-pro',
                    category: { name: 'Automation', slug: 'automation' }
                }
            ] as any
            total = products.length
        }

        return NextResponse.json({
            products,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit),
            },
        })
    } catch (error) {
        console.error('Products fetch error:', error)
        return NextResponse.json(
            { error: 'Failed to fetch products' },
            { status: 500 }
        )
    }
}
