'use client';

import { useEffect, useState } from 'react';
import CountUp from '../components/motion/CountUp';
import { getProjectCount } from '../services/githubService';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { useRouter } from 'next/navigation';
import AboutCards from '../components/AboutCards';
import ResumeChooser from '../components/ResumeChooser';
import Services from '../components/Services';
import MagneticButton from '../components/motion/MagneticButton';
import Image from 'next/image';
import resume from '../constants/resumeData.json';
import { ContactContent } from './Contact';
import styles from './Scroll.module.css';

const projects = [
  ['health-diagnostics-ai', 'Health Report AI', 'Six agents, one lab report. I built a pipeline that reads 30+ blood markers and checks the numbers in code before AI explains them.', 'Python / FastAPI / Docker', '#42ffb0'],
  ['pixelpet-focus', 'PixelPet Focus', 'A tiny desktop companion that spots distracting tabs and keeps an eye on coding agents. The Windows build fits in 115 KB.', 'C# / Win32 / Swift', '#53ddff'],
  ['decidr-multi-agent', 'Decidr', 'When agents disagree about a schedule, Decidr checks their proposals against the same rules to find a workable plan.', 'Multi-agent systems / A2A', '#ce98ff'],
];

function Illustration({index}: {index:number}) {
  return <svg viewBox="0 0 400 300" fill="none" stroke="currentColor" aria-hidden="true">
    {index===0 && Array.from({length:24},(_,i) => (
      <path key={i} opacity={1-i/29} transform={'translate('+(-i*2)+' '+(i*4)+')'}
        d="M50 106H119 Q138 106 147 88 T167 106 H181 L194 129 216 20 238 185 257 106 H271 Q291 106 302 81 T333 106 H390" />
    ))}
    {index===1 && <g fill="currentColor" stroke="none">
      {['##...........##','###.........###','#####.....#####','###############','###############','###..#####..###','###..#####..###','#######.#######','###############','..###########..','...##.....##...'].map((row,y) =>
        [...row].map((c,x) => c==='#' && <rect key={y*15+x} x={81+x*16} y={62+y*16} width="15" height="15" opacity={1-y/21}/>))}
      <path d="M352 36v20h20v7h-20v20h-7V63h-20v-7h20V36zM54 177v13h13v6H54v13h-6v-13H35v-6h13v-13z"/>
    </g>}
    {index===2 && [55,150,245].map(y => <g key={y}>
      {Array.from({length:11},(_,i)=><path key={i} d={`M55 ${y} C${100+i*14} ${y-55+i*11} ${160+i*8} 150 345 150`} opacity=".7"/>)}
      <circle cx="55" cy={y} r="12"/><circle cx="55" cy={y} r="5" fill="currentColor"/>
    </g>)}
    {index===2 && <circle cx="345" cy="150" r="22"/>}
  </svg>;
}

function Heading({children}:{children:string}) {
  return <h2 className={styles.heading}><span>&lt;</span>{children}<span>/&gt;</span></h2>;
}

function Stats() {
  const [count, setCount] = useState('…');
  useEffect(() => { void getProjectCount().then(setCount); }, []);
  return <dl className={styles.stats}>
    {[['Years of experience', '2+'], ['Public repositories', count],
      ['Internships', String(resume.experience.length)], ['Hackathons', '5+']].map(([label,value]) =>
      <div key={label}><dt>{label}</dt><dd><CountUp value={value}/></dd></div>
    )}
  </dl>;
}

export default function Home() {
  const router = useRouter();
  const { basics, experience } = resume;
  return <div className={styles.story}>
    <div className={styles.progress} aria-hidden="true"/>
    <section id="home" className={styles.hero} aria-label="Introduction">
      <div className={styles.intro}>
        <p className={styles.prompt}>sj@portfolio <span>~</span> $ whoami</p>
        <h1>Samuvel <span>Johnson</span></h1>
        <p className={styles.role}>{basics.label}</p>
        <p className={styles.lead}>I build AI systems, web apps and native desktop tools in Chennai, India.</p>
        <div className={styles.actions}>
          <MagneticButton onClick={() => router.push('/#projects')}>Read case studies <ArrowDown size={17}/></MagneticButton>
          <button onClick={() => router.push('/#resume')}>View resume</button>
        </div>
      </div>
      <div className={styles.art}>
        <Image src="/portrait.webp" alt="Halftone portrait of Samuvel Johnson" width={900} height={1200} unoptimized priority />
      </div>
      <div className={styles.foot}>
        <a href="#about"><ArrowDown size={17}/> Scroll to explore</a>
        <div>
          <a href={basics.github} aria-label="GitHub"><Github size={20}/></a>
          <a href={basics.linkedin} aria-label="LinkedIn"><Linkedin size={20}/></a>
          <a href="#contact" aria-label="Contact me"><Mail size={20}/></a>
        </div>
      </div>
    </section>
    <section id="about" className={styles.chapter}>
      <Heading>About me</Heading>
      <Stats/>
      <AboutCards/>
    </section>
    <section id="projects" className={styles.chapter}>
      <Heading>Selected work</Heading>
      <div className={styles.stack}>
        {projects.map(([slug,title,text,tech,color],i) => (
          <article key={slug} style={{'--ink':color,'--offset':i*16+'px'} as React.CSSProperties}>
            <div className={styles.visual}><Illustration index={i}/></div>
            <div className={styles.copy}>
              <small>0{i+1} / 03</small>
              <h3>{title}</h3>
              <p>{text}</p><small>{tech}</small>
              <Link href={'/projects/'+slug}>Read case study <ArrowUpRight/></Link>
            </div>
          </article>
        ))}
      </div>
      <Link className={styles.more} href="/projects">Browse all projects <ArrowUpRight/></Link>
    </section>
    <Services/>
    <section id="resume" className={styles.chapter}>
      <Heading>Resume</Heading>
      {experience.map(job => <article key={job.company} className={styles.job}>
        <small>{job.period}</small>
        <div><h3>{job.title}</h3><p>{job.company}</p></div>
      </article>)}
      <ResumeChooser/>
      <Link className={styles.more} href="/resume">Explore the full timeline <ArrowUpRight/></Link>
    </section>
    <section id="contact" className={styles.chapter}>
      <Heading>Contact</Heading>
      <ContactContent embedded/>
      <a className={styles.more} href="#home">Back to top <ArrowUp/></a>
    </section>
  </div>;
}
