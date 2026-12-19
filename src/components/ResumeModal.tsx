import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Download,
  ExternalLink,
  Printer,
  Mail,
  Phone,
  Linkedin,
  MapPin,
} from 'lucide-react';
import {
  PROFILE,
  EDUCATION_ITEMS,
  PROJECTS,
  RAILWAY_STATIONS,
} from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  const resumePdfUrl = `${import.meta.env.BASE_URL}resume.pdf`;
  const [hasPdfFile, setHasPdfFile] = useState<boolean>(false);

  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';

    // Automatically detects public/resume.pdf if uploaded
    let cancelled = false;
    fetch(resumePdfUrl, { method: 'HEAD' })
      .then((res) => {
        if (!cancelled) {
          const ct = res.headers.get('content-type') || '';
          setHasPdfFile(res.ok && ct.toLowerCase().includes('pdf'));
        }
      })
      .catch(() => {
        if (!cancelled) setHasPdfFile(false);
      });

    return () => {
      cancelled = true;
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, resumePdfUrl, onClose]);

  const wipro = RAILWAY_STATIONS.find((s) => s.id === 'wipro');
  const coreProjects = PROJECTS.slice(0, 4);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="resume-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[98] flex items-center justify-center bg-[#060f20]/84 p-3 backdrop-blur-xl sm:p-6"
        >
          <motion.div
            key="resume-panel"
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/20 bg-[#0d1525] shadow-[0_32px_90px_rgba(0,0,0,0.7)]"
          >
            {/* Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 bg-[#0a1120]/90 px-5 py-3.5 sm:px-6">
              <div>
                <p className="text-[9.5px] font-semibold tracking-[0.24em] text-[#ff8fa3] uppercase">
                  Curriculum Vitae
                </p>
                <h3 className="font-display text-2xl font-normal text-white">
                  {PROFILE.fullName}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {hasPdfFile ? (
                  <>
                    <a
                      href={resumePdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/8 px-3.5 py-1.5 text-[10px] font-medium tracking-[0.14em] text-white uppercase transition hover:border-white/60 hover:bg-white/15"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Open PDF</span>
                    </a>
                    <a
                      href={resumePdfUrl}
                      download="Navuluri_Karthik_Reddy_Resume.pdf"
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#0c1d38] uppercase transition hover:bg-sky-50"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download PDF</span>
                    </a>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#0c1d38] uppercase transition hover:bg-sky-50"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Print / Save PDF</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                  className="ml-1 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-white/60 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body: Real PDF iframe if public/resume.pdf exists, otherwise structured ATS-clean resume sheet */}
            <div className="flex-1 overflow-y-auto bg-[#0f1728] p-4 sm:p-6">
              {hasPdfFile ? (
                <iframe
                  src={resumePdfUrl}
                  title="Navuluri Karthik Reddy Resume PDF"
                  className="h-full min-h-[68vh] w-full rounded-xl border border-white/15 bg-white"
                />
              ) : (
                <div className="printable-resume mx-auto max-w-3xl rounded-2xl bg-white p-7 text-[#1a2b3c] shadow-2xl sm:p-10">
                  {/* Top Header */}
                  <div className="border-b-2 border-[#1f7a8c] pb-4">
                    <h2 className="font-display text-4xl font-semibold tracking-tight text-[#1f7a8c]">
                      {PROFILE.fullName}
                    </h2>
                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#3b4d5e]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-[#1f7a8c]" />
                        {PROFILE.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Phone className="h-3 w-3 text-[#1f7a8c]" />
                        {PROFILE.phone}
                      </span>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        <Mail className="h-3 w-3 text-[#1f7a8c]" />
                        {PROFILE.email}
                      </a>
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        <Linkedin className="h-3 w-3 text-[#1f7a8c]" />
                        linkedin.com/in/n-karthik-reddy
                      </a>
                    </div>
                  </div>

                  {/* Profile */}
                  <div className="mt-5">
                    <h3 className="font-display text-lg font-semibold text-[#1f7a8c]">
                      Profile
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#2d3d4e]">
                      Customer-focused and detail-oriented Desktop Support Associate with 11 months of hands-on experience provisioning, maintaining, and troubleshooting IT infrastructure. Proven track record in resolving hardware, software, and network issues across Windows and Linux environments. Skilled in user access management, OS deployment, and optimizing local workstation performance to ensure minimal business downtime.
                    </p>
                  </div>

                  {/* Experience */}
                  {wipro && (
                    <div className="mt-5">
                      <h3 className="font-display text-lg font-semibold text-[#1f7a8c]">
                        Professional Experience
                      </h3>
                      <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm font-bold text-[#162433]">
                          {wipro.role} — {wipro.company}, {wipro.location}
                        </p>
                        <p className="text-xs font-medium text-[#526577]">
                          {wipro.period}
                        </p>
                      </div>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[#2d3d4e]">
                        {wipro.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Education */}
                  <div className="mt-5">
                    <h3 className="font-display text-lg font-semibold text-[#1f7a8c]">
                      Education
                    </h3>
                    <div className="mt-1.5 space-y-2">
                      {EDUCATION_ITEMS.map((ed) => (
                        <div
                          key={ed.id}
                          className="flex flex-wrap items-baseline justify-between gap-2 text-xs"
                        >
                          <div>
                            <p className="font-semibold text-[#162433]">
                              {ed.institution}
                            </p>
                            <p className="text-[#3b4d5e]">
                              {ed.title} · {ed.badge}
                            </p>
                          </div>
                          <span className="font-medium text-[#526577]">
                            {ed.period}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="mt-5">
                    <h3 className="font-display text-lg font-semibold text-[#1f7a8c]">
                      Skills &amp; Abilities
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#2d3d4e]">
                      Windows OS · Linux · Active Directory · Hardware Troubleshooting · Remote Desktop Support · ITIL / Ticketing Tools · Network Basics (TCP/IP, DNS, DHCP) · MS Office 365 · Printer &amp; Peripheral Setup · OS Imaging &amp; Deployment · Antivirus &amp; Patch Management
                    </p>
                  </div>

                  {/* Projects */}
                  <div className="mt-5">
                    <h3 className="font-display text-lg font-semibold text-[#1f7a8c]">
                      Key Projects
                    </h3>
                    <div className="mt-2 space-y-3">
                      {coreProjects.map((p) => (
                        <div key={p.id}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                            <p className="font-bold text-[#162433]">{p.title}</p>
                            <span className="text-[#526577]">{p.year}</span>
                          </div>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#2d3d4e]">
                            {p.description}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#526577]">
                            Tools: {p.stack.join(', ')}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Activities & Additional */}
                  <div className="mt-5 border-t border-slate-200 pt-4 text-xs text-[#2d3d4e]">
                    <p>
                      <strong className="text-[#162433]">Activities:</strong>{' '}
                      Workshops (PCB Design, VLSI Research, Machine Learning, CCAWS) · Internships (Data Science, ML, Drone Technology) · Project EXPOS (ALIET, VRSEC), Epistemicon · IETE Member (CNo: 0869955)
                    </p>
                    <p className="mt-1.5">
                      <strong className="text-[#162433]">Languages:</strong>{' '}
                      English (IELTS Band 6.0), Telugu (Native), Hindi
                    </p>
                    <p className="mt-1.5">
                      <strong className="text-[#162433]">Technical Tools:</strong>{' '}
                      VS Code, Git &amp; GitHub, Firebase, Arduino IDE, Microsoft Office
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
