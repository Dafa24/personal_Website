"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Sparkles, User } from "lucide-react";

interface InteractiveAvatarProps {
  primarySrc?: string;
  secondarySrc?: string;
  alt?: string;
  size?: number;
}

export default function InteractiveAvatar({
  primarySrc = "/images/avatar1.jpeg",
  secondarySrc = "/images/avatar2.jpg",
  alt = "Dafa Pradipa Profile Photo",
  size = 180,
}: InteractiveAvatarProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [primaryError, setPrimaryError] = useState(false);
  const [secondaryError, setSecondaryError] = useState(false);

  return (
    <div className="flex flex-col items-center mb-8 select-none">
      <motion.div
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setIsFlipped((prev) => !prev)}
        className="relative cursor-pointer group"
        style={{
          width: size,
          height: size,
          perspective: 1000,
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsFlipped((prev) => !prev);
          }
        }}
        aria-label="Click to flip profile photo"
      >
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
          }}
          className="w-full h-full relative"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Front Face (Primary / Formal) */}
          <div
            className="absolute inset-0 w-full h-full rounded-[32px] overflow-hidden glass-panel border border-neutral-200/80 dark:border-neutral-700/80 shadow-md shadow-black/5"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
          >
            {!primaryError ? (
              <Image
                src={primarySrc}
                alt={`${alt} Primary`}
                fill
                sizes="(max-width: 768px) 160px, 200px"
                className="object-cover"
                priority
                onError={() => setPrimaryError(true)}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-blue-500/10 to-purple-500/10 text-neutral-700 dark:text-neutral-300">
                <div className="w-12 h-12 rounded-2xl glass-pill flex items-center justify-center mb-1 text-blue-600 dark:text-blue-400">
                  <User size={24} />
                </div>
                <span className="text-[11px] font-semibold tracking-tight">Main Photo</span>
              </div>
            )}
          </div>

          {/* Back Face (Secondary / Casual) */}
          <div
            className="absolute inset-0 w-full h-full rounded-[32px] overflow-hidden glass-panel border border-neutral-200/80 dark:border-neutral-700/80 shadow-md shadow-black/5"
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            {!secondaryError ? (
              <Image
                src={secondarySrc}
                alt={`${alt} Secondary`}
                fill
                sizes="(max-width: 768px) 160px, 200px"
                className="object-cover"
                onError={() => setSecondaryError(true)}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-purple-500/10 to-pink-500/10 text-neutral-700 dark:text-neutral-300">
                <div className="w-12 h-12 rounded-2xl glass-pill flex items-center justify-center mb-1 text-purple-600 dark:text-purple-400">
                  <Sparkles size={22} />
                </div>
                <span className="text-[11px] font-semibold tracking-tight">Alternate Photo</span>
              </div>
            )}
          </div>
        </motion.div>

        {/* Micro Interaction Hint Badge */}
        <div className="absolute -bottom-2 -right-2 glass-panel rounded-full p-1.5 shadow-sm text-neutral-500 dark:text-neutral-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:scale-110 transition-all">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
            <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
            <path d="M16 21h5v-5" />
          </svg>
        </div>
      </motion.div>

      <span className="text-[11px] font-medium text-neutral-400 dark:text-neutral-500 mt-2 tracking-tight flex items-center gap-1">
        <span>Click photo to know my alter ego</span>
      </span>
    </div>
  );
}
