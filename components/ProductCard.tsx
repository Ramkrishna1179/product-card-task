'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface Product {
  id: number;
  title: string;
  description: string;
  image: string;
  price: string;
  rating: number;
  inStock: boolean;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ 
        scale: 1.05,
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
        transition: { duration: 0.2, ease: "easeOut" }
      }}
      className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-200 w-full max-w-sm mx-auto cursor-pointer h-full flex flex-col"
      role="article"
      aria-label={`Product: ${product.title}`}
    >
      <figure className="relative w-full h-40 sm:h-56 md:h-64 overflow-hidden">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={product.id <= 4}
        />
        <figcaption className="sr-only">{product.title}</figcaption>
        
        {!product.inStock && (
          <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold" role="status" aria-label="Out of stock">
            Out of Stock
          </div>
        )}
        
        <div className="absolute top-3 left-3 bg-yellow-400 text-gray-900 px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1" role="img" aria-label={`Rating: ${product.rating} out of 5 stars`}>
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          {product.rating}
        </div>
      </figure>

      <div className="p-4 sm:p-6 flex flex-col gap-3 flex-grow">
        <h2 className="text-lg sm:text-xl font-bold text-center text-gray-900 dark:text-white">
          {product.title}
        </h2>

        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 text-center leading-relaxed">
          {product.description}
        </p>

        <div className="text-center">
          <span className="text-2xl font-bold text-blue-600 dark:text-blue-400" aria-label={`Price: ${product.price}`} role="text">
            {product.price}
          </span>
        </div>

        <motion.button
          whileHover={{ scale: 1.02, transition: { duration: 0.15 } }}
          whileTap={{ scale: 0.98, transition: { duration: 0.1 } }}
          className={`w-full py-3 rounded-lg font-semibold text-white transition-colors duration-200 mt-auto ${
            product.inStock
              ? 'bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600'
              : 'bg-gray-400 cursor-not-allowed'
          }`}
          disabled={!product.inStock}
          aria-label={`${product.inStock ? 'View More' : 'Out of Stock'} - ${product.title}`}
          aria-disabled={!product.inStock}
        >
          {product.inStock ? 'View More' : 'Out of Stock'}
        </motion.button>
      </div>
    </motion.article>
  );
};

export default ProductCard;