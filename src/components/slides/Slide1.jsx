import React from 'react';
import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';
import TitleArea from '../ui/TitleArea';
import ConclusionBanner from '../ui/ConclusionBanner';
import { containerVariants, itemVariants } from '../../animations';

const Slide1 = () => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="h-full flex flex-col relative overflow-hidden"
    >
      {/* 光晕背景 */}
      <div className="glow-bg glow-primary w-96 h-96 -top-48 -left-48" />
      <div className="glow-bg glow-accent w-80 h-80 -bottom-40 -right-40" />

      <div className="flex-1 flex flex-col items-center justify-center gap-12 pb-8 relative z-10">
        <motion.div variants={itemVariants} className="glass-card p-16 text-center">
          <Code2 className="w-24 h-24 mx-auto mb-8 text-[var(--primary-200)]" />
          <TitleArea
            title="Claude Code 源码架构浅度解析"
            subtitle="从 LLM4SE 到 SE4LLM 的新范式"
          />
        </motion.div>

        <motion.div variants={itemVariants}>
          <ConclusionBanner text="世界就是巨大的草台班子" />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Slide1;