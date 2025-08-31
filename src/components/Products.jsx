
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import AnimatedTitle from "./AnimatedTitle"

gsap.registerPlugin(ScrollTrigger)

const Products = () => {
  const sectionRef = useRef()
  const titleRef = useRef()
  const cardsRef = useRef([])

  const games = [
    {
      id: 1,
      title: "GTA V",
      subtitle: "Los Santos",
      description: "Experience the biggest, most diverse open world ever created with three unique protagonists.",
      image: "img/gta1.png",
      year: "2013",
      gradient: "from-yellow-600 via-orange-600 to-red-600",
    },
    {
      id: 2,
      title: "GTA San Andreas",
      subtitle: "Grove Street",
      description: "Follow CJ's journey through the early 90s in the most ambitious GTA adventure yet.",
      image: "img/gta2.png",
      year: "2004",
      gradient: "from-green-600 via-emerald-600 to-teal-600",
    },
    {
      id: 3,
      title: "GTA Vice City",
      subtitle: "Neon Nights",
      description: "Step into the neon-soaked world of 1980s Miami with Tommy Vercetti.",
      image: "img/gta3.png",
      year: "2002",
      gradient: "from-pink-600 via-purple-600 to-blue-600",
    },
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation with glitch effect
      gsap.fromTo(
        titleRef.current,
        {
          x: -200,
          opacity: 0,
          skewX: 15,
        },
        {
          x: 0,
          opacity: 1,
          skewX: 0,
          duration: 1.5,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        },
      )

      // Cards animation - alternating slide directions with flip
      cardsRef.current.forEach((card, index) => {
        if (card) {
          const direction = index % 2 === 0 ? -300 : 300

          gsap.fromTo(
            card,
            {
              x: direction,
              opacity: 0,
              rotationY: index % 2 === 0 ? -90 : 90,
              scale: 0.5,
            },
            {
              x: 0,
              opacity: 1,
              rotationY: 0,
              scale: 1,
              duration: 1.5,
              ease: "power4.out",
              delay: index * 0.3,
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                end: "bottom 15%",
                toggleActions: "play none none reverse",
              },
            },
          )

          // Continuous rotation animation instead of floating
          gsap.to(card, {
            rotationZ: index % 2 === 0 ? 2 : -2,
            duration: 4 + index * 0.5,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          })
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleCardHover = (index, isHovering) => {
    const card = cardsRef.current[index]
    if (!card) return

    if (isHovering) {
      gsap.to(card, {
        scale: 1.1,
        rotationX: 10,
        rotationY: 10,
        z: 100,
        duration: 0.6,
        ease: "power3.out",
      })

      const borderGlow = card.querySelector(".hover-glow")
      gsap.to(borderGlow, {
        opacity: 1,
        scale: 1.05,
        duration: 0.4,
        ease: "power2.out",
      })

      const image = card.querySelector(".card-image")
      gsap.to(image, {
        scale: 1.2,
        filter: "blur(2px)",
        duration: 0.5,
        ease: "power2.out",
      })

      const overlay = card.querySelector(".card-overlay")
      gsap.to(overlay, {
        opacity: 0.95,
        duration: 0.3,
        ease: "power2.out",
      })
    } else {
      gsap.to(card, {
        scale: 1,
        rotationX: 0,
        rotationY: 0,
        z: 0,
        duration: 0.6,
        ease: "power3.out",
      })

      const borderGlow = card.querySelector(".hover-glow")
      gsap.to(borderGlow, {
        opacity: 0,
        scale: 1,
        duration: 0.4,
        ease: "power2.out",
      })

      const image = card.querySelector(".card-image")
      gsap.to(image, {
        scale: 1,
        filter: "blur(0px)",
        duration: 0.5,
        ease: "power2.out",
      })

      const overlay = card.querySelector(".card-overlay")
      gsap.to(overlay, {
        opacity: 0.7,
        duration: 0.3,
        ease: "power2.out",
      })
    }
  }

  return (
    <section
      ref={sectionRef}
      className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black min-h-screen flex items-center"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div ref={titleRef} className="text-center mb-16">
                              <AnimatedTitle
          title="OTH<b>E</b>R GAMES <br />"
          containerClass="mt-5 !text-white text-center"
        />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {games.map((game, index) => (
            <div
              key={game.id}
              ref={(el) => (cardsRef.current[index] = el)}
              className="game-card relative group cursor-pointer"
              onMouseEnter={() => handleCardHover(index, true)}
              onMouseLeave={() => handleCardHover(index, false)}
              style={{
                perspective: "1000px",
                transformStyle: "preserve-3d",
              }}
            >
              <div className="relative overflow-hidden rounded-2xl bg-gray-800 shadow-2xl border border-gray-700 h-96">
                <div className="hover-glow absolute -inset-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-2xl opacity-0 blur-sm transition-all duration-300" />

                {/* Background Image */}
                <div
                  className="card-image absolute inset-0 bg-cover bg-center transition-all duration-500"
                  style={{ backgroundImage: `url(${game.image})` }}
                />

                {/* Gradient Overlay */}
                <div
                  className={`card-overlay absolute inset-0 bg-gradient-to-t ${game.gradient} opacity-70 transition-opacity duration-300`}
                />

                {/* Content */}
                <div className="relative z-10 p-6 h-full flex flex-col justify-end text-white">
                  <div className="mb-2">
                    <span className="text-sm font-semibold text-gray-200 bg-black bg-opacity-50 px-2 py-1 rounded">
                      {game.year}
                    </span>
                  </div>

                  <h3 className="text-3xl font-bold mb-2 font-mono tracking-wide">{game.title}</h3>

                  <h4 className="text-lg font-semibold mb-3 text-yellow-300">{game.subtitle}</h4>

                  <p className="text-sm text-gray-200 leading-relaxed">{game.description}</p>

                  {/* Hover Effect Border */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-yellow-400 rounded-2xl transition-colors duration-300" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export { Products }
