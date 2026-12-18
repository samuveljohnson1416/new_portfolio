'use client';

import { duration } from '../components/motion/motionConfig';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Award, Calendar, MapPin, ExternalLink, Trophy } from 'lucide-react';
import SkillLogos from '../components/SkillLogos';
import ResumeChooser from '../components/ResumeChooser';
import Milestones, { type Chapter, accent } from '../components/Milestones';
import styles from '../components/Milestones.module.css';
import AnimatedBackground from '../components/shared/AnimatedBackground';
import resumeData from '../constants/resumeData.json';

// The data uses MM/YYYY ranges and English certificate dates, including multi-day workshops.
const months = 'January February March April May June July August September October November December'.split(' ');
function dateKey(period: string) {
  const year = Number(period.match(/\d{4}/)?.[0] || 0);
  const month = Number(period.match(/^(\d{2})\//)?.[1]) ||
    months.findIndex(name => period.includes(name)) + 1;
  const day = Number(period.match(/^(\d{1,2})(?:st|nd|rd|th| )/)?.[1] || 0);
  return (year * 12 + month) * 32 + day;
}

const Resume = () => {
  const [activeSection, setActiveSection] = useState<Chapter>('experience');

  const { experience, education, certifications, skills, projects, achievements, basics } = resumeData;

  return (
    <div className="min-h-screen bg-dark-bg py-12 px-4 relative overflow-hidden">
      <AnimatedBackground />
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duration.enter }}
          className="text-center mb-6"
        >
          <motion.div
            whileHover={{ scale: 1.1, rotate: 360 }}
            transition={{ duration: duration.enter }}
            className="mb-6 p-4 bg-dark-card border border-neon-green/30 rounded-full w-20 h-20 mx-auto flex items-center justify-center"
          >
            <FileText className="text-neon-green" size={32} />
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-display font-bold">
            <span className="text-neon-green">{'<'}</span>
            Resume
            <span className="text-neon-green">{'/>'}</span>
          </h1>
          <p className="text-neon-blue font-mono font-semibold text-lg mt-2">
            {basics.name} — {basics.label}
          </p>
          <p className="text-gray-300 max-w-2xl mx-auto mt-3 font-mono text-sm leading-relaxed">
            {basics.summary}
          </p>
          <ResumeChooser />
        </motion.div>

        <Milestones active={activeSection} select={setActiveSection} />
        <section className={styles.panel} style={accent(activeSection)} role="tabpanel"
          id="resume-panel" aria-labelledby={'stone-' + activeSection} tabIndex={0}>
          {activeSection === 'experience' && (
            <motion.div
              key="experience"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: duration.enter }}
              className="space-y-8"
            >
              {[...experience].sort((a, b) => dateKey(b.period) - dateKey(a.period)).map((job, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: duration.fast, delay: Math.min(index, 4) * 0.015 }}
                  className="bg-dark-card border border-neon-green/20 rounded-lg p-6 hover:border-neon-green/40 transition-all duration-200"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-display font-semibold text-neon-green mb-1">
                        {job.title}
                      </h3>
                      <p className="text-gray-300 font-mono text-lg">{job.company}</p>
                      <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          <span>{job.period}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin size={14} />
                          <span>{job.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-300 font-mono text-sm leading-relaxed mb-4">
                    {job.description}
                  </p>
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-neon-blue mb-2">Key Achievements:</h4>
                    <ul className="space-y-1">
                      {job.achievements.map((achievement, i) => (
                        <li key={i} className="text-gray-300 text-sm font-mono flex items-start gap-2">
                          <span className="text-neon-green mt-1">▶</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {job.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-neon-green/10 text-neon-green text-xs font-mono rounded-full border border-neon-green/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeSection === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: duration.enter }}
              className="space-y-8"
            >
              {projects.map((proj, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: duration.fast, delay: Math.min(index, 4) * 0.015 }}
                  className="bg-dark-card border border-neon-blue/20 rounded-lg p-6 hover:border-neon-blue/40 transition-all duration-200"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-xl font-display font-semibold text-neon-blue mb-1">
                        {proj.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-gray-400 font-mono">
                        <span className="text-gray-300">{proj.context}</span>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          <span>{proj.period}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-300 font-mono text-sm leading-relaxed mb-4">
                    {proj.description}
                  </p>
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-neon-green mb-2">Highlights:</h4>
                    <ul className="space-y-1">
                      {proj.achievements.map((item, i) => (
                        <li key={i} className="text-gray-300 text-sm font-mono flex items-start gap-2">
                          <span className="text-neon-blue mt-1">▶</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {proj.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-neon-blue/10 text-neon-blue text-xs font-mono rounded-full border border-neon-blue/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeSection === 'education' && (
            <motion.div
              key="education"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: duration.enter }}
              className="space-y-6"
            >
              {[...education].sort((a, b) => dateKey(b.period) - dateKey(a.period)).map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: duration.fast, delay: Math.min(index, 4) * 0.015 }}
                  className="bg-dark-card border border-neon-blue/20 rounded-lg p-6"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-display font-semibold text-neon-blue mb-1">
                        {edu.degree}
                      </h3>
                      <p className="text-gray-300 font-mono text-lg">{edu.school}</p>
                      <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <Calendar size={14} />
                          <span>{edu.period}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin size={14} />
                          <span>{edu.location}</span>
                        </div>
                        <span className="text-neon-blue">GPA: {edu.gpa}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-300 font-mono text-sm leading-relaxed">
                    {edu.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeSection === 'skills' && (
            <motion.div
              key="skills"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: duration.enter }}
              className="space-y-4"
            >
              {Object.entries(skills).map(([category, skillList], index) => (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: duration.fast, delay: Math.min(index, 4) * 0.015 }}
                  className="bg-dark-card border border-neon-pink/20 rounded-lg p-6"
                >
                  <h3 className="text-lg font-display font-semibold text-neon-pink mb-4">
                    {category}
                  </h3>
                  <SkillLogos skills={skillList} />
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeSection === 'certifications' && (
            <motion.div
              key="certifications"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: duration.enter }}
              className="space-y-4"
            >
              {[...certifications].sort((a, b) => dateKey(b.date) - dateKey(a.date)).map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: duration.fast, delay: Math.min(index, 4) * 0.015 }}
                  className="bg-dark-card border border-neon-green/20 rounded-lg p-6 hover:border-neon-green/40 transition-all duration-200"
                >
                  <div className="flex items-start justify-between mb-3">
                    <Award className="text-neon-green" size={24} />
                    <motion.a
                      href={cert.link}
                      aria-label={`View ${cert.name}`}
                      target="_blank" rel="noopener noreferrer"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-3 -m-2 text-gray-400 hover:text-neon-green transition-colors"
                    >
                      <ExternalLink size={16} />
                    </motion.a>
                  </div>
                  <h3 className="text-lg font-display font-semibold text-neon-green mb-2">
                    {cert.name}
                  </h3>
                  <p className="text-gray-300 font-mono text-sm mb-2">
                    {cert.issuer}
                  </p>
                  <div className="flex flex-wrap gap-2 items-center justify-between text-xs text-gray-400 font-mono">
                    <span>Issued: {cert.date}</span>
                    <span>{cert.credentialId}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeSection === 'achievements' && (
            <motion.div
              key="achievements"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: duration.enter }}
              className="space-y-4"
            >
              {achievements.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: duration.fast, delay: Math.min(index, 4) * 0.015 }}
                  className="bg-dark-card border border-neon-yellow/20 rounded-lg p-5 hover:border-neon-yellow/50 transition-all duration-200 flex items-start gap-4"
                >
                  <div className="p-2 bg-neon-yellow/10 rounded-lg text-yellow-400 mt-0.5">
                    <Trophy size={20} />
                  </div>
                  <p className="text-gray-200 font-mono text-sm sm:text-base leading-relaxed pt-1">
                    {item}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Resume;
