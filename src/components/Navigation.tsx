import React, { useState, useEffect } from 'react';
import { InstagramLogo, LinkedinLogo, TiktokLogo, WhatsappLogo, DiscordLogo, List, X, House, ArrowRight } from '@phosphor-icons/react';
import { gsap } from 'gsap';
import { socials, whatsappLink, discordLink } from '../config/socials';

const Navigation: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    gsap.fromTo('.nav',
      { y: -40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 0.3, ease: 'power2.out' }
    );
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);

    if (!isOpen) {
      gsap.to('.mobile-menu', {
        x: 0,
        duration: 0.5,
        ease: 'power2.out'
      });
    } else {
      gsap.to('.mobile-menu', {
        x: '100%',
        duration: 0.5,
        ease: 'power2.in'
      });
    }
  };

  const centerItems = [
    { label: 'Showreel', href: '#showreel' },
    { label: 'Work', href: '#projects' },
  ];
  const mobileItems = [
    { label: 'Home', href: '#home' },
    { label: 'Showreel', href: '#showreel' },
    { label: 'Work', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <nav className="nav fixed top-5 inset-x-0 z-40 flex justify-center px-4">
        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-neutral-800/80 pl-2 pr-2 py-2 shadow-2xl backdrop-blur-xl">
          {/* Home icon */}
          <a
            href="#home"
            aria-label="Home"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-white transition-colors duration-300 hover:bg-white/10"
          >
            <House size={18} weight="regular" />
          </a>

          {/* Desktop center links */}
          <div className="hidden md:flex items-center gap-1 px-1">
            {centerItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-gray-300 transition-colors duration-300 hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href="#contact"
            className="hidden md:flex items-center gap-2 rounded-full border border-white/10 bg-black px-5 py-2.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-black/70"
          >
            Contact
            <ArrowRight size={16} weight="bold" />
          </a>

          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors duration-300 hover:bg-white/10 md:hidden"
          >
            <List size={22} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className="mobile-menu fixed top-0 right-0 w-full h-full bg-black/95 backdrop-blur-lg z-50 transform translate-x-full">
        <div className="flex flex-col h-full">
          <div className="flex justify-between items-center p-6">
            <div className="text-2xl font-light text-white"></div>
            <button onClick={toggleMenu} className="text-white">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 flex flex-col justify-center items-center space-y-8">
            {mobileItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={toggleMenu}
                className="text-3xl text-gray-300 hover:text-white transition-colors font-light"
              >
                {item.label}
              </a>
            ))}

            <div className="flex space-x-6 mt-8">
              <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <LinkedinLogo size={24} />
              </a>
              <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <InstagramLogo size={24} />
              </a>
              <a href={socials.tiktok} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <TiktokLogo size={24} />
              </a>
              <a href={discordLink} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <DiscordLogo size={24} />
              </a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <WhatsappLogo size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;
