import ProductCard from "../cards/ProductCard";
import Title from "../ui/Title";

const placeholderProducts = [
  {
    id: 1,
    name: "Noir Elegance",
    price: "$129.99",
    image: "/image/models/b&w-man.png",
  },
  {
    id: 2,
    name: "Azure Dreams",
    price: "$99.99",
    image: "/image/models/couple2.png",
  },
  {
    id: 3,
    name: "Golden Hour",
    price: "$149.99",
    image: "/image/models/hairy.png",
  },
  {
    id: 4,
    name: "Monochrome Kiss",
    price: "$179.99",
    image: "/image/models/couple.png",
  },
  {
    id: 5,
    name: "Urban Explorer",
    price: "$119.99",
    image: "/image/models/mann.png",
  },
  {
    id: 6,
    name: "Crimson Scarf",
    price: "$89.99",
    image: "/image/models/scarf.png",
  },
  {
    id: 7,
    name: "Ivory Smile",
    price: "$199.99",
    image: "/image/models/smiling.png",
  },
  {
    id: 8,
    name: "Zebra Stripes",
    price: "$159.99",
    image: "/image/models/zebra.png",
  },
];

const ProductSection = () => {
  return (
    <section className="py-20 px-4 bg-black text-[#E8EADE] relative overflow-hidden z-10">
      <div className=" mx-auto">
        <Title
          title="Our Products"
          paragraph="Discover the finest selection of our curated products."
          className="text-[#E8EADE] mb-12"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {placeholderProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
