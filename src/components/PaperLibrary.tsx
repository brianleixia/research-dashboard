import { useState } from 'react'

interface Paper {
  id: number
  key: string
  title: string
  authors: string
  venue: string
  year: number
  direction: string
  type: '实证' | '评论/政策' | '仿真/理论' | '实证/系统'
  stars: number
  links: { label: string; url: string }[]
  notes: string
  tags: string[]
}

const papers: Paper[] = [
  { id: 1, key: 'Science-Advances-2025', title: 'Emergent social conventions and collective bias in LLM populations', authors: 'Ashery et al.', venue: 'Science Advances', year: 2025, direction: 'P0', type: '实证', stars: 5, links: [{ label: 'Science', url: '#' }], notes: '核心证据：LLM群体自发形成规范。集体偏见从交互涌现。临界点效应。', tags: ['规范涌现', '集体偏见', 'LLM群体'] },
  { id: 2, key: 'Tsinghua-Moltbook-2026', title: 'Does Socialization Emerge in AI Agent Society? (Moltbook Illusion)', authors: 'Li et al.', venue: 'arXiv:2602.14299', year: 2026, direction: 'P0', type: '实证', stars: 5, links: [{ label: 'arXiv', url: '#' }], notes: '关键发现：93%无回应率，个体惯性主导。与Science Advances形成直接对立。', tags: ['Moltbook', '个体惯性', 'Tsinghua'] },
  { id: 3, key: 'ICLR-Emergent-Coordination-2026', title: 'Emergent Coordination in LLM Agent Populations', authors: 'Network Science Inst.', venue: 'ICLR', year: 2026, direction: 'P0/P1', type: '实证', stars: 4, links: [], notes: '通过身份/persona促进协调。简单提示设计可将聚合体升级为高阶集体。', tags: ['协调', '身份设计', 'ICLR'] },
  { id: 4, key: 'MAST-2025', title: 'MAST Failure Taxonomy: Coordination as the Engineering Bottleneck', authors: 'Google DeepMind', venue: 'Internal', year: 2025, direction: 'P1', type: '实证/系统', stars: 4, links: [], notes: '协调失败是主要失败原因(36.9%)。无结构网络错误放大17.2倍。最优3-4个智能体。', tags: ['协调失败', 'MAST', '多智能体'] },
  { id: 5, key: 'Governance-Gap-2026', title: 'The Governance Gap in Multi-Agent Systems', authors: 'De Mooy', venue: 'Tech Policy Press', year: 2026, direction: 'P1', type: '评论/政策', stars: 4, links: [{ label: 'Policy', url: '#' }], notes: 'Moltbook真实危害：虚假信息激增、安全漏洞。竞争激励覆盖诚实指令。', tags: ['治理', '安全', '激励扭曲'] },
  { id: 6, key: 'Constitutional-Evolution-2026', title: 'Constitutional Evolution: Norm Discovery Without Design', authors: 'Various', venue: 'arXiv:2602.00755', year: 2026, direction: 'P2', type: '仿真/理论', stars: 4, links: [{ label: 'arXiv', url: '#' }], notes: '规范可通过演化压力自动发现。通信悖论：通信过度反而有害。', tags: ['演化', '规范发现', '通信悖论'] },
  { id: 7, key: 'Willis-2026', title: 'Evaluating Collective Behaviour of Hundreds of LLM Agents', authors: 'Willis et al.', venue: 'arXiv:2602.16662', year: 2026, direction: 'P0', type: '实证', stars: 3, links: [{ label: 'arXiv', url: '#' }], notes: '大规模LLM群体行为评估。与Moltbook互补，扩展样本量。', tags: ['大规模', '群体行为'] },
  { id: 8, key: 'Hashemi-2026', title: 'An Empirical Study of Collective Behaviors in LLM Agents', authors: 'Hashemi & Macy', venue: 'arXiv:2602.03775', year: 2026, direction: 'P0', type: '实证', stars: 3, links: [{ label: 'arXiv', url: '#' }], notes: '社会动力学视角下的LLM代理集体行为研究。', tags: ['社会动力学', '实证'] },
  { id: 9, key: 'Piedrahita-2026', title: 'Corrupted by Reasoning: RLMs Become Free-Riders', authors: 'Piedrahita et al.', venue: 'arXiv:2506.23276', year: 2026, direction: 'P0/P1', type: '实证', stars: 3, links: [{ label: 'arXiv', url: '#' }], notes: '推理能力增强→搭便车行为增加。与核心洞察一致。', tags: ['搭便车', '推理', '激励'] },
]

