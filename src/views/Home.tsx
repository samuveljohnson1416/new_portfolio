'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Github, Linkedin, Mail, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { getProjectCount } from '../services/githubService';
import Services from '../components/Services';
import CountUp from '../components/motion/CountUp';
import MagneticButton from '../components/motion/MagneticButton';
import AnimatedBackground from '../components/shared/AnimatedBackground';
import { useBooted } from '../components/shared/Preloader';
import { duration, reveal, terminalChrome } from '../components/motion/motionConfig';
import { usePersona, type UserPersona } from '../context/PersonaContext';
import resumeData from '../constants/resumeData.json';

// Calls to action per visitor type; the first one is the primary button.
const CTAS: Record<UserPersona, { label: string; path: string }[]> = {
  RECRUITER: [
    { label: 'View resume', path: '/resume' },
    { label: 'Read case studies', path: '/projects' },
    { label: 'Contact me', path: '/contact' },
  ],
  CLIENT: [
    { label: 'See my work', path: '/projects' },
    { label: 'Start a project', path: '/contact' },
    { label: 'View services', path: '/#services' },
  ],
  STUDENT: [
    { label: 'Read my notes', path: '/notes' },
    { label: 'Browse my repos', path: '/projects' },
    { label: 'Say hello', path: '/contact' },
  ],
};
const SECONDARY_CTA = [
  'border-neon-green text-neon-green hover:bg-neon-green',
  'border-neon-blue text-neon-blue hover:bg-neon-blue',
];

// Short stagger once the terminal boot finishes.
const HERO = {
  chrome: 0, whoami: 0.01, specialties: 0.02, message: 0.03,
  heading: 0.04, tagline: 0.045, stats: 0.05,
  ctas: 0.06, socials: 0.07,
};

