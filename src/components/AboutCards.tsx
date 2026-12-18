import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Code2, Heart, Lightbulb, RotateCcw, Target, Terminal } from 'lucide-react';
import styles from './AboutCards.module.css';

type Example = { label: string; detail: string; link: string; href: string };

const skills = {
  api: {
    label: 'Python / FastAPI',
    detail: 'I built a Python API that reads scanned blood reports and checks each value against its reference range.',
    link: 'Health Diagnostics', href: '/projects/health-diagnostics-ai',
  },
  web: {
    label: 'Next.js / React',
    detail: 'This portfolio uses Next.js for the pages and React for interactions like these flashcards and the command terminal.',
    link: 'How this site is built', href: '/colophon',
  },
  agents: {
    label: 'Multi-Agent Systems',
    detail: 'In Decidr, four agents plan study, exercise and rest. When their plans clash, rules weigh exam dates, fatigue and available time.',
    link: 'Decidr', href: '/projects/decidr-multi-agent',
  },
  data: {
    label: 'PostgreSQL / Supabase',
    detail: 'I designed Decidr to run locally with SQLite and use Supabase’s hosted PostgreSQL database in production.',
    link: 'Decidr', href: '/projects/decidr-multi-agent',
  },
  deploy: {
    label: 'Docker / Render',
    detail: 'I packaged the report reader and its OCR tools in Docker and deployed the service on Render.',
    link: 'Health Diagnostics', href: '/projects/health-diagnostics-ai',
  },
  native: {
    label: 'C# Win32 / Swift',
    detail: 'I built PixelPet with C# and Win32 on Windows and Swift and AppKit on macOS. The Windows app fits in 115 KB.',
    link: 'PixelPet Focus', href: '/projects/pixelpet-focus',
  },
} satisfies Record<string, Example>;

const interests = {
  fullstack: {
    label: 'Full Stack Web Development',
    detail: 'I like following a feature from the first keystroke to the database. In my expense tracker, typing “tea 25” creates an expense.',
    link: 'Smart Expense Tracker', href: '/projects/smart-expense-tracker',
  },
  problems: {
    label: 'Problem Solving',
    detail: 'What happens when a scan misreads a number? I built checks into my report reader before the AI explains the results.',
    link: 'Health Diagnostics', href: '/projects/health-diagnostics-ai',
  },
  learning: {
    label: 'Learning New Tech',
    detail: 'To learn how desktop animation works, I built a pet that walks along the taskbar using native drawing tools.',
    link: 'PixelPet Focus', href: '/projects/pixelpet-focus',
  },
  teamwork: {
    label: 'Team Collaboration',
    detail: 'I led teams at three hackathons, dividing up the work and bringing everyone’s contributions together for the final demo.',
    link: 'My experience', href: '/resume',
  },
} satisfies Record<string, Example>;

const stories = [
  {
    title: 'My Journey', icon: Code2, tone: 'text-neon-green',
    question: 'What got me into coding?',
    answer: 'I wanted to know how a website actually works. That question led to full-stack apps, two internships and a habit of building side projects just to see what breaks.',
    skill: skills.web, interest: interests.learning,
  },
  {
    title: 'What I Do', icon: Lightbulb, tone: 'text-neon-blue',
    question: 'What do I build from end to end?',
    answer: 'I build React interfaces, connect them to FastAPI or Node.js and store data in PostgreSQL. In Decidr, four AI agents work together to plan a day.',
    skill: skills.agents, interest: interests.fullstack,
  },
  {
    title: 'My Vision', icon: Target, tone: 'text-neon-pink',
    question: 'Where do I draw the line with AI?',
    answer: 'I test what models do well and where they fail. In my health diagnostics app, code checks the numbers against reference ranges. AI explains the results.',
    skill: skills.api, interest: interests.problems,
  },
];

