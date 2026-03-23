import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const directions = [
  {
    id: 'P0',
    name: '规范涌现',
    full: 'P0: 社会规范涌现',
    desc: 'AI 群体如何自发生成社会规范？偏见如何产生？',
    progress: 40,
    color: '#dc2626',
    bgColor: 'bg-red-900/30',
    borderColor: 'border-red-800',
    phase: 'Phase 2',
    tasks: [
      { done: true, text: '文献综述 + 理论框架建立' },
      { done: false, text: 'RQ1 实验设计（优先）' },
      { done: false, text: '数据收集' },
      { done: false, text: '论文撰写' },
    ],
    metrics: { papers: 3, hyps: 6, status: '进行中' },
  },
  {
    id: 'P1',
    name: '风险传播',
    full: 'P1: 供应链风险传播',
    desc: 'AI 社会中风险如何通过供应链和交互传播？',
    progress: 20,
    color: '#d97706',
    bgColor: 'bg-amber-900/30',
    borderColor: 'border-amber-800',
    phase: 'Phase 2',
    tasks: [
      { done: true, text: 'Moltbook CVE-2026-25253 分析' },
      { done: false, text: 'RQ2 传播模型构建' },
      { done: false, text: '早期预警系统设计' },
    ],
    metrics: { papers: 3, hyps: 0, status: '规划中' },
  },
  {
    id: 'P2',
    name: '数字身份',
    full: 'P2: 数字身份与治理',
    desc: 'AI 代理的"最小可行身份"如何设计？',
    progress: 0,
    color: '#16a34a',
    bgColor: 'bg-green-900/30',
    borderColor: 'border-green-800',
    phase: 'Phase 3',
    tasks: [
      { done: false, text: '文献调研（现有证据链薄弱）' },
      { done: false, text: 'RQ5 理论框架' },
      { done: false, text: '实证研究' },
    ],
    metrics: { papers: 1, hyps: 0, status: '待启动' },
  },
]

const barData = directions.map((d) => ({
  name: d.id,
  progress: d.progress,
  fill: d.color,
}))

