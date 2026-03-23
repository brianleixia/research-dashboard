import { useState } from 'react'
import Overview from './components/Overview'
import ResearchQuestions from './components/ResearchQuestions'
import PaperLibrary from './components/PaperLibrary'
import ExperimentProtocols from './components/ExperimentProtocols'
import IdeaTimeline from './components/IdeaTimeline'
import DailyFeed from './components/DailyFeed'
import Sidebar from './components/Sidebar'
import './App.css'

export type TabId = 'overview' | 'rq' | 'papers' | 'experiments' | 'timeline' | 'daily'

function App() {
  const [activeTab, setActiveTab] = useState<TabId>('overview')

  const tabs: { id: TabId; label: string }[] = [
    { id: 'overview', label: '总览' },
    { id: 'rq', label: '研究问题' },
    { id: 'papers', label: '论文库' },
    { id: 'experiments', label: '实验方案' },
    { id: 'timeline', label: '迭代历史' },
    { id: 'daily', label: '每日更新' },
  ]

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <Sidebar tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto p-6">
          {activeTab === 'overview' && <Overview />}
          {activeTab === 'rq' && <ResearchQuestions />}
          {activeTab === 'papers' && <PaperLibrary />}
          {activeTab === 'experiments' && <ExperimentProtocols />}
          {activeTab === 'timeline' && <IdeaTimeline />}
          {activeTab === 'daily' && <DailyFeed />}
        </div>
      </main>
    </div>
  )
}

export default App
