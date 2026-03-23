import { useState } from 'react'

interface TimelineEvent {
  id: string
  date: string
  rq: string
  direction: string
  event: string
  type: 'idea_created' | 'idea_evolved' | 'idea_integrated' | 'idea_paused' | 'paper_added'
  eval?: { m: number; n: number; g: number; c: number }
  notes: string
}

const timeline: TimelineEvent[] = [
  { id: '1', date: '2026-02-17', rq: 'RQ1', direction: 'P0', event: 'RQ1 初稿：规范涌现的环境决定论', type: 'idea_created', eval: { m: 4, n: 5, g: 4, c: 4 }, notes: '基于 Science Advances vs Tsinghua 对立发现' },
  { id: '2', date: '2026-02-18', rq: 'RQ2', direction: 'P0/P1', event: 'RQ2 启动：竞争性激励扭曲规范', type: 'idea_created', eval: { m: 4, n: 4, g: 4, c: 4 }, notes: 'Governance Gap 证实竞争覆盖诚实指令' },
  { id: '3', date: '2026-02-20', rq: 'RQ1', direction: 'P0', event: 'H1-H6 假设体系建立', type: 'idea_evolved', notes: '6个可检验假设，覆盖环境变量全部维度' },
  { id: '4', date: '2026-02-22', rq: 'RQ5', direction: 'P2', event: 'RQ5 启动：最小可行身份框架', type: 'idea_created', eval: { m: 4, n: 3, g: 4, c: 2 }, notes: 'Constitutional Evolution + ICLR 间接支撑' },
  { id: '5', date: '2026-02-24', rq: 'RQ3', direction: 'P0', event: 'RQ3 初步探索：异构多模型规范', type: 'idea_created', eval: { m: 3, n: 4, g: 3, c: 4 }, notes: '完全空白，但多API成本是瓶颈' },
  { id: '6', date: '2026-02-25', rq: 'RQ6', direction: 'P0', event: 'RQ6 启动：规范持久化与跨会话传播', type: 'idea_created', eval: { m: 3, n: 3, g: 3, c: 2 }, notes: '与 OpenClaw MEMORY 设计直接相关' },
  { id: '7', date: '2026-02-27', rq: 'EXP-001', direction: 'P0', event: 'EXP-001 旧版室内复现方案', type: 'idea_evolved', notes: '后整合进 RQ1，方向更清晰' },
  { id: '8', date: '2026-03-01', rq: 'RQ4', direction: 'P0', event: 'RQ4 启动：人机混合规范形成', type: 'idea_created', eval: { m: 4, n: 4, g: 3, c: 3 }, notes: '现有文献几乎全是 AI-only，人类介入是真实需求' },
  { id: '9', date: '2026-03-03', rq: 'P2', direction: 'P2', event: 'P2 数字身份（独立方向）暂停', type: 'idea_paused', notes: '证据链太弱，并入 RQ5' },
  { id: '10', date: '2026-03-15', rq: 'RQ1', direction: 'P0', event: 'RQ1 实验协议 v1.0 完成', type: 'idea_evolved', notes: 'NEEM框架确立，2×2×2×2全因子设计' },
  { id: '11', date: '2026-03-17', rq: 'P0/P1/P2', direction: 'All', event: 'PROJECT.md 全面更新，决策规则确立', type: 'idea_evolved', notes: '四问题全√ → 立刻推进，三√ → 优先' },
  { id: '12', date: '2026-03-23', rq: 'Literature', direction: 'P0', event: '9篇核心论文整理完成', type: 'paper_added', notes: '含Science Advances, Tsinghua, Governance Gap等' },
]

const typeConfig: Record<string, { label: string; color: string; bg: string; icon: string }> = {
  idea_created: { label: 'Idea 创建', color: '#22c55e', bg: 'bg-green-900/30', icon: '✨' },
  idea_evolved: { label: 'Idea 演化', color: '#3b82f6', bg: 'bg-blue-900/30', icon: '🔄' },
  idea_integrated: { label: '整合', color: '#8b5cf6', bg: 'bg-purple-900/30', icon: '🔗' },
  idea_paused: { label: '暂停', color: '#f59e0b', bg: 'bg-amber-900/30', icon: '⏸' },
  paper_added: { label: '论文收录', color: '#06b6d4', bg: 'bg-cyan-900/30', icon: '📄' },
}

