"use client";

import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, ComposedChart, ReferenceLine,
} from "recharts";

// ===== カラーパレット =====
const COLORS = {
  blue: "#8cbce0",
  blueDeep: "#5b9bd5",
  green: "#78c094",
  red: "#e48a8a",
  redDeep: "#d94f4f",
  greenDeep: "#3ca85a",
  purple: "#b8a0e0",
  orange: "#f0a070",
  yellow: "#f4cc70",
  teal: "#88d0dc",
  pink: "#e898b4",
  gray: "#bebec0",
  tan: "#d8c4a0",
  navy: "#2a4a6c",
};

const MECH_COLORS = [
  COLORS.orange, COLORS.blue, COLORS.green, COLORS.red,
  COLORS.purple, COLORS.yellow, COLORS.teal, COLORS.gray,
];

// ===== ツールチップ共通スタイル =====
const ttStyle = {
  backgroundColor: "rgba(255,255,255,0.96)",
  border: "1px solid #e2eaf4",
  borderRadius: 10,
  color: "#2a4a6c",
  fontSize: 12,
  boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
};
const GRID = "#ececec";

// ===== 1. 年別患者数 + 施設数 =====
export function YearlyPatientsChart({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" height={420}>
      <ComposedChart data={data} margin={{ top: 20, right: 40, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
        <XAxis dataKey="year" tick={{ fontSize: 12, fill: "#888" }} />
        <YAxis yAxisId="patients" tick={{ fontSize: 12, fill: "#888" }} label={{ value: "患者数（件）", angle: -90, position: "insideLeft", offset: 10, style: { fontSize: 11, fill: "#888" } }} />
        <YAxis yAxisId="facilities" orientation="right" tick={{ fontSize: 12, fill: COLORS.green }} label={{ value: "施設数", angle: 90, position: "insideRight", offset: 10, style: { fontSize: 11, fill: COLORS.green } }} />
        <Tooltip contentStyle={ttStyle} />
        <Legend />
        <Bar yAxisId="patients" dataKey="patients" name="患者数" fill={COLORS.blue} fillOpacity={0.8} radius={[4, 4, 0, 0]} />
        <Line yAxisId="facilities" type="monotone" dataKey="facilities" name="参加施設数" stroke={COLORS.green} strokeWidth={2.5} dot={{ r: 5, fill: "#fff", stroke: COLORS.green, strokeWidth: 2 }} />
      </ComposedChart>
    </ResponsiveContainer>
  );
}

// ===== 2. 年齢分布 =====
export function AgeDistChart({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" height={380}>
      <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
        <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#888" }} />
        <YAxis tick={{ fontSize: 11, fill: "#888" }} />
        <Tooltip contentStyle={ttStyle} formatter={(v: any) => [`${v}件`, "患者数"]} />
        <Bar dataKey="count" name="患者数" fill={COLORS.blue} fillOpacity={0.8} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

// ===== 3. 性別 =====
export function SexPieChart({ data }: { data: { male: number; female: number } }) {
  const pie = [
    { name: "男性", value: data.male, color: COLORS.blueDeep },
    { name: "女性", value: data.female, color: "#f5aaaa" },
  ];
  return (
    <ResponsiveContainer width="100%" height={360}>
      <PieChart>
        <Pie data={pie} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" paddingAngle={3} label={(p) => `${p.name ?? ""} ${(((p.percent) ?? 0) * 100).toFixed(1)}%`} labelLine={false}>
          {pie.map((e, i) => <Cell key={i} fill={e.color} />)}
        </Pie>
        <Tooltip contentStyle={ttStyle} formatter={(v: any) => [`${v.toLocaleString()}件`]} />
      </PieChart>
    </ResponsiveContainer>
  );
}

// ===== 4. 受傷機転分布 =====
export function MechDistChart({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data} layout="vertical" margin={{ top: 5, right: 40, left: 60, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
        <XAxis type="number" tick={{ fontSize: 11, fill: "#888" }} />
        <YAxis type="category" dataKey="label" tick={{ fontSize: 11, fill: "#555" }} width={70} />
        <Tooltip contentStyle={ttStyle} formatter={(v: any) => [`${v.toLocaleString()}件`, "患者数"]} />
        {data.map((d, i) => null)}
        <Bar dataKey="count" name="患者数" radius={[0, 4, 4, 0]}>
          {data.map((_, i) => <Cell key={i} fill={MECH_COLORS[i % MECH_COLORS.length]} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

// ===== 5. ISS分布（カテゴリ） =====
export function IssDistChart({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" height={380}>
      <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
        <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#888" }} />
        <YAxis tick={{ fontSize: 11, fill: "#888" }} />
        <Tooltip contentStyle={ttStyle} formatter={(v: any) => [`${v.toLocaleString()}件`, "患者数"]} />
        <Bar dataKey="count" name="患者数" fill={COLORS.purple} fillOpacity={0.85} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

// ===== 6. ISS詳細ヒストグラム =====
export function IssHistChart({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" height={360}>
      <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
        <XAxis dataKey="label" tick={{ fontSize: 10, fill: "#aaa" }} interval={1} />
        <YAxis tick={{ fontSize: 10, fill: "#aaa" }} />
        <Tooltip contentStyle={ttStyle} formatter={(v: any) => [`${v}件`]} />
        <Bar dataKey="count" fill={COLORS.purple} fillOpacity={0.7} />
      </BarChart>
    </ResponsiveContainer>
  );
}

// ===== 7. AIS部位別頻度（スタック棒） =====
export function AisRegionChart({ data }: { data: any[] }) {
  const aisColors = ["#c8e6c9","#a5d6a7","#66bb6a","#43a047","#2e7d32"];
  return (
    <ResponsiveContainer width="100%" height={420}>
      <BarChart data={data} layout="vertical" margin={{ top: 5, right: 40, left: 70, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
        <XAxis type="number" tick={{ fontSize: 11, fill: "#888" }} />
        <YAxis type="category" dataKey="region" tick={{ fontSize: 11, fill: "#555" }} width={80} />
        <Tooltip contentStyle={ttStyle} />
        <Legend />
        {["1","2","3","4","5"].map((s, i) => (
          <Bar key={s} dataKey={s} name={`AIS ${s}`} stackId="a" fill={aisColors[i]} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}

// ===== 8. 搬送方法 =====
export function TransportChart({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" height={380}>
      <BarChart data={data} layout="vertical" margin={{ top: 5, right: 60, left: 80, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
        <XAxis type="number" tick={{ fontSize: 11, fill: "#888" }} />
        <YAxis type="category" dataKey="label" tick={{ fontSize: 11, fill: "#555" }} width={90} />
        <Tooltip contentStyle={ttStyle} formatter={(v: any) => [`${v.toLocaleString()}件`, "件数"]} />
        <Bar dataKey="count" name="件数" fill={COLORS.teal} fillOpacity={0.85} radius={[0, 4, 4, 0]}>
          {data.map((_, i) => <Cell key={i} fill={MECH_COLORS[i % MECH_COLORS.length]} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

// ===== 9. 処置施行率 =====
export function ProcedureRateChart({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" height={380}>
      <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
        <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#555" }} />
        <YAxis tick={{ fontSize: 11, fill: "#888" }} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
        <Tooltip contentStyle={ttStyle} formatter={(v: any) => [`${v}%`]} />
        <Bar dataKey="rate" name="施行率" radius={[4, 4, 0, 0]}>
          {data.map((_, i) => <Cell key={i} fill={MECH_COLORS[i % MECH_COLORS.length]} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

// ===== 10. 年別死亡率 =====
export function MortalityTrendChart({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" height={380}>
      <ComposedChart data={data} margin={{ top: 20, right: 40, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
        <XAxis dataKey="year" tick={{ fontSize: 12, fill: "#888" }} />
        <YAxis yAxisId="n" tick={{ fontSize: 11, fill: "#888" }} />
        <YAxis yAxisId="rate" orientation="right" tick={{ fontSize: 11, fill: COLORS.red }} tickFormatter={(v) => `${v}%`} />
        <Tooltip contentStyle={ttStyle} />
        <Legend />
        <Bar yAxisId="n" dataKey="total" name="総患者数" fill={COLORS.blue} fillOpacity={0.5} radius={[4, 4, 0, 0]} />
        <Line yAxisId="rate" type="monotone" dataKey="rate" name="死亡率(%)" stroke={COLORS.redDeep} strokeWidth={2.5} dot={{ r: 5, fill: "#fff", stroke: COLORS.redDeep, strokeWidth: 2 }} strokeDasharray="5 3" />
      </ComposedChart>
    </ResponsiveContainer>
  );
}

// ===== 11. 年齢別死亡率 =====
export function AgeMortalityChart({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" height={380}>
      <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
        <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#888" }} />
        <YAxis tickFormatter={(v) => `${v}%`} tick={{ fontSize: 11, fill: "#888" }} />
        <Tooltip contentStyle={ttStyle} formatter={(v: any, n: any, p: any) => [`${v}% (${p.payload.deaths}/${p.payload.total}件)`, "死亡率"]} />
        <Bar dataKey="rate" name="死亡率" radius={[4, 4, 0, 0]}>
          {data.map((d, i) => <Cell key={i} fill={`hsl(${10 + i * 15}, 70%, 60%)`} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

// ===== 12. ISS別死亡率 =====
export function IssMortalityChart({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" height={380}>
      <BarChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
        <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#888" }} label={{ value: "ISS", position: "insideBottom", offset: -3, style: { fontSize: 11, fill: "#aaa" } }} />
        <YAxis tickFormatter={(v) => `${v}%`} tick={{ fontSize: 11, fill: "#888" }} />
        <Tooltip contentStyle={ttStyle} formatter={(v: any, n: any, p: any) => [`${v}% (${p.payload.deaths}/${p.payload.total}件)`, "死亡率"]} />
        <Bar dataKey="rate" name="死亡率" radius={[4, 4, 0, 0]}>
          {data.map((d, i) => <Cell key={i} fill={`hsl(${200 + i * 25}, 60%, 55%)`} />)}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

// ===== 13. 受傷機転年次推移 =====
export function MechTrendChart({ data }: { data: any[] }) {
  const keys = ["交通事故","墜落・転落","外力","熱傷","その他"];
  const colors = [COLORS.orange, COLORS.blue, COLORS.green, COLORS.red, COLORS.gray];
  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
        <XAxis dataKey="year" tick={{ fontSize: 12, fill: "#888" }} />
        <YAxis tick={{ fontSize: 11, fill: "#888" }} />
        <Tooltip contentStyle={ttStyle} />
        <Legend />
        {keys.map((k, i) => (
          <Line key={k} type="monotone" dataKey={k} stroke={colors[i]} strokeWidth={2} dot={{ r: 4, fill: "#fff", stroke: colors[i], strokeWidth: 2 }} />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

// ===== 14. 高齢外傷割合推移 =====
export function ElderlyTrendChart({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" height={380}>
      <ComposedChart data={data} margin={{ top: 10, right: 40, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
        <XAxis dataKey="year" tick={{ fontSize: 12, fill: "#888" }} />
        <YAxis yAxisId="n" tick={{ fontSize: 11, fill: "#888" }} />
        <YAxis yAxisId="rate" orientation="right" tickFormatter={(v) => `${v}%`} tick={{ fontSize: 11, fill: COLORS.orange }} />
        <Tooltip contentStyle={ttStyle} />
        <Legend />
        <Bar yAxisId="n" dataKey="elderly" name="65歳以上" fill={COLORS.orange} fillOpacity={0.6} radius={[4, 4, 0, 0]} />
        <Line yAxisId="rate" type="monotone" dataKey="rate" name="高齢者割合(%)" stroke={COLORS.orange} strokeWidth={2.5} dot={{ r: 5, fill: "#fff", stroke: COLORS.orange, strokeWidth: 2 }} />
      </ComposedChart>
    </ResponsiveContainer>
  );
}

// ===== 15. 処置率年次推移 =====
export function ProcTrendChart({ data }: { data: any[] }) {
  return (
    <ResponsiveContainer width="100%" height={380}>
      <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
        <XAxis dataKey="year" tick={{ fontSize: 12, fill: "#888" }} />
        <YAxis tickFormatter={(v) => `${v}%`} tick={{ fontSize: 11, fill: "#888" }} />
        <Tooltip contentStyle={ttStyle} formatter={(v: any) => [`${v}%`]} />
        <Legend />
        <Line type="monotone" dataKey="ct" name="CT施行率" stroke={COLORS.blueDeep} strokeWidth={2} dot={{ r: 4, fill: "#fff", stroke: COLORS.blueDeep, strokeWidth: 2 }} />
        <Line type="monotone" dataKey="surgery" name="緊急手術率" stroke={COLORS.red} strokeWidth={2} dot={{ r: 4, fill: "#fff", stroke: COLORS.red, strokeWidth: 2 }} />
        <Line type="monotone" dataKey="transfusion" name="輸血率" stroke={COLORS.purple} strokeWidth={2} dot={{ r: 4, fill: "#fff", stroke: COLORS.purple, strokeWidth: 2 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}

// ===== 16. Forest Plot（SVG） =====
export function ForestPlotChart({ data }: { data: any[] }) {
  if (!data || data.length === 0) return <div className="text-gray-400 text-sm p-4">データなし</div>;

  // 列位置定義（テキストエリアを広く確保）
  const COL = { inst: 12, n: 160, obs: 210, exp: 258, oe: 310 };
  // プロット領域
  const plotX0 = 470, plotX1 = 820;
  const W = 860, rowH = 44, headerH = 36, footerH = 56;
  const H = headerH + data.length * rowH + footerH;
  const xMin = 0.0, xMax = 3.0;
  const xScale = (v: number) => plotX0 + ((Math.min(v, xMax) - xMin) / (xMax - xMin)) * (plotX1 - plotX0);

  return (
    <div className="overflow-x-auto">
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", fontFamily: "'Hiragino Sans', sans-serif" }}>
        {/* ヘッダー */}
        {([
          [COL.inst, "施設", "start"],
          [COL.n,    "n",    "middle"],
          [COL.obs,  "観察死亡", "middle"],
          [COL.exp,  "予測死亡", "middle"],
          [COL.oe,   "OE比 (95%CI)", "start"],
          [xScale(1.0), "OE ratio", "middle"],
        ] as [number, string, "start"|"middle"|"end"][]).map(([x, t, a], i) => (
          <text key={i} x={x} y={24} textAnchor={a} fontSize={11} fontWeight={700} fill="#666">{t}</text>
        ))}
        <line x1={0} y1={30} x2={W} y2={30} stroke="#dde3ec" strokeWidth={1.5} />
        {/* 参照線 OE=1 */}
        <line x1={xScale(1)} y1={30} x2={xScale(1)} y2={H - footerH} stroke="#aaa" strokeWidth={1.5} strokeDasharray="5,4" />

        {/* データ行 */}
        {data.map((h, i) => {
          const cy = headerH + i * rowH + rowH / 2;
          const col = h.oe >= 1.0 ? "#d94f4f" : "#3ca85a";
          const dSz = Math.min(Math.sqrt(h.n) / 10, 10);
          const x1 = xScale(h.ciLo), x2 = Math.min(xScale(h.ciHi), plotX1), xM = xScale(h.oe);
          return (
            <g key={i}>
              <rect x={0} y={headerH + i * rowH} width={W} height={rowH} fill={i % 2 === 0 ? "#f7fafd" : "white"} />
              <text x={COL.inst} y={cy + 4} fontSize={11} fill="#1a3a5c" fontWeight={600}>{h.inst}</text>
              <text x={COL.n}    y={cy + 4} textAnchor="middle" fontSize={11} fill="#555">{h.n}</text>
              <text x={COL.obs}  y={cy + 4} textAnchor="middle" fontSize={11} fill="#555">{h.obs}</text>
              <text x={COL.exp}  y={cy + 4} textAnchor="middle" fontSize={11} fill="#555">{h.exp}</text>
              <text x={COL.oe}   y={cy + 4} textAnchor="start"  fontSize={11} fontWeight={600} fill={col}>{h.oe} ({h.ciLo}–{h.ciHi})</text>
              <line x1={x1} y1={cy} x2={x2} y2={cy} stroke={col} strokeWidth={2} />
              <line x1={x1} y1={cy - 6} x2={x1} y2={cy + 6} stroke={col} strokeWidth={1.5} />
              <line x1={x2} y1={cy - 6} x2={x2} y2={cy + 6} stroke={col} strokeWidth={1.5} />
              <polygon points={`${xM},${cy - dSz} ${xM + dSz},${cy} ${xM},${cy + dSz} ${xM - dSz},${cy}`} fill={col} stroke="white" strokeWidth={1} />
            </g>
          );
        })}

        {/* X軸 */}
        <line x1={plotX0} y1={H - footerH} x2={plotX1} y2={H - footerH} stroke="#ccc" strokeWidth={1.5} />
        {[0.5, 1.0, 1.5, 2.0, 2.5].map((v) => (
          <g key={v}>
            <line x1={xScale(v)} y1={H - footerH} x2={xScale(v)} y2={H - footerH + 5} stroke="#bbb" strokeWidth={1} />
            <text x={xScale(v)} y={H - footerH + 16} textAnchor="middle" fontSize={10} fill="#999">{v}</text>
          </g>
        ))}
        {/* 凡例 */}
        {([["#d94f4f", "OE ≥ 1.0（予測より高い）"], ["#3ca85a", "OE < 1.0（予測より低い）"]] as [string,string][]).map(([c, label], i) => {
          const lx = plotX0 + 8 + i * 200;
          const ly = H - 14;
          return (
            <g key={i}>
              <polygon points={`${lx},${ly - 6} ${lx + 6},${ly} ${lx},${ly + 6} ${lx - 6},${ly}`} fill={c} />
              <text x={lx + 12} y={ly + 4} fontSize={10} fill="#666">{label}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
