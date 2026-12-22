require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Product = require('./models/product');
const User = require('./models/user');

const sampleProducts = [
  {
    title: 'Wireless Noise-Canceling Headphones',
    description: 'Over-ear Bluetooth headphones with 30-hour battery life and active noise cancellation.',
    price: 149.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    stock: 24
  },
  {
    title: 'Mechanical Compact Keyboard',
    description: '75% tactile mechanical keyboard with hot-swappable switches and USB-C connectivity.',
    price: 89.5,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    stock: 18
  },
  {
    title: 'Braided USB-C Fast Charging Cable',
    description: 'Durable 2m nylon-braided USB-C to USB-C 100W power delivery cable.',
    price: 19.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80',
    stock: 60
  },
  {
    title: 'Minimalist Laptop Sleeve 15"',
    description: 'Water-resistant padded sleeve with magnetic closure and front pocket for chargers.',
    price: 34.0,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
    stock: 30
  },
  {
    title: 'Heavyweight Cotton Hoodie',
    description: 'Relaxed-fit 400gsm brushed fleece hoodie in washed charcoal.',
    price: 58.0,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80',
    stock: 40
  },
  {
    title: 'Everyday Canvas Sneakers',
    description: 'Low-top vulcanized canvas sneakers with cushioned insole for daily wear.',
    price: 64.99,
    category: 'Footwear',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=800&q=80',
    stock: 22
  },
  {
    title: 'Ceramic Pour-Over Coffee Set',
    description: 'Hand-glazed ceramic dripper and matching carafe for clean, balanced brewing.',
    price: 42.5,
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    stock: 15
  },
  {
    title: 'Warm Desk Lamp',
    description: 'Matte aluminum adjustable desk lamp with stepless dimming and warm LED bulb.',
    price: 52.0,
    category: 'Home',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    stock: 19
  },
  {
    title: 'Clean Code Architecture Guide',
    description: 'Practical handbook covering modular design, API patterns, and maintainable software.',
    price: 36.0,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80',
    stock: 35
  },
  {
    title: 'Dot-Grid Hardcover Notebook',
    description: '192-page 120gsm fountain-pen friendly notebook with lay-flat binding.',
    price: 16.5,
    category: 'Stationery',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=800&q=80',
    stock: 50
  }
];

const runSeed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany({});
    const createdProducts = await Product.insertMany(sampleProducts);
    console.log(`Seeded ${createdProducts.length} products.`);

    const existingAdmin = await User.findOne({ email: 'admin@shop.local' });
    if (!existingAdmin) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);
      await User.create({
        name: 'Store Admin',
        email: 'admin@shop.local',
        password: hashedPassword,
        role: 'admin',
        address: '100 Market Street, Suite 4',
        phone: '555-0100'
      });
      console.log('Created demo admin: admin@shop.local / admin123');
    }

    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
};

runSeed();
