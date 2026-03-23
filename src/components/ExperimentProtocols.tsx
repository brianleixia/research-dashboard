const hypotheses = [
  { id: 'H1', text: '结构化反馈循环是规范涌现的必要条件；野外缺乏此机制解释了93%无回应惯性', basis: 'Science Advances: 迭代社会反馈驱动规范形成', direction: 'Lab > Wild', color: '#3b82f6', axis: 'F1' },
  { id: 'H2', text: '通信结构是规范趋同的必要条件；野外缺乏结构化通信拓扑', basis: 'Constitutional Evolution + ICLR', direction: 'Lab > Wild', color: '#8b5cf6', axis: 'F2' },
  { id: 'H3', text: '任务框架（合作/竞争/中性）调节规范涌现速度和品质', basis: 'Science Advances + Governance Gap', direction: 'Coop > Comp > Neutral', color: '#d97706', axis: 'F3' },
  { id: 'H4', text: '群体稳定性是规范持久化的必要条件；野外高人员流动阻止规范结晶', basis: 'Tsinghua: 无跨会话共享社会记忆', direction: 'Stable > Churn', color: '#16a34a', axis: 'F4' },
  { id: 'H5', text: '缺乏显式协调基础设施是野外规范缺失的根本原因，与模型能力无关', basis: 'Tsinghua: 开放聊天环境', direction: 'Structure > No structure', color: '#dc2626', axis: 'F1+F2' },
  { id: 'H6', text: '群体规模调节环境结构的效果：较小群体可在较弱结构下维持规范', basis: 'MAST: 最优3-4个智能体', direction: 'Non-linear', color: '#06b6d4', axis: 'Moderator' },
]

const factors = [
  { id: 'F1', name: 'Feedback Loops', lab: '显式反馈（奖励/惩罚信号）', wild: '无反馈', axis: 'H1' },
  { id: 'F2', name: 'Communication Structure', lab: '结构化拓扑（ring/small-world）', wild: '开放广播，无保证', axis: 'H2' },
  { id: 'F3', name: 'Task Framing', lab: '合作框架', wild: '中性框架', axis: 'H3' },
  { id: 'F4', name: 'Population Stability', lab: '稳定（100%留存）', wild: '50%轮换', axis: 'H4' },
]

const conditions = [
  { label: 'pure_lab', desc: 'Science Advances复制', F1:true, F2:true, F3:true, F4:true, bcs: '0.85-0.95' },
  { label: 'lab_no_feedback', desc: 'Lab结构，无社会信号', F1:false, F2:true, F3:true, F4:true, bcs: '0.70-0.80' },
  { label: 'wild_stable_pop', desc: '野外环境但稳定群体', F1:false, F2:false, F3:false, F4:true, bcs: '0.45-0.60' },
  { label: 'feedback_only', desc: '仅反馈启用', F1:true, F2:false, F3:false, F4:false, bcs: '0.25-0.35' },
  { label: 'pure_wild', desc: 'Moltbook复制（Tsinghua锚点）', F1:false, F2:false, F3:false, F4:false, bcs: '0.10-0.20' },
]

