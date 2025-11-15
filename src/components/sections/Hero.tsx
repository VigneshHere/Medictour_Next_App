'use client';

import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import { useEffect } from 'react';

const slides = [
  {
    id: 1,
    image: '/images/hero-bg.jpg',
    title: (
      <>
        Healing with Heart,{' '}
        <span className="text-gradient-gold">From Kerala to the World</span>
      </>
    ),
    description:
      "Experience world-class medical care blended with Kerala's ancient healing traditions. Your journey to wellness begins here.",
  },
  {
    id: 2,
    image: '/images/hospital-care.jpg',
    title: (
      <>
        World-Class Hospitals,{' '}
        <span className="text-gradient-gold">Expert Indian Doctors</span>
      </>
    ),
    description:
      'Partnered with India’s leading multi-specialty hospitals to provide affordable, international-standard treatments.',
  },
  {
    id: 3,
    image: '/images/african-patient.jpg',
    title: (
      <>
        Trusted by{' '}
        <span className="text-gradient-gold">Patients from Africa & Gulf</span>
      </>
    ),
    description:
      'Thousands of patients from Africa and the Middle East choose Medictour for personalized care and successful recovery.',
  },
];

export default function Hero() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    duration: 40,
  });

  useEffect(() => {
    if (!emblaApi) return;
    let autoplay = setInterval(() => emblaApi.scrollNext(), 6000);
    return () => clearInterval(autoplay);
  }, [emblaApi]);

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToServices = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="embla relative" ref={emblaRef}>
        <div className="embla__container flex">
          {slides.map((slide) => (
            <div
              key={slide.id}
              className="embla__slide flex-[0_0_100%] relative min-h-screen flex items-center justify-center"
            >
              {/* Background */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={slide.image}
                  alt="Medictour Medical Tourism in India"
                  fill
                  className="object-cover"
                  priority={slide.id === 1}
                  sizes="100vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-transparent"
                  aria-hidden="true"
                ></div>
              </div>

              {/* Content */}
              <div className="container mx-auto px-4 relative z-10 pt-20">
                <div className="max-w-3xl animate-fade-in">
                  <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
                    {slide.title}
                  </h1>

                  <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 leading-relaxed">
                    {slide.description}
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={scrollToContact}
                      className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 group flex items-center justify-center"
                      aria-label="Start your medical journey with Medictour"
                    >
                      Start Your Journey
                      <svg
                        className="ml-2 group-hover:translate-x-1 transition-transform"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </button>

                    <button
                      onClick={scrollToServices}
                      className="bg-primary-foreground/10 text-primary-foreground border border-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 backdrop-blur-sm"
                      aria-label="Explore our medical services and treatments"
                    >
                      Explore Services
                    </button>
                  </div>
                </div>
              </div>

              {/* ✅ Bottom Curve (Same for all slides) */}
              <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
                <svg
                  className="relative block w-[calc(100%+1.3px)] h-[80px] md:h-[100px]"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 1440 320"
                  preserveAspectRatio="none"
                >
                  <path
                    fill="#ffffff"
                    d="M0,224L48,197.3C96,171,192,117,288,122.7C384,128,480,192,576,186.7C672,181,768,107,864,106.7C960,107,1056,181,1152,197.3C1248,213,1344,171,1392,149.3L1440,128L1440,320L0,320Z"
                  ></path>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
