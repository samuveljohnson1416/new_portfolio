'use client';

import { duration } from '../components/motion/motionConfig';

import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import AboutCards from '../components/AboutCards';
import AnimatedBackground from '../components/shared/AnimatedBackground';

const About = () => {
  return (
    <div className="min-h-screen py-20 px-4 relative overflow-hidden">
      <AnimatedBackground />
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duration.enter }}
          className="text-center mb-16"
        >
          <motion.div
            whileHover={{ scale: 1.1, rotate: 360 }}
            transition={{ duration: duration.enter }}
            className="mb-6 p-4 bg-dark-card border border-neon-green/30 rounded-full w-20 h-20 mx-auto flex items-center justify-center"
          >
            <User className="text-neon-green" size={32} />
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-display font-bold">
            <span className="text-neon-green">{'<'}</span>
            About Me
            <span className="text-neon-green">{'/>'}</span>
          </h1>
          <p className="text-gray-400 mt-4 font-mono">
            I write code for the person on the other side of the screen.
          </p>
        </motion.div>

        <AboutCards />
      </div>
    </div>
  );
};

export default About;
