import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.product.createMany({
    data: [
      {
        name: 'Apple iPhone 15 Pro',
        description: 'Apple iPhone 15 Pro 智能手机，搭载 A17 Pro 芯片，钛金属设计，支持 USB-C',
        price: 7999,
        category: '手机',
        stock: 100,
        imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=iPhone%2015%20Pro%20smartphone%20product%20photo%20white%20background&image_size=square'
      },
      {
        name: 'Samsung Galaxy S24 Ultra',
        description: 'Samsung Galaxy S24 Ultra 旗舰手机，搭载骁龙8 Gen 3，支持 S Pen',
        price: 9699,
        category: '手机',
        stock: 80,
        imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Samsung%20Galaxy%20S24%20Ultra%20smartphone%20product%20photo%20white%20background&image_size=square'
      },
      {
        name: 'MacBook Pro 14英寸',
        description: 'Apple MacBook Pro 14英寸笔记本电脑，搭载 M3 Pro 芯片',
        price: 14999,
        category: '电脑',
        stock: 50,
        imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=MacBook%20Pro%2014%20inch%20laptop%20product%20photo%20white%20background&image_size=square'
      },
      {
        name: 'Dell XPS 15',
        description: 'Dell XPS 15 轻薄笔记本电脑，4K OLED 屏幕，高性能处理器',
        price: 12999,
        category: '电脑',
        stock: 60,
        imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Dell%20XPS%2015%20laptop%20product%20photo%20white%20background&image_size=square'
      },
      {
        name: 'Sony WH-1000XM5',
        description: 'Sony WH-1000XM5 无线降噪耳机，行业领先的降噪技术',
        price: 2999,
        category: '耳机',
        stock: 120,
        imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Sony%20WH-1000XM5%20headphones%20product%20photo%20white%20background&image_size=square'
      },
      {
        name: 'AirPods Pro 2',
        description: 'Apple AirPods Pro 第二代，USB-C 充电盒，自适应降噪',
        price: 1899,
        category: '耳机',
        stock: 150,
        imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Apple%20AirPods%20Pro%202%20earbuds%20product%20photo%20white%20background&image_size=square'
      },
      {
        name: 'iPad Air 11英寸',
        description: 'Apple iPad Air 11英寸平板电脑，搭载 M2 芯片',
        price: 5999,
        category: '平板',
        stock: 90,
        imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=iPad%20Air%2011%20inch%20tablet%20product%20photo%20white%20background&image_size=square'
      },
      {
        name: 'Xiaomi Pad 6 Pro',
        description: '小米平板6 Pro，骁龙8+ Gen 1，144Hz 高刷屏',
        price: 3499,
        category: '平板',
        stock: 100,
        imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xiaomi%20Pad%206%20Pro%20tablet%20product%20photo%20white%20background&image_size=square'
      }
    ]
  })

  console.log('Seed data inserted successfully')
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
