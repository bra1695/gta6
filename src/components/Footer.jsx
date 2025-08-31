"use client"

import {
  FaDiscord,
  FaTwitter,
  FaYoutube,
  FaMedium,
  FaGamepad,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const socialLinks = [
  { href: "https://discord.com", icon: <FaDiscord />, name: "Discord" },
  { href: "https://twitter.com", icon: <FaTwitter />, name: "Twitter" },
  { href: "https://youtube.com", icon: <FaYoutube />, name: "YouTube" },
  { href: "https://medium.com", icon: <FaMedium />, name: "Medium" },
]

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#games", label: "Games" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
]

const gameLinks = [
  { href: "#gta-v", label: "GTA V" },
  { href: "#san-andreas", label: "San Andreas" },
  { href: "#vice-city", label: "Vice City" },
  { href: "#upcoming", label: "Upcoming" },
]

const Footer = () => {
  const footerRef = useRef()
  const logoRef = useRef()
  const socialRef = useRef()
  const linksRef = useRef()

  useEffect(() => {
    const footer = footerRef.current
    const logo = logoRef.current
    const social = socialRef.current
    const links = linksRef.current

    gsap.fromTo(
      footer,
      {
        y: 100,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footer,
          start: "top 90%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      },
    )

    gsap.to(logo, {
      scale: 1.1,
      duration: 2,
      ease: "power2.inOut",
      repeat: -1,
      yoyo: true,
    })

    gsap.fromTo(
      social.children,
      {
        y: 30,
        opacity: 0,
        rotation: -180,
      },
      {
        y: 0,
        opacity: 1,
        rotation: 0,
        duration: 0.8,
        ease: "back.out(1.7)",
        stagger: 0.1,
        scrollTrigger: {
          trigger: social,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      },
    )

    gsap.fromTo(
      links.children,
      {
        x: -50,
        opacity: 0,
      },
      {
        x: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: links,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      },
    )
  }, [])

  return (
    <footer
      ref={footerRef}
      className="relative w-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white overflow-hidden"
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml,%3Csvg width=60 height=60 viewBox=0 0 60 60 xmlns=http://www.w3.org/2000/svg%3E%3Cg fill=none fillRule=evenodd%3E%3Cg fill=%23ffffff fillOpacity=0.1%3E%3Ccircle cx=30 cy=30 r=2/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      </div>

      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r  from-[#826092] via-[#b76a9f] to-[#e39986] animate-pulse"></div>

      <div className="relative container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div ref={logoRef} className="flex items-center space-x-2">
              <FaGamepad className="text-3xl  text-[#e39986]" />
              <h3 className="text-2xl font-bold bg-gradient-to-r  from-[#826092] via-[#b76a9f] to-[#e39986]  bg-clip-text text-transparent">
                GTA Universe
              </h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Experience the ultimate gaming universe with cutting-edge graphics, immersive storylines, and endless
              adventures.
            </p>
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <FaMapMarkerAlt className=" text-[#e39986]" />
              <span>Los Santos, Vice City & San Andreas</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white border-b border-gray-700 pb-2">Quick Links</h4>
            <div ref={linksRef} className="space-y-2">
              {quickLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="block text-gray-400 hover:text-blue-400 transition-colors duration-300 text-sm hover:translate-x-2 transform transition-transform"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Games */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white border-b border-gray-700 pb-2">Games</h4>
            <div className="space-y-2">
              {gameLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="block text-gray-400 hover:text-purple-400 transition-colors duration-300 text-sm hover:translate-x-2 transform transition-transform"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact & Social */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white border-b border-gray-700 pb-2">Connect</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <FaEnvelope className=" text-[#e39986]" />
                <span>contact@gtauniverse.com</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <FaPhone className=" text-[#e39986]" />
                <span>+1 (555) GTA-GAME</span>
              </div>
            </div>

            <div ref={socialRef} className="flex space-x-4 pt-2">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative p-3  from-bg--[#826092] via-bg-[#b76a9f] to-bg-[#e39986] rounded-full hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500 transition-all duration-300 transform hover:scale-110 hover:rotate-12"
                  title={link.name}
                >
                  <div className="text-lg group-hover:text-white transition-colors duration-300">{link.icon}</div>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r  from-[#826092] via-[#b76a9f] to-[#e39986] opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © 2024 GTA Universe. All rights reserved. Built with passion for gaming.
            </p>

            <div className="flex items-center space-x-6 text-sm">
              <a
                href="#privacy"
                className="text-gray-400 hover:text-blue-400 transition-colors duration-300 hover:underline"
              >
                Privacy Policy
              </a>
              <a
                href="#terms"
                className="text-gray-400 hover:text-blue-400 transition-colors duration-300 hover:underline"
              >
                Terms of Service
              </a>
              <a
                href="#cookies"
                className="text-gray-400 hover:text-blue-400 transition-colors duration-300 hover:underline"
              >
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full opacity-30 animate-ping"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-purple-400 rounded-full opacity-40 animate-pulse"></div>
        <div className="absolute top-1/2 right-1/3 w-1.5 h-1.5 bg-pink-400 rounded-full opacity-20 animate-bounce"></div>
      </div>
    </footer>
  )
}

export default Footer
