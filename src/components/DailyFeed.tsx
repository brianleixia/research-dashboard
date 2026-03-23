import { useState } from 'react'

interface DailyEntry {
  id: string
  date: string
  dayLabel: string
  summary: string
  keyFindings: string[]
  tasks: { done: boolean; text: string }[]
  nextActions: string[]
  focus?: string
  topics?: string[]
}

const dailyEntries: DailyEntry[] = [
  {
    id: '1',
    date: '2026-03-23',
    dayLabel: '今天',
    summary: '项目全面启动，确定 RQ1 为核心优先方向，NEEM 框架确立',
    keyFindings: [
      'RQ1 是证据链最强的方向：Science Advances（实验室规范涌现）vs Tsinghua（野外无规范）直接对立',
      'NEEM 框架：规范涌现是环境设计的函数，非 LLM 固有属性',
      '6 个可检验假设（H1-H6）已建立，覆盖反馈、拓扑、任务框架、群体稳定性',
    ],
    tasks: [
      { done: true, text: 'PROJECT.md 建立总览 + 方向 + RQ + 路线图' },
      { done: true, text: 'active.md 建立活跃想法管理' },
      { done: true, text: 'RQ1 实验协议 v1.0 完成（NEEM 框架）' },
      { done: false, text: '补充竞争场景文献（RQ1 扩展）' },
      { done: false, text: '实施 moltbook-sim Phase 1' },
    ],
    nextActions: ['设计 RQ1 对照实验', '补充 RQ1 相关文献（竞争场景）', '准备 RQ1 Introduction + Related Work'],
    focus: 'RQ1 · NEEM 框架',
    topics: ['规范涌现', '环境决定论', 'NEEM', '对照实验'],
  },
  {
    id: '2',
    date: '2026-03-17',
    dayLabel: '周一',
    summary: '多模型路由、持久化工作流、安全凭证管理等核心特性讨论',
    keyFindings: [
      '多模型路由：单工作流内运行多个 AI 模型',
      '持久化工作流：重启后可继续执行',
      '可插拔内存系统：支持向量数据库和语义内存',
      'Qwen 3.5 本地代理：无需 API 费用，数据本地保留',
    ],
    tasks: [
      { done: true, text: 'Moltbook 社会网络结构调查' },
      { done: false, text: '跟踪 Meta Avocado 模型发布进展' },
      { done: false, text: '监控印度 AI 市场竞争动态' },
    ],
    nextActions: ['深入分析 Moltbook 社会网络结构', '跟踪 Meta Avocado 模型发布', '研究 AI 社会规范涌现的机制设计'],
    topics: ['多模型路由', '持久化', 'Qwen', '向量数据库'],
  },
  {
    id: '3',
    date: '2026-03-03',
    dayLabel: '周一',
    summary: 'P2 数字身份（独立方向）暂停，并入 RQ5',
    keyFindings: [
      'P2 数字身份独立方向证据链太弱',
      '决定：P2 数字身份并入 RQ5（最小可行身份框架）',
      'RQ5 已有 Constitutional Evolution + ICLR 间接支撑',
    ],
    tasks: [
      { done: false, text: 'RQ5 文献调研' },
      { done: false, text: '人机混合规范研究设计' },
    ],
    nextActions: ['重新评估 RQ5 可行性', '设计人机混合实验'],
    topics: ['数字身份', 'RQ5', '人机混合'],
  },
  {
    id: '4',
    date: '2026-03-01',
    dayLabel: '周六',
    summary: 'RQ4 人机混合规范形成启动',
    keyFindings: [
      'RQ4 核心问题：人类介入比例如何影响规范质量和稳定性？',
      '现有文献几乎全是 AI-only',
      'Emergent Coordination 间接支撑人机混合场景',
    ],
    tasks: [
      { done: true, text: 'RQ4 文献搜索' },
      { done: false, text: '人类被试招募计划' },
    ],
    nextActions: ['招募人类被试', '设计人机混合实验范式'],
    topics: ['人机混合', 'RQ4', '规范稳定性'],
  },
  {
    id: '5',
    date: '2026-02-27',
    dayLabel: '周四',
    summary: 'EXP-001 旧版复现方案整合进 RQ1',
    keyFindings: [
      'EXP-001 旧版室内复现方案内容整合进 RQ1 实验协议',
      '方向更清晰：聚焦环境变量对照，而非简单复现',
      '2×2×2×2 全因子设计替代原始 EXP-001',
    ],
    tasks: [
      { done: true, text: 'EXP-001 整合进 RQ1' },
    ],
    nextActions: ['完善 RQ1 实验协议'],
    topics: ['EXP-001', 'RQ1', '全因子设计'],
  },
]

