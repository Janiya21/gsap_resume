'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const GSAPScrollTriggerDemo: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const fadeInRef = useRef<HTMLDivElement>(null);
  const slideInRef = useRef<HTMLDivElement>(null);
  const scaleRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const batchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Ensure we're on the client side
    if (typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      // 1. Basic Fade In Animation
      gsap.fromTo(fadeInRef.current, 
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: fadeInRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
            markers: true, // Shows debug markers
          }
        }
      );

      // 2. Slide In from Left
      gsap.fromTo(slideInRef.current,
        { x: -100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          scrollTrigger: {
            trigger: slideInRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          }
        }
      );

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
            markers: true,
          }
        }
      );

      // 4. Pin Element (Sticky Effect)
      ScrollTrigger.create({
        trigger: pinRef.current,
        start: "top center",
        end: "bottom center",
        pin: true,
        pinSpacing: true,
        markers: true,
        onEnter: () => console.log("Pin element entered"),
        onLeave: () => console.log("Pin element left"),
      });

      // 5. Timeline Animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
          markers: true,
        }
      });

    //   tl.from(timelineRef.current?.children[0], { x: -200, opacity: 0, duration: 0.8 })
    //     .from(timelineRef.current?.children[1], { y: 100, opacity: 0, duration: 0.8 }, "-=0.4")
    //     .from(timelineRef.current?.children[2], { scale: 0, rotation: 180, duration: 0.8 }, "-=0.4");

      // 6. Progress-based Animation
      gsap.to(progressRef.current, {
        rotation: 360,
        scale: 1.5,
        scrollTrigger: {
          trigger: progressRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 2,
          onUpdate: (self) => {
            // Update progress indicator
            const progress = Math.round(self.progress * 100);
            if (progressRef.current) {
              progressRef.current.setAttribute('data-progress', `${progress}%`);
            }
          }
        }
      });

      // 7. Batch Animation (Multiple Elements)
      ScrollTrigger.batch(batchRef.current?.children as any, {
        onEnter: (elements) => {
          gsap.fromTo(elements, 
            { y: 60, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, stagger: 0.15 }
          );
        },
        onLeave: (elements) => {
          gsap.to(elements, { opacity: 0.3, duration: 0.5 });
        },
        onEnterBack: (elements) => {
          gsap.to(elements, { opacity: 1, duration: 0.5 });
        },
        start: "top 90%",
        end: "bottom 10%",
      });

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
            markers: true,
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

  return (
    <div ref={containerRef} className="min-h-screen bg-gradient-to-b from-purple-900 via-blue-900 to-indigo-900 text-white">
      {/* Header */}
      <div className="p-8 text-center">
        <h1 className="text-4xl font-bold mb-4">GSAP ScrollTrigger Learning Demo</h1>
        <p className="text-lg opacity-80">Scroll down to see various ScrollTrigger animations in action</p>
      </div>

      {/* Spacer */}
      <div className="h-96"></div>

      {/* 1. Fade In Animation */}
      <section className="min-h-screen flex items-center justify-center">
        <div ref={fadeInRef} className="text-center p-8 bg-white/10 rounded-lg backdrop-blur-sm">
          <h2 className="text-3xl font-bold mb-4">Fade In Animation</h2>
          <p className="text-lg">This element fades in from bottom with toggleActions</p>
          <div className="mt-4 p-4 bg-yellow-500/20 rounded">
            <code className="text-sm">toggleActions: "play none none reverse"</code>
          </div>
        </div>
      </section>

      {/* 2. Slide In Animation */}
      <section className="min-h-screen flex items-center justify-center">
        <div ref={slideInRef} className="text-center p-8 bg-green-500/20 rounded-lg">
          <h2 className="text-3xl font-bold mb-4">Slide In from Left</h2>
          <p className="text-lg">Element slides in from the left side</p>
          <div className="mt-4 p-4 bg-green-500/30 rounded">
            <code className="text-sm">fromTo: x: -100 → x: 0</code>
          </div>
        </div>
      </section>

      {/* 3. Scale with Scrub */}
      <section className="min-h-screen flex items-center justify-center">
        <div ref={scaleRef} className="text-center p-8 bg-red-500/20 rounded-lg">
          <h2 className="text-3xl font-bold mb-4">Scale with Scrub</h2>
          <p className="text-lg">This element scales and rotates based on scroll position</p>
          <div className="mt-4 p-4 bg-red-500/30 rounded">
            <code className="text-sm">scrub: 1 (smooth scrubbing)</code>
          </div>
        </div>
      </section>

      {/* 4. Pinned Element */}
      <div className="h-96"></div>
      <section ref={pinRef} className="h-screen flex items-center justify-center bg-orange-500/20">
        <div className="text-center p-8">
          <h2 className="text-3xl font-bold mb-4">Pinned Element</h2>
          <p className="text-lg">This section stays fixed while you scroll</p>
          <div className="mt-4 p-4 bg-orange-500/30 rounded">
            <code className="text-sm">pin: true, pinSpacing: true</code>
          </div>
        </div>
      </section>
      <div className="h-96"></div>

      {/* 5. Timeline Animation */}
      <section className="min-h-screen flex items-center justify-center">
        <div ref={timelineRef} className="text-center p-8 bg-cyan-500/20 rounded-lg">
          <h2 className="text-3xl font-bold mb-4">Timeline Animation</h2>
          <p className="text-lg">Multiple animations sequenced together</p>
          <div className="mt-4 p-4 bg-cyan-500/30 rounded">
            <code className="text-sm">gsap.timeline() with staggered animations</code>
          </div>
        </div>
      </section>

      {/* 6. Progress-based Animation */}
      <section className="min-h-screen flex items-center justify-center">
        <div 
          ref={progressRef} 
          className="w-32 h-32 bg-pink-500 rounded-full flex items-center justify-center text-2xl font-bold"
          data-progress="0%"
        >
          <span>Rotate</span>
        </div>
      </section>

      {/* 7. Batch Animation */}
      <section className="min-h-screen flex items-center justify-center">
        <div ref={batchRef} className="grid grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <div key={num} className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-xl font-bold">
              {num}
            </div>
          ))}
        </div>
      </section>

      {/* 8. Horizontal Scroll Section */}
      <div className="horizontal-container h-screen overflow-hidden">
        <div className="flex h-full">
          {[1, 2, 3, 4].map((num) => (
            <div 
              key={num} 
              className={`horizontal-section min-w-full h-full flex items-center justify-center text-6xl font-bold ${
                num === 1 ? 'bg-red-500' : 
                num === 2 ? 'bg-blue-500' : 
                num === 3 ? 'bg-green-500' : 'bg-purple-500'
              }`}
            >
              Section {num}
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="h-96 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">End of Demo</h2>
          <p className="text-lg opacity-80">Scroll back up to see animations in reverse!</p>
        </div>
      </div>
    </div>
  );
};

export default GSAPScrollTriggerDemo;