function Explorer({ title, items, active, select, icon: Icon }: {
  title: string; items: Example[]; active: Example; select: (item: Example) => void; icon: typeof Heart;
}) {
  return (
    <section className="bg-dark-card border border-neon-green/20 rounded-lg p-4 sm:p-6">
      <h2 className="flex items-center gap-3 text-xl font-display font-semibold mb-4">
        <Icon size={21} aria-hidden="true" className={Icon === Heart ? 'text-neon-pink' : 'text-neon-green'} />
        {title}
      </h2>
      <div role="group" aria-label={title} className="grid grid-cols-2 gap-2">
        {items.map(item => (
          <button key={item.label} type="button" aria-pressed={active === item}
            onClick={() => select(item)} className={styles.choice}>
            {active === item && <Check size={15} className="shrink-0" aria-hidden="true" />}
            {item.label}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true" className="mt-4 border-t border-neon-green/15 pt-4">
        <div key={active.label} className={styles.example}>
          <p className="text-sm text-gray-300 leading-relaxed">{active.detail}</p>
          <Link href={active.href} className="inline-flex items-center gap-2 text-sm text-neon-blue hover:underline min-h-[44px]">
            {active.link} <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function AboutCards() {
  const [flipped, setFlipped] = useState<boolean[]>(stories.map(() => false));
  const [skill, setSkill] = useState<Example>(skills.api);
  const [interest, setInterest] = useState<Example>(interests.fullstack);

  const [hovered, setHovered] = useState<number | null>(null);

  function selectStory(index: number) {
    setSkill(stories[index].skill);
    setInterest(stories[index].interest);
  }

  function flip(index: number) {
    const showingAnswer = flipped[index] || hovered === index;
    setHovered(null);
    if (!showingAnswer) selectStory(index);
    setFlipped(previous => previous.map((value, i) => i === index ? !showingAnswer : value));
  }

  function clearHover(index: number) {
    setHovered(current => current === index ? null : current);
  }

  return (
    <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-start">
      <section aria-label="About me flashcards" className="grid gap-6">
        {stories.map(({title, icon: Icon, tone, question, answer}, index) => (
          <button key={title} type="button" aria-pressed={flipped[index] || hovered === index}
            onPointerEnter={event => {
              if (event.pointerType !== 'mouse' || flipped[index]) return;
              const card = event.currentTarget;
              const bounds = card.getBoundingClientRect();
              card.style.perspectiveOrigin =
                (event.clientX - bounds.left) + 'px ' + (event.clientY - bounds.top) + 'px';
              setHovered(index);
              selectStory(index);
            }}
            onPointerLeave={() => clearHover(index)}
            onPointerCancel={() => clearHover(index)}
            onKeyDown={event => {
              if (event.key === 'Escape') clearHover(index);
            }}
            onClick={() => flip(index)} className={[styles.card, tone].join(' ')}>
            {[question, answer].map((text, side) => (
              <span key={side} aria-hidden={(flipped[index] || hovered === index) !== Boolean(side)} className={styles.face}>
                <span className="flex items-center gap-3">
                  <Icon size={22} aria-hidden="true" />
                  <span className="text-white font-display font-semibold text-xl">{title}</span>
                  <span className="inline-flex items-center gap-2 ml-auto text-xs text-gray-300">
                    <RotateCcw size={15} aria-hidden="true" />{side ? 'Back' : 'Flip'}
                  </span>
                </span>
                <span className={side ? 'text-gray-300 text-sm leading-relaxed' : 'font-display font-medium text-2xl sm:text-3xl text-white tracking-tight'}>
                  {text}
                </span>
              </span>
            ))}
          </button>
        ))}
      </section>
      <div className="grid gap-6">
        <Explorer title="Technical Skills" items={Object.values(skills)} icon={Terminal} active={skill} select={setSkill} />
        <Explorer title="Interests" items={Object.values(interests)} icon={Heart} active={interest} select={setInterest} />
      </div>
    </div>
  );
}
