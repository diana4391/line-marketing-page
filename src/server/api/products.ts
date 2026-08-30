import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

export interface Product {
  id: string
  name: string
  description: string
  price: number
  discountPercent: number
  discountedPrice: number
  rating: number
  reviewCount: number
  imageUrl: string
  category: string
  inStock: boolean
}

const listProductsSchema = z.object({
  category: z.string().optional(),
  minPrice: z.number().optional(),
  maxPrice: z.number().optional(),
  page: z.number().min(1).optional().default(1),
  limit: z.number().min(1).max(100).optional().default(12),
})

export type ListProductsInput = z.infer<typeof listProductsSchema>

export interface ProductListResponse {
  products: Product[]
  total: number
  page: number
  totalPages: number
}

// Static demo products — replace with a real database query in production
const DEMO_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: '精華保濕面霜',
    description: '深層保濕，讓肌膚水嫩透亮',
    price: 1200,
    discountPercent: 20,
    discountedPrice: 960,
    rating: 4.8,
    reviewCount: 234,
    imageUrl: 'https://placehold.co/400x400?text=Product+1',
    category: 'skincare',
    inStock: true,
  },
  {
    id: 'p2',
    name: '亮白精華液',
    description: '集中淡化暗沉，提亮膚色',
    price: 1800,
    discountPercent: 15,
    discountedPrice: 1530,
    rating: 4.6,
    reviewCount: 187,
    imageUrl: 'https://placehold.co/400x400?text=Product+2',
    category: 'skincare',
    inStock: true,
  },
  {
    id: 'p3',
    name: '防曬隔離霜 SPF50',
    description: '全天候防護，輕薄不黏膩',
    price: 890,
    discountPercent: 10,
    discountedPrice: 801,
    rating: 4.7,
    reviewCount: 312,
    imageUrl: 'https://placehold.co/400x400?text=Product+3',
    category: 'suncare',
    inStock: true,
  },
  {
    id: 'p4',
    name: '玻尿酸補水安瓶',
    description: '密集補水，修護乾燥肌膚',
    price: 2200,
    discountPercent: 25,
    discountedPrice: 1650,
    rating: 4.9,
    reviewCount: 421,
    imageUrl: 'https://placehold.co/400x400?text=Product+4',
    category: 'skincare',
    inStock: true,
  },
  {
    id: 'p5',
    name: '溫和潔面乳',
    description: '深層清潔毛孔，溫和不緊繃',
    price: 650,
    discountPercent: 0,
    discountedPrice: 650,
    rating: 4.5,
    reviewCount: 156,
    imageUrl: 'https://placehold.co/400x400?text=Product+5',
    category: 'cleanser',
    inStock: false,
  },
  {
    id: 'p6',
    name: '抗老緊緻眼霜',
    description: '淡化細紋，緊緻眼周肌膚',
    price: 1500,
    discountPercent: 30,
    discountedPrice: 1050,
    rating: 4.7,
    reviewCount: 98,
    imageUrl: 'https://placehold.co/400x400?text=Product+6',
    category: 'skincare',
    inStock: true,
  },
]

export const handleListProducts = createServerFn({ method: 'GET' })
  .validator((data: unknown) => listProductsSchema.parse(data ?? {}))
  .handler(async ({ data }): Promise<ProductListResponse> => {
    let filtered = [...DEMO_PRODUCTS]

    if (data.category) {
      filtered = filtered.filter((p) => p.category === data.category)
    }
    if (data.minPrice !== undefined) {
      filtered = filtered.filter((p) => p.discountedPrice >= data.minPrice!)
    }
    if (data.maxPrice !== undefined) {
      filtered = filtered.filter((p) => p.discountedPrice <= data.maxPrice!)
    }

    const total = filtered.length
    const start = (data.page - 1) * data.limit
    const products = filtered.slice(start, start + data.limit)

    return {
      products,
      total,
      page: data.page,
      totalPages: Math.ceil(total / data.limit),
    }
  })
