"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

type ProductCardProps = {
  product: {
    id: number;
    name: string;
    price: string;
    image: string;
  };
};

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-zinc-900 overflow-hidden group"
    >
      <div className="relative w-full h-80">
        <Image
          src={product.image}
          alt={product.name}
          layout="fill"
          objectFit="cover"
          className="group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4 text-white">
        <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
        <p className="text-zinc-400 mb-4">{product.price}</p>
        <div className="flex justify-between gap-4">
          <Link
            href={`/product/${product.id}`}
            className="flex-1 text-center bg-zinc-800 hover:bg-zinc-700 text-white font-semibold py-2 px-4 transition-colors cursor-pointer flex items-center justify-center gap-2"
          >
            Details
          </Link>
          <button className="flex-1 bg-white hover:bg-zinc-200 text-black font-semibold py-2 px-4 cursor-pointer transition-colors flex items-center justify-center gap-2">
            <Icon icon="mdi:cart-plus" width="20" />
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
