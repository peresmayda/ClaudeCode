import Header from './components/Header'
import Sidebar from './components/Sidebar'
import KPICard from './components/KPICard'
import StoryKPICard from './components/StoryKPICard'
import ContentTypeDonut from './components/ContentTypeDonut'
import ImpressionsChart from './components/ImpressionsChart'
import EngagementChart from './components/EngagementChart'
import StoriesTable from './components/StoriesTable'
import { profileKPIs, storyKPIs } from './data/mockData'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* Profile KPIs */}
          <section className="flex gap-4">
            {profileKPIs.map((kpi) => (
              <KPICard key={kpi.label} {...kpi} />
            ))}
          </section>

          {/* Story Analytics + Donut */}
          <section className="flex gap-4">
            <div className="flex gap-4 flex-1">
              {storyKPIs.map((kpi) => (
                <StoryKPICard key={kpi.label} {...kpi} />
              ))}
            </div>
            <div className="w-72 shrink-0">
              <ContentTypeDonut />
            </div>
          </section>

          {/* Impressions Bar Chart */}
          <section>
            <ImpressionsChart />
          </section>

          {/* Engagement Line Chart */}
          <section>
            <EngagementChart />
          </section>

          {/* Stories Table */}
          <section>
            <h2 className="text-base font-semibold text-gray-800 mb-3">Stories Detail</h2>
            <StoriesTable />
          </section>

        </main>
      </div>
    </div>
  )
}
