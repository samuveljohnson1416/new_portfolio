import Link from 'next/link';
import { ChevronDown, Terminal } from 'lucide-react';
import { services } from '../constants/services';
import resume from '../constants/resumeData.json';

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="mx-auto scroll-mt-20 max-w-5xl px-4 pb-16 pt-8 font-mono">
      <div className="rounded-lg border border-neon-green/30 bg-dark-card p-5 sm:p-6">
        <h2 id="services-heading" className="flex items-center gap-3 text-xl font-bold text-neon-green">
          <Terminal aria-hidden="true" /> Services
        </h2>
        {services.map(({name, text, project, slug}) => (
          <article key={slug} className="mt-5 border-t border-neon-green/20 pt-5 md:grid md:grid-cols-3 md:gap-6">
            <h3 className="font-semibold text-white">{name}</h3>
            <div className="md:col-span-2">
              <p className="mt-2 text-sm leading-relaxed text-gray-300 md:mt-0">{text}</p>
              <Link href={'/projects/' + slug} className="inline-flex min-h-[44px] items-center text-sm text-neon-blue hover:underline">
                Read the {project} case study
              </Link>
            </div>
          </article>
        ))}
        <details id="stack" className="group border-t border-neon-green/20 pt-2">
          <summary className="flex min-h-[48px] cursor-pointer items-center justify-between rounded text-neon-green focus-visible:outline focus-visible:outline-neon-green">
            Tech stack <ChevronDown aria-hidden="true" className="transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <dl className="grid gap-y-3 text-sm leading-relaxed md:grid-cols-3">
            {Object.entries(resume.skills).map(([group, items]) => (
              <div className="contents" key={group}>
                <dt className="text-neon-blue">{group}</dt>
                <dd className="mb-2 text-gray-300 md:col-span-2">{items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </details>
      </div>
    </section>
  );
}
