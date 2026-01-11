"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Heart,
  Share2,
  ArrowRight,
} from "lucide-react";
import Title from "../ui/Title";

const ProductShowcase = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColor, setSelectedColor] = useState("black");
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Product data
  const product = {
    name: "Best of best Oversized.",
    price: 1650.2,
    description:
      "Premium oversized sweatshirt with contemporary streetwear aesthetic. Made from heavyweight cotton blend for ultimate comfort.",
    features: [
      "Heavyweight cotton blend",
      "Oversized fit",
      "Ribbed cuffs and hem",
      "Embroidered logo detail",
      "Made in Italy",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "black", value: "#000000" },
      { name: "heather grey", value: "#808080" },
      { name: "navy", value: "#000080" },
      { name: "olive", value: "#556B2F" },
    ],
  };

  // Carousel images - replace with your actual images
  const carouselImages = [
    "/image/cover1.png",
    "/image/cover2.png",
    "/image/cover1.png",
    "/image/cover2.png",
  ];

  // Background images that match carousel
  const backgroundImages = [
    "/image/cover1.png",
    "/image/cover2.png",
    "/image/cover1.png",
    "/image/cover2.png",
  ];

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setSelectedImage((prev) => (prev + 1) % carouselImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, carouselImages.length]);

  const handlePrev = () => {
    setSelectedImage((prev) =>
      prev === 0 ? carouselImages.length - 1 : prev - 1
    );
    setIsAutoPlaying(false);
  };

  const handleNext = () => {
    setSelectedImage((prev) => (prev + 1) % carouselImages.length);
    setIsAutoPlaying(false);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-black z-10">
      {/* Dynamic Background Image */}
      <div className="absolute inset-0 z-0 transition-opacity duration-1000">
        {backgroundImages.map((bg, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === selectedImage ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: `url(${bg})`,
              backgroundSize: "cover",
              backgroundPosition: "top",
              backgroundRepeat: "no-repeat",
            }}
          />
        ))}
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 linear-to-r from-primary-black via-primary-black/90 to-transparent z-10" />

      {/* Main Content */}
      <div className="relative z-20 container mx-auto px-4 py-8 md:py-12">
        <div className="flex justify-between gap-8 md:gap-12 items-center min-h-[90vh]">
          {/* Left Column - Product Info */}
          <div className="space-y-6 md:space-y-4">
            {/* Product Title */}
            <div className="text-black">
              <Title
                title={product.name}
                paragraph=""
                className="text-black"
              />
            </div>
            {/* <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-black tracking-tight">
              {product.name}
            </h1> */}

            {/* Price */}
            <div className="flex items-center gap-4">
              <div className="text-4xl md:text-5xl font-bold text-black">
                {formatPrice(product.price)}
              </div>
              <div className="text-sm text-black/60">VAT included</div>
            </div>

            {/* Description */}
            <p className="text-black/80 text-lg max-w-lg leading-relaxed">
              {product.description}
            </p>

            {/* Color Selection */}
            {/* <div className="space-y-3">
              <h3 className="text-black font-semibold text-lg">
                COLOR: <span className="capitalize">{selectedColor}</span>
              </h3>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                      selectedColor === color.name
                        ? "border-accent-gold scale-110"
                        : "border-accent-white/30 hover:border-accent-white/50"
                    }`}
                    style={{ backgroundColor: color.value }}
                    aria-label={`Select ${color.name} color`}
                  />
                ))}
              </div>
            </div> */}

            {/* Size Selection */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-black font-semibold text-lg">
                  Available Sizes
                </h3>
              </div>
              <div className="grid grid-cols-6 gap-2 max-w-sm">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 cursor-pointer hover:bg-white hover:text-black px-1 text-center border transition-all duration-300 ${
                      selectedSize === size
                        ? "border-accent-gold bg-accent-gold/10 text-black"
                        : "border-black/20 hover:border-black/50 text-black/70"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="group relative px-8 py-4 bg-black text-white cursor-pointer font-bold text-lg uppercase tracking-wider overflow-hidden hover:bg-black transition-all duration-300">
                <span className="flex items-center justify-center gap-2">
                  <ShoppingBag size={20} />
                  Add to Bag
                  <ArrowRight
                    className="group-hover:translate-x-1 transition-transform"
                    size={16}
                  />
                </span>
              </button>

              <div className="flex gap-4">
                <button className="p-4 border border-black/30 hover:border-black/70 hover:bg-black/5 transition-all">
                  <Heart size={20} className="text-black" />
                </button>
                <button className="p-4 border border-black/30 hover:border-black/70 hover:bg-black/5 transition-all">
                  <Share2 size={20} className="text-black" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Image Carousel */}
          <div className="relative w-82 h-82 border border-black overflow-hidden">
            {/* Main Image */}
            <div className="relative w-full h-full overflow-hidden">
              <Image
                src={carouselImages[selectedImage]}
                alt={`Product view ${selectedImage + 1}`}
                fill
                className="object-cover object-center"
                priority
              />

              {/* Image Number */}
              <div className="absolute bottom-8 left-8 bg-primary-black/80 backdrop-blur-sm px-4 py-2">
                <div className="font-mono text-accent-white text-lg">
                  <span className="text-black">
                    {String(selectedImage + 1).padStart(2, "0")}
                  </span>
                  <span className="text-black">/{carouselImages.length}</span>
                </div>
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/10 backdrop-blur-sm border border-black hover:border-black hover:bg-black/10 transition-all flex items-center justify-center group"
            >
              <ChevronLeft
                className="text-black group-hover:text-black"
                size={24}
              />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/10 backdrop-blur-sm border border-black hover:border-black hover:bg-black/10 transition-all flex items-center justify-center group"
            >
              <ChevronRight
                className="text-black group-hover:text-black"
                size={24}
              />
            </button>

            {/* Thumbnail Navigation */}
            <div className="absolute bottom-8 right-8 flex gap-2">
              {carouselImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setSelectedImage(index);
                    setIsAutoPlaying(false);
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === selectedImage
                      ? "w-8 bg-accent-gold"
                      : "bg-black/50 hover:bg-black"
                  }`}
                  aria-label={`View image ${index + 1}`}
                />
              ))}
            </div>

            {/* Auto-play Indicator */}
            <div className="absolute top-8 right-8">
              <button
                onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                className="flex items-center gap-2 bg-primary-black/50 backdrop-blur-sm px-3 py-2 border border-black hover:border-black transition-all"
              >
                <div
                  className={`w-2 h-2 rounded-full ${
                    isAutoPlaying ? "bg-black" : "bg-black"
                  }`}
                />
                <span className="text-sm text-black">
                  {isAutoPlaying ? "AUTO" : "PAUSED"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductShowcase;
