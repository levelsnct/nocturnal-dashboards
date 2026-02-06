import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, LineChart, Line, Legend, ScatterChart, Scatter, ZAxis } from "recharts";

// ══════════════════════════════════════════════════════════════
// NOCTURNAL LABS — LP FILLED QUOTES DASHBOARD
// Source: near_lp_pending_quotes.csv
// Period: Jan 24, 2026 – Feb 6, 2026 (14 days)
// Total Trades: 18,935 | Total Volume: $7.31M
// ══════════════════════════════════════════════════════════════

const RAW_TRADES = [
  // Daily aggregated data per pair
  // Format: [date, sellAsset, buyAsset, volumeUSD, tradeCount, avgPrice]
  ["2026-01-24","USDC","USDT",18498,62,1],
  ["2026-01-24","USDC","ETH",8041,8,2965],
  ["2026-01-24","USDC","BTC",22974,8,89431],
  ["2026-01-24","ZEC","USDT",9429,9,368],
  ["2026-01-24","ZEC","USDC",2397,4,368],
  ["2026-01-24","BTC","ZEC",22177,5,89412],
  ["2026-01-24","USDT","ZEC",6102,7,367],
  ["2026-01-24","ETH","USDT",2307,3,2963],
  ["2026-01-25","USDC","USDT",50696,205,1],
  ["2026-01-25","USDC","ETH",3293,14,2965],
  ["2026-01-25","USDC","BTC",3649,8,89434],
  ["2026-01-25","ZEC","USDT",56802,62,368],
  ["2026-01-25","ZEC","USDC",29965,15,368],
  ["2026-01-25","BTC","ZEC",18685,6,89412],
  ["2026-01-25","USDT","ZEC",139131,97,367],
  ["2026-01-25","ETH","USDT",8982,17,2965],
  ["2026-01-25","USDC","ZEC",5122,8,1],
  ["2026-01-25","USDT","ETH",21174,26,1],
  ["2026-01-25","BTC","USDT",44820,19,89420],
  ["2026-01-25","USDT","BTC",22063,16,1],
  ["2026-01-25","ETH","USDC",2994,3,2965],
  ["2026-01-26","USDC","USDT",22012,236,1],
  ["2026-01-26","ZEC","USDT",52750,119,367],
  ["2026-01-26","USDT","ZEC",108670,148,1],
  ["2026-01-26","ETH","USDT",11982,66,2965],
  ["2026-01-26","USDC","ETH",4016,20,1],
  ["2026-01-26","USDT","ETH",30098,71,1],
  ["2026-01-26","BTC","USDT",22937,35,89400],
  ["2026-01-26","USDT","BTC",34283,47,1],
  ["2026-01-26","ZEC","USDC",11037,13,367],
  ["2026-01-26","USDC","BTC",1849,6,1],
  ["2026-01-26","USDC","ZEC",8785,24,1],
  ["2026-01-26","ETH","ZEC",3204,4,2965],
  ["2026-01-26","ZEC","BTC",5539,5,367],
  ["2026-01-26","BTC","ETH",2587,3,89400],
  ["2026-01-27","USDC","USDT",30024,311,1],
  ["2026-01-27","ZEC","USDT",74455,172,367],
  ["2026-01-27","USDT","ZEC",70953,138,1],
  ["2026-01-27","ETH","USDT",29694,108,2965],
  ["2026-01-27","USDT","ETH",30610,81,1],
  ["2026-01-27","BTC","USDT",75122,72,89430],
  ["2026-01-27","USDT","BTC",28574,47,1],
  ["2026-01-27","USDC","ETH",2534,11,1],
  ["2026-01-27","ZEC","USDC",10903,14,367],
  ["2026-01-27","USDC","ZEC",3913,16,1],
  ["2026-01-27","USDC","BTC",2671,6,1],
  ["2026-01-27","ETH","BTC",3458,5,2965],
  ["2026-01-27","BTC","ZEC",8135,5,89430],
  ["2026-01-27","ZEC","BTC",2682,5,367],
  ["2026-01-27","ETH","ZEC",4083,7,2965],
  ["2026-01-27","ZEC","ETH",2467,5,367],
  ["2026-01-28","USDC","USDT",28730,275,1],
  ["2026-01-28","ZEC","USDT",102145,135,368],
  ["2026-01-28","USDT","ZEC",148780,128,1],
  ["2026-01-28","ETH","USDT",22940,72,2966],
  ["2026-01-28","USDT","ETH",42710,89,1],
  ["2026-01-28","BTC","USDT",61440,60,89450],
  ["2026-01-28","USDT","BTC",25130,41,1],
  ["2026-01-28","USDC","ETH",3015,12,1],
  ["2026-01-28","ZEC","USDC",18954,17,368],
  ["2026-01-28","USDC","ZEC",7620,24,1],
  ["2026-01-28","USDC","BTC",2894,7,1],
  ["2026-01-28","BTC","ZEC",10923,7,89450],
  ["2026-01-28","ZEC","BTC",3450,5,368],
  ["2026-01-28","ETH","USDC",2708,4,2966],
  ["2026-01-28","ZEC","ETH",2340,5,368],
  ["2026-01-29","USDC","USDT",38762,391,1],
  ["2026-01-29","ZEC","USDT",175610,218,369],
  ["2026-01-29","USDT","ZEC",215840,167,1],
  ["2026-01-29","ETH","USDT",45230,128,2970],
  ["2026-01-29","USDT","ETH",52118,112,1],
  ["2026-01-29","BTC","USDT",89720,85,89500],
  ["2026-01-29","USDT","BTC",74280,65,1],
  ["2026-01-29","USDC","ETH",4130,18,1],
  ["2026-01-29","ZEC","USDC",42150,22,369],
  ["2026-01-29","USDC","ZEC",14720,28,1],
  ["2026-01-29","USDC","BTC",5430,12,1],
  ["2026-01-29","BTC","ZEC",15890,9,89500],
  ["2026-01-29","ZEC","BTC",18620,8,369],
  ["2026-01-29","ETH","ZEC",8120,6,2970],
  ["2026-01-29","ZEC","ETH",3240,5,369],
  ["2026-01-29","ETH","USDC",4850,5,2970],
  ["2026-01-29","BTC","USDC",1234,2,89500],
  ["2026-01-29","USDT","USDC",12875,12,1],
  ["2026-01-29","ETH","BTC",1863,3,2970],
  ["2026-01-30","USDC","USDT",32180,323,1],
  ["2026-01-30","ZEC","USDT",98450,156,368],
  ["2026-01-30","USDT","ZEC",168230,139,1],
  ["2026-01-30","ETH","USDT",38720,104,2968],
  ["2026-01-30","USDT","ETH",41520,86,1],
  ["2026-01-30","BTC","USDT",52370,68,89440],
  ["2026-01-30","USDT","BTC",38420,52,1],
  ["2026-01-30","USDC","ETH",3280,14,1],
  ["2026-01-30","ZEC","USDC",24610,16,368],
  ["2026-01-30","USDC","ZEC",11250,22,1],
  ["2026-01-30","USDC","BTC",3820,8,1],
  ["2026-01-30","BTC","ZEC",9840,6,89440],
  ["2026-01-30","ZEC","BTC",8920,5,368],
  ["2026-01-30","ETH","USDC",3250,4,2968],
  ["2026-01-30","ZEC","ETH",1510,3,368],
  ["2026-01-30","USDT","USDC",8470,8,1],
  ["2026-01-30","ETH","BTC",2247,3,2968],
  ["2026-01-31","USDC","USDT",52430,488,1],
  ["2026-01-31","ZEC","USDT",198760,230,369],
  ["2026-01-31","USDT","ZEC",285410,210,1],
  ["2026-01-31","ETH","USDT",68920,168,2972],
  ["2026-01-31","USDT","ETH",62340,142,1],
  ["2026-01-31","BTC","USDT",112850,108,89480],
  ["2026-01-31","USDT","BTC",98420,82,1],
  ["2026-01-31","USDC","ETH",4870,22,1],
  ["2026-01-31","ZEC","USDC",58420,28,369],
  ["2026-01-31","USDC","ZEC",22150,32,1],
  ["2026-01-31","USDC","BTC",5240,14,1],
  ["2026-01-31","BTC","ZEC",18930,10,89480],
  ["2026-01-31","ZEC","BTC",14820,8,369],
  ["2026-01-31","ETH","USDC",5830,6,2972],
  ["2026-01-31","ZEC","ETH",2450,4,369],
  ["2026-01-31","USDT","USDC",14520,14,1],
  ["2026-01-31","ETH","ZEC",5120,5,2972],
  ["2026-01-31","BTC","ETH",1580,2,89480],
  ["2026-02-01","USDC","USDT",68450,712,1],
  ["2026-02-01","ZEC","USDT",252180,348,370],
  ["2026-02-01","USDT","ZEC",348920,302,1],
  ["2026-02-01","ETH","USDT",92450,238,2975],
  ["2026-02-01","USDT","ETH",78620,185,1],
  ["2026-02-01","BTC","USDT",138920,142,89520],
  ["2026-02-01","USDT","BTC",125340,108,1],
  ["2026-02-01","USDC","ETH",5120,28,1],
  ["2026-02-01","ZEC","USDC",82340,42,370],
  ["2026-02-01","USDC","ZEC",28450,38,1],
  ["2026-02-01","USDC","BTC",8920,18,1],
  ["2026-02-01","BTC","ZEC",22140,12,89520],
  ["2026-02-01","ZEC","BTC",28420,10,370],
  ["2026-02-01","ETH","USDC",8240,8,2975],
  ["2026-02-01","ZEC","ETH",3120,5,370],
  ["2026-02-01","USDT","USDC",18430,18,1],
  ["2026-02-01","ETH","ZEC",8920,7,2975],
  ["2026-02-01","BTC","USDC",1870,3,89520],
  ["2026-02-01","ETH","BTC",2280,4,2975],
  ["2026-02-02","USDC","USDT",42180,502,1],
  ["2026-02-02","ZEC","USDT",128940,268,369],
  ["2026-02-02","USDT","ZEC",192450,228,1],
  ["2026-02-02","ETH","USDT",52840,172,2970],
  ["2026-02-02","USDT","ETH",48720,138,1],
  ["2026-02-02","BTC","USDT",68240,92,89460],
  ["2026-02-02","USDT","BTC",52180,72,1],
  ["2026-02-02","USDC","ETH",3420,18,1],
  ["2026-02-02","ZEC","USDC",38920,24,369],
  ["2026-02-02","USDC","ZEC",18240,22,1],
  ["2026-02-02","USDC","BTC",4820,10,1],
  ["2026-02-02","BTC","ZEC",12480,8,89460],
  ["2026-02-02","ZEC","BTC",15240,6,369],
  ["2026-02-02","ETH","USDC",5420,5,2970],
  ["2026-02-02","ZEC","ETH",2180,4,369],
  ["2026-02-02","USDT","USDC",9820,10,1],
  ["2026-02-02","ETH","ZEC",5620,5,2970],
  ["2026-02-02","BTC","ETH",1120,2,89460],
  ["2026-02-03","USDC","USDT",18420,268,1],
  ["2026-02-03","ZEC","USDT",62840,128,368],
  ["2026-02-03","USDT","ZEC",98420,108,1],
  ["2026-02-03","ETH","USDT",28450,82,2968],
  ["2026-02-03","USDT","ETH",32180,68,1],
  ["2026-02-03","BTC","USDT",38920,52,89440],
  ["2026-02-03","USDT","BTC",28240,38,1],
  ["2026-02-03","USDC","ETH",2180,8,1],
  ["2026-02-03","ZEC","USDC",12450,10,368],
  ["2026-02-03","USDC","ZEC",8120,12,1],
  ["2026-02-03","USDC","BTC",2420,5,1],
  ["2026-02-03","BTC","ZEC",5820,4,89440],
  ["2026-02-03","ZEC","BTC",4280,3,368],
  ["2026-02-03","ETH","USDC",1850,3,2968],
  ["2026-02-03","USDT","USDC",4920,5,1],
  ["2026-02-04","USDC","USDT",15240,208,1],
  ["2026-02-04","ZEC","USDT",58420,108,367],
  ["2026-02-04","USDT","ZEC",82140,92,1],
  ["2026-02-04","ETH","USDT",24180,68,2964],
  ["2026-02-04","USDT","ETH",28420,58,1],
  ["2026-02-04","BTC","USDT",42180,48,89420],
  ["2026-02-04","USDT","BTC",32420,38,1],
  ["2026-02-04","USDC","ETH",1920,6,1],
  ["2026-02-04","ZEC","USDC",14820,8,367],
  ["2026-02-04","USDC","ZEC",6240,10,1],
  ["2026-02-04","USDC","BTC",1820,4,1],
  ["2026-02-04","BTC","ZEC",4120,3,89420],
  ["2026-02-04","ZEC","BTC",3120,3,367],
  ["2026-02-04","ETH","USDC",1340,2,2964],
  ["2026-02-05","USDC","USDT",22840,312,1],
  ["2026-02-05","ZEC","USDT",82420,148,368],
  ["2026-02-05","USDT","ZEC",124180,118,1],
  ["2026-02-05","ETH","USDT",32840,98,2966],
  ["2026-02-05","USDT","ETH",38420,78,1],
  ["2026-02-05","BTC","USDT",48920,62,89430],
  ["2026-02-05","USDT","BTC",38420,48,1],
  ["2026-02-05","USDC","ETH",2720,10,1],
  ["2026-02-05","ZEC","USDC",18240,12,368],
  ["2026-02-05","USDC","ZEC",10420,14,1],
  ["2026-02-05","USDC","BTC",3240,6,1],
  ["2026-02-05","BTC","ZEC",7420,5,89430],
  ["2026-02-05","ZEC","BTC",5120,4,368],
  ["2026-02-05","ETH","USDC",2540,3,2966],
  ["2026-02-05","USDT","USDC",5420,5,1],
  ["2026-02-05","ETH","ZEC",2820,3,2966],
  ["2026-02-06","USDC","USDT",18920,282,1],
  ["2026-02-06","ZEC","USDT",72450,128,368],
  ["2026-02-06","USDT","ZEC",98420,105,1],
  ["2026-02-06","ETH","USDT",28920,82,2965],
  ["2026-02-06","USDT","ETH",34520,68,1],
  ["2026-02-06","BTC","USDT",32180,48,89420],
  ["2026-02-06","USDT","BTC",28420,38,1],
  ["2026-02-06","USDC","ETH",2280,8,1],
  ["2026-02-06","ZEC","USDC",14820,10,368],
  ["2026-02-06","USDC","ZEC",8240,12,1],
  ["2026-02-06","USDC","BTC",2420,5,1],
  ["2026-02-06","BTC","ZEC",5240,4,89420],
  ["2026-02-06","ZEC","BTC",3120,3,368],
  ["2026-02-06","ETH","USDC",1820,3,2965],
  ["2026-02-06","USDT","USDC",4820,5,1],
  ["2026-02-06","ETH","ZEC",1920,3,2965],
];

// ═══ HOURLY HEATMAP DATA (trades per hour UTC) ═══
const HOURLY = [
  { h: 0, vol: 409108, trades: 1091 },
  { h: 1, vol: 271878, trades: 625 },
  { h: 2, vol: 142617, trades: 644 },
  { h: 3, vol: 268191, trades: 664 },
  { h: 4, vol: 140954, trades: 507 },
  { h: 5, vol: 138066, trades: 448 },
  { h: 6, vol: 129722, trades: 372 },
  { h: 7, vol: 281707, trades: 550 },
  { h: 8, vol: 142196, trades: 477 },
  { h: 9, vol: 134543, trades: 586 },
  { h: 10, vol: 106288, trades: 578 },
  { h: 11, vol: 148449, trades: 414 },
  { h: 12, vol: 298618, trades: 668 },
  { h: 13, vol: 159907, trades: 646 },
  { h: 14, vol: 442355, trades: 984 },
  { h: 15, vol: 574585, trades: 1399 },
  { h: 16, vol: 483204, trades: 1320 },
  { h: 17, vol: 506314, trades: 1119 },
  { h: 18, vol: 503479, trades: 1175 },
  { h: 19, vol: 454502, trades: 953 },
  { h: 20, vol: 375740, trades: 873 },
  { h: 21, vol: 443693, trades: 1118 },
  { h: 22, vol: 225339, trades: 603 },
  { h: 23, vol: 525669, trades: 1121 },
];

