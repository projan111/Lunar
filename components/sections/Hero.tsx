"use client";

import { motion } from "framer-motion";
import Title from "../ui/Title";

const Hero = () => {
  return (
    <section className="relative min-h-screen w-full flex items-end justify-left overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="fixed inset-0 bg-[url('/image/models/both.png')] opacity-80" />
      </div>

      {/* Content */}
      <div className="relative z-10 px-4 text-left">
        <motion.div className="mb-4">
          <Title
            title="Redefining Modern Elegance"
            paragraph="Where avant-garde design meets timeless sophistication in every stitch."
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
