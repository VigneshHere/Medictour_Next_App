'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const menuItems = [
    { label: 'Home', href: '/' },
    { label: 'Treatments', href: '/treatments' },
    { label: 'For Africa', href: '/africa' },
    { label: 'For Gulf', href: '/gulf' },
    { label: 'Process', href: '/process' },
    { label: 'Contact', href: '/contact' },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? 'bg-green-800 shadow-lg py-2'
        : 'bg-transparent py-4'
        }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo - Kerala style, elegant and visible */}
          <Link
            href="/"
            className="flex items-center"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <div className="flex items-center space-x-3 px-4 py-2 rounded-2xl bg-gradient-to-r from-white/20 via-white/10 to-transparent backdrop-blur-md border border-white/30 shadow-[0_2px_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300">
              {/* Icon */}
              <img
                src="/images/logo_icon.png"
                alt="Medictour Logo"
                className="h-12 w-12 md:h-14 md:w-14 object-contain drop-shadow-[0_0_6px_rgba(255,165,0,0.6)]"
              />
              {/* Text */}
              <img
                src="/images/logo_text.png"
                alt="Medictour - Medical Tourism in Kerala"
                className="h-6 md:h-7 w-auto object-contain drop-shadow-[0_1px_3px_rgba(0,0,0,0.4)]"
              />
            </div>
          </Link>



          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-all duration-200 font-medium px-4 py-2 rounded-lg text-sm ${isActive(item.href)
                  ? isScrolled
                    ? 'bg-gradient-to-r from-orange-400 to-orange-600 text-white font-semibold shadow-md'
                    : 'text-transparent bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text font-semibold'
                  : isScrolled
                    ? 'text-white hover:bg-white/10'
                    : 'text-white hover:text-transparent hover:bg-gradient-to-r hover:from-orange-400 hover:to-orange-600 hover:bg-clip-text'
                  }`}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact">
              <button
                className={`ml-2 px-4 py-2 rounded-md font-semibold text-sm transition-all ${isScrolled
                  ? 'bg-white text-green-800 hover:bg-gray-100'
                  : 'bg-white text-green-800 hover:bg-gray-100'
                  }`}
              >
                Free Consultation
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 rounded-md transition-colors ${isScrolled
              ? 'text-white hover:bg-green-700'
              : 'text-white hover:bg-white/10'
              }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className={`md:hidden py-3 ${isScrolled
            ? 'bg-green-800 border-t border-green-700'
            : 'bg-green-800/95 backdrop-blur-sm'
            }`}>
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block px-4 py-3 transition-colors border-b border-green-700 text-sm ${isActive(item.href)
                  ? isScrolled
                    ? 'bg-gradient-to-r from-orange-400 to-orange-600 text-white font-semibold'
                    : 'text-transparent bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text font-semibold'
                  : 'text-white hover:bg-white/10'
                  }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="px-4 pt-3">
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <button className="w-full bg-white text-green-800 hover:bg-gray-100 py-2 rounded-md font-semibold text-sm">
                  Free Consultation
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;