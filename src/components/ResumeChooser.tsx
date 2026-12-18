import { useRef, useState } from 'react';
import { ArrowUpRight, Code2, Cpu, Download, Eye, X } from 'lucide-react';
import { motion } from 'framer-motion';

const versions = [
  {
    title: 'Full-Stack AI Engineer',
    href: '/samuvel-johnson.pdf',
    filename: 'Samuvel_Johnson_J_MERN.pdf',
    icon: Cpu,
    color: 'text-neon-green',
  },
  {
    title: 'Software Developer',
    href: '/samuvel-johnson-software-developer.pdf',
    filename: 'Samuvel_Johnson_J_Resume-SFT dev.pdf',
    icon: Code2,
    color: 'text-neon-blue',
  },
];

export default function ResumeChooser() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [download, setDownload] = useState(false);

  function choose(save: boolean) {
    setDownload(save);
    dialog.current?.showModal();
  }

  return (
    <div className="flex flex-wrap justify-center gap-4 mt-8 mb-4">
      {[false, true].map(save => (
        <motion.button
          key={String(save)}
          type="button"
          aria-haspopup="dialog"
          aria-controls="resume-chooser"
          whileHover={{ scale: 1.04, boxShadow: '0 0 20px rgba(0,255,136,.35)' }}
          whileTap={{ scale: .96 }}
          transition={{ duration: .16 }}
          onClick={() => choose(save)}
          className={`inline-flex items-center gap-3 border-2 border-neon-green px-3 sm:px-6 py-3 rounded-lg font-mono text-sm sm:text-base font-semibold transition-colors duration-200 ${save
            ? 'bg-neon-green text-dark-bg hover:bg-neon-green/90'
            : 'text-neon-green hover:bg-neon-green hover:text-dark-bg'}`}
        >
          {save ? <Download size={20} /> : <Eye size={20} />}
          {save ? 'Download Resume' : 'View Resume'}
        </motion.button>
      ))}
      <dialog
        ref={dialog}
        id="resume-chooser"
        aria-labelledby="chooser-title"
        aria-describedby="chooser-hint"
        className="m-auto w-[min(92vw,28rem)] rounded-xl bg-dark-card text-left text-white border border-neon-green/30 backdrop:bg-black/75"
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <h2 id="chooser-title" className="text-2xl font-display font-semibold">
              {download ? 'Download resume' : 'View resume'}
            </h2>
            <button type="button" aria-label="Close resume chooser" onClick={() => dialog.current?.close()}
              className="p-3 rounded-lg text-gray-300 hover:text-neon-green">
              <X size={20} />
            </button>
          </div>
          <p id="chooser-hint" className="text-sm text-gray-300 mb-5">
            {download ? 'Choose a PDF to save.' : 'Choose a PDF to open in a new tab.'}
          </p>
          <div className="grid gap-3">
            {versions.map(({ title, filename, href, icon: Icon, color }) => (
              <a key={href} href={href}
                target={download ? undefined : '_blank'}
                rel="noopener noreferrer"
                download={download ? filename : undefined}
                onClick={() => dialog.current?.close()}
                className={`group flex items-center gap-3 bg-dark-bg rounded-lg border border-gray-700 hover:border-current p-4 transition-colors duration-150 ${color}`}
              >
                <Icon aria-hidden="true" className="shrink-0" size={22} />
                <span className="font-display font-semibold text-white">{title}</span>
                {download ? <Download aria-hidden="true" className="ml-auto shrink-0" size={18} /> :
                  <ArrowUpRight aria-hidden="true" className="ml-auto shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" size={18} />}
              </a>
            ))}
          </div>
        </div>
      </dialog>
    </div>
  );
}
