import Image from "next/image";
import React from "react";

interface CollectionCardProps {
  image: string;
  title: string;
  description: string;
}

const CollectionCard: React.FC<CollectionCardProps> = ({
  image,
  title,
  description,
}) => {
  return (
    <div className="relative w-full" style={{ paddingBottom: "100%" }}>
      <Image
        src={image}
        alt={title}
        layout="fill"
        objectFit="cover"
        className="absolute object-top top-0 left-0 w-full h-full rounded-lg"
      />
      <div className="absolute bottom-4 left-4 text-white">
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="text-sm">{description}</p>
      </div>
    </div>
  );
};

export default CollectionCard;
