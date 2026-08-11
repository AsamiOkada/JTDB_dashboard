import data from "./jtdb_data.json";
import {
  YearlyPatientsChart, AgeDistChart, SexPieChart, MechDistChart,
  IssDistChart, AisRegionChart, TransportChart, ProcedureRateChart,
  MortalityTrendChart, AgeMortalityChart, IssMortalityChart,
  MechTrendChart, ElderlyTrendChart, ProcTrendChart, ForestPlotChart,
} from "./components/Charts";

function StatCard({ label, value, sub }: { label: string; value: string | number; sub?: string }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-blue-100 p-5 flex flex-col gap-1">
      <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{label}</span>
      <span className="text-3xl font-bold text-[#2a4a6c]">{typeof value === "number" ? value.toLocaleString() : value}</span>
      {sub && <span className="text-xs text-gray-400">{sub}</span>}
    </div>
  );
}

function SectionHeader({ id, num, title, en }: { id: string; num: string; title: string; en: string }) {
  return (
    <div id={id} className="pt-2 pb-3 border-b-2 border-blue-100 mb-6">
      <span className="text-xs font-bold text-blue-300 uppercase tracking-widest">{num}</span>
      <h2 className="text-xl font-bold text-[#2a4a6c] mt-0.5">{title}</h2>
      <span className="text-xs text-gray-400">{en}</span>
    </div>
  );
}

function ChartCard({ title, children, note }: { title: string; children: React.ReactNode; note?: string }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-sm font-bold text-[#2a4a6c] mb-4">{title}</h3>
      {children}
      {note && <p className="text-xs text-gray-400 mt-3">{note}</p>}
    </div>
  );
}

export default function Home() {
  const totalPatients = data.yearlyStats.reduce((s, y) => s + y.patients, 0);
  const totalDeaths = data.yearlyStats.reduce((s, y) => s + y.deaths, 0);
  const overallMortality = ((totalDeaths / totalPatients) * 100).toFixed(1);
  const maxFacilities = Math.max(...data.yearlyStats.map((y) => y.facilities));
  const years = data.yearlyStats.map((y) => y.year);
  const yearRange = `${Math.min(...years)}–${Math.max(...years)}`;

  const toc = [
    { href: "#ch1", label: "概要" },
    { href: "#ch2", label: "外傷特性" },
    { href: "#ch3", label: "初期診療" },
    { href: "#ch4", label: "転帰" },
    { href: "#ch5", label: "経年トレンド" },
  ];

  return (
    <div
      className="min-h-screen px-4 py-10"
      style={{
        background: "linear-gradient(155deg, #f0f6ff 0%, #f5fbf5 55%, #fff8f2 100%)",
        fontFamily: "'Hiragino Sans','Hiragino Kaku Gothic ProN','Yu Gothic',sans-serif",
      }}
    >
      <div className="max-w-4xl mx-auto flex flex-col gap-8">

        {/* ヘッダー */}
        <div className="bg-white rounded-3xl shadow-md border border-blue-100 px-10 py-7">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <p className="text-xs font-bold text-blue-300 uppercase tracking-widest mb-1">Japan Trauma Data Bank</p>
              <h1 className="text-2xl font-bold text-[#2a4a6c]">外傷データバンク 年次報告</h1>
              <p className="text-sm text-gray-400 mt-1">Annual Report {yearRange}　／　N = {totalPatients.toLocaleString()}</p>
            </div>
            <span className="text-xs bg-blue-50 text-blue-400 border border-blue-200 rounded-full px-3 py-1 font-semibold">モックデータ</span>
          </div>
        </div>

        {/* サマリ */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard label="総登録患者数" value={totalPatients} sub={yearRange} />
          <StatCard label="最大参加施設数" value={maxFacilities} sub="施設 / 年" />
          <StatCard label="在院死亡率" value={`${overallMortality}%`} sub={`${totalDeaths.toLocaleString()}件 / ${totalPatients.toLocaleString()}件`} />
          <StatCard label="平均ISS" value="13.8" sub="Injury Severity Score" />
        </div>

        {/* 目次 */}
        <nav className="bg-white rounded-2xl shadow-sm border border-gray-100 px-8 py-5">
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-3">目次</p>
          <ol className="flex flex-wrap gap-x-8 gap-y-2 list-none p-0 m-0">
            {toc.map((t, i) => (
              <li key={i}>
                <a href={t.href} className="text-sm font-semibold text-[#3a5c7e] no-underline hover:underline">
                  {i + 1}. {t.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Chapter 1 */}
        <div>
          <SectionHeader id="ch1" num="Chapter 1" title="概要" en="Overview" />
          <div className="flex flex-col gap-6">
            <ChartCard title="年別 登録患者数・参加施設数の推移" note="左軸: 患者数　右軸: 参加施設数">
              <YearlyPatientsChart data={data.yearlyStats} />
            </ChartCard>
            <ChartCard title="年齢分布">
              <AgeDistChart data={data.ageDist} />
            </ChartCard>
            <ChartCard title="性別">
              <SexPieChart data={data.sexDist} />
            </ChartCard>
            <ChartCard title="受傷機転（大項目）" note="各受傷機転フラグが記録されている件数">
              <MechDistChart data={data.mechDist} />
            </ChartCard>
          </div>
        </div>

        {/* Chapter 2 */}
        <div>
          <SectionHeader id="ch2" num="Chapter 2" title="外傷特性" en="Injury Characteristics" />
          <div className="flex flex-col gap-6">
            <ChartCard title="ISSカテゴリ別分布" note="ISS: Injury Severity Score">
              <IssDistChart data={data.issDist} />
            </ChartCard>
            <ChartCard title="AIS部位別頻度（スコア別）" note="AIS 1–5 の部位別スタック。スコア0（損傷なし）は除外">
              <AisRegionChart data={data.aisRegions} />
            </ChartCard>
          </div>
        </div>

        {/* Chapter 3 */}
        <div>
          <SectionHeader id="ch3" num="Chapter 3" title="初期診療" en="Initial Management" />
          <div className="flex flex-col gap-6">
            <ChartCard title="搬送方法">
              <TransportChart data={data.transportDist} />
            </ChartCard>
            <ChartCard title="処置施行率" note="CT・FAST・IVR・緊急手術・大量輸血（24時間以内）の施行率">
              <ProcedureRateChart data={data.procedureRates} />
            </ChartCard>
            <ChartCard title="処置施行率の年次推移" note="CT施行率・緊急手術率・輸血率">
              <ProcTrendChart data={data.procByYear} />
            </ChartCard>
          </div>
        </div>

        {/* Chapter 4 */}
        <div>
          <SectionHeader id="ch4" num="Chapter 4" title="転帰" en="Outcome" />
          <div className="flex flex-col gap-6">
            <ChartCard title="年別 在院死亡率の推移" note="左軸: 総患者数　右軸: 死亡率(%)">
              <MortalityTrendChart data={data.mortalityByYear} />
            </ChartCard>
            <ChartCard title="年齢カテゴリ別 在院死亡率">
              <AgeMortalityChart data={data.ageMortality} />
            </ChartCard>
            <ChartCard title="ISSカテゴリ別 在院死亡率">
              <IssMortalityChart data={data.issMortality} />
            </ChartCard>
          </div>
          <div className="mt-5">
            <ChartCard title="施設別 OE比（Observed/Expected ratio）Forest Plot" note="◆のサイズは症例数に比例。Ps: 新係数TRISS生存確率。30症例以上の施設を表示（最大15施設）">
              <ForestPlotChart data={data.forestPlot} />
            </ChartCard>
          </div>
        </div>

        {/* Chapter 5 */}
        <div>
          <SectionHeader id="ch5" num="Chapter 5" title="経年トレンド" en="Trends" />
          <div className="flex flex-col gap-6">
            <ChartCard title="高齢外傷（65歳以上）割合の推移" note="左軸: 65歳以上患者数　右軸: 高齢者割合(%)">
              <ElderlyTrendChart data={data.elderlyTrend} />
            </ChartCard>
            <ChartCard title="受傷機転の年次推移（大項目別）">
              <MechTrendChart data={data.mechTrend} />
            </ChartCard>
          </div>
        </div>

        {/* フッター */}
        <footer className="text-center text-xs text-gray-400 py-4 border-t border-gray-200">
          日本外傷学会 外傷データバンク年次報告　※本データはモックデータです
        </footer>
      </div>
    </div>
  );
}
