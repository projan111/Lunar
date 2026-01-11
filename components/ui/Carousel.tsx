"use client";
import React, { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselProps {
  children: React.ReactNode;
  slidesToShow?: number;
  gap?: number;
}

const Carousel: React.FC<CarouselProps> = ({
  children,
  slidesToShow = 1,
  gap = 0,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [translateX, setTranslateX] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const items = React.Children.toArray(children);
  const totalItems = items.length;

  const nextSlide = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex + 1) % (totalItems - slidesToShow + 1)
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? totalItems - slidesToShow : prevIndex - 1
    );
  };

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    const pageX = "touches" in e ? e.touches[0].pageX : e.pageX;
    setStartX(pageX);
    setTranslateX(0);
  };

  const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    const pageX = "touches" in e ? e.touches[0].pageX : e.pageX;
    setTranslateX(pageX - startX);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (translateX < -50) {
      nextSlide();
    } else if (translateX > 50) {
      prevSlide();
    }
    setTranslateX(0);
  };

  return (
    <div className="relative w-full">
      <div
        className="overflow-hidden"
        ref={carouselRef}
        onMouseDown={handleDragStart}
        onMouseMove={handleDragMove}
        onMouseUp={handleDragEnd}
        onMouseLeave={handleDragEnd}
        onTouchStart={handleDragStart}
        onTouchMove={handleDragMove}
        onTouchEnd={handleDragEnd}
      >
        <div
          className="flex"
          style={{
            transform: `translateX(calc(-${
              currentIndex * (100 / slidesToShow)
            }% - ${currentIndex * gap}px + ${translateX}px))`,
            transition: isDragging ? "none" : "transform 0.5s ease-in-out",
            width: `100%`,
            gap: `${gap}px`,
          }}
        >
          {items.map((item, index) => (
            <div
              className="flex-shrink-0"
              style={{
                flexBasis: `calc(${100 / slidesToShow}% - ${
                  (gap * (slidesToShow - 1)) / slidesToShow
                }px)`,
              }}
              key={index}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
      <>
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full"
        >
          <ChevronRight size={24} />
        </button>
      </>
    </div>
  );
};

export default Carousel;
