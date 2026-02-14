import { z } from 'zod'

export const registerSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    name: z.string().min(2, 'Name must be at least 2 characters'),
})

export const loginSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(1, 'Password is required'),
})

export const productSchema = z.object({
    title: z.string().min(3, 'Title must be at least 3 characters'),
    description: z.string().min(10, 'Description must be at least 10 characters'),
    price: z.number().positive('Price must be positive'),
    categoryId: z.string().min(1, 'Category is required'),
    inventory: z.number().int().nonnegative('Inventory must be non-negative'),
    sku: z.string().optional(),
    images: z.array(z.string().url()).min(1, 'At least one image is required'),
})

export const categorySchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    description: z.string().optional(),
    parentId: z.string().optional(),
})

export const orderSchema = z.object({
    items: z.array(z.object({
        productId: z.string(),
        quantity: z.number().int().positive(),
    })).min(1, 'At least one item is required'),
    shippingAddress: z.string().min(5, 'Address is required'),
    shippingCity: z.string().min(2, 'City is required'),
    shippingPhone: z.string().min(10, 'Valid phone number is required'),
    couponCode: z.string().optional(),
})

export const messageSchema = z.object({
    subject: z.string().min(3, 'Subject must be at least 3 characters'),
    content: z.string().min(10, 'Message must be at least 10 characters'),
})

export const couponSchema = z.object({
    code: z.string().min(3, 'Code must be at least 3 characters').toUpperCase(),
    discountType: z.enum(['PERCENTAGE', 'FIXED']),
    discountValue: z.number().positive('Discount value must be positive'),
    expiresAt: z.string().datetime().optional(),
    usageLimit: z.number().int().positive().optional(),
})
