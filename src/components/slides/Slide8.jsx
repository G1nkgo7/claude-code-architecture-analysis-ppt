import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldAlert,
  Cpu,
} from 'lucide-react';
import TitleArea from '../ui/TitleArea';
import ConclusionBanner from '../ui/ConclusionBanner';
import { containerVariants, itemVariants } from '../../animations';

const Slide8 = () => {
  const governanceRows = [
    { strategy: '指数退避重试', impl: 'stopWorkWithRetry() / withRetry()', effect: '3 次尝试，1s→2s→4s' },
    { strategy: '致命错误熔断', impl: 'BridgeFatalError 直接返回', effect: '认证错误不浪费重试' },
    { strategy: '超时保护', impl: 'onSessionTimeout()', effect: '避免僵尸会话' },
    { strategy: '权限层拦截', impl: 'getDenyRuleForTool()', effect: '关键路径先拒绝再执行' },
  ];

  const optimizationRows = [
    { item: '文件状态缓存', impl: 'FileStateCache (LRUCache)', effect: '避免重复 Read' },
    { item: '系统 Prompt 缓存', impl: 'systemPromptSectionCache', effect: '减少重复构建' },
    { item: '前置时间计算', impl: 'memoryAge(mtimeMs)', effect: 'LLM 不做日期计算' },
    { item: '编辑块预生成', impl: 'cache_edits', effect: '保住 prompt 热度' },
  ];

  const principles = [
    '异常不是异常，是常态',
    '缓存不是优化，是必须',
    '权限不是事后，是事前',
    '重试不是万能，有边界',
  ];

  const governanceCode = [
    'const NO_TOOLS = `CRITICAL: TEXT ONLY`',
    'return async () => ({',
    "  behavior: 'deny',",
    "  message: 'Tool use is not allowed'",
    '})',
  ].join('\n');

  const performanceCode = [
    'export function memoryAge(mtimeMs) {',
    '  return `${days} days ago`',
    '}',
    'const cacheEdits = mod.createCacheEditsBlock(state, toolsToDelete)',
  ].join('\n');

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="h-full flex flex-col relative overflow-hidden"
    >
      <div className="glow-bg glow-primary w-96 h-96 -top-48 -right-48" />

      <div className="flex-1 flex flex-col items-center justify-center gap-6 pb-8 relative z-10 px-4">
        <TitleArea
          title="Harness 在 Claude Code 中的具体应用"
          subtitle="异常治理 + 性能优化：用确定性工程包裹不确定性推理"
        />

        <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 w-full max-w-7xl items-stretch">
          <div className="glass-card p-5 border border-[var(--primary-200)]/25 h-full flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-6 h-6 text-[var(--primary-200)]" />
              <div>
                <div className="font-bold text-[var(--primary-200)]">异常治理：小概率事件不是边缘情况</div>
                <div className="text-xs text-[var(--text-200)]">核心目标：把低概率事故变成可捕获、可重试、可管理的事件</div>
              </div>
            </div>

            <div className="rounded-lg bg-[rgba(255,255,255,0.05)] border border-white/10 p-3 text-[13px] text-[var(--text-200)] leading-relaxed">
              测试里的 2.79% 报错，在规模化场景会变成日常灾难。Claude Code 通过连续失败阈值监测、动态熔断和梯级回退，把模型偶发崩溃收拢为标准预案。
            </div>

            <div className="rounded-lg border border-white/10 overflow-hidden text-[12px]">
              <div className="grid grid-cols-[0.34fr_0.38fr_0.28fr] bg-white/10 font-semibold">
                <div className="px-2 py-1.5 border-r border-white/10">策略</div>
                <div className="px-2 py-1.5 border-r border-white/10">代码实现</div>
                <div className="px-2 py-1.5">作用</div>
              </div>
              {governanceRows.map((row, idx) => (
                <div key={idx} className="grid grid-cols-[0.34fr_0.38fr_0.28fr] border-t border-white/10">
                  <div className="px-2 py-1.5 border-r border-white/10 text-[var(--primary-200)] font-medium">{row.strategy}</div>
                  <div className="px-2 py-1.5 border-r border-white/10 text-[var(--text-200)]">{row.impl}</div>
                  <div className="px-2 py-1.5 text-[var(--text-200)]">{row.effect}</div>
                </div>
              ))}
            </div>

            <pre className="text-[11px] leading-snug overflow-auto whitespace-pre-wrap bg-[rgba(0,0,0,0.28)] p-3 rounded-lg border border-white/10 text-[var(--text-100)]">
{governanceCode}
            </pre>
          </div>

          <div className="glass-card p-5 border border-[var(--primary-200)]/25 h-full flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Cpu className="w-6 h-6 text-[var(--primary-200)]" />
              <div>
                <div className="font-bold text-[var(--primary-200)]">性能优化：最聪明的优化是让 LLM 少做一次推理</div>
                <div className="text-xs text-[var(--text-200)]">核心目标：能在代码层算明白的，不留给 LLM 猜</div>
              </div>
            </div>

            <div className="rounded-lg bg-[rgba(255,255,255,0.05)] border border-white/10 p-3 text-[13px] text-[var(--text-200)] leading-relaxed">
              前置计算与重度缓存是提速关键。传统算力负责日期计算与规则匹配，LLM 只做理解和决策，把昂贵 token 花在刀刃上。
            </div>

            <div className="rounded-lg border border-white/10 overflow-hidden text-[12px]">
              <div className="grid grid-cols-[0.3fr_0.42fr_0.28fr] bg-white/10 font-semibold">
                <div className="px-2 py-1.5 border-r border-white/10">优化点</div>
                <div className="px-2 py-1.5 border-r border-white/10">代码实现</div>
                <div className="px-2 py-1.5">节省效果</div>
              </div>
              {optimizationRows.map((row, idx) => (
                <div key={idx} className="grid grid-cols-[0.3fr_0.42fr_0.28fr] border-t border-white/10">
                  <div className="px-2 py-1.5 border-r border-white/10 text-[var(--primary-200)] font-medium">{row.item}</div>
                  <div className="px-2 py-1.5 border-r border-white/10 text-[var(--text-200)]">{row.impl}</div>
                  <div className="px-2 py-1.5 text-[var(--text-200)]">{row.effect}</div>
                </div>
              ))}
            </div>

            <pre className="text-[11px] leading-snug overflow-auto whitespace-pre-wrap bg-[rgba(0,0,0,0.28)] p-3 rounded-lg border border-white/10 text-[var(--text-100)]">
{performanceCode}
            </pre>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="grid grid-cols-4 gap-3 w-full max-w-7xl">
          {principles.map((item, idx) => (
            <div key={idx} className="rounded-xl border border-white/10 bg-[rgba(255,255,255,0.05)] px-3 py-2 text-sm text-center text-[var(--text-200)]">
              <span className="text-[var(--primary-200)] font-semibold">{idx + 1}. </span>
              {item}
            </div>
          ))}
        </motion.div>

        <motion.div variants={itemVariants}>
          <ConclusionBanner text="大模型应用的成熟度，不看模型有多强，而看它犯错时你是否有可执行、可收敛的工程方案" />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Slide8;