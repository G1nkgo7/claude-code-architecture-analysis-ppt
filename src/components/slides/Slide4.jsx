import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { XCircle, CheckCircle, Zap } from 'lucide-react';
import TitleArea from '../ui/TitleArea';
import ConclusionBanner from '../ui/ConclusionBanner';
import { containerVariants, itemVariants } from '../../animations';

const Slide4 = () => {
  const [showTopImage, setShowTopImage] = useState(false);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="h-full flex flex-col relative overflow-hidden"
    >
      <div className="glow-bg glow-primary w-96 h-96 -bottom-48 -left-48" />

      <div className="flex-1 flex flex-col items-center justify-center gap-8 pb-8 relative z-10 px-8">

        {showTopImage ? (
          <motion.div variants={itemVariants} className="glass-card p-3 w-full max-w-4xl border border-[var(--primary-200)]/25 bg-[rgba(255,255,255,0.04)] overflow-hidden rounded-2xl">
            <img
              src="/images/image.png"
              alt="Claude Code 架构示意图"
              className="block w-full h-auto max-h-[18rem] rounded-xl object-contain"
            />
          </motion.div>
        ) : (
          <motion.div variants={itemVariants} className="glass-card p-6 w-full max-w-4xl">
            <div className="flex items-center gap-4 mb-4">
              <XCircle className="w-12 h-12 text-red-500" />
              <div className="text-2xl font-bold">很多人都没搞懂，就说："</div>
            </div>
            <div className="text-3xl font-bold text-center text-[var(--text-200)] mb-4">
              "泄露个壳子的源码有个蛋用"
            </div>
            <div className="flex items-center gap-4 justify-end">
              <div className="text-2xl font-bold">"</div>
              <XCircle className="w-12 h-12 text-red-500" />
            </div>
          </motion.div>
        )}

        <motion.div variants={itemVariants} className="glass-card p-8 w-full max-w-4xl border-2 border-[var(--primary-200)]">
          <div className="flex items-center gap-4 mb-6">
            <button
              type="button"
              onClick={() => setShowTopImage((prev) => !prev)}
              className="cursor-pointer"
              aria-label="切换顶部卡片与图片"
            >
              <CheckCircle className="w-12 h-12 text-[var(--primary-200)]" />
            </button>
            <div className="text-2xl font-bold text-[var(--primary-200)]">大错特错！这壳子，才是最值钱的部分！</div>
          </div>
          <div className="space-y-4 text-lg">
            <div className="flex items-center gap-3">
              <Zap className="w-6 h-6 text-[var(--primary-200)]" />
              <span>把普通的 "垃圾模型" 接入这套框架，编码能力直接上升一大截</span>
            </div>
            <div className="flex items-center gap-3">
              <Zap className="w-6 h-6 text-[var(--primary-200)]" />
              <span>这就是 Harness 工程的魅力：用工程化的壳，把模型的能力彻底释放出来</span>
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants}>
          <ConclusionBanner text="无数 AI 编辑工具梦寐以求的，正是 Claude Code 这套编排能力" />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Slide4;