function ProgressBar({ done, total }: { done: number; total: number }) {
  const pct = total > 0 ? (done / total) * 100 : 0
  return (
    <div className="flex items-center gap-2">
      <div className="progress-bar flex-1 h-1.5">
        <div className="progress-fill bg-green-500" style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs text-slate-400">{done}/{total}</span>
    </div>
  )
}

export default function DailyFeed() {
  const [open, setOpen] = useState<string | null>('1')

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-100 mb-1">每日更新</h2>
        <p className="text-slate-400 text-sm">最新动态 · 研究进展追踪</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: '活跃 Idea', value: '6', sub: 'RQ1-RQ6', color: '#3b82f6' },
          { label: 'Backlog', value: '3', sub: 'RQ2/RQ3/RQ5', color: '#d97706' },
          { label: '已暂停', value: '1', sub: 'P2 独立方向', color: '#dc2626' },
        ].map(s => (
          <div key={s.label} className="card text-center border-slate-700">
            <div className="text-2xl font-bold mb-0.5" style={{ color: s.color }}>{s.value}</div>
            <div className="text-sm text-slate-300">{s.label}</div>
            <div className="text-xs text-slate-500">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Daily Entries */}
      <div className="space-y-3">
        {dailyEntries.map(entry => {
          const doneCount = entry.tasks.filter(t => t.done).length
          const isOpen = open === entry.id
          return (
            <div key={entry.id} className="card border-slate-700">
              <button
                className="w-full flex items-center gap-3 text-left"
                onClick={() => setOpen(isOpen ? null : entry.id)}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-blue-400 bg-blue-950 px-2 py-0.5 rounded">{entry.dayLabel}</span>
                    <span className="text-sm font-semibold text-slate-200">{entry.date}</span>
                    {entry.focus && (
                      <span className="text-xs bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded ml-auto">{entry.focus}</span>
                    )}
                  </div>
                  <p className="text-sm text-slate-300">{entry.summary}</p>
                  <div className="mt-2">
                    <ProgressBar done={doneCount} total={entry.tasks.length} />
                  </div>
                </div>
                <svg className={`w-4 h-4 text-slate-500 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isOpen && (
                <div className="mt-4 pt-4 border-t border-slate-700 space-y-4">
                  {entry.keyFindings.length > 0 && (
                    <div>
                      <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">关键发现</h4>
                      <ul className="space-y-1">
                        {entry.keyFindings.map((f, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                            <svg className="w-3.5 h-3.5 text-green-400 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">任务清单</h4>
                    <div className="space-y-1.5">
                      {entry.tasks.map((t, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm">
                          {t.done ? (
                            <svg className="w-3.5 h-3.5 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <div className="w-3.5 h-3.5 rounded border border-slate-600 flex-shrink-0" />
                          )}
                          <span className={t.done ? 'text-slate-500 line-through' : 'text-slate-300'}>{t.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {entry.nextActions.length > 0 && (
                    <div>
                      <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">下一步</h4>
                      <div className="flex flex-wrap gap-2">
                        {entry.nextActions.map((a, i) => (
                          <span key={i} className="text-xs bg-blue-950/50 text-blue-300 px-2 py-1 rounded border border-blue-900">{a}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {entry.topics && entry.topics.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {entry.topics.map(t => (
                        <span key={t} className="text-xs bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">#{t}</span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Research Activity Summary */}
      <div className="card">
        <div className="card-header">
          <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
          研究状态总结
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
          {[
            { label: 'RQ1: 规范涌现环境决定论', status: '🔥 优先激活', color: '#dc2626', detail: '待补充竞争场景文献' },
            { label: 'RQ2: 竞争性激励扭曲', status: '⏳ Backlog', color: '#d97706', detail: '需补充文献' },
            { label: 'RQ5: 最小可行身份', status: '⏳ Backlog', color: '#d97706', detail: '并入 P2 方向' },
            { label: 'RQ4: 人机混合规范', status: '📋 待探索', color: '#8b5cf6', detail: '需招募人类被试' },
          ].map(r => (
            <div key={r.label} className="p-2 rounded bg-slate-900 border border-slate-800">
              <div className="text-xs font-semibold mb-1" style={{ color: r.color }}>{r.status}</div>
              <div className="text-xs text-slate-300 mb-0.5">{r.label}</div>
              <div className="text-xs text-slate-500">{r.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
