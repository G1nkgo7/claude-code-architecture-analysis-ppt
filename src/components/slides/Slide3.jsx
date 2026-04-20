import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bug, Package, Upload, AlertOctagon } from 'lucide-react';
import TitleArea from '../ui/TitleArea';
import ConclusionBanner from '../ui/ConclusionBanner';
import { containerVariants, itemVariants } from '../../animations';

const Slide3 = () => {
  const [showImages, setShowImages] = useState(false);

  const mistakes = [
    {
      icon: Bug,
      title: '打包疏漏',
      desc: '使用 Bun 打包器时，未关闭默认开启的 Source Map 功能'
    },
    {
      icon: Package,
      title: '发布缺失',
      desc: '.npmignore 文件未将 .map 调试文件加入排除列表'
    },
    {
      icon: Upload,
      title: '意外暴露',
      desc: '完整源码被打包进 npm 公开发布包，任何人都可直接反编译还原'
    },
    {
      icon: AlertOctagon,
      title: '低级错误',
      desc: '不是黑客攻击，不是内鬼泄密，只是工程师（？是否是人类存疑）忘了删一个调试文件...'
    }
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="h-full flex flex-col relative overflow-hidden"
    >
      <div className="glow-bg glow-accent w-96 h-96 -top-48 -left-48" />

      <div className="flex-1 flex flex-col items-center justify-center gap-6 pb-8 relative z-10 px-8">
        <TitleArea
          title="泄露原因：低级到离谱的配置失误"
        />

        <motion.button
          variants={itemVariants}
          type="button"
          onClick={() => setShowImages((v) => !v)}
          className="px-5 py-2 rounded-full border border-[var(--primary-200)]/35 bg-[rgba(255,255,255,0.06)] text-sm font-semibold text-[var(--text-100)] hover:bg-[var(--primary-200)]/15 transition-colors"
        >
          {showImages ? '显示四格内容' : '点我查看两张图片'}
        </motion.button>

        {!showImages ? (
          <motion.div variants={itemVariants} className="grid grid-cols-2 gap-6 w-full max-w-5xl">
            {mistakes.map((mistake, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="glass-card feature-card"
              >
                <mistake.icon className="w-12 h-12 text-[var(--primary-200)]" />
                <h3>{mistake.title}</h3>
                <p>{mistake.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 w-full max-w-5xl items-stretch">
            <div className="glass-card p-3 border border-white/10 h-[33rem] bg-black/10 flex items-center justify-center overflow-hidden">
              <img
                src="/images/aecd397afb036b00be2fac73086bd798.jpg"
                alt="图片 1"
                className="w-full h-full rounded-lg object-contain"
              />
            </div>
            <div className="glass-card p-3 border border-white/10 h-[33rem] bg-black/10 flex items-center justify-center overflow-hidden">
              <img
                src="/images/c02566037728d1cc2ea883a849c3195b_720.jpg"
                alt="图片 2"
                className="w-full h-full rounded-lg object-contain"
              />
            </div>
          </motion.div>
        )}

        <motion.div variants={itemVariants}>
          <ConclusionBanner text="一次配置失误，泄露了整个 Agent 框架" />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Slide3;