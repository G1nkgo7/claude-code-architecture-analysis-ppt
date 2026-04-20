import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, FileCode2, Files, Bug, Rocket } from 'lucide-react';
import TitleArea from '../ui/TitleArea';
import ConclusionBanner from '../ui/ConclusionBanner';
import { containerVariants, itemVariants } from '../../animations';

const Slide2 = () => {
  const [showImages, setShowImages] = useState(false);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="h-full flex flex-col relative overflow-hidden"
    >
      <div className="glow-bg glow-primary w-96 h-96 -top-48 -right-48" />

      <div className="flex-1 flex flex-col items-center justify-center gap-8 pb-8 relative z-10 px-8">
        <TitleArea
          title="事件回顾：一场荒诞的史诗级泄露"
        />

        {!showImages ? (
          <>
            <motion.div
              variants={itemVariants}
              className="relative -mt-3 mb-2 px-5 py-3 rounded-2xl border border-[var(--primary-300)]/40 bg-[linear-gradient(135deg,rgba(255,125,77,0.22),rgba(17,24,52,0.38))] shadow-[0_12px_30px_rgba(8,11,32,0.35)]"
            >
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-[var(--primary-400)]/20 border border-[var(--primary-300)]/50 flex items-center justify-center">
                  <CalendarDays className="w-5 h-5 text-[var(--primary-100)]" />
                </span>
                <div className="leading-tight">
                  <div className="text-xs tracking-[0.16em] uppercase text-[var(--text-200)]">泄露时间</div>
                  <div className="text-xl font-semibold text-[var(--text-100)]">2026 年 3 月 31 日</div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="glass-card p-8 w-full max-w-4xl">
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-4">
                  <FileCode2 className="w-8 h-8 text-[var(--primary-200)]" />
                  <div>
                    <div className="text-sm text-[var(--text-200)]">泄露规模</div>
                    <div className="text-2xl font-bold">51.2万行源码</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Files className="w-8 h-8 text-[var(--primary-200)]" />
                  <div>
                    <div className="text-sm text-[var(--text-200)]">源文件数</div>
                    <div className="text-2xl font-bold">1906个文件</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Bug className="w-8 h-8 text-[var(--primary-200)]" />
                  <div>
                    <div className="text-sm text-[var(--text-200)]">调试文件</div>
                    <div className="text-2xl font-bold">57MB</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Rocket className="w-8 h-8 text-[var(--primary-200)]" />
                  <div>
                    <div className="text-sm text-[var(--text-200)]">传播速度</div>
                    <div className="text-2xl font-bold">数小时 · 21k ⭐ · 30k 🍴</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        ) : (
          <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-4 w-full max-w-5xl">
            <div className="glass-card p-3 border border-white/10 h-[38rem] bg-black/10 flex-none flex items-center justify-center overflow-hidden w-fit">
              <img
                src="/images/93758b425fecbb7dfcd9b76e94473d0e_720.jpg"
                alt="图片 1"
                className="h-full w-auto max-w-none rounded-lg object-contain"
              />
            </div>
            <div className="glass-card p-3  border border-white/10 h-[38rem] bg-black/10 flex-none flex items-center justify-center overflow-hidden w-fit">
              <img
                src="/images/9369a705012aa50d96ca3e045d26d0e8.jpg"
                alt="图片 2"
                className="h-full w-auto max-w-none rounded-lg object-contain"
              />
            </div>
          </motion.div>
        )}

        <motion.div variants={itemVariants} className="w-full max-w-4xl flex items-center gap-4">
          <div className="flex-1">
            <ConclusionBanner text="发现者：安全研究员 Chaofan Shou" />
          </div>
          <motion.button
            variants={itemVariants}
            type="button"
            onClick={() => setShowImages((v) => !v)}
            className="shrink-0 px-5 py-3 rounded-full border border-[var(--primary-200)]/35 bg-[rgba(255,255,255,0.06)] text-sm font-semibold text-[var(--text-100)] hover:bg-[var(--primary-200)]/15 transition-colors"
          >
            {showImages ? '显示数据卡片' : '查看两张图片'}
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Slide2;