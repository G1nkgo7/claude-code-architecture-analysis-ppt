import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Zap, Layers, Puzzle, Plug, Wrench, Terminal, Code, Cpu, Database, Shield } from 'lucide-react';
import TitleArea from '../ui/TitleArea';
import ConclusionBanner from '../ui/ConclusionBanner';
import { containerVariants, itemVariants } from '../../animations';

const Slide5 = () => {
  const modules = [
    {
      icon: Brain,
      title: '核心 Agent 循环',
      desc: '循环调用工具→结果塞回对话→模型判断下一步，双熔断机制防死循环和成本失控'
    },
    {
      icon: Layers,
      title: '分层提示词工程',
      desc: '动态分层装配：基础身份→运行时环境→用户附加规则→角色模式附加→工具/后台提示词'
    },
    {
      icon: Wrench,
      title: '工具系统',
      desc: '4大类工具：文件工具、环境工具、会话工具、协作扩展工具'
    },
    {
      icon: Zap,
      title: '上下文管理',
      desc: '提前压缩、独立会话压缩、失败熔断，每天节省25万次API调用'
    },
    {
      icon: Plug,
      title: 'MCP 协议',
      desc: '外部能力接入协议，把外部工具包装成内置工具'
    },
    {
      icon: Puzzle,
      title: 'Skills 扩展',
      desc: '可复用的任务说明书，启动时扫描加载，需要时才展开'
    }
  ];

  const techStack = [
    { icon: Terminal, name: 'Bun', desc: '运行时' },
    { icon: Code, name: 'TypeScript', desc: '开发语言' },
    { icon: Cpu, name: 'React + Ink', desc: '终端 UI 框架' },
    { icon: Database, name: 'Commander.js', desc: 'CLI 解析' },
    { icon: Shield, name: 'MCP 服务器', desc: '核心特性' },
    { icon: Puzzle, name: '插件系统', desc: '扩展能力' }
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="h-full flex flex-col relative overflow-hidden"
    >
      <div className="glow-bg glow-primary w-96 h-96 -top-48 -right-48" />
      <div className="glow-bg glow-accent w-80 h-80 -bottom-40 -left-40" />

      <div className="flex-1 flex flex-col items-center justify-center gap-4 pb-8 relative z-10 px-4">
        <TitleArea
          title="核心模块与技术栈：从引擎到落地实现"
          subtitle="6 大核心引擎 + 底层技术实现"
        />

        <motion.div variants={itemVariants} className="grid grid-cols-3 gap-3 w-full max-w-6xl">
          {modules.map((module, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-card p-3.5 flex flex-col items-center text-center"
            >
              <module.icon className="w-8 h-8 text-[var(--primary-200)] mb-1.5" />
              <h3 className="font-bold text-base mb-1.5">{module.title}</h3>
              <p className="text-[13px] text-[var(--text-200)] leading-snug">{module.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={itemVariants} className="glass-card p-4 w-full max-w-6xl border border-[var(--primary-200)]/25">
          <div className="text-center text-sm font-semibold text-[var(--primary-200)] mb-3">技术栈：从代码看底层实现</div>
          <div className="grid grid-cols-6 gap-2">
            {techStack.map((tech, index) => (
              <div key={index} className="rounded-lg bg-[rgba(255,255,255,0.05)] border border-white/10 p-2 text-center">
                <tech.icon className="w-5 h-5 mx-auto text-[var(--primary-200)] mb-1" />
                <div className="text-[12px] font-semibold leading-none">{tech.name}</div>
                <div className="text-[11px] mt-1 text-[var(--text-200)]">{tech.desc}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Slide5;