function scoreTotal(ev: TimelineEvent) {
  if (!ev.eval) return null
  return Math.round(((ev.eval.m + ev.eval.n + ev.eval.g + ev.eval.c) / 4) * 20)
}

export default function IdeaTimeline() {
  const [filter, setFilter] = useState('All')
  const filtered = filter === 'All' ? timeline : timeline.filter(e => e.rq === filter || e.direction === filter)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-100 mb-1">迭代历史</h2>
        <p className="text-slate-400 text-sm">Idea 生命周期追踪 · 从创建到演化/暂停</p>
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {['All','RQ1','RQ2','RQ3','RQ4','RQ5','RQ6'].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${filter === f ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>
            {f === 'All' ? '全部' : f}
          </button>
        ))}
      </div>

      {/* Timeline */}
      <div className="relative">
        <div className="absolute left-5 top-0 bottom-0 w-px bg-slate-800" />
        <div className="space-y-4">
          {filtered.map((event) => {
            const cfg = typeConfig[event.type]
            const total = scoreTotal(event)
            return (
              <div key={event.id} className="relative pl-12">
                <div className="absolute left-2 top-2 w-6 h-6 rounded-full flex items-center justify-center text-xs z-10 border-2 border-slate-900" style={{ backgroundColor: cfg.color + '20', borderColor: cfg.color }}>
                  <span className="text-xs">{cfg.icon}</span>
                </div>
                <div className={`card border-slate-700 ${cfg.bg}`}>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-slate-400">{event.date}</span>
                      <span className={`badge ${event.direction === 'P0' ? 'badge-p0' : event.direction === 'P1' ? 'badge-p1' : event.direction === 'P2' ? 'badge-p2' : 'bg-slate-800 text-slate-400'}`}>{event.rq}</span>
                      <span className="text-xs" style={{ color: cfg.color }}>{cfg.label}</span>
                    </div>
                    {total && <span className="text-lg font-bold text-slate-100">{total}</span>}
                  </div>
                  <p className="text-sm text-slate-200 font-medium mb-1">{event.event}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">{event.notes}</p>
                  {event.eval && (
                    <div className="flex gap-3 mt-2 pt-2 border-t border-slate-700/50">
                      {[
                        { label: 'M', val: event.eval.m, color: '#3b82f6' },
                        { label: 'N', val: event.eval.n, color: '#8b5cf6' },
                        { label: 'G', val: event.eval.g, color: '#d97706' },
                        { label: 'C', val: event.eval.c, color: '#dc2626' },
                      ].map(s => (
                        <div key={s.label} className="flex items-center gap-1 text-xs">
                          <span style={{ color: s.color }}>{s.label}</span>
                          <span className="text-slate-300">{s.val}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Decision Rules */}
      <div className="card">
        <div className="card-header">
          <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
          决策规则（Research Idea 评估标准）
        </div>
        <div className="space-y-2 text-sm">
          {[
            { condition: '四问题全 ✅', action: '立刻推进', color: '#22c55e' },
            { condition: '三 ✅', action: '优先推进', color: '#3b82f6' },
            { condition: '两 ✅', action: '放入 Backlog', color: '#d97706' },
            { condition: '一 ✅', action: '考虑放弃', color: '#dc2626' },
          ].map(r => (
            <div key={r.condition} className="flex items-center gap-3 p-2 rounded bg-slate-900 border border-slate-800">
              <span className="font-mono text-xs text-slate-300 w-32">{r.condition}</span>
              <span className="text-slate-400">→</span>
              <span className="font-semibold" style={{ color: r.color }}>{r.action}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-3">四问题：Motivation / Novelty / Gap / Challenge（全部二元评判）</p>
      </div>
    </div>
  )
}
