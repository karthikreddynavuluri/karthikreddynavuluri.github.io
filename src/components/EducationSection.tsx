import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_ITEMS } from '../data/portfolioData';
import { AtmosphericParticles } from './AtmosphericParticles';

export const EducationSection: React.FC = () => {
  return (
    <section
      id="education"
      className="relative h-[175vh] w-full bg-[#2b4d82]"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-6 py-20">
      {/* Sakura Meadow & Alpine Peaks Background */}
      <div className="absolute inset-0">
        <img
          src="./images/education-meadow.jpg"
          alt="Pink cherry blossom tree overlooking sunlit alpine mountain peaks"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,38,76,0.34) 0%, rgba(16,34,68,0.22) 55%, rgba(10,18,38,0.68) 100%)',
          }}
        />
      </div>

      <AtmosphericParticles mode="petals" count={14} />

      <div className="relative z-20 mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 inline-flex items-center gap-2 text-[10.5px] font-medium tracking-[0.28em] text-white/90 uppercase text-shadow-soft">
            <GraduationCap className="h-3.5 w-3.5 text-pink-200" />
            学 · Academic Foundation
          </p>
          <h2 className="font-display text-shadow-cinematic text-4xl font-light text-white sm:text-6xl">
            Lessons learned by the{' '}
            <span className="italic text-pink-100">window seat.</span>
          </h2>
          <p className="text-shadow-soft mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/90">
            Academic foundations from Aravinda High School and Andhra Loyola College to a BTech in Electronics &amp; Communication Engineering at ALIET, Vijayawada.
          </p>
        </motion.div>

        {/* 3 Horizontal Glass Cards on a Subtle Luminous Shelf */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {EDUCATION_ITEMS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: idx * 0.12 }}
              className="glass-panel group overflow-hidden rounded-2xl transition duration-500 hover:-translate-y-1.5 hover:border-white/35"
            >
              <div className="relative h-32 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover object-center transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1222] via-[#0a1222]/35 to-transparent" />
                <span className="absolute top-3 left-3 rounded-full border border-white/25 bg-[#091326]/65 px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.18em] text-sky-100 uppercase backdrop-blur-md">
                  {item.badge}
                </span>
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-[10px] font-medium tracking-[0.2em] text-pink-200/90 uppercase">
                  {item.period}
                </p>
                <h3 className="font-display mt-1.5 text-2xl font-normal text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-white/75">
                  {item.institution}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-white/65">
                  {item.detail}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Subtle Wooden/Glass Shelf Bar like in frame 00:30 */}
        <div
          className="mx-auto mt-6 h-1.5 w-[96%] rounded-full"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(255,220,185,0.45) 18%, rgba(255,245,230,0.65) 50%, rgba(255,220,185,0.45) 82%, transparent 100%)',
            boxShadow: '0 8px 26px rgba(10, 18, 36, 0.55)',
          }}
        />
      </div>
      </div>
    </section>
  );
};
