'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Container, Section } from '@repo/ui'
import { HiOutlineOfficeBuilding, HiOutlinePencilAlt, HiOutlineHome } from 'react-icons/hi'
import { audienceTabsData, type AudienceTabId } from '@/data/audiences'

const iconMap = {
  office: HiOutlineOfficeBuilding,
  pencil: HiOutlinePencilAlt,
  home: HiOutlineHome,
} as const

export function AudienceTabsSection() {
  const [activeTab, setActiveTab] = useState<AudienceTabId>(audienceTabsData[0].id)
  const activeContent = audienceTabsData.find((tab) => tab.id === activeTab) || audienceTabsData[0]
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([])
  const carouselRef = useRef<HTMLDivElement>(null)
  const [sliderStyle, setSliderStyle] = useState({ left: 0, width: 0 })

  useEffect(() => {
    const updateSliderStyle = () => {
      const activeIndex = audienceTabsData.findIndex((tab) => tab.id === activeTab)
      const activeTabElement = tabsRef.current[activeIndex]
      if (activeTabElement) {
        setSliderStyle({
          left: activeTabElement.offsetLeft,
          width: activeTabElement.offsetWidth,
        })
      }
    }

    updateSliderStyle()

    const resizeObserver = new ResizeObserver(() => {
      updateSliderStyle()
    })

    tabsRef.current.forEach((tab) => {
      if (tab) resizeObserver.observe(tab)
    })

    return () => resizeObserver.disconnect()
  }, [activeTab])

  // Handle carousel scroll to update active tab
  const handleCarouselScroll = () => {
    if (!carouselRef.current) return
    const scrollLeft = carouselRef.current.scrollLeft
    const cardWidth = carouselRef.current.offsetWidth
    const activeIndex = Math.round(scrollLeft / cardWidth)
    if (audienceTabsData[activeIndex] && audienceTabsData[activeIndex].id !== activeTab) {
      setActiveTab(audienceTabsData[activeIndex].id)
    }
  }

  // Scroll carousel when dot is clicked
  const scrollToCard = (index: number) => {
    if (!carouselRef.current) return
    const cardWidth = carouselRef.current.offsetWidth
    carouselRef.current.scrollTo({ left: cardWidth * index, behavior: 'smooth' })
  }

  return (
    <Section className="bg-background">
      <Container>
        {/* Desktop Tabs - Hidden on mobile */}
        <div className="mb-12 mx-auto max-w-5xl hidden md:block">
          <div className="relative flex gap-2 rounded-full border border-border bg-background-white p-1.5">
            {/* Sliding background */}
            <div
              className="absolute top-1.5 h-[calc(100%-12px)] rounded-full bg-[#ff9b20] transition-all duration-300 ease-out"
              style={{
                left: sliderStyle.left,
                width: sliderStyle.width,
              }}
            />
            {audienceTabsData.map((tab, index) => {
              const Icon = iconMap[tab.icon as keyof typeof iconMap]
              return (
                <button
                  key={tab.id}
                  ref={(el) => { tabsRef.current[index] = el }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative z-10 flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-colors duration-300 ${
                    activeTab === tab.id
                      ? 'text-primary-foreground'
                      : 'text-foreground-secondary hover:text-foreground'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Desktop Content Card - Hidden on mobile */}
        <div className="hidden md:block mx-auto max-w-5xl overflow-hidden rounded-2xl border border-border bg-background-white shadow-lg">
          <div className="grid md:grid-cols-2">
            {/* Text Content */}
            <div className="flex flex-col justify-center p-8 md:p-12">
              <h2 className="mb-4 font-heading text-2xl md:text-3xl font-semibold text-foreground">
                {activeContent.title}
              </h2>
              <p className="mb-6 text-lg text-foreground-secondary leading-relaxed">
                {activeContent.description}
              </p>
              <div>
                <Link
                  href={activeContent.link}
                  className="inline-flex items-center gap-2 text-sm font-medium text-accent-blue hover:underline"
                >
                  Meer informatie
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* Image */}
            <div className="bg-background-alt p-8 md:p-12">
              <div className="h-full min-h-[280px] overflow-hidden rounded-xl relative">
                <Image
                  src={activeContent.image}
                  alt={activeContent.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Carousel - Hidden on desktop */}
        <div className="md:hidden">
          {/* Swipeable Cards */}
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide -mx-4 px-4 gap-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {audienceTabsData.map((tab) => {
              const Icon = iconMap[tab.icon as keyof typeof iconMap]
              return (
                <div
                  key={tab.id}
                  className="flex-shrink-0 w-full snap-center"
                >
                  <div className="overflow-hidden rounded-2xl border border-border bg-background-white shadow-lg">
                    {/* Card Header with Icon */}
                    <div className="bg-[#ff9b20] p-4 flex items-center gap-3">
                      <Icon className="h-6 w-6 text-white" />
                      <span className="text-white font-semibold">{tab.label}</span>
                    </div>
                    {/* Card Content */}
                    <div className="p-6">
                      <h2 className="mb-3 font-heading text-xl font-semibold text-foreground">
                        {tab.title}
                      </h2>
                      <p className="mb-4 text-base text-foreground-secondary leading-relaxed">
                        {tab.description}
                      </p>
                      <Link
                        href={tab.link}
                        className="inline-flex items-center gap-2 text-sm font-medium text-accent-blue hover:underline"
                      >
                        Meer informatie
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {audienceTabsData.map((tab, index) => (
              <button
                key={tab.id}
                onClick={() => scrollToCard(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-[#ff9b20] w-6'
                    : 'bg-foreground-muted/30'
                }`}
                aria-label={`Go to ${tab.label}`}
              />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}
