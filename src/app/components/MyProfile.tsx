'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const MyProfile: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const lineRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    // Ensure we're on the client side
    if (typeof window === 'undefined') return;

    const ctx = gsap.context(() => {

      // 3. Scale Animation with Scrub
      gsap.fromTo(scaleRef.current,
        { scale: 0.5, rotation: -15 },
        {
          scale: 1,
          rotation: 0,
          scrollTrigger: {
            trigger: scaleRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1, // Smooth scrubbing effect
          }
        }
      );

      // 8. Horizontal Scroll Section
      const sections = gsap.utils.toArray(".horizontal-section");
      if (sections.length > 0) {
        gsap.to(sections, {
          xPercent: -100 * (sections.length - 1),
          ease: "none",
          scrollTrigger: {
            trigger: ".horizontal-container",
            pin: true,
            scrub: 1,
            snap: 1 / (sections.length - 1),
            end: () => "+=" + (document.querySelector(".horizontal-container") as HTMLElement)?.offsetWidth,
          }
        });
      }

    }, containerRef);

    // Cleanup function
    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  useEffect(() => {
    const el = imageRef.current;

    // Initial animation - image comes from right
    gsap.fromTo(
      el,
      {
        x: "100vw", opacity: 0,
        filter: "grayscale(0%) brightness(120%) contrast(70%)",
      },
      {
        x: "0vw",
        opacity: 1,
        duration: 3.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 10%",
          end: "top 30%",
          toggleActions: "play none none reverse", // reverse on scroll back
        },
      }
    );
  }, []);

  useEffect(() => {
    const el = imageRef.current;

    // Initial animation - image comes from right
    gsap.to(el, {
      filter: "grayscale(30%) brightness(50%) contrast(120%)",
      x: "-30vw",
      scrollTrigger: {
        trigger: imageRef.current,
        start: "top bottom", // when image enters bottom of screen
        end: "bottom top",   // until it exits top
        scrub: true,         // ties the animation to scroll position
      },
    });

  }, []);

  // stripe
  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;

    const textWidth = strip.scrollWidth;

    gsap.fromTo(
      strip,
      { x: window.innerWidth },
      {
        x: -textWidth,
        duration: 460,
        ease: 'linear',
        repeat: -1,
      }
    );
  }, []);

  useEffect(() => {
    if (!pathRef.current || !lineRef.current) return;

    gsap.fromTo(
      pathRef.current,
      { strokeDashoffset: 2400 },
      {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: lineRef.current,
          start: 'top center',
          end: 'bottom bottom',
          scrub: true,
        },
      }
    );
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen  text-white overflow-x-hidden">
      {/* Header */}
      <div
        className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-black overflow-hidden relative bg-no-repeat bg-cover bg-center"
        style={{ backgroundImage: "url('/blk.png')" }}
      >
        <svg
          ref={lineRef}
          className="absolute left-0 -translate-x-1/3 w-[500px] h-[2000px] opacity-40 z-0 pointer-events-none"
          viewBox="0 0 200 2000"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            ref={pathRef}
            d="M100 0 C190 100, 200 400, 100 400 C150 800, 300 1000, 100 1200 C150 1400, 50 1600, 100 1800"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="2000"
            strokeDashoffset="2000"
          />
        </svg>
        <div className="p-8 text-center">
          {/* <h1 className="text-4xl font-bold mb-4">Nav Here</h1> */}
        </div>
        <div className="px-10 md:px-20">
          <div className="h-[30vh]" />
          <div className="pe-[10vw] relative">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 10 }}
              className="alex-brush-regular font-thin text-4xl md:text-5xl text-white opacity-80 relative after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-white after:w-0 after:animate-underlineGrow"
            >
              I am an Experienced Software Engineer specializing in full-stack development with Next.js, React, and Spring Boot microservices. At EW Balasuriya &amp; Co, I've built enterprise applications using modern architectures, optimized cloud deployments (AWS/GCS), and implemented real-time systems with WebSockets. My technical expertise spans from UI development with TailwindCSS to containerized backend solutions with Docker, always focused on delivering high-performance, user-centric applications
            </motion.p>
          </div>
        </div>

        {/* Animated image */}
        <div className="absolute -right-20 -bottom-32 pointer-events-none">
          <img
            ref={imageRef}
            src="/b.png"
            alt="gsap"
            className="w-[50vw] glitch-img mx-auto filter opacity-0 drop-shadow-[0_0_0px_#00fff7]"
          />
        </div>

        {/* Marquee strip */}
        <div className="absolute bottom-20 w-full bg-transparent py-2 overflow-hidden">
          <div
            ref={stripRef}
            className="whitespace-nowrap text-white font-bold text-9xl animate-marquee"
          >
            {Array.from({ length: 20 }).map((_, idx) => (
              <span
                key={idx}
                className="me-[70vw] inline-block stroke-text"
              >
                Janith Sandaru Dissanayaka
              </span>
            ))}
          </div>
        </div>

      </div>


      {/* 1. Horizontal Scroll Section */}
      <div className="horizontal-container h-screen overflow-hidden">
        <div className="flex h-full">
          {[1, 2, 3, 4].map((num) => (
            <div
              key={num}
              className={`horizontal-section min-w-full h-full flex items-center justify-center text-6xl font-bold ${num === 1 ? 'bg-gray-500' :
                num === 2 ? 'bg-blue-500' :
                  num === 3 ? 'bg-green-500' : 'bg-purple-500'
                }`}
            >
              Section {num}
            </div>
          ))}
        </div>
      </div>


      {/* 2. Scale with Scrub */}
      <section className="min-h-screen flex items-center justify-center">
        <div ref={scaleRef} className="text-center p-8 bg-red-500/20 rounded-lg">
          <h2 className="text-3xl font-bold mb-4">Scale with Scrub</h2>
          <p className="text-lg">This element scales and rotates based on scroll position</p>
          <div className="mt-4 p-4 bg-red-500/30 rounded">
            <code className="text-sm">scrub: 1 (smooth scrubbing)</code>
          </div>
        </div>
      </section>


      {/* Footer */}
      <div className="h-96 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">End of Demo</h2>
          <p className="text-lg opacity-80">Scroll back up to see animations in reverse!</p>
        </div>
      </div>

      <style jsx>{`
       .stroke-text {
        -webkit-text-stroke: 1.5px #ffffff;
        color: transparent;
      }
        
      `}</style>
    </div>
  );
};

export default MyProfile;