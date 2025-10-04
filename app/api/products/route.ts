import { NextResponse } from 'next/server';

export async function GET() {
  const products = [
    {
      id: 1,
      title: "Premium Wireless Headphones",
      description: "High-quality audio with noise cancellation and 30-hour battery life. Perfect for music lovers.",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop",
      price: "₹22,999",
      rating: 4.5,
      inStock: true
    },
    {
      id: 2,
      title: "Smart Fitness Watch",
      description: "Track your health metrics, workouts, and notifications all in one sleek device.",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=600&fit=crop",
      price: "₹15,999",
      rating: 4.8,
      inStock: true
    },
    {
      id: 3,
      title: "Professional Camera Lens",
      description: "Capture stunning photos with this professional-grade lens. Compatible with major camera brands.",
      image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&h=600&fit=crop",
      price: "₹69,999",
      rating: 4.7,
      inStock: false
    },
    {
      id: 4,
      title: "Ergonomic Office Chair",
      description: "Comfortable seating solution with lumbar support for long working hours.",
      image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=800&h=600&fit=crop",
      price: "₹31,999",
      rating: 4.6,
      inStock: true
    },
    {
      id: 5,
      title: "Mechanical Keyboard RGB",
      description: "Premium mechanical switches with customizable RGB lighting for gamers and professionals.",
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&h=600&fit=crop",
      price: "₹12,999",
      rating: 4.7,
      inStock: true
    },
    {
      id: 6,
      title: "4K Ultra HD Monitor",
      description: "Stunning 27-inch display with HDR support and 144Hz refresh rate.",
      image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&h=600&fit=crop",
      price: "₹47,999",
      rating: 4.9,
      inStock: true
    }
  ];

  await new Promise(resolve => setTimeout(resolve, 500));

  return NextResponse.json(products);
}