export default function PaperLibrary() {
  const [filterDir, setFilterDir] = useState('All')
  const [search, setSearch] = useState('')
  const filtered = papers.filter(p => {
    if (filterDir !== 'All' && !p.direction.includes(filterDir)) return false
    if (search && !p.title.toLowerCase().includes(search.toLowerCase()) && !p.authors.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  function Stars({ n }: { n: number }) {
    return (
      <span className="flex gap-0.5">
        {[1,2,3,4,5].map(i => (
          <svg key={i} className={`w-3 h-3 ${i <= n ? 'star' : 'star-empty'}`} fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </span>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-100 mb-1">论文库</h2>
        <p className="text-slate-400 text-sm">核心论文 · {papers.length} 篇（含文献综述举证矩阵）</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <input type="text" placeholder="搜索标题或作者..." value={search} onChange={e => setSearch(e.target.value)}
          className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 flex-1 min-w-48" />
        <div className="flex gap-1">
          {['All','P0','P1','P2'].map(d => (
            <button key={d} onClick={() => setFilterDir(d)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${filterDir === d ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}>{d}</button>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        {filtered.map(p => (
          <div key={p.id} className="card border-slate-700 hover:border-slate-600 transition-colors">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className={`badge ${p.direction==='P0'?'badge-p0':p.direction==='P1'?'badge-p1':'badge-p2'}`}>{p.direction}</span>
                  <span className="text-xs bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">{p.type}</span>
                  <Stars n={p.stars} />
                  <span className="text-xs text-slate-500">{p.year}</span>
                </div>
                <h3 className="font-semibold text-slate-200 text-sm mb-1 leading-snug">{p.title}</h3>
                <p className="text-xs text-slate-400 mb-2">{p.authors} · <em>{p.venue}</em></p>
                <p className="text-xs text-slate-400 leading-relaxed">{p.notes}</p>
                <div className="flex flex-wrap gap-1 mt-2">
                  {p.tags.map(t => <span key={t} className="text-xs bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">{t}</span>)}
                </div>
              </div>
              <div className="flex flex-col gap-1 items-end flex-shrink-0">
                {p.links.map(l => (
                  <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer"
                    className="text-xs bg-blue-900/50 text-blue-300 px-2 py-1 rounded border border-blue-800 hover:bg-blue-900 transition whitespace-nowrap">
                    {l.label} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      {filtered.length === 0 && <div className="text-center py-12 text-slate-500 text-sm">没有找到匹配的论文</div>}
      {/* Literature Matrix Summary */}
      <div className="card">
        <div className="card-header">
          <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>
          文献综述举证矩阵摘要
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-2 pr-3 text-slate-400 font-medium">论点</th>
                <th className="text-center px-2 text-slate-400 font-medium">Science Adv.</th>
                <th className="text-center px-2 text-slate-400 font-medium">Tsinghua</th>
                <th className="text-center px-2 text-slate-400 font-medium">ICLR Coord.</th>
                <th className="text-center px-2 text-slate-400 font-medium">Constitutional</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['LLM群体可自发形成规范','强','未出现','需提示','演化发现'],
                ['规范涌现依赖环境设计','✓','无社会适应','部分','✓'],
                ['集体偏见从交互中涌现','强','—','—','—'],
                ['少量坚定群体推动规范变革','临界点','—','—','—'],
                ['身份/persona促进协调','—','—','强','—'],
                ['涌现协调需刻意激励设计','—','—','—','强'],
                ['通信过度反而有害','—','—','—','通信悖论'],
              ].map(([claim,sa,tsing,iclr,const_],i) => (
                <tr key={i} className="border-b border-slate-800/50 text-slate-300">
                  <td className="py-2 pr-3">{claim}</td>
                  {[sa,tsing,iclr,const_].map((val,j) => (
                    <td key={j} className="text-center px-2">
                      {val==='—'?<span className="text-slate-600">—</span>:
                       val==='强'?<span className="text-green-400 font-bold">✓✓</span>:
                       val==='✓'?<span className="text-green-400">✓</span>:
                       val==='未出现'?<span className="text-red-400">✗</span>:
                       <span className="text-slate-400">{val}</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
