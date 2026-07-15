'use client'

import { useState, useEffect, useRef } from 'react'
import { HiChevronDown, HiCurrencyEuro, HiCalculator, HiCube, HiCheckCircle } from 'react-icons/hi'
import { Container, Section } from '@repo/ui'
import { Header, Footer } from '@/components/layout'
import { provincePageData } from '@/data/provinces'
import { t } from '@/lib/i18n'

const pricingIcons = {
  price: HiCurrencyEuro,
  calculator: HiCalculator,
  package: HiCube,
}

export default function ProvincePageClient() {
  const [selectedProvinceId, setSelectedProvinceId] = useState('limburg')
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isDropdownOpen])

  const selectedProvince = provincePageData.provinces.find(
    (p) => p.id === selectedProvinceId
  )!

  return (
    <>
      <Header />
      <main className="pt-[72px]">
        {/* Hero Section with Dropdown */}
        <Section className="bg-accent-light-gray !pb-6 md:!pb-8">
          <Container>
            <div className="text-center">
              <h1 className="mx-auto mb-8 max-w-3xl font-heading text-h1 font-semibold leading-tight text-foreground">
                {t.provincesListing.subtitle.split(t.provincesListing.subtitleEmphasis)[0]}
                <em className="italic text-accent-orange">{t.provincesListing.subtitleEmphasis}</em>
                {t.provincesListing.subtitle.split(t.provincesListing.subtitleEmphasis)[1]}
              </h1>

              {/* Province Dropdown */}
              <div ref={dropdownRef} className="relative mx-auto w-full max-w-xs">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="flex w-full items-center justify-between gap-3 rounded-lg border border-border bg-background-white px-4 py-3 text-left shadow-sm transition-colors hover:border-foreground-secondary"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={selectedProvince.flag}
                      alt={`${selectedProvince.name} vlag`}
                      className="h-5 w-7 rounded-sm object-cover"
                    />
                    <span className="font-medium text-foreground">
                      {selectedProvince.name}
                    </span>
                  </div>
                  <HiChevronDown
                    className={`h-5 w-5 text-foreground-secondary transition-transform ${
                      isDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Dropdown Menu */}
                {isDropdownOpen && (
                  <div className="absolute top-full z-20 mt-2 w-full rounded-lg border border-border bg-background-white py-2 shadow-lg">
                    {provincePageData.provinces.map((province) => (
                      <button
                        key={province.id}
                        onClick={() => {
                          setSelectedProvinceId(province.id)
                          setIsDropdownOpen(false)
                        }}
                        className={`flex w-full items-center gap-3 px-4 py-2 text-left transition-colors hover:bg-accent-light-gray ${
                          province.id === selectedProvinceId
                            ? 'bg-accent-light-gray'
                            : ''
                        }`}
                      >
                        <img
                          src={province.flag}
                          alt={`${province.name} vlag`}
                          className="h-5 w-7 rounded-sm object-cover"
                        />
                        <span className="text-foreground">{province.name}</span>
                        {province.id === selectedProvinceId && (
                          <HiCheckCircle className="ml-auto h-5 w-5 text-accent-orange" />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Container>
        </Section>

        {/* Province Content Section */}
        <Section className="!pb-12 md:!pb-14">
          <Container>
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Left Column - Pricing Info */}
              <div className="order-2 lg:order-1">
                <div className="mb-2 flex items-center gap-2">
                  <img
                    src={selectedProvince.flag}
                    alt={`${selectedProvince.name} vlag`}
                    className="h-5 w-7 rounded-sm object-cover"
                  />
                  <p className="text-sm font-medium uppercase tracking-wider text-foreground-secondary">
                    {selectedProvince.title}
                  </p>
                </div>
                <h2 className="mb-6 font-heading text-h2 font-semibold leading-tight text-foreground">
                  {selectedProvince.subtitle}
                </h2>

                <p className="mb-4 text-sm font-medium text-foreground-secondary">
                  {t.provincesListing.pricingBandwidth}
                </p>

                {/* Pricing Cards */}
                <div className="mb-8 space-y-4">
                  <div className="rounded-lg border border-border bg-background-white p-4">
                    <p className="mb-1 text-sm font-medium text-foreground">
                      {t.provincesListing.quickscanLabel}
                    </p>
                    <p className="text-lg font-bold text-accent-blue-dark">
                      {selectedProvince.pricing.quickscan}
                    </p>
                    <p className="text-xs text-foreground-secondary">
                      {t.provincesListing.quickscanNote}
                    </p>
                  </div>

                  <div className="rounded-lg border border-border bg-background-white p-4">
                    <p className="mb-1 text-sm font-medium text-foreground">
                      {t.provincesListing.extendedResearchLabel}
                    </p>
                    <p className="text-lg font-bold text-accent-blue-dark">
                      {selectedProvince.pricing.uitgebreidOnderzoek}
                    </p>
                  </div>

                  <div className="rounded-lg border border-border bg-background-white p-4">
                    <p className="mb-1 text-sm font-medium text-foreground">
                      {t.provincesListing.externalResearchLabel}
                    </p>
                    <p className="text-lg font-bold text-accent-blue-dark">
                      {selectedProvince.pricing.externeOnderzoeken}
                    </p>
                  </div>

                  <div className="rounded-lg border border-border bg-background-white p-4">
                    <p className="mb-1 text-sm font-medium text-foreground">
                      {t.provincesListing.hourlyRateLabel}
                    </p>
                    <p className="text-lg font-bold text-accent-blue-dark">
                      {selectedProvince.pricing.uurtarief}
                    </p>
                  </div>
                </div>

                {/* Pricing Methods */}
                <h3 className="mb-4 font-heading text-lg font-bold text-foreground">
                  {t.provincesListing.pricingMethodsTitle}
                </h3>
                <div className="space-y-3">
                  {selectedProvince.pricingMethods.map((method, index) => {
                    const IconComponent =
                      pricingIcons[method.icon as keyof typeof pricingIcons] ||
                      HiCurrencyEuro

                    return (
                      <div key={index} className="flex items-start gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-light-gray">
                          <IconComponent className="h-4 w-4 text-foreground" />
                        </div>
                        <p className="text-sm text-foreground-secondary">
                          {method.text}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Right Column - Province Map */}
              <div className="order-1 flex h-full items-center justify-center lg:order-2">
                {selectedProvince.mapImage ? (
                  <img
                    src={selectedProvince.mapImage}
                    alt={`Kaart van ${selectedProvince.name}`}
                    className="object-contain rounded-lg"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-lg bg-accent-light-gray">
                    <p className="text-foreground-secondary">
                      Afbeelding {selectedProvince.name}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </Container>
        </Section>

        {/* Comparison Table Section */}
        <Section className="!pt-0">
          <Container>
            <p className="mb-8 max-w-3xl font-heading text-xl font-medium leading-relaxed text-foreground">
              {t.provincesListing.vastgoedaiIntroBlock.split(t.provincesListing.vastgoedaiIntroBlockEmphasis)[0]}
              <em className="italic font-semibold text-accent-orange">{t.provincesListing.vastgoedaiIntroBlockEmphasis}</em>
              {t.provincesListing.vastgoedaiIntroBlock.split(t.provincesListing.vastgoedaiIntroBlockEmphasis)[1]}
            </p>
            <h2 className="mb-8 font-heading text-h2 font-semibold leading-tight text-foreground">
              {provincePageData.comparisonTable.headline}
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px] border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    {provincePageData.comparisonTable.columns.map((col, index) => (
                      <th
                        key={index}
                        className="px-4 py-3 text-left text-sm font-medium text-foreground-secondary"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {provincePageData.comparisonTable.data.map((province) => (
                    <tr
                      key={province.name}
                      className={`border-b border-border transition-colors hover:bg-accent-light-gray ${
                        province.name === selectedProvince.name ? 'bg-accent-light-gray' : ''
                      }`}
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {province.flag && (
                            <img
                              src={province.flag}
                              alt={`${province.name} vlag`}
                              className="h-4 w-6 rounded-sm object-cover"
                            />
                          )}
                          <span className="whitespace-nowrap font-medium text-foreground">
                            {province.name}
                          </span>
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm text-foreground">
                        {province.quickscan}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm text-foreground">
                        {province.uitgebreidOnderzoek}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm text-foreground">
                        {province.externeOnderzoeken}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm text-foreground">
                        {province.uurtarief}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-sm font-semibold text-accent-orange">
                        Vanaf € 69
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Container>
        </Section>

      </main>
      <Footer />
    </>
  )
}
