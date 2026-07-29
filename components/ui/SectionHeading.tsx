"use client";

import { motion } from "motion/react";
import { EASE, cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: string;
  /** Trailing fragment rendered in serif italic gradient. */
  accent?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "mb-14 flex flex-col gap-5",
        centered && "items-center text-center",
        className,
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="flex items-center gap-3"
      >
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-accent/70" />
        <span className="label-mono text-accent-soft">{eyebrow}</span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 22, filter: "blur(10px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.05 }}
        className="text-gradient max-w-3xl text-4xl leading-[1.05] font-semibold sm:text-5xl md:text-6xl"
      >
        {title}
        {accent && (
          <>
            {" "}
            <span className="text-gradient-accent font-display italic">
              {accent}
            </span>
          </>
        )}
      </motion.h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.14 }}
          className={cn(
            "max-w-2xl text-base leading-relaxed text-muted sm:text-lg",
            centered && "mx-auto",
          )}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