const Home = () => {
  const router = useRouter();
  const booted = useBooted();
  const { persona } = usePersona();
  const [primaryCta, ...secondaryCtas] = CTAS[persona];
  const [projectCount, setProjectCount] = useState('…');
  const [typedText, setTypedText] = useState('');
  const message = "Let's build something amazing together!";

  // Fetch project count from GitHub
  useEffect(() => {
    const fetchProjectCount = async () => {
      const count = await getProjectCount();
      setProjectCount(count);
    };
    fetchProjectCount();
  }, []);

  const quickStats = [
    { label: 'Years Experience', value: '2+' },
    { label: 'Public repositories', value: projectCount },
    { label: 'Internships', value: String(resumeData.experience.length) },
    { label: 'Hackathons', value: '5+' }
  ];

  useEffect(() => {
    if (!booted) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTypedText(message);
      return;
    }
    const start = performance.now();
    let frame: number;
    function type(now: number) {
      const progress = Math.min(1, (now - start) / 270);
      setTypedText(message.slice(0, Math.ceil(message.length * progress)));
      if (progress < 1) frame = requestAnimationFrame(type);
    }
    frame = requestAnimationFrame(type);
    return () => cancelAnimationFrame(frame);
  }, [booted, message]);
  return (
    <>
    <div className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden">
      <AnimatedBackground />

      {/* Main Content */}
      {/* The hero sequence starts once the boot overlay leaves. */}
      <motion.div
        initial="hidden"
        animate={booted ? 'visible' : 'hidden'}
        className="text-center z-10 px-4 max-w-5xl mx-auto"
      >
        {/* Terminal Window */}
        <motion.div
          {...reveal(HERO.chrome, terminalChrome, 0.25)}
          className="bg-dark-card border border-neon-green/30 rounded-lg p-6 mb-8 backdrop-blur-sm shadow-2xl"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <div className="flex items-center gap-2 ml-auto">
              <Terminal className="text-neon-green" size={16} />
              <span className="text-xs font-mono text-gray-400">sj@portfolio:~$</span>
            </div>
          </div>

          <div className="text-left font-mono text-sm space-y-2">
            <motion.div {...reveal(HERO.whoami, undefined, duration.fast)}>
              <div className="text-neon-green">
                <span className="text-gray-400">$</span> whoami
              </div>
              <div className="text-white">{resumeData.basics.label} & Creative Problem Solver</div>
            </motion.div>

            <motion.div {...reveal(HERO.specialties, undefined, duration.fast)}>
              <div className="text-neon-green">
                <span className="text-gray-400">$</span> cat specialties.txt
              </div>
              <div className="text-white">
                React • Java • Node.js • Python • MySQL • UI/UX • Figma • Git
              </div>
            </motion.div>

            <motion.div {...reveal(HERO.message, undefined, duration.base)}>
              <div className="text-neon-green">
                <span className="text-gray-400">$</span> echo &quot;{message}&quot;
              </div>
              <div className="text-white">
                {typedText}
                <span className="terminal-cursor text-white" aria-hidden="true">_</span>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Hero Text */}
        <div className="mb-6">
          <motion.h1
            {...reveal(HERO.heading)}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-4"
          >
            <span className="text-neon-green">{'<'}</span>
            <span className="bg-gradient-to-r from-white via-neon-green to-neon-blue bg-clip-text text-transparent">
              Samuvel Johnson
            </span>
            <span className="text-neon-green">{'/>'}</span>
          </motion.h1>

          <motion.p
            {...reveal(HERO.tagline)}
            className="text-xl md:text-2xl text-gray-300 font-mono max-w-3xl mx-auto leading-relaxed"
          >
            <span className="text-neon-green">{'<'}</span>
            <span className="text-neon-green">{resumeData.basics.label}</span>
            <span className="text-neon-green">{'/>'}</span>  crafting digital experiences with{' '}
            <span className="text-neon-green">clean code</span> and{' '}
            <span className="text-neon-blue">creative solutions</span>
          </motion.p>
        </div>

        {/* Quick Stats */}
        <motion.div
          {...reveal(HERO.stats)}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          {quickStats.map((stat) => (
            <div
              key={stat.label}
              className="bg-dark-card/50 border border-neon-green/20 rounded-lg p-4 backdrop-blur-sm"
            >
              <div className="text-2xl font-bold text-neon-green">
                <CountUp value={stat.value} />
              </div>
              <div className="text-xs font-mono text-gray-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          {...reveal(HERO.ctas)}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
        >
          <MagneticButton
            key={primaryCta.path}
            onClick={() => router.push(primaryCta.path)}
            className="group bg-neon-green text-dark-bg px-8 py-4 rounded-lg font-mono font-semibold hover:bg-neon-green/90 transition-colors duration-200 flex items-center gap-3"
          >
            {primaryCta.label}
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </MagneticButton>

          {secondaryCtas.map((cta, index) => (
            <MagneticButton
              key={cta.path}
              onClick={() => router.push(cta.path)}
              className={`bg-transparent border-2 px-8 py-4 rounded-lg font-mono font-semibold hover:text-dark-bg transition-colors duration-200 ${SECONDARY_CTA[index]}`}
            >
              {cta.label}
            </MagneticButton>
          ))}
        </motion.div>

        {/* Social Links */}
        <motion.div
          {...reveal(HERO.socials)}
          className="flex justify-center gap-6"
        >
          {[
            { icon: Github, href: 'https://github.com/samuveljohnson1416', color: 'hover:text-neon-green', label: 'GitHub' },
            { icon: Linkedin, href: 'https://www.linkedin.com/in/samuvel-johnson', color: 'hover:text-neon-blue', label: 'LinkedIn' },
            { icon: Mail, href: 'mailto:samuveljohnson.cv@gmail.com', color: 'hover:text-neon-pink', label: 'Email' },
          ].map((social, index) => (
            <motion.a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.3, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className={`text-gray-400 ${social.color} transition-colors duration-200 p-3 rounded-lg hover:bg-gray-800/50`}
              title={social.label}
              aria-label={social.label}
            >
              <social.icon size={24} />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </div>
    <Services />
    </>
  );
};

export default Home;
