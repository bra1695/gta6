
import { useRef, useState } from "react"
import Button from "./Button"
import { TiLocationArrow } from "react-icons/ti"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/all"
gsap.registerPlugin(ScrollTrigger)

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(1)
  const [hasClicked, setHasClicked] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [loadedVideos, setLoadedVideos] = useState(0)
  const totalVideos = 7
  const nextVideoRef = useRef(null)

  const handleMiniVdClick = () => {
    setHasClicked(true)
    setCurrentIndex((prevIndex) => (prevIndex % totalVideos) + 1)
  }

  const handleScreenClick = () => {
    setHasClicked(true)
    setCurrentIndex((prevIndex) => (prevIndex % totalVideos) + 1)
  }

  const handleVideoLoaded = () => {
    setLoadedVideos((prev) => prev + 1)
  }

  const handleTrailerClick = () => {
    // Replace with your actual trailer URL
    window.open("https://www.youtube.com/watch?v=QdBZY2fkU-0", "_blank")
  }

  useGSAP(
    () => {
      if (hasClicked) {
        gsap.set("#next-video", { visibility: "visible" })
        gsap.to("#next-video", {
          transformOrigin: "center center",
          scale: 1,
          width: "100%",
          height: "100%",
          duration: 1,
          ease: "power1.inOut",
          onStart: () => nextVideoRef.current.play(),
        })
        gsap.from("#current-video", {
          transformOrigin: "center center",
          scale: 0,
          duration: 1.5,
          ease: "power1.inOut",
        })
      }
    },
    {
      dependencies: [currentIndex],
      revertOnUpdate: true,
    },
  )

  useGSAP(() => {
    gsap.set("#video-frame", {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", // Full rectangle initially
      borderRadius: "0%",
      scale: 1,
      boxShadow: "none",
    })

    gsap.fromTo(
      "#video-frame",
      {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", // Start with full screen
        scale: 1,
        boxShadow: "none",
      },
      {
        clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)", // Animate to star shape
        scale: 1,
        boxShadow:
          "0 0 50px rgba(255, 215, 0, 0.8), 0 0 100px rgba(255, 215, 0, 0.4), 0 0 150px rgba(255, 215, 0, 0.2)",
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: "#video-frame",
          start: "top top", // Start when video frame top hits viewport top
          end: "bottom center", // End when video frame bottom hits viewport center
          scrub: 1,
        },
      },
    )

    gsap.to("#video-frame", {
      boxShadow: "0 0 80px rgba(255, 215, 0, 1), 0 0 120px rgba(255, 215, 0, 0.6), 0 0 180px rgba(255, 215, 0, 0.3)",
      duration: 2,
      ease: "power2.inOut",
      yoyo: true,
      repeat: -1,
      scrollTrigger: {
        trigger: "#video-frame",
        start: "center center",
        end: "bottom center",
        toggleActions: "play pause resume pause",
      },
    })

    gsap.fromTo(
      "#gta-title",
      {
        opacity: 0,
        scale: 0.5,
        y: 50,
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1,
        ease: "back.out(1.7)",
      },
    )

    gsap.fromTo(
      "#trailer-button",
      {
        opacity: 0,
        y: 30,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.3,
        ease: "power2.out",
      },
    )
  })

  const getVideoSrc = (index) => `videos/hero-${index}.mp4`

  return (
    <div className="relative h-dvh w-screen overflow-x-hidden">
      <div
        id="video-frame"
        className="relative z-10 h-dvh w-screen overflow-hidden bg-blue-75 cursor-pointer"
        onClick={handleScreenClick}
      >
        <div>
          <div className="mask-clip-path absolute-center absolute z-50 size-64 cursor-pointer overflow-hidden rounded-lg">
            <div
              onClick={handleMiniVdClick}
              className="origin-center scale-50 opacity-0 transition-all duration-500 ease-in hover:scale-100 hover:opacity-100"
            >
              <video
                ref={nextVideoRef}
                src={getVideoSrc((currentIndex % totalVideos) + 1)}
                loop
                muted
                id="current-video"
                className="size-64 origin-center scale-150 object-cover object-center"
                onLoadedData={handleVideoLoaded}
              />
            </div>
          </div>
          <video
            ref={nextVideoRef}
            src={getVideoSrc(currentIndex)}
            loop
            muted
            id="next-video"
            className="absolute-center invisible absolute z-20 size-64 object-cover object-center"
            onLoadedData={handleVideoLoaded}
          />
          <video
            src={getVideoSrc(currentIndex === totalVideos - 1 ? 1 : currentIndex)}
            autoPlay
            loop
            muted
            className="absolute left-0 top-0 size-full object-cover object-center"
            onLoadedData={handleVideoLoaded}
          />

          <div className="absolute inset-0 z-40 flex flex-col items-center justify-center">
<h1
  id="gta-title"
  className="special-font text-8xl md:text-9xl lg:text-[12rem] font-bold drop-shadow-2xl mb-8 tracking-wider 
             bg-gradient-to-r from-[#826092] via-[#b76a9f] to-[#e39986] 
             bg-clip-text text-transparent"
  style={{
    textShadow: "0 0 20px rgba(255, 255, 255, 0.5), 0 0 40px rgba(255, 255, 255, 0.3)",
    fontFamily: "Impact, Arial Black, sans-serif",
  }}
>
  <b>G</b><span>T</span><b>A</b>
</h1>

            <div id="trailer-button">
              <Button
                id="watch-trailer"
                title="Watch Trailer"
                leftIcon={<TiLocationArrow />}
                containerClass="bg-gradient-to-r from-[#826092] via-[#b76a9f] to-[#e39986]  flex-center gap-2 px-8 py-4 text-lg font-bold transition-all duration-300 transform hover:scale-105 shadow-2xl border-2 border-white"
                onClick={handleTrailerClick}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
