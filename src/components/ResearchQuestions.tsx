import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from 'recharts'

interface Score {
  label: string
  M: number
  N: number
  G: number
  C: number
}

const researchQuestions: Array<{
  id: string
  priority: '🔴' | '🟡' | '🟢'
  priorityLabel: string
  badgeClass: string
  title: string
  coreQ: string
  direction: string
  scores: Score
  conference: string
  evidence: '强' | '中' | '弱'
  status: string
  keyRef: string
  gap: string
}> = [
  {
    id: 'RQ1',
    priority: '🔴',
    priorityLabel: '最高',
    badgeClass: 'badge-high',
    title: '规范涌现的环境决定论',
    coreQ: '什么环境变量决定规范在实验室涌现但野外没有？',
    direction: 'P0',
    scores: { label: 'RQ1', M: 5, N: 5, G: 5, C: 4 },
    conference: 'CHI / USENIX',
    evidence: '强',
    status: '待激活（需补充竞争场景文献）',
    keyRef: 'Science Advances + Tsinghua',
    gap: '野外规范涌现缺失，尚无解释框架',
  },
  {
    id: 'RQ2',
    priority: '🟡',
    priorityLabel: '中高',
    badgeClass: 'badge-medium',
    title: '竞争性激励扭曲规范形成',
    coreQ: '竞争性激励如何扭曲规范涌现方向？',
    direction: 'P0/P1',
    scores: { label: 'RQ2', M: 4, N: 4, G: 4, C: 4 },
    conference: 'FAccT / CSCW',
    evidence: '中',
    status: 'Backlog（需补充文献）',
    keyRef: 'Governance Gap',
    gap: '竞争场景严重缺乏',
  },
  {
    id: 'RQ3',
    priority: '🟢',
    priorityLabel: '较低',
    badgeClass: 'badge-low',
    title: '异构多模型规范涌现',
    coreQ: '不同 LLM 混合群体中的规范如何涌现？',
    direction: 'P0',
    scores: { label: 'RQ3', M: 3, N: 4, G: 3, C: 4 },
    conference: 'ICML / NeurIPS',
    evidence: '弱',
    status: '完全空白（可行性是瓶颈）',
    keyRef: '—',
    gap: '需多 API，成本高',
  },
  {
    id: 'RQ4',
    priority: '🟡',
    priorityLabel: '中',
    badgeClass: 'badge-medium',
    title: '人机混合规范形成',
    coreQ: '人类介入比例如何影响规范质量和稳定性？',
    direction: 'P0',
    scores: { label: 'RQ4', M: 4, N: 4, G: 3, C: 3 },
    conference: 'CHI / CSCW',
    evidence: '弱',
    status: '文献证据弱，但场景真实',
    keyRef: 'Emergent Coordination（间接）',
    gap: '需招募人类被试',
  },
  {
    id: 'RQ5',
    priority: '🟡',
    priorityLabel: '中',
    badgeClass: 'badge-medium',
    title: '最小可行身份框架',
    coreQ: '"最小可行身份"如何影响协调效率？',
    direction: 'P2',
    scores: { label: 'RQ5', M: 4, N: 3, G: 4, C: 2 },
    conference: 'ACL / EMNLP',
    evidence: '中',
    status: 'Backlog',
    keyRef: 'Constitutional Evolution + ICLR',
    gap: '缺乏操作化定义',
  },
  {
    id: 'RQ6',
    priority: '🟢',
    priorityLabel: '较低',
    badgeClass: 'badge-low',
    title: '规范持久化与跨会话传播',
    coreQ: '规范如何在会话间持久化？需要什么记忆架构？',
    direction: 'P0',
    scores: { label: 'RQ6', M: 3, N: 3, G: 3, C: 2 },
    conference: 'AAMAS / IJCAI',
    evidence: '中',
    status: '与 OpenClaw MEMORY 设计相关',
    keyRef: 'Tsinghua',
    gap: '缺乏跨会话规范传播研究',
  },
]

const radarColors = ['#3b82f6', '#d97706', '#8b5cf6', '#16a34a', '#dc2626', '#06b6d4']

function getScoreColor(score: number) {
  if (score >= 4) return 'score-high'
  if (score >= 3) return 'score-mid'
  return 'score-low'
}

function ScoreDisplay({ score }: { score: number }) {
  return (
    <span className={`score-pill ${getScoreColor(score)}`}>{score}</span>
  )
}

function RadarMini({ scores, color }: { scores: Score; color: string }) {
  const data = [
    { subject: 'M', value: scores.M },
    { subject: 'N', value: scores.N },
    { subject: 'G', value: scores.G },
    { subject: 'C', value: scores.C },
  ]
  return (
    <ResponsiveContainer width={80} height={60}>
      <RadarChart data={data} margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
        <PolarGrid stroke="#334155" />
        <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 8 }} />
        <Radar name="Scores" dataKey="value" stroke={color} fill={color} fillOpacity={0.3} />
      </RadarChart>
    </ResponsiveContainer>
  )
}

