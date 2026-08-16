import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { InstagramLogo, LinkedinLogo, TiktokLogo, WhatsappLogo, DiscordLogo } from '@phosphor-icons/react';
import { socials, whatsappLink, discordLink } from '../config/socials';

gsap.registerPlugin(ScrollTrigger);

const Contact: React.FC = () => {
  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.contact-section',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    });

    tl.fromTo('.contact-title',
      { opacity: 0, y: 50, filter: 'blur(5px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: 'power2.out' }
    )
      .fromTo('.social-icon',
        { opacity: 0, scale: 0.5 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          ease: 'back.out(1.7)',
          stagger: 0.1
        }, '-=0.3'
      );
  }, []);

  return (
    <section id="contact" className="contact-section py-32 bg-transparent">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="contact-title text-4xl md:text-5xl font-light text-white text-center mb-16">
          Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-spline-white to-spline-grey">Touch</span>
        </h2>

        <div className="flex flex-col items-center justify-center text-center">
          <div className="mb-12 max-w-2xl">
            <h3 className="text-2xl font-light text-white mb-6">Let's Connect</h3>
            <p className="text-gray-400 leading-relaxed">
              I'm always interested in new opportunities and exciting projects.
              Whether you have a question or just want to say hi, feel free to reach out through any of these platforms!
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {[
              { icon: <LinkedinLogo size={24} />, href: socials.linkedin, label: 'LinkedIn' },
              { icon: <InstagramLogo size={24} />, href: socials.instagram, label: 'Instagram' },
              { icon: <TiktokLogo size={24} />, href: socials.tiktok, label: 'TikTok' },
              { icon: <DiscordLogo size={24} />, href: discordLink, label: 'Discord' },
              { icon: <WhatsappLogo size={24} />, href: whatsappLink, label: 'WhatsApp' },
            ].map(social => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon bg-white/5 backdrop-blur-sm border border-white/10 rounded-full p-4 text-gray-400 hover:text-spline-light-grey hover:border-white/30 hover:bg-white/5 transition-all duration-300"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;