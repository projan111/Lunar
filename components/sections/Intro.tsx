"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Title from "../ui/Title";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const Intro = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftImageRef = useRef<HTMLDivElement>(null);
  const rightImageRef = useRef<HTMLDivElement>(null);
  const centerTextRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  // Sample images - replace with your actual images
  const MALE_MODEL = "/image/home/mann.png";
  const FEMALE_MODEL = "/image/home/womann.png";

  useEffect(() => {
    // GSAP Animations
    const ctx = gsap.context(() => {
      // Set initial positions
      gsap.set(leftImageRef.current, {
        x: "-100%",
        rotationY: 15,
        scale: 1.1,
        filter: "brightness(0.8) contrast(1.2)",
      });

      gsap.set(rightImageRef.current, {
        x: "100%",
        rotationY: -15,
        scale: 1.1,
        filter: "brightness(0.8) contrast(1.2)",
      });

      gsap.set([centerTextRef.current, dividerRef.current], {
        opacity: 0,
        scale: 0.8,
      });

      gsap.set(overlayRef.current, {
        opacity: 0,
      });

      // Main timeline
      const mainTL = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=150%",
          scrub: 1.5,
          pin: true,
          anticipatePin: 1,
          markers: false,
        },
      });

      // Images slide in
      mainTL
        .to(
          leftImageRef.current,
          {
            x: "0%",
            rotationY: 0,
            scale: 1,
            filter: "brightness(1) contrast(1)",
            duration: 2,
            ease: "power4.out",
          },
          0
        )
        .to(
          rightImageRef.current,
          {
            x: "0%",
            rotationY: 0,
            scale: 1,
            filter: "brightness(1) contrast(1)",
            duration: 2,
            ease: "power4.out",
          },
          0
        );

      // Overlay appears
      mainTL.to(
        overlayRef.current,
        {
          opacity: 1,
          duration: 1.5,
        },
        1
      );

      // Divider grows from center
      mainTL.to(
        dividerRef.current,
        {
          opacity: 1,
          scale: 1,
          width: "2px",
          height: "70%",
          duration: 1.5,
          ease: "power3.out",
        },
        1.5
      );

      // Text appears
      mainTL.to(
        centerTextRef.current,
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "back.out(1.7)",
        },
        2
      );

      // After main animation, continue with subtle movements
      const floatTL = gsap.timeline({
        repeat: -1,
        yoyo: true,
      });

      floatTL
        .to(leftImageRef.current, {
          y: "-20px",
          duration: 3,
          ease: "sine.inOut",
        })
        .to(
          leftImageRef.current,
          {
            y: "0px",
            duration: 3,
            ease: "sine.inOut",
          },
          ">"
        );

      const floatTL2 = gsap.timeline({
        repeat: -1,
        yoyo: true,
      });

      floatTL2
        .to(rightImageRef.current, {
          y: "20px",
          duration: 3.5,
          ease: "sine.inOut",
        })
        .to(
          rightImageRef.current,
          {
            y: "0px",
            duration: 3.5,
            ease: "sine.inOut",
          },
          ">"
        );

      // Hover effects
      const images = [leftImageRef.current, rightImageRef.current];
      images.forEach((image, index) => {
        if (!image) return;

        image.addEventListener("mouseenter", () => {
          gsap.to(image, {
            scale: 1.05,
            filter: "brightness(1.2) contrast(1.1)",
            duration: 0.5,
            ease: "power2.out",
          });

          // Show label
          const label = image.querySelector(".image-label");
          if (label) {
            gsap.to(label, {
              opacity: 1,
              y: 0,
              duration: 0.3,
            });
          }
        });

        image.addEventListener("mouseleave", () => {
          gsap.to(image, {
            scale: 1,
            filter: "brightness(1) contrast(1)",
            duration: 0.5,
            ease: "power2.out",
          });

          // Hide label
          const label = image.querySelector(".image-label");
          if (label) {
            gsap.to(label, {
              opacity: 0,
              y: 20,
              duration: 0.3,
            });
          }
        });
      });

      // Text glow animation
      const textGlow = gsap.timeline({
        repeat: -1,
        yoyo: true,
      });

      textGlow.to(".gradient-text", {
        backgroundPosition: "200% center",
        duration: 4,
        ease: "linear",
      });

      // Scroll indicator animation
      const scrollIndicator = gsap.timeline({
        repeat: -1,
      });

      scrollIndicator
        .to(".scroll-indicator", {
          y: 10,
          opacity: 0.5,
          duration: 1,
          ease: "power1.inOut",
        })
        .to(".scroll-indicator", {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power1.inOut",
        });

      // Cleanup
      return () => {
        mainTL.kill();
        floatTL.kill();
        floatTL2.kill();
        textGlow.kill();
        scrollIndicator.kill();
      };
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen bg-black overflow-hidden"
    >
      {/* Fixed container that pins during scroll */}
      <div className="sticky top-0 h-screen w-full">
        {/* Images Container */}
        <div className="relative w-full h-full">
          {/* Left Image */}
          <div
            ref={leftImageRef}
            className="absolute left-0 top-0 w-1/3 h-full overflow-hidden z-10 cursor-pointer"
          >
            {/* Image */}
            <div className="relative w-full h-full">
              <Image
                src={MALE_MODEL}
                alt="Male Fashion Model"
                fill
                className="object-contain"
                priority
                sizes="20vw"
              />

              {/* Label */}
              <div className="image-label absolute bottom-12 left-12 opacity-0 translate-y-20">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-1 bg-accent-gold" />
                  <span className="font-serif text-2xl text-accent-white tracking-widest">
                    MASCOLINE ESSENCE
                  </span>
                  <div className="w-8 h-1 bg-accent-gold" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div
            ref={rightImageRef}
            className="absolute right-0 top-0 w-1/3 h-full overflow-hidden z-10 cursor-pointer"
          >
            {/* Image */}
            <div className="relative w-full h-full">
              <Image
                src={FEMALE_MODEL}
                alt="Female Fashion Model"
                fill
                className="object-contain"
                priority
                sizes="20vw"
              />

              {/* Label */}
              <div className="image-label absolute bottom-12 right-12 opacity-0 translate-y-20 text-right">
                <div className="flex items-center gap-3 justify-end">
                  <div className="w-8 h-1 bg-accent-silver" />
                  <span className="font-serif text-2xl text-accent-white tracking-widest">
                    FEMININE GRACE
                  </span>
                  <div className="w-8 h-1 bg-accent-silver" />
                </div>
              </div>
            </div>
          </div>

          {/* Center Overlay */}
          <div
            ref={overlayRef}
            className="absolute inset-0 z-20 pointer-events-none"
          >
            {/* Radial gradient at center */}
            <div className="absolute inset-0 bg-radial-gradient(circle_at_center, transparent_30%, rgba(10, 10, 10, 0.8)_70%)" />

            {/* Light beam effect */}
            <div className="absolute left-1/2 top-0 bottom-0 w-100 -translate-x-1/2 bg-linear-to-b from-transparent via-accent-gold/10 to-transparent" />
          </div>

          {/* Center Divider */}
          <div
            ref={dividerRef}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 origin-center"
          >
            <div className="relative w-1 h-0">
              {/* Main line with gradient */}
              <div className="absolute inset-0 bg-linear-to-b from-accent-gold via-accent-silver to-accent-copper" />

              {/* Glow effect */}
              <div className="absolute inset-0 bg-linear-to-b from-accent-gold/50 via-accent-silver/50 to-accent-copper/50 " />
            </div>
          </div>

          {/* Center Text */}
          <div
            ref={centerTextRef}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-40 text-center pointer-events-none"
          >
            <div className="relative">
              {/* Background glow */}

              <Title
                title="Redefining Modern Elegance"
                paragraph="Where style transcends boundaries and unites contrasts."
              />
            </div>
          </div>

          {/* Particles Container */}
          <div
            ref={particlesRef}
            className="absolute inset-0 z-10 pointer-events-none"
          />
        </div>
      </div>

      {/* Global styles */}
      <style jsx global>{`
        @keyframes particleFloat {
          0%,
          100% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10%,
          90% {
            opacity: 0.3;
          }
          50% {
            transform: translateY(-20px) translateX(10px);
            opacity: 0.6;
          }
        }

        .gradient-text {
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-size: 200% auto;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #0a0a0a;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #d4af37, #c0c0c0);
          border-radius: 4px;
        }
      `}</style>
    </section>
  );
};

export default Intro;
