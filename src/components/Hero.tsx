import React, { useEffect } from 'react';
import { InstagramLogo, LinkedinLogo, TiktokLogo, WhatsappLogo, DiscordLogo } from '@phosphor-icons/react';
import { socials, whatsappLink, discordLink } from '../config/socials';
import { gsap } from 'gsap';
import editorProfileImg from '../images/pf-image.png';
import { Play, Eye } from '@phosphor-icons/react';

const Hero: React.FC = () => {
  useEffect(() => {
    // Preload persona image to prevent flickering
    const img = new Image();
    img.src = editorProfileImg;
  }, []);

  useEffect(() => {
    // Hero animations after preloader
    const tl = gsap.timeline({ delay: 0.2 });

    tl.fromTo('.hero-content-main > *',
      { opacity: 0, y: 40, filter: 'blur(15px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, stagger: 0.15, ease: 'power4.out' }
    )
      .fromTo('.hero-badge-v2',
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)' }, '-=0.8'
      )
      .fromTo('.hero-profile-visual',
        { opacity: 0, scale: 0.8, filter: 'blur(20px)' },
        { opacity: 1, scale: 1, filter: 'blur(0px)', duration: 1.2, ease: 'power3.out' }, '-=1'
      );
  }, []);

  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const content = {
    badge: "",
    role: "Video Editor",
    description: (
      <>
        I craft <span className="text-white/70 italic">cinematic visual experiences</span> that define brands, <br className="hidden md:block" />
        <span className="text-white/70 italic">capture attention,</span> and keep audiences watching.
      </>
    ),
    primaryBtn: {
      text: "Watch Showreel",
      icon: <Play weight="fill" size={18} />,
      action: () => document.getElementById('showreel')?.scrollIntoView({ behavior: 'smooth' })
    },
    secondaryBtn: {
      text: "View Work",
      icon: <Eye size={18} />,
      action: scrollToProjects
    },
    image: editorProfileImg,
    statusColor: "bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.5)]"
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-transparent py-20 lg:py-0"
    >
      {/* Subtle Background Atmosphere */}
      <div className="absolute inset-0 -z-10 bg-[#050508]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] opacity-10 blur-[150px] rounded-full bg-orange-500/10"></div>
        <div className="absolute -top-[20%] -right-[10%] w-[60%] h-[60%] opacity-5 blur-[120px] rounded-full bg-amber-500/10"></div>
      </div>
      {/* Main Container */}
      <div className="relative z-10 container mx-auto px-6 sm:px-12 lg:px-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left Column: Content */}
          <div className="max-w-3xl hero-content-main text-center lg:text-left order-2 lg:order-1 flex flex-col items-center lg:items-start">

            {/* Status Badge */}
            {content.badge && (
              <div className="hero-badge-v2 inline-flex items-center space-x-3 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 mb-8 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-40"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                </span>
                <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-white/60">{content.badge}</span>
              </div>
            )}

            {/* Headline */}
            <h1 className="text-white tracking-tighter leading-none mb-10">
              <span className="block text-2xl md:text-3xl lg:text-[2.5rem] font-medium text-white/50 mb-3 ml-1 tracking-widest uppercase">Hi, I'm</span>
              <span className="text-6xl md:text-8xl lg:text-9xl font-black hero-name-gradient text-glow relative inline-block">
                Badr Eddine
                <div className="absolute -inset-x-12 -inset-y-8 bg-white/5 blur-3xl rounded-full -z-10 opacity-40"></div>
              </span>
            </h1>

            {/* Subheadline & Description */}
            <div className="space-y-6 mb-12">
              <h2 className="text-2xl md:text-3xl font-medium text-white/90 tracking-tight">
                {content.role}
              </h2>
              <p className="text-lg md:text-xl text-white/40 font-light max-w-xl leading-relaxed mx-auto lg:mx-0">
                {content.description}
              </p>
            </div>

            {/* Buttons Group */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-5 sm:space-y-0 sm:space-x-8 w-full sm:w-auto">
              <button
                onClick={content.primaryBtn.action}
                className="btn-premium group w-full sm:w-auto px-10 py-5 bg-white text-black rounded-full font-bold shadow-[0_0_40px_rgba(255,255,255,0.1)] transition-all hover:scale-105 active:scale-95"
              >
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  <span>{content.primaryBtn.text}</span>
                  <span className="group-hover:translate-x-1 transition-transform">{content.primaryBtn.icon}</span>
                </span>
              </button>

              <button
                onClick={content.secondaryBtn.action}
                className="btn-premium w-full sm:w-auto px-10 py-5 bg-transparent text-white border border-white/10 rounded-full font-bold backdrop-blur-sm hover:bg-white/5 hover:border-white/30 transition-all hover:scale-105 active:scale-95"
              >
                <span className="flex items-center justify-center space-x-2">
                  {content.secondaryBtn.icon && <span>{content.secondaryBtn.icon}</span>}
                  <span>{content.secondaryBtn.text}</span>
                </span>
              </button>
            </div>

            {/* Social Links */}
            <div className="mt-20 flex items-center justify-center lg:justify-start space-x-8 text-white/20">
              <div className="w-16 h-[1px] bg-white/5"></div>
              <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-all transform hover:-translate-y-1 duration-300"><LinkedinLogo size={24} /></a>
              <a href={socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-all transform hover:-translate-y-1 duration-300"><InstagramLogo size={24} /></a>
              <a href={socials.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-all transform hover:-translate-y-1 duration-300"><TiktokLogo size={24} /></a>
              <a href={discordLink} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-all transform hover:-translate-y-1 duration-300"><DiscordLogo size={24} /></a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-all transform hover:-translate-y-1 duration-300"><WhatsappLogo size={24} /></a>
            </div>
          </div>

          {/* Right Column: Profile Image Visual */}
          <div className="hero-profile-visual order-1 lg:order-2 flex items-center justify-center relative">
            <div className="relative animate-float-slow profile-glow">
              {/* Blinking Glow Backdrop behind Profile Picture */}
              <div className="absolute -inset-6 rounded-full blur-3xl bg-gradient-to-r from-orange-500/50 via-amber-400/40 to-rose-500/50 opacity-85 animate-toggle-glow" />

              {/* Decorative Rings */}
              <div className="absolute inset-0 -m-4 border border-white/10 rounded-full animate-pulse-slow"></div>
              <div className="absolute inset-0 -m-8 border border-white/5 rounded-full animate-pulse-slow" style={{ animationDelay: '-2s' }}></div>
              <div className="absolute inset-0 -m-12 border border-white/[0.02] rounded-full animate-pulse-slow" style={{ animationDelay: '-4s' }}></div>

              {/* Radial Glow Blend */}
              <div className="absolute inset-0 bg-white/5 blur-3xl rounded-full -z-10 opacity-30"></div>

              {/* Image Frame */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px] p-2 rounded-full image-ring overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent z-10 pointer-events-none"></div>

                <img
                  src={editorProfileImg}
                  alt="Badr Eddine - Video Editor Profile"
                  className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)] object-cover rounded-full transition-all duration-300 ease-in-out group-hover:scale-110 opacity-100"
                />
              </div>

              {/* Subtle Floating Badge/Accent */}
              <div className="absolute -bottom-2 -right-2 lg:-bottom-4 lg:-right-4 bg-[#0A0A0A] border border-white/10 p-3 rounded-full backdrop-blur-xl shadow-2xl animate-float" style={{ animationDelay: '-1s' }}>
                <div className="flex items-center justify-center">
                  <div className={`w-3 h-3 rounded-full ${content.statusColor}`}></div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Scroll Indicators Refined */}
      <div className="absolute bottom-12 left-10 hidden xl:flex flex-col items-center space-y-6">
        <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-white/20 [writing-mode:vertical-lr] select-none">Scroll Down</span>
        <div className="w-[1px] h-24 bg-gradient-to-b from-white/20 via-white/5 to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
