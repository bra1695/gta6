"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import AnimatedTitle from "./AnimatedTitle"

gsap.registerPlugin(ScrollTrigger)

const GTAVideoSection = () => {
  const sectionRef = useRef()
  const videoRef = useRef()
  const textRefs = useRef([])
  const titleRef = useRef()

  const textContent = [
    {
      id: 1,
      title: "The Beginning",
      description:
        "Every legend starts somewhere. In the streets of Liberty City, Vice City, and Los Santos, stories unfold that define generations.",
      delay: 0,
    },
    {
      id: 2,
      title: "Rise to Power",
      description:
        "From small-time criminals to empire builders, witness the transformation that changed gaming forever.",
      delay: 0.3,
    },
    {
      id: 3,
      title: "Legacy Lives On",
      description:
        "Three decades of groundbreaking gameplay, unforgettable characters, and endless possibilities await.",
      delay: 0.6,
    },
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      const video = videoRef.current

      if (video) {
        // Set video to start paused
        video.pause()

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            // Control video playback based on scroll progress
            const progress = self.progress
            const videoDuration = video.duration || 0

            if (videoDuration > 0) {
              video.currentTime = progress * videoDuration

              // Play video when scrolling forward, pause when not scrolling
              if (self.direction === 1 && progress > 0.1 && progress < 0.9) {
                video.play().catch(() => {}) // Catch autoplay restrictions
              } else {
                video.pause()
              }
            }
          },
        })

        gsap.fromTo(
          titleRef.current,
          {
            y: 100,
            opacity: 0,
            skewX: 10,
          },
          {
            y: 0,
            opacity: 1,
            skewX: 0,
            duration: 1.5,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: titleRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          },
        )

        textRefs.current.forEach((textEl, index) => {
          if (textEl) {
            gsap.fromTo(
              textEl,
              {
                x: index % 2 === 0 ? -200 : 200,
                opacity: 0,
                rotationY: index % 2 === 0 ? -45 : 45,
              },
              {
                x: 0,
                opacity: 1,
                rotationY: 0,
                duration: 1.2,
                ease: "power3.out",
                delay: textContent[index].delay,
                scrollTrigger: {
                  trigger: textEl,
                  start: "top 85%",
                  toggleActions: "play none none reverse",
                },
              },
            )

            gsap.to(textEl, {
              y: index % 2 === 0 ? -10 : 10,
              duration: 3 + index * 0.5,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
            })
          }
        })

        gsap.fromTo(
          videoRef.current,
          {
            scale: 0.8,
            opacity: 0,
            rotationX: -15,
          },
          {
            scale: 1,
            opacity: 1,
            rotationX: 0,
            duration: 2,
            ease: "power4.out",
            scrollTrigger: {
              trigger: videoRef.current,
              start: "top 70%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black py-20 px-4 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
                  <AnimatedTitle
          title="TH<b>E</b> Story <br />"
          containerClass="mt-5 !text-white text-center"
        />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl" style={{ perspective: "1000px" }}>
              <video
                ref={videoRef}
                className="w-full h-auto rounded-2xl"
                muted
                playsInline
                preload="metadata"
                style={{ transformStyle: "preserve-3d" }}
              >
                <source src="videos/hero-3.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/30 rounded-2xl pointer-events-none" />
              <div className="absolute inset-0 border-2 border-red-500/20 rounded-2xl pointer-events-none" />
            </div>
          </div>

          <div className="space-y-12">
            {textContent.map((item, index) => (
              <div
                key={item.id}
                ref={(el) => (textRefs.current[index] = el)}
                className="text-content-item"
                style={{ perspective: "800px" }}
              >
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:border-red-500/30 transition-colors duration-300">
                  <h3 className="text-2xl font-bold text-white mb-4 font-mono tracking-wide">{item.title}</h3>
                  <p className="text-gray-300 leading-relaxed text-lg">{item.description}</p>

                  <div className="mt-4 flex items-center space-x-2">
                    <div className="w-12 h-0.5 bg-gradient-to-r  from-[#826092] via-[#b76a9f] to-[#e39986]"></div>
                    <div className="w-2 h-2 bg-[#e39986] rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export { GTAVideoSection }
