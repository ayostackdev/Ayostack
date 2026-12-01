"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Education() {
  return (
    <section id="education" className="py-10 px-6 bg-[#071026]">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-2 text-center premium-gradient-title"
        >
          Education
        </motion.h2>
        <p className="text-center text-blue-200/75 max-w-xl mx-auto mb-10">
          Academic foundation supporting my engineering and analytical work.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true, amount: 0.3 }}
          className="premium-card-soft rounded-xl p-4 md:p-5 max-w-3xl mx-auto"
        >
          <div className="flex items-center gap-4">
            <Image
              src="/images.jpg"
              alt="Federal University of Agriculture, Abeokuta logo"
              width={56}
              height={56}
              className="w-14 h-14 rounded-full object-cover border border-blue-200/20 bg-white/5"
            />
            <div>
              <h3 className="text-blue-50 font-semibold text-base md:text-lg leading-snug">
                B.Sc. Statistics
              </h3>
              <p className="text-blue-200/80 text-sm md:text-base">
                Federal University of Agriculture, Abeokuta (FUNAAB)
              </p>
              <p className="text-blue-300/60 text-xs font-mono mt-1">
                2023 - 2027
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