export default function Overview() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-100 mb-1">研究总览</h2>
        <p className="text-slate-400 text-sm">OpenClaw & Moltbook Research Project · HKBU</p>
      </div>

      {/* Core Insight Banner */}
      <div className="card border-blue-800 bg-blue-950/40">
        <div className="flex items-start gap-3">
          <div className="mt-1">
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <p className="text-blue-300 font-semibold text-sm mb-1">核心洞察</p>
            <p className="text-slate-300 text-sm leading-relaxed">
              <strong className="text-blue-200">规模化 ≠ 社会化</strong> — AI 社会可能保持"非社会化"状态，规范通过任务协调而非社会互动形成。
              <br />
              <span className="text-slate-400">推理能力增强反而损害合作，规范涌现是环境设计的函数而非 LLM 固有属性。</span>
            </p>
          </div>
        </div>
      </div>

      {/* Four-Layer Model */}
      <div className="card">
        <div className="card-header">
          <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          四层统一模型
        </div>
        <div className="space-y-2">
          {[
            { layer: 'L4', name: '涌现层', desc: '社会规范、集体偏见', color: '#dc2626', bg: 'bg-red-900/20' },
            { layer: 'L3', name: '协调层', desc: '任务路由、上下文流', color: '#d97706', bg: 'bg-amber-900/20' },
            { layer: 'L2', name: '激励层', desc: '内疚厌恶、Maximin原则', color: '#3b82f6', bg: 'bg-blue-900/20' },
            { layer: 'L1', name: '个体层', desc: '推理能力、工具使用', color: '#16a34a', bg: 'bg-green-900/20' },
          ].map((l) => (
            <div key={l.layer} className={`flex items-center gap-3 px-3 py-2 rounded-lg ${l.bg} border border-slate-800`}>
              <span className="text-xs font-mono font-bold w-6 text-slate-400">{l.layer}</span>
              <span className="text-sm font-semibold text-slate-200">{l.name}</span>
              <span className="text-xs text-slate-400 ml-auto">{l.desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Bars */}
      <div className="card">
        <div className="card-header">
          <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          研究方向进度
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <BarChart data={barData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
            <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} domain={[0, 100]} tickFormatter={(v) => `${v}%`} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
              labelStyle={{ color: '#e2e8f0' }}
              formatter={(v) => [`${v}%`, '进度']}
            />
            <Bar dataKey="progress" radius={[4, 4, 0, 0]}>
              {barData.map((entry, index) => (
                <Cell key={index} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        <div className="grid grid-cols-3 gap-3 mt-4">
          {directions.map((d) => (
            <div key={d.id} className={`rounded-lg p-3 border ${d.bgColor} ${d.borderColor}`}>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-slate-900 text-slate-300">{d.id}</span>
                <span className="text-xs text-slate-400">{d.name}</span>
              </div>
              <div className="text-xl font-bold text-slate-100">{d.progress}%</div>
              <div className="text-xs text-slate-400 mt-1">{d.tasks.filter((t) => t.done).length}/{d.tasks.length} 任务</div>
            </div>
          ))}
        </div>
      </div>

      {/* Direction Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {directions.map((d) => (
          <div key={d.id} className={`card border ${d.borderColor} ${d.bgColor}`}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold" style={{ color: d.color }}>{d.id}</span>
              <span className="text-xs text-slate-500">{d.phase}</span>
            </div>
            <h3 className="font-semibold text-slate-200 text-sm mb-1">{d.full}</h3>
            <p className="text-xs text-slate-400 mb-3">{d.desc}</p>

            <div className="progress-bar mb-3">
              <div className="progress-fill" style={{ width: `${d.progress}%`, backgroundColor: d.color }} />
            </div>

            <div className="space-y-1.5">
              {d.tasks.map((task, i) => (
                <div key={i} className="flex items-center gap-2 text-xs">
                  {task.done ? (
                    <svg className="w-3.5 h-3.5 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <div className="w-3.5 h-3.5 rounded border border-slate-600 flex-shrink-0" />
                  )}
                  <span className={task.done ? 'text-slate-500 line-through' : 'text-slate-300'}>{task.text}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-3 mt-3 pt-3 border-t border-slate-700/50">
              <div className="text-xs text-slate-400">论文 <span className="text-slate-200 font-semibold">{d.metrics.papers}</span></div>
              <div className="text-xs text-slate-400">假设 <span className="text-slate-200 font-semibold">{d.metrics.hyps}</span></div>
              <div className="text-xs text-slate-400 ml-auto">
                <span className={`px-1.5 py-0.5 rounded text-xs ${d.progress > 0 ? 'bg-green-900/50 text-green-300' : 'bg-slate-800 text-slate-400'}`}>
                  {d.metrics.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Roadmap */}
      <div className="card">
        <div className="card-header">
          <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          实施路线图
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { phase: 'Phase 1', time: 'Month 1-2', task: '数据获取、代码环境、复现实验', color: '#3b82f6' },
            { phase: 'Phase 2', time: 'Month 3-8', task: 'RQ1 + RQ2 核心研究、论文撰写', color: '#d97706' },
            { phase: 'Phase 3', time: 'Month 9-16', task: 'RQ4/RQ5 拓展、干预实验', color: '#8b5cf6' },
            { phase: 'Phase 4', time: 'Month 17-24', task: '开源、答辩', color: '#16a34a' },
          ].map((p) => (
            <div key={p.phase} className="relative pl-4">
              <div className="absolute left-0 top-1 bottom-1 w-0.5 rounded-full" style={{ backgroundColor: p.color }} />
              <div className="text-xs font-bold mb-0.5" style={{ color: p.color }}>{p.phase}</div>
              <div className="text-xs text-slate-500 mb-1">{p.time}</div>
              <div className="text-xs text-slate-300">{p.task}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