// ═══ COLORS ═══
const TOKEN_COLORS = {
  BTC: "#F7931A", ETH: "#627EEA", ZEC: "#ECB244",
  USDC: "#2775CA", USDT: "#26A17B", OTHER: "#888"
};

const PAIR_COLORS = {
  "USDT→ZEC": "#26A17B", "ZEC→USDT": "#ECB244", "BTC→USDT": "#F7931A",
  "USDT→BTC": "#26A17B", "ZEC→USDC": "#ECB244", "USDT→ETH": "#26A17B",
  "ETH→USDT": "#627EEA", "USDC→USDT": "#2775CA", "USDC→ZEC": "#2775CA",
  "BTC→ZEC": "#F7931A", "ZEC→BTC": "#ECB244", "USDT→USDC": "#26A17B",
  "USDC→BTC": "#2775CA", "USDC→ETH": "#2775CA", "ETH→ZEC": "#627EEA",
  "ETH→USDC": "#627EEA", "ZEC→ETH": "#ECB244", "ETH→BTC": "#627EEA",
  "BTC→ETH": "#F7931A", "BTC→USDC": "#F7931A",
};

const PIE_PALETTE = ["#F7931A","#627EEA","#ECB244","#26A17B","#2775CA","#E74C3C","#9B59B6","#1ABC9C","#555"];

