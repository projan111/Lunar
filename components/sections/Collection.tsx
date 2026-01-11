"use client";
import React, { useState, useEffect } from "react";
import CollectionCard from "../cards/CollectionCard";
import Title from "../ui/Title";
import Carousel from "../ui/Carousel";

const collections = [
  {
    image: "/image/models/smiling.png",
    title: "Men's Collection",
    description: "Explore now",
  },
  {
    image: "/image/models/emotion.png",
    title: "Women's Collection",
    description: "Explore now",
  },
  {
    image: "/image/models/both.png",
    title: "Couple's Collection",
    description: "Explore now",
  },
  {
    image: "/image/models/zebra.png",
    title: "Women's Fashion",
    description: "Explore now",
  },
  {
    image: "/image/models/side-flip.png",
    title: "Summer Collection",
    description: "Explore now",
  },
];

const Collection = () => {
  const [slidesToShow, setSlidesToShow] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSlidesToShow(4);
      } else if (window.innerWidth >= 768) {
        setSlidesToShow(2);
      } else {
        setSlidesToShow(1);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section className="py-20 px-4 bg-black z-10 relative">
      <div className="mx-auto">
        <Title
          title="Our Collections"
          paragraph="Explore our latest collections of fashion items."
          className="text-[#E8EADE]"
        />
        <div className="mt-12">
          <Carousel slidesToShow={slidesToShow} gap={16}>
            {collections.map((collection, index) => (
              <CollectionCard
                key={index}
                image={collection.image}
                title={collection.title}
                description={collection.description}
              />
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default Collection;
