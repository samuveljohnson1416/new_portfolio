'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Clock, Code2, Copy, Github, Linkedin, Mail, MapPin, Twitter } from 'lucide-react';
import AnimatedBackground from '../components/shared/AnimatedBackground';
import resume from '../constants/resumeData.json';
import styles from './Contact.module.css';

const { email, github, linkedin, location } = resume.basics;
const profiles = [
  { icon: Twitter, name: 'X (Twitter)', handle: '@SamuvelJ12218', url: 'https://x.com/SamuvelJ12218' },
  { icon: Github, name: 'GitHub', handle: '@samuveljohnson1416', url: github },
  { icon: Linkedin, name: 'LinkedIn', handle: '/in/samuvel-johnson', url: linkedin },
  { icon: Code2, name: 'Unstop', handle: 'samuveljohnson', url: 'https://unstop.com/u/samuveljohnson' },
];

function ChennaiTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata', weekday: 'short', hour: 'numeric', minute: '2-digit',
    });
    let timer: number;
    function update() {
      window.clearTimeout(timer);
      if (document.hidden) return;
      setTime(format.format(new Date()));
      timer = window.setTimeout(update, 60000 - Date.now() % 60000);
    }
    update();
    document.addEventListener('visibilitychange', update);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);
  return <span>{time} IST</span>;
}

export default function Contact() {
  return <ContactContent />;
}

export function ContactContent({ embedded = false }: { embedded?: boolean }) {
  const [status, setStatus] = useState('');
  useEffect(() => {
    if (!status) return;
    const timeout = window.setTimeout(() => setStatus(''), 3000);
    return () => window.clearTimeout(timeout);
  }, [status]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('Email copied');
    } catch {
      setStatus('Select the email address to copy it manually.');
    }
  }

  return (
    <div className={embedded ? undefined : "min-h-screen relative overflow-hidden px-4 py-16"}>
      {!embedded && <AnimatedBackground />}
      <div className={styles.contact}>
        {!embedded && <h1 className="text-3xl md:text-4xl font-display font-bold text-center">
          <span className="text-neon-green">{'<'}</span>Contact<span className="text-neon-green">{'/>'}</span>
        </h1>}
        <p className="text-center text-gray-300 text-sm mt-4 mb-10">
          Available for freelance projects and full-time roles.
        </p>
        <section className={styles.direct}>
          <h2>Get in touch</h2>
          <div className={styles.mail}>
            <a href={'mailto:' + email}>
              <Mail aria-hidden="true" />
              <span><small>Email</small><strong>{email.split('@')[0]}<wbr />@{email.split('@')[1]}</strong></span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <button onClick={copyEmail} type="button" aria-label="Copy email address">
              {status === 'Email copied' ? <Check /> : <Copy />} Copy
            </button>
          </div>
          <p className={styles.feedback} role="status">{status || 'I usually reply within 24 hours.'}</p>
          <div className={styles.place}>
            <MapPin aria-hidden="true" />
            <span>{location}<small>Open to remote work</small></span>
            <span className={styles.time}><Clock size={16} aria-hidden="true" /><ChennaiTime /></span>
          </div>
        </section>
        <section className={styles.social}>
          <h2>Connect with me</h2>
          <div className={styles.grid}>
            {profiles.map(({ icon: Icon, name, handle, url }) => (
              <a key={name} href={url} target="_blank" rel="noopener noreferrer">
                <Icon aria-hidden="true" />
                <span><strong>{name}</strong><small>{handle}</small></span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