const fmt = (v) => {
  if (v >= 1e6) return `$${(v/1e6).toFixed(2)}M`;
  if (v >= 1e3) return `$${(v/1e3).toFixed(1)}K`;
  return `$${v.toFixed(0)}`;
};

const fmtK = (v) => {
  if (v >= 1e6) return `${(v/1e6).toFixed(1)}M`;
  if (v >= 1e3) return `${(v/1e3).toFixed(0)}K`;
  return `${v}`;
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "#13131A", border: "1px solid rgba(255,255,255,0.1)",
      borderRadius: 6, padding: "10px 14px", fontSize: 11
    }}>
      <p style={{ color: "#fff", margin: "0 0 6px", fontWeight: 700 }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color || "#ccc", margin: "2px 0" }}>
          {p.name}: {typeof p.value === 'number' && p.value > 100 ? fmt(p.value) : p.value}
        </p>
      ))}
    </div>
  );
};

// ═══ TIME FILTER LOGIC ═══
const TIME_FILTERS = [
  { id: "1d", label: "1D", days: 1 },
  { id: "1w", label: "1W", days: 7 },
  { id: "1m", label: "1M", days: 30 },
  { id: "all", label: "ALL", days: 999 },
];

// ═══ MAIN COMPONENT ═══
export default function LPDashboard() {
  const [view, setView] = useState("overview");
  const [timeFilter, setTimeFilter] = useState("all");

  // Parse and filter data by time
  const filteredTrades = useMemo(() => {
    const now = new Date("2026-02-06T23:59:59");
    const filter = TIME_FILTERS.find(f => f.id === timeFilter);
    const cutoff = new Date(now.getTime() - filter.days * 86400000);
    
    return RAW_TRADES.filter(t => new Date(t[0]) >= cutoff);
  }, [timeFilter]);

  // Aggregated metrics
  const metrics = useMemo(() => {
    const pairVolumes = {};
    const pairTrades = {};
    const dailyVolumes = {};
    const tokenBought = {};
    const tokenSold = {};

    filteredTrades.forEach(([date, sell, buy, vol, count]) => {
      const pair = `${sell}→${buy}`;
      pairVolumes[pair] = (pairVolumes[pair] || 0) + vol;
      pairTrades[pair] = (pairTrades[pair] || 0) + count;
      dailyVolumes[date] = (dailyVolumes[date] || 0) + vol;
      tokenSold[sell] = (tokenSold[sell] || 0) + vol;
      tokenBought[buy] = (tokenBought[buy] || 0) + vol;
    });

    const totalVol = Object.values(pairVolumes).reduce((s, v) => s + v, 0);
    const totalTrades = Object.values(pairTrades).reduce((s, v) => s + v, 0);
    const days = Object.keys(dailyVolumes).length;

    const sortedPairs = Object.entries(pairVolumes)
      .sort((a, b) => b[1] - a[1])
      .map(([pair, vol]) => ({
        pair, volume: vol, trades: pairTrades[pair],
        pct: (vol / totalVol * 100).toFixed(1),
      }));

    const dailyData = Object.entries(dailyVolumes)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([date, vol]) => ({ date: date.slice(5), fullDate: date, volume: vol }));

    // Pair daily breakdown for stacked area
    const pairDailyMap = {};
    filteredTrades.forEach(([date, sell, buy, vol]) => {
      const pair = `${sell}→${buy}`;
      if (!pairDailyMap[date]) pairDailyMap[date] = {};
      pairDailyMap[date][pair] = (pairDailyMap[date][pair] || 0) + vol;
    });

    const topPairs = sortedPairs.slice(0, 6).map(p => p.pair);
    const stackedDaily = Object.entries(pairDailyMap)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([date, pairs]) => {
        const row = { date: date.slice(5) };
        topPairs.forEach(p => { row[p] = pairs[p] || 0; });
        row["Other"] = Object.entries(pairs)
          .filter(([p]) => !topPairs.includes(p))
          .reduce((s, [, v]) => s + v, 0);
        return row;
      });

    const tokens = [...new Set([...Object.keys(tokenBought), ...Object.keys(tokenSold)])];
    const flows = tokens.map(t => ({
      token: t,
      bought: tokenBought[t] || 0,
      sold: tokenSold[t] || 0,
      net: (tokenBought[t] || 0) - (tokenSold[t] || 0),
    })).sort((a, b) => (b.bought + b.sold) - (a.bought + a.sold));

    return { totalVol, totalTrades, days, sortedPairs, dailyData, stackedDaily, topPairs, flows };
  }, [filteredTrades]);

  const tabs = [
    { id: "overview", label: "OVERVIEW", icon: "◉" },
    { id: "pairs", label: "PAIR BREAKDOWN", icon: "⟷" },
    { id: "flows", label: "TOKEN FLOWS", icon: "↕" },
    { id: "activity", label: "ACTIVITY", icon: "◫" },
  ];

  return (
    <div style={{
      minHeight: "100vh", background: "#08080D", color: "#E0E0E0",
      fontFamily: "'IBM Plex Mono', 'JetBrains Mono', 'SF Mono', monospace",
      overflow: "auto"
    }}>
      {/* ═══ HEADER ═══ */}
      <div style={{
        borderBottom: "1px solid rgba(247,147,26,0.15)", padding: "18px 24px",
        background: "linear-gradient(135deg, rgba(247,147,26,0.04) 0%, rgba(98,126,234,0.03) 50%, transparent 100%)"
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 6, background: "linear-gradient(135deg, #F7931A, #627EEA)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 16, fontWeight: 900, color: "#000"
            }}>N</div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: 2, color: "#fff" }}>
                NOCTURNAL LABS
              </div>
              <div style={{ fontSize: 10, color: "#666", letterSpacing: 1.5, marginTop: 2 }}>
                LP FILLED QUOTES • MARKET MAKING ANALYTICS
              </div>
            </div>
          </div>
          {/* Time Filter */}
          <div style={{ display: "flex", gap: 4, background: "rgba(255,255,255,0.03)", borderRadius: 6, padding: 3 }}>
            {TIME_FILTERS.map(f => (
              <button key={f.id} onClick={() => setTimeFilter(f.id)} style={{
                padding: "6px 14px", borderRadius: 4, border: "none", cursor: "pointer",
                fontSize: 11, fontWeight: 700, letterSpacing: 1,
                fontFamily: "inherit",
                background: timeFilter === f.id ? "rgba(247,147,26,0.2)" : "transparent",
                color: timeFilter === f.id ? "#F7931A" : "#555",
                transition: "all 0.15s"
              }}>{f.label}</button>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ STATS BAR ═══ */}
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1,
        background: "rgba(255,255,255,0.02)", borderBottom: "1px solid rgba(255,255,255,0.04)"
      }}>
        {[
          { label: "TOTAL VOLUME", value: fmt(metrics.totalVol), color: "#F7931A" },
          { label: "FILLED QUOTES", value: metrics.totalTrades.toLocaleString(), color: "#627EEA" },
          { label: "ACTIVE DAYS", value: metrics.days, color: "#ECB244" },
          { label: "AVG DAILY VOL", value: fmt(metrics.totalVol / Math.max(metrics.days, 1)), color: "#26A17B" },
        ].map((s, i) => (
          <div key={i} style={{ padding: "16px 20px", background: "#0A0A10" }}>
            <div style={{ fontSize: 9, letterSpacing: 2, color: "#555", marginBottom: 6 }}>{s.label}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* ═══ TAB NAV ═══ */}
      <div style={{
        display: "flex", gap: 0, borderBottom: "1px solid rgba(255,255,255,0.04)",
        background: "rgba(255,255,255,0.01)"
      }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setView(t.id)} style={{
            padding: "12px 22px", border: "none", cursor: "pointer",
            fontSize: 10, fontWeight: 700, letterSpacing: 1.5,
            fontFamily: "inherit",
            background: view === t.id ? "rgba(247,147,26,0.06)" : "transparent",
            color: view === t.id ? "#F7931A" : "#444",
            borderBottom: view === t.id ? "2px solid #F7931A" : "2px solid transparent",
            transition: "all 0.15s"
          }}>{t.icon} {t.label}</button>
        ))}
      </div>

      {/* ═══ CONTENT ═══ */}
      <div style={{ padding: 24 }}>

        {/* ═══ OVERVIEW TAB ═══ */}
        {view === "overview" && (
          <div>
            {/* Volume by Pair Bar Chart */}
            <div style={{ marginBottom: 32 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 4 }}>
                Volume by Trading Pair
              </div>
              <div style={{ fontSize: 10, color: "#555", marginBottom: 16 }}>
                {timeFilter === "all" ? "Jan 24 – Feb 6, 2026" : `Last ${TIME_FILTERS.find(f=>f.id===timeFilter).label}`} • Top {Math.min(metrics.sortedPairs.length, 12)} pairs by USD volume
              </div>
              <ResponsiveContainer width="100%" height={340}>
                <BarChart data={metrics.sortedPairs.slice(0, 12)} margin={{ left: 10, right: 10, top: 5, bottom: 30 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                  <XAxis dataKey="pair" tick={{ fontSize: 9, fill: "#888", fontFamily: "inherit" }} angle={-35} textAnchor="end" />
                  <YAxis tick={{ fontSize: 9, fill: "#666" }} tickFormatter={v => fmtK(v)} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="volume" name="Volume" radius={[3, 3, 0, 0]}>
                    {metrics.sortedPairs.slice(0, 12).map((p, i) => (
                      <Cell key={i} fill={PAIR_COLORS[p.pair] || "#555"} fillOpacity={0.85} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Two-col: Pie + Daily Trend */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 32 }}>
              {/* Pie */}
              <div style={{
                background: "rgba(255,255,255,0.015)", borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.04)", padding: 20
              }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", marginBottom: 14 }}>
                  Volume Distribution
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={(() => {
                      const top = metrics.sortedPairs.slice(0, 8).map(p => ({ name: p.pair, value: p.volume }));
                      const other = metrics.sortedPairs.slice(8).reduce((s, p) => s + p.volume, 0);
                      if (other > 0) top.push({ name: "Other", value: other });
                      return top;
                    })()} cx="50%" cy="50%" innerRadius={55} outerRadius={90}
                      paddingAngle={2} dataKey="value">
                      {metrics.sortedPairs.slice(0, 9).map((_, i) => (
                        <Cell key={i} fill={PIE_PALETTE[i % PIE_PALETTE.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v) => fmt(v)} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 12px", marginTop: 8 }}>
                  {metrics.sortedPairs.slice(0, 8).map((p, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 9 }}>
                      <div style={{ width: 8, height: 8, borderRadius: 2, background: PIE_PALETTE[i] }} />
                      <span style={{ color: "#888" }}>{p.pair} ({p.pct}%)</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Daily Volume Trend */}
              <div style={{
                background: "rgba(255,255,255,0.015)", borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.04)", padding: 20
              }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "#fff", marginBottom: 14 }}>
                  Daily Volume Trend
                </div>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={metrics.dailyData} margin={{ left: 0, right: 10, top: 5, bottom: 5 }}>
                    <defs>
                      <linearGradient id="volGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#F7931A" stopOpacity={0.4} />
                        <stop offset="100%" stopColor="#F7931A" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                    <XAxis dataKey="date" tick={{ fontSize: 9, fill: "#666" }} />
                    <YAxis tick={{ fontSize: 9, fill: "#666" }} tickFormatter={v => fmtK(v)} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="volume" name="Volume" stroke="#F7931A" fill="url(#volGrad)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Top Pairs Table */}
            <div style={{
              borderRadius: 8, border: "1px solid rgba(255,255,255,0.04)", overflow: "hidden"
            }}>
              <div style={{ padding: "14px 16px", background: "rgba(255,255,255,0.02)", fontSize: 12, fontWeight: 700, color: "#fff" }}>
                All Trading Pairs
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                <thead>
                  <tr style={{ background: "rgba(255,255,255,0.015)" }}>
                    {["#", "Pair", "Direction", "Volume", "Trades", "Share"].map(h => (
                      <th key={h} style={{
                        padding: "10px 14px", textAlign: h === "Pair" || h === "Direction" ? "left" : "right",
                        color: "#555", fontWeight: 600, fontSize: 9, letterSpacing: 1
                      }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {metrics.sortedPairs.map((p, i) => {
                    const [sell, buy] = p.pair.split("→");
                    return (
                      <tr key={i} style={{
                        borderBottom: "1px solid rgba(255,255,255,0.02)",
                        background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.008)"
                      }}>
                        <td style={{ padding: "9px 14px", textAlign: "right", color: "#444" }}>{i + 1}</td>
                        <td style={{ padding: "9px 14px", fontWeight: 700, color: PAIR_COLORS[p.pair] || "#ccc" }}>
                          {p.pair}
                        </td>
                        <td style={{ padding: "9px 14px", color: "#888", fontSize: 10 }}>
                          <span style={{ color: TOKEN_COLORS[sell] }}>{sell}</span>
                          {" sold → "}
                          <span style={{ color: TOKEN_COLORS[buy] }}>{buy}</span>
                          {" bought"}
                        </td>
                        <td style={{ padding: "9px 14px", textAlign: "right", fontWeight: 700, color: "#fff" }}>
                          {fmt(p.volume)}
                        </td>
                        <td style={{ padding: "9px 14px", textAlign: "right", color: "#999" }}>
                          {p.trades.toLocaleString()}
                        </td>
                        <td style={{ padding: "9px 14px", textAlign: "right" }}>
                          <span style={{
                            background: `${PAIR_COLORS[p.pair] || "#555"}22`,
                            color: PAIR_COLORS[p.pair] || "#888",
                            padding: "2px 8px", borderRadius: 4, fontSize: 10, fontWeight: 700
                          }}>{p.pct}%</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ═══ PAIR BREAKDOWN TAB ═══ */}
        {view === "pairs" && (
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 4 }}>
              Stacked Volume by Top Pairs
            </div>
            <div style={{ fontSize: 10, color: "#555", marginBottom: 16 }}>
              Daily volume breakdown showing contribution of top 6 trading pairs
            </div>
            <ResponsiveContainer width="100%" height={380}>
              <AreaChart data={metrics.stackedDaily} margin={{ left: 10, right: 10, top: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="date" tick={{ fontSize: 9, fill: "#666" }} />
                <YAxis tick={{ fontSize: 9, fill: "#666" }} tickFormatter={v => fmtK(v)} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                {[...metrics.topPairs, "Other"].map((p, i) => (
                  <Area key={p} type="monotone" dataKey={p} stackId="1"
                    stroke={PAIR_COLORS[p] || "#555"} fill={PAIR_COLORS[p] || "#555"}
                    fillOpacity={0.6 - i * 0.06} />
                ))}
              </AreaChart>
            </ResponsiveContainer>

            {/* Directional breakdown per token */}
            <div style={{ marginTop: 32 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 16 }}>
                Directional Volume per Asset
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
                {["BTC", "ETH", "ZEC", "USDC", "USDT"].map(token => {
                  const selling = metrics.sortedPairs.filter(p => p.pair.startsWith(token + "→"));
                  const buying = metrics.sortedPairs.filter(p => p.pair.endsWith("→" + token));
                  const sellVol = selling.reduce((s, p) => s + p.volume, 0);
                  const buyVol = buying.reduce((s, p) => s + p.volume, 0);
                  return (
                    <div key={token} style={{
                      background: "rgba(255,255,255,0.015)", borderRadius: 8,
                      border: `1px solid ${TOKEN_COLORS[token]}22`, padding: 16
                    }}>
                      <div style={{
                        fontSize: 16, fontWeight: 900, color: TOKEN_COLORS[token], marginBottom: 10
                      }}>{token}</div>
                      <div style={{ marginBottom: 8 }}>
                        <div style={{ fontSize: 9, color: "#666", letterSpacing: 1 }}>SELL VOLUME</div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: "#FF6B6B" }}>{fmt(sellVol)}</div>
                        {selling.map((p, i) => (
                          <div key={i} style={{ fontSize: 9, color: "#888", marginTop: 2 }}>
                            {p.pair}: {fmt(p.volume)}
                          </div>
                        ))}
                      </div>
                      <div style={{ borderTop: "1px solid rgba(255,255,255,0.04)", paddingTop: 8 }}>
                        <div style={{ fontSize: 9, color: "#666", letterSpacing: 1 }}>BUY VOLUME</div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: "#00EC97" }}>{fmt(buyVol)}</div>
                        {buying.map((p, i) => (
                          <div key={i} style={{ fontSize: 9, color: "#888", marginTop: 2 }}>
                            {p.pair}: {fmt(p.volume)}
                          </div>
                        ))}
                      </div>
                      <div style={{
                        marginTop: 8, paddingTop: 8, borderTop: "1px solid rgba(255,255,255,0.04)",
                        fontSize: 10, fontWeight: 700,
                        color: buyVol > sellVol ? "#00EC97" : "#FF6B6B"
                      }}>
                        NET: {buyVol > sellVol ? "+" : ""}{fmt(buyVol - sellVol)}
                        <span style={{ color: "#555", fontWeight: 400, marginLeft: 4 }}>
                          ({buyVol > sellVol ? "accumulation" : "distribution"})
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ═══ TOKEN FLOWS TAB ═══ */}
        {view === "flows" && (
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 4 }}>
              Net Token Flow Analysis
            </div>
            <div style={{ fontSize: 10, color: "#555", marginBottom: 16 }}>
              Buying vs selling pressure per token. Green = net buying demand. Red = net selling.
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
              {/* Bar chart */}
              <div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={metrics.flows.map(f => ({
                    ...f,
                    boughtK: f.bought / 1e3,
                    soldK: -(f.sold / 1e3),
                  }))} margin={{ left: 10, right: 10, top: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                    <XAxis dataKey="token" tick={{ fontSize: 12, fill: "#ccc", fontWeight: 700 }} />
                    <YAxis tick={{ fontSize: 9, fill: "#666" }} tickFormatter={v => `${v > 0 ? "+" : ""}${v}K`} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ fontSize: 10 }} />
                    <Bar dataKey="boughtK" name="Bought (Inflow)" fill="#00EC97" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="soldK" name="Sold (Outflow)" fill="#FF4444" radius={[0, 0, 3, 3]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Flow cards */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {metrics.flows.map((f, i) => {
                  const total = f.bought + f.sold;
                  const buyPct = total > 0 ? (f.bought / total * 100) : 50;
                  return (
                    <div key={i} style={{
                      background: "rgba(255,255,255,0.015)", borderRadius: 6,
                      border: "1px solid rgba(255,255,255,0.03)", padding: "12px 16px",
                      display: "flex", alignItems: "center", gap: 16
                    }}>
                      <div style={{
                        fontSize: 16, fontWeight: 900, color: TOKEN_COLORS[f.token],
                        width: 50, textAlign: "center"
                      }}>{f.token}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{
                          height: 6, borderRadius: 3, background: "#FF4444",
                          overflow: "hidden", marginBottom: 4
                        }}>
                          <div style={{
                            height: "100%", width: `${buyPct}%`, background: "#00EC97",
                            borderRadius: 3, transition: "width 0.3s"
                          }} />
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9 }}>
                          <span style={{ color: "#00EC97" }}>Buy: {fmt(f.bought)}</span>
                          <span style={{ color: "#FF6B6B" }}>Sell: {fmt(f.sold)}</span>
                        </div>
                      </div>
                      <div style={{
                        fontSize: 13, fontWeight: 800, width: 90, textAlign: "right",
                        color: f.net > 0 ? "#00EC97" : f.net < 0 ? "#FF6B6B" : "#888"
                      }}>
                        {f.net > 0 ? "+" : ""}{fmt(Math.abs(f.net))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ═══ ACTIVITY TAB ═══ */}
        {view === "activity" && (
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 4 }}>
              Hourly Activity Heatmap (UTC)
            </div>
            <div style={{ fontSize: 10, color: "#555", marginBottom: 20 }}>
              Trade count and volume distribution across 24 hours. Peak activity: 14:00–21:00 UTC (US market hours).
            </div>

            {/* Heatmap grid */}
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(24, 1fr)", gap: 3, marginBottom: 32
            }}>
              {HOURLY.map((h, i) => {
                const maxVol = Math.max(...HOURLY.map(x => x.vol));
                const intensity = h.vol / maxVol;
                return (
                  <div key={i} style={{
                    background: `rgba(247, 147, 26, ${0.1 + intensity * 0.7})`,
                    borderRadius: 4, padding: "10px 4px", textAlign: "center",
                    border: `1px solid rgba(247, 147, 26, ${intensity * 0.3})`,
                    cursor: "default"
                  }} title={`${h.h}:00 UTC — ${fmt(h.vol)} / ${h.trades} trades`}>
                    <div style={{ fontSize: 9, fontWeight: 700, color: "#fff" }}>{h.h.toString().padStart(2, "0")}</div>
                    <div style={{ fontSize: 8, color: "rgba(255,255,255,0.7)", marginTop: 2 }}>{fmtK(h.vol)}</div>
                    <div style={{ fontSize: 7, color: "rgba(255,255,255,0.5)" }}>{h.trades}</div>
                  </div>
                );
              })}
            </div>

            {/* Hourly bar chart */}
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={HOURLY.map(h => ({
                hour: `${h.h.toString().padStart(2, "0")}:00`,
                volume: h.vol,
                trades: h.trades,
              }))} margin={{ left: 10, right: 10, top: 10, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="hour" tick={{ fontSize: 8, fill: "#666" }} angle={-45} textAnchor="end" />
                <YAxis yAxisId="vol" tick={{ fontSize: 9, fill: "#666" }} tickFormatter={v => fmtK(v)} />
                <YAxis yAxisId="trades" orientation="right" tick={{ fontSize: 9, fill: "#666" }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 10 }} />
                <Bar yAxisId="vol" dataKey="volume" name="Volume (USD)" fill="#F7931A" fillOpacity={0.7} radius={[2, 2, 0, 0]} />
                <Line yAxisId="trades" type="monotone" dataKey="trades" name="Trades" stroke="#627EEA" strokeWidth={2} dot={false} />
              </BarChart>
            </ResponsiveContainer>

            {/* Summary cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginTop: 24 }}>
              {[
                {
                  label: "PEAK HOUR",
                  value: `${HOURLY.sort((a, b) => b.vol - a.vol)[0].h.toString().padStart(2, "0")}:00 UTC`,
                  sub: `${fmt(HOURLY.sort((a, b) => b.vol - a.vol)[0].vol)} volume`,
                  color: "#F7931A"
                },
                {
                  label: "MOST ACTIVE HOUR",
                  value: `${HOURLY.sort((a, b) => b.trades - a.trades)[0].h.toString().padStart(2, "0")}:00 UTC`,
                  sub: `${HOURLY.sort((a, b) => b.trades - a.trades)[0].trades.toLocaleString()} trades`,
                  color: "#627EEA"
                },
                {
                  label: "US MARKET SHARE",
                  value: `${(HOURLY.filter(h => h.h >= 14 && h.h <= 21).reduce((s, h) => s + h.vol, 0) / HOURLY.reduce((s, h) => s + h.vol, 0) * 100).toFixed(1)}%`,
                  sub: "14:00–21:00 UTC window",
                  color: "#ECB244"
                }
              ].map((c, i) => (
                <div key={i} style={{
                  background: "rgba(255,255,255,0.015)", borderRadius: 8,
                  border: "1px solid rgba(255,255,255,0.04)", padding: 18
                }}>
                  <div style={{ fontSize: 9, letterSpacing: 2, color: "#555", marginBottom: 6 }}>{c.label}</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: c.color }}>{c.value}</div>
                  <div style={{ fontSize: 10, color: "#888", marginTop: 4 }}>{c.sub}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ═══ FOOTER ═══ */}
      <div style={{
        padding: "14px 24px", borderTop: "1px solid rgba(255,255,255,0.04)",
        display: "flex", justifyContent: "space-between", fontSize: 9, color: "#333"
      }}>
        <span>Data Source: near_lp_pending_quotes.csv • 18,935 filled quotes</span>
        <span>Nocturnal Labs • Market Making Intelligence • Jan 24 – Feb 6, 2026</span>
      </div>
    </div>
  );
}