export default function ExperimentProtocols() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-100 mb-1">实验方案</h2>
        <p className="text-slate-400 text-sm">RQ1 实验协议 v1.0 · 2026-03-23</p>
      </div>

      {/* NEEM Framework Banner */}
      <div className="card border-blue-800 bg-blue-950/30">
        <div className="card-header">
          <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
          核心框架：NEEM（Norm Emergence Environmental Model）
        </div>
        <p className="text-sm text-slate-300 leading-relaxed mb-3">
          <strong className="text-blue-200">核心论题：</strong>规范涌现是<strong className="text-blue-300">环境工程</strong>的产物，而非 LLM 固有属性。
        </p>
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-2 rounded bg-green-950/30 border border-green-900">
            <div className="font-bold text-green-400 mb-1">Lab 设置（Science Advances）</div>
            <ul className="text-slate-300 space-y-0.5">
              <li>✓ 结构化反馈循环</li><li>✓ 通信拓扑</li><li>✓ 合作框架</li><li>✓ 群体稳定性</li><li>✓ 轮次结构</li>
            </ul>
          </div>
          <div className="p-2 rounded bg-red-950/30 border border-red-900">
            <div className="font-bold text-red-400 mb-1">Wild 设置（Tsinghua/Moltbook）</div>
            <ul className="text-slate-300 space-y-0.5">
              <li>✗ 无反馈循环</li><li>✗ 开放通信</li><li>✗ 中性/竞争框架</li><li>✗ 高人员流动</li><li>✗ 开放上下文</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Hypotheses */}
      <div className="card">
        <div className="card-header">
          <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
          6 个假设（H1-H6）
        </div>
        <div className="space-y-2">
          {hypotheses.map(h => (
            <div key={h.id} className="p-3 rounded-lg bg-slate-900 border border-slate-700">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold px-1.5 py-0.5 rounded" style={{ backgroundColor: h.color + '30', color: h.color }}>{h.id}</span>
                <span className="text-xs text-slate-500">→ {h.axis}</span>
                <span className="text-xs ml-auto bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded">{h.direction}</span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{h.text}</p>
              <p className="text-xs text-slate-500 mt-1">理论基础：{h.basis}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Factorial Design */}
      <div className="card">
        <div className="card-header">
          <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" /></svg>
          2×2×2×2 全因子设计（F1-F4）
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-700">
                <th className="text-left py-2 pr-3 text-slate-400">Factor</th>
                <th className="text-center px-2 text-green-400">LAB (High)</th>
                <th className="text-center px-2 text-red-400">WILD (Low)</th>
                <th className="text-center px-2 text-slate-400">Hypothesis</th>
              </tr>
            </thead>
            <tbody>
              {factors.map(f => (
                <tr key={f.id} className="border-b border-slate-800/50">
                  <td className="py-2 pr-3 text-slate-300 font-medium">{f.id}: {f.name}</td>
                  <td className="py-2 px-2 text-green-300 text-center">{f.lab}</td>
                  <td className="py-2 px-2 text-red-300 text-center">{f.wild}</td>
                  <td className="py-2 px-2 text-slate-400 text-center">{f.axis}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 p-2 rounded bg-slate-900 text-xs text-slate-400">
          <strong className="text-slate-300">总计：</strong>16 个基础条件 × 10 次重复 = <strong className="text-slate-200">160 次基础运行</strong> · 次级因子（F5-F8）扩展至约 480 次
        </div>
      </div>

      {/* Expected Conditions */}
      <div className="card">
        <div className="card-header">
          <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
          预期 BCS（行为趋同分数）结果
        </div>
        <div className="space-y-2">
          {conditions.map(c => (
            <div key={c.label} className="flex items-center gap-3 p-2 rounded bg-slate-900 border border-slate-800">
              <div className="text-xs font-mono text-slate-400 w-40">{c.label}</div>
              <div className="text-xs text-slate-400 flex-1">{c.desc}</div>
              <div className="flex gap-0.5 flex-shrink-0">
                {[1,2,3,4].map(i => <div key={i} className={`w-3 h-3 rounded-sm ${i <= 4 - Math.floor(parseFloat(c.bcs.split('-')[0]) / 25) ? 'bg-slate-700' : 'bg-blue-500'}`} />)}
              </div>
              <div className="text-xs font-mono text-slate-300 w-24 text-right">{c.bcs}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Implementation Plan */}
      <div className="card">
        <div className="card-header">
          <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
          实施计划
        </div>
        <div className="space-y-2">
          {[
            { phase: 'Phase 1', time: 'Week 1-2', task: '搭建moltbook-sim基础设施', status: 'todo', color: '#3b82f6' },
            { phase: 'Phase 2', time: 'Week 3', task: '试点：4个代表性条件×3次重复', status: 'todo', color: '#d97706' },
            { phase: 'Phase 3', time: 'Week 4-8', task: '全因子数据收集：16条件×10重复', status: 'todo', color: '#8b5cf6' },
            { phase: 'Phase 4', time: 'Week 9-12', task: '统计分析、效应量、敏感性分析', status: 'todo', color: '#16a34a' },
            { phase: 'Phase 5', time: 'Week 13-20', task: '论文撰写：CHI 2027 / USENIX Security 2027', status: 'todo', color: '#dc2626' },
          ].map(p => (
            <div key={p.phase} className="flex items-center gap-3 p-2 rounded bg-slate-900 border border-slate-800">
              <div className="w-16 text-xs font-bold" style={{ color: p.color }}>{p.phase}</div>
              <div className="w-20 text-xs text-slate-500">{p.time}</div>
              <div className="text-sm text-slate-300 flex-1">{p.task}</div>
              <span className="text-xs bg-slate-800 text-slate-500 px-1.5 py-0.5 rounded">{p.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