export default function ResearchQuestions() {

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-100 mb-1">研究问题（RQ1-RQ6）</h2>
        <p className="text-slate-400 text-sm">四维评分：M=Motivation · N=Novelty · G=Gap · C=Challenge | 总分 = (M+N+G+C)/4 × 20</p>
      </div>

      {/* Score Legend */}
      <div className="card">
        <div className="flex flex-wrap gap-4 text-xs">
          {[
            { dim: 'M', name: 'Motivation', desc: '有足够动机吗？', color: '#3b82f6' },
            { dim: 'N', name: 'Novelty', desc: '有真实创新吗？', color: '#8b5cf6' },
            { dim: 'G', name: 'Gap', desc: '有明确空白可填补吗？', color: '#d97706' },
            { dim: 'C', name: 'Challenge', desc: '有挑战性吗？', color: '#dc2626' },
          ].map((l) => (
            <div key={l.dim} className="flex items-center gap-2">
              <span className="font-bold text-sm" style={{ color: l.color }}>{l.dim}</span>
              <span className="text-slate-300">{l.name}</span>
              <span className="text-slate-500">— {l.desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* RQ Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {researchQuestions.map((rq, idx) => {
          const total = Math.round(((rq.scores.M + rq.scores.N + rq.scores.G + rq.scores.C) / 4) * 20)
          return (
            <div key={rq.id} className="card border-slate-700 hover:border-slate-600 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className={`badge ${rq.badgeClass}`}>{rq.id}</span>
                  <span className={`badge ${rq.id === 'RQ1' ? 'badge-high' : rq.priority === '🟢' ? 'badge-low' : 'badge-medium'}`}>
                    {rq.priorityLabel}
                  </span>
                  <span className="text-xs text-slate-500">{rq.direction}</span>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-slate-100">{total}</div>
                  <div className="text-xs text-slate-500">总分/100</div>
                </div>
              </div>

              <h3 className="font-semibold text-slate-200 text-sm mb-1">{rq.title}</h3>
              <p className="text-xs text-slate-400 mb-3 italic">"{rq.coreQ}"</p>

              {/* 4-dimension scores */}
              <div className="flex items-center gap-3 mb-3">
                <RadarMini scores={rq.scores} color={radarColors[idx]} />
                <div className="flex-1 grid grid-cols-4 gap-2">
                  {[
                    { label: 'M', val: rq.scores.M, color: '#3b82f6' },
                    { label: 'N', val: rq.scores.N, color: '#8b5cf6' },
                    { label: 'G', val: rq.scores.G, color: '#d97706' },
                    { label: 'C', val: rq.scores.C, color: '#dc2626' },
                  ].map((s) => (
                    <div key={s.label} className="flex flex-col items-center gap-1">
                      <span className="text-xs text-slate-500">{s.label}</span>
                      <ScoreDisplay score={s.val} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-slate-900 rounded px-2 py-1.5">
                  <span className="text-slate-500">会议 </span>
                  <span className="text-slate-300">{rq.conference}</span>
                </div>
                <div className="bg-slate-900 rounded px-2 py-1.5">
                  <span className="text-slate-500">证据 </span>
                  <span className={rq.evidence === '强' ? 'text-green-400' : rq.evidence === '中' ? 'text-amber-400' : 'text-red-400'}>
                    {rq.evidence}
                  </span>
                </div>
                <div className="bg-slate-900 rounded px-2 py-1.5 col-span-2">
                  <span className="text-slate-500">关键文献 </span>
                  <span className="text-slate-300">{rq.keyRef}</span>
                </div>
              </div>

              <div className="mt-2 text-xs text-slate-500">
                <span className="text-slate-600">Gap: </span>{rq.gap}
              </div>
            </div>
          )
        })}
      </div>

      {/* Priority Summary */}
      <div className="card">
        <div className="card-header">
          <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          优先级建议
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-3 p-2 rounded bg-red-950/30 border border-red-900">
            <span className="text-red-400 font-bold">🔴 最高</span>
            <span className="text-slate-200">RQ1：证据链最强（Science Advances vs Tsinghua 直接对立），创新空间大，方法可行</span>
          </div>
          <div className="flex items-center gap-3 p-2 rounded bg-amber-950/30 border border-amber-900">
            <span className="text-amber-400 font-bold">🟡 中高</span>
            <span className="text-slate-200">RQ2：FAccT/CSCW 匹配，需激励设计</span>
          </div>
          <div className="flex items-center gap-3 p-2 rounded bg-slate-900/50 border border-slate-700">
            <span className="text-slate-400 font-bold">🟢 待探索</span>
            <span className="text-slate-400">RQ3/RQ4/RQ5/RQ6 需补充文献或解决可行性问题</span>
          </div>
        </div>
      </div>
    </div>
  )
}
