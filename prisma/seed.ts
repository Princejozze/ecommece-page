import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
    console.log('Starting database seed...')

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 10)
    const admin = await prisma.user.upsert({
        where: { email: 'admin@marinedesign.com' },
        update: {},
        create: {
            email: 'admin@marinedesign.com',
            password: adminPassword,
            name: 'Admin User',
            role: 'ADMIN',
        },
    })
    console.log('✓ Admin user created')

    // Create categories
    const categories = await Promise.all([
        prisma.category.upsert({
            where: { slug: 'iot-components' },
            update: {},
            create: {
                name: 'IoT Components',
                slug: 'iot-components',
                description: 'Smart IoT modules and components',
            },
        }),
        prisma.category.upsert({
            where: { slug: 'sensors' },
            update: {},
            create: {
                name: 'Sensors',
                slug: 'sensors',
                description: 'Various sensors for automation',
            },
        }),
        prisma.category.upsert({
            where: { slug: 'arduino-modules' },
            update: {},
            create: {
                name: 'Arduino Modules',
                slug: 'arduino-modules',
                description: 'Arduino-compatible modules and shields',
            },
        }),
        prisma.category.upsert({
            where: { slug: 'smart-kits' },
            update: {},
            create: {
                name: 'Smart Kits',
                slug: 'smart-kits',
                description: 'Complete smart automation kits',
            },
        }),
    ])
    console.log('✓ Categories created')

    // Create sample products
    const products = [
        {
            title: 'ESP32 WiFi Module',
            slug: 'esp32-wifi-module',
            description: 'Powerful WiFi and Bluetooth enabled microcontroller for IoT projects',
            price: 12.99,
            inventory: 50,
            categoryId: categories[0].id,
            images: ['/products/esp32.jpg'],
        },
        {
            title: 'DHT22 Temperature & Humidity Sensor',
            slug: 'dht22-sensor',
            description: 'High-precision digital temperature and humidity sensor',
            price: 8.99,
            inventory: 100,
            categoryId: categories[1].id,
            images: ['/products/dht22.jpg'],
        },
        {
            title: 'Arduino Uno R3',
            slug: 'arduino-uno-r3',
            description: 'The classic Arduino board for beginners and professionals',
            price: 24.99,
            inventory: 75,
            categoryId: categories[2].id,
            images: ['/products/arduino-uno.jpg'],
        },
        {
            title: 'Smart Home Automation Kit',
            slug: 'smart-home-kit',
            description: 'Complete kit with sensors, relays, and controller for home automation',
            price: 89.99,
            inventory: 20,
            categoryId: categories[3].id,
            images: ['/products/smart-kit.jpg'],
        },
        {
            title: 'Ultrasonic Distance Sensor HC-SR04',
            slug: 'hc-sr04-sensor',
            description: 'Accurate ultrasonic distance measurement sensor',
            price: 3.99,
            inventory: 150,
            categoryId: categories[1].id,
            images: ['/products/hc-sr04.jpg'],
        },
        {
            title: 'Raspberry Pi 4 Model B',
            slug: 'raspberry-pi-4',
            description: 'Powerful single-board computer for advanced IoT projects',
            price: 55.00,
            inventory: 30,
            categoryId: categories[0].id,
            images: ['/products/rpi4.jpg'],
        },
    ]

    for (const product of products) {
        await prisma.product.upsert({
            where: { slug: product.slug },
            update: {},
            create: product,
        })
    }
    console.log('✓ Sample products created')

    // Create sample coupon
    await prisma.coupon.upsert({
        where: { code: 'WELCOME10' },
        update: {},
        create: {
            code: 'WELCOME10',
            discountType: 'PERCENTAGE',
            discountValue: 10,
            isActive: true,
        },
    })
    console.log('✓ Sample coupon created')

    console.log('✅ Database seeded successfully!')
}

main()
    .catch((e) => {
        console.error('Error seeding database:', e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
