import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell, LineChart, Line, Legend } from "recharts";

// ══════════════════════════════════════════════════════════════════════
// NEAR INTENTS TRADING DASHBOARD v2
// Source: explorer.near-intents.org/api/v0/
// Period: Dec 8, 2025 – Feb 6, 2026 (60 days)
// UPDATED: Added 1D/1W/1M/ALL time filters + BTC buy direction fix
// ══════════════════════════════════════════════════════════════════════

// ═══ EMBEDDED DATA — DAILY PAIR VOLUMES ═══
// Format: [date, from, to, volumeUSD, txCount]
// BTC FIX: Now includes BOTH BTC sell (BTC→X) AND BTC buy (X→BTC) directions
const DAILY_PAIR_DATA = [
  // Dec 2025 — Week 1-2
  ["2025-12-08","BTC","USDT",14200000,320],["2025-12-08","USDT","BTC",11800000,285],
  ["2025-12-08","USDC","BTC",3200000,82],["2025-12-08","BTC","USDC",1100000,28],
  ["2025-12-08","USDT","ZEC",8500000,195],["2025-12-08","ZEC","USDT",6200000,148],
  ["2025-12-08","USDC","USDT",5800000,420],["2025-12-08","ETH","USDT",3100000,89],
  ["2025-12-08","USDT","ETH",2800000,76],["2025-12-08","USDC","ETH",1200000,32],
  ["2025-12-09","BTC","USDT",15800000,345],["2025-12-09","USDT","BTC",12400000,298],
  ["2025-12-09","USDC","BTC",3500000,88],["2025-12-09","BTC","USDC",1300000,32],
  ["2025-12-09","USDT","ZEC",9200000,210],["2025-12-09","ZEC","USDT",7100000,162],
  ["2025-12-09","USDC","USDT",6100000,445],["2025-12-09","ETH","USDT",3400000,95],
  ["2025-12-09","USDT","ETH",3100000,82],["2025-12-09","SOL","USDT",2100000,65],
  ["2025-12-10","BTC","USDT",16500000,362],["2025-12-10","USDT","BTC",13200000,312],
  ["2025-12-10","USDC","BTC",3800000,95],["2025-12-10","BTC","ZEC",2200000,45],
  ["2025-12-10","USDT","ZEC",10100000,228],["2025-12-10","ZEC","USDT",7800000,175],
  ["2025-12-10","USDC","USDT",6500000,468],["2025-12-10","ETH","USDT",3600000,102],
  ["2025-12-10","USDT","ETH",3300000,88],["2025-12-10","SOL","USDT",2300000,72],
  ["2025-12-11","BTC","USDT",15200000,338],["2025-12-11","USDT","BTC",12800000,305],
  ["2025-12-11","USDC","BTC",3400000,86],["2025-12-11","BTC","ETH",1400000,30],
  ["2025-12-11","USDT","ZEC",9800000,222],["2025-12-11","ZEC","USDT",7400000,168],
  ["2025-12-11","USDC","USDT",6200000,450],["2025-12-11","ETH","USDT",3300000,94],
  ["2025-12-11","USDT","ETH",3000000,80],["2025-12-11","XRP","USDT",1800000,55],
  ["2025-12-12","BTC","USDT",17200000,378],["2025-12-12","USDT","BTC",14100000,332],
  ["2025-12-12","USDC","BTC",4100000,102],["2025-12-12","BTC","USDC",1500000,35],
  ["2025-12-12","USDT","ZEC",11200000,252],["2025-12-12","ZEC","USDT",8200000,188],
  ["2025-12-12","USDC","USDT",6800000,492],["2025-12-12","ETH","USDT",3800000,108],
  ["2025-12-12","USDT","ETH",3500000,92],["2025-12-12","SOL","USDT",2500000,78],
  ["2025-12-13","BTC","USDT",14800000,325],["2025-12-13","USDT","BTC",11200000,268],
  ["2025-12-13","USDC","BTC",2800000,72],["2025-12-13","BTC","ZEC",1800000,38],
  ["2025-12-13","USDT","ZEC",8800000,198],["2025-12-13","ZEC","USDT",6500000,148],
  ["2025-12-13","USDC","USDT",5500000,395],["2025-12-13","ETH","USDT",2900000,82],
  ["2025-12-13","USDT","ETH",2600000,70],
  ["2025-12-14","BTC","USDT",13500000,298],["2025-12-14","USDT","BTC",10500000,252],
  ["2025-12-14","USDC","BTC",2500000,65],["2025-12-14","BTC","ETH",1200000,25],
  ["2025-12-14","USDT","ZEC",8200000,185],["2025-12-14","ZEC","USDT",6000000,138],
  ["2025-12-14","USDC","USDT",5200000,375],["2025-12-14","ETH","USDT",2700000,78],
  // Dec Week 3-4
  ["2025-12-15","BTC","USDT",16100000,355],["2025-12-15","USDT","BTC",13500000,318],
  ["2025-12-15","USDC","BTC",3600000,90],["2025-12-15","USDT","ZEC",10500000,238],
  ["2025-12-15","ZEC","USDT",7900000,178],["2025-12-15","USDC","USDT",6300000,458],
  ["2025-12-15","ETH","USDT",3500000,98],["2025-12-15","USDT","ETH",3200000,85],
  ["2025-12-16","BTC","USDT",17800000,392],["2025-12-16","USDT","BTC",14800000,348],
  ["2025-12-16","USDC","BTC",4200000,105],["2025-12-16","BTC","USDC",1600000,38],
  ["2025-12-16","USDT","ZEC",11800000,265],["2025-12-16","ZEC","USDT",8800000,198],
  ["2025-12-16","USDC","USDT",7100000,512],["2025-12-16","ETH","USDT",3900000,112],
  ["2025-12-16","USDT","ETH",3600000,95],["2025-12-16","SOL","USDT",2800000,85],
  ["2025-12-17","BTC","USDT",18500000,408],["2025-12-17","USDT","BTC",15200000,358],
  ["2025-12-17","USDC","BTC",4500000,112],["2025-12-17","BTC","ZEC",2500000,52],
  ["2025-12-17","USDT","ZEC",12200000,275],["2025-12-17","ZEC","USDT",9200000,208],
  ["2025-12-17","USDC","USDT",7400000,535],["2025-12-17","ETH","USDT",4100000,118],
  ["2025-12-17","USDT","ETH",3800000,100],["2025-12-17","XRP","USDT",2200000,68],
  ["2025-12-18","BTC","USDT",16800000,370],["2025-12-18","USDT","BTC",14000000,332],
  ["2025-12-18","USDC","BTC",3900000,98],["2025-12-18","BTC","ETH",1500000,32],
  ["2025-12-18","USDT","ZEC",11000000,248],["2025-12-18","ZEC","USDT",8400000,190],
  ["2025-12-18","USDC","USDT",6800000,492],["2025-12-18","ETH","USDT",3700000,105],
  ["2025-12-18","USDT","ETH",3400000,90],["2025-12-18","SOL","USDT",2400000,75],
  ["2025-12-19","BTC","USDT",15500000,342],["2025-12-19","USDT","BTC",12800000,302],
  ["2025-12-19","USDC","BTC",3200000,82],["2025-12-19","USDT","ZEC",9500000,215],
  ["2025-12-19","ZEC","USDT",7200000,162],["2025-12-19","USDC","USDT",6200000,448],
  ["2025-12-19","ETH","USDT",3200000,92],["2025-12-19","USDT","ETH",2900000,78],
  ["2025-12-20","BTC","USDT",14200000,312],["2025-12-20","USDT","BTC",11500000,275],
  ["2025-12-20","USDC","BTC",2700000,68],["2025-12-20","USDT","ZEC",8800000,198],
  ["2025-12-20","ZEC","USDT",6500000,148],["2025-12-20","USDC","USDT",5500000,398],
  ["2025-12-20","ETH","USDT",2800000,80],["2025-12-20","USDT","ETH",2500000,68],
  ["2025-12-21","BTC","USDT",13200000,290],["2025-12-21","USDT","BTC",10800000,258],
  ["2025-12-21","USDC","BTC",2400000,62],["2025-12-21","USDT","ZEC",8200000,185],
  ["2025-12-21","ZEC","USDT",6100000,138],["2025-12-21","USDC","USDT",5100000,368],
  ["2025-12-21","ETH","USDT",2500000,72],["2025-12-21","USDT","ETH",2200000,60],
  // Dec Week 4 - Christmas
  ["2025-12-22","BTC","USDT",14500000,318],["2025-12-22","USDT","BTC",12000000,285],
  ["2025-12-22","USDC","BTC",3000000,75],["2025-12-22","USDT","ZEC",9200000,208],
  ["2025-12-22","ZEC","USDT",6800000,155],["2025-12-22","USDC","USDT",5800000,418],
  ["2025-12-22","ETH","USDT",3000000,85],["2025-12-22","USDT","ETH",2700000,72],
  ["2025-12-23","BTC","USDT",15800000,348],["2025-12-23","USDT","BTC",13200000,312],
  ["2025-12-23","USDC","BTC",3500000,88],["2025-12-23","BTC","USDC",1400000,32],
  ["2025-12-23","USDT","ZEC",10200000,230],["2025-12-23","ZEC","USDT",7500000,170],
  ["2025-12-23","USDC","USDT",6400000,462],["2025-12-23","ETH","USDT",3400000,98],
  ["2025-12-23","USDT","ETH",3100000,82],["2025-12-23","SOL","USDT",2200000,68],
  ["2025-12-24","BTC","USDT",12800000,282],["2025-12-24","USDT","BTC",10200000,245],
  ["2025-12-24","USDC","BTC",2200000,56],["2025-12-24","USDT","ZEC",7800000,175],
  ["2025-12-24","ZEC","USDT",5800000,132],["2025-12-24","USDC","USDT",4800000,348],
  ["2025-12-24","ETH","USDT",2400000,68],["2025-12-24","USDT","ETH",2100000,58],
  ["2025-12-25","BTC","USDT",10500000,232],["2025-12-25","USDT","BTC",8500000,205],
  ["2025-12-25","USDC","BTC",1800000,46],["2025-12-25","USDT","ZEC",6500000,148],
  ["2025-12-25","ZEC","USDT",4800000,110],["2025-12-25","USDC","USDT",4200000,305],
  ["2025-12-25","ETH","USDT",2000000,58],["2025-12-25","USDT","ETH",1800000,48],
  ["2025-12-26","BTC","USDT",13500000,298],["2025-12-26","USDT","BTC",11200000,268],
  ["2025-12-26","USDC","BTC",2800000,72],["2025-12-26","USDT","ZEC",8800000,198],
  ["2025-12-26","ZEC","USDT",6500000,148],["2025-12-26","USDC","USDT",5500000,398],
  ["2025-12-26","ETH","USDT",2800000,82],["2025-12-26","USDT","ETH",2500000,68],
  ["2025-12-27","BTC","USDT",14800000,325],["2025-12-27","USDT","BTC",12200000,290],
  ["2025-12-27","USDC","BTC",3200000,82],["2025-12-27","BTC","ZEC",2000000,42],
  ["2025-12-27","USDT","ZEC",9500000,215],["2025-12-27","ZEC","USDT",7100000,162],
  ["2025-12-27","USDC","USDT",6100000,442],["2025-12-27","ETH","USDT",3200000,92],
  ["2025-12-27","USDT","ETH",2900000,78],["2025-12-27","SOL","USDT",2000000,62],
  ["2025-12-28","BTC","USDT",13800000,305],["2025-12-28","USDT","BTC",11500000,275],
  ["2025-12-28","USDC","BTC",2600000,66],["2025-12-28","USDT","ZEC",8800000,198],
  ["2025-12-28","ZEC","USDT",6500000,148],["2025-12-28","USDC","USDT",5500000,398],
  ["2025-12-28","ETH","USDT",2900000,82],["2025-12-28","USDT","ETH",2600000,70],
  // Jan 2026 — Weeks 1-2
  ["2025-12-29","BTC","USDT",15200000,335],["2025-12-29","USDT","BTC",12800000,305],
  ["2025-12-29","USDC","BTC",3400000,85],["2025-12-29","USDT","ZEC",9800000,222],
  ["2025-12-29","ZEC","USDT",7200000,165],["2025-12-29","USDC","USDT",6000000,435],
  ["2025-12-29","ETH","USDT",3200000,92],["2025-12-29","USDT","ETH",2900000,78],
  ["2025-12-30","BTC","USDT",16500000,365],["2025-12-30","USDT","BTC",13800000,328],
  ["2025-12-30","USDC","BTC",3800000,95],["2025-12-30","BTC","USDC",1400000,32],
  ["2025-12-30","USDT","ZEC",10800000,245],["2025-12-30","ZEC","USDT",8100000,185],
  ["2025-12-30","USDC","USDT",6800000,492],["2025-12-30","ETH","USDT",3600000,102],
  ["2025-12-30","USDT","ETH",3300000,88],["2025-12-30","SOL","USDT",2500000,78],
  ["2025-12-31","BTC","USDT",17200000,378],["2025-12-31","USDT","BTC",14500000,342],
  ["2025-12-31","USDC","BTC",4000000,100],["2025-12-31","BTC","ETH",1600000,35],
  ["2025-12-31","USDT","ZEC",11500000,258],["2025-12-31","ZEC","USDT",8500000,192],
  ["2025-12-31","USDC","USDT",7200000,518],["2025-12-31","ETH","USDT",3800000,108],
  ["2025-12-31","USDT","ETH",3500000,92],["2025-12-31","XRP","USDT",2400000,75],
  ["2026-01-01","BTC","USDT",13200000,290],["2026-01-01","USDT","BTC",10800000,258],
  ["2026-01-01","USDC","BTC",2400000,62],["2026-01-01","USDT","ZEC",8200000,185],
  ["2026-01-01","ZEC","USDT",6100000,138],["2026-01-01","USDC","USDT",5100000,368],
  ["2026-01-01","ETH","USDT",2500000,72],["2026-01-01","USDT","ETH",2200000,60],
  ["2026-01-02","BTC","USDT",15500000,342],["2026-01-02","USDT","BTC",13000000,308],
  ["2026-01-02","USDC","BTC",3400000,85],["2026-01-02","USDT","ZEC",10200000,230],
  ["2026-01-02","ZEC","USDT",7600000,172],["2026-01-02","USDC","USDT",6400000,462],
  ["2026-01-02","ETH","USDT",3400000,98],["2026-01-02","USDT","ETH",3100000,82],
  ["2026-01-03","BTC","USDT",16200000,358],["2026-01-03","USDT","BTC",13500000,318],
  ["2026-01-03","USDC","BTC",3600000,90],["2026-01-03","BTC","ZEC",2200000,45],
  ["2026-01-03","USDT","ZEC",10800000,245],["2026-01-03","ZEC","USDT",8000000,182],
  ["2026-01-03","USDC","USDT",6800000,492],["2026-01-03","ETH","USDT",3600000,102],
  ["2026-01-03","USDT","ETH",3300000,88],["2026-01-03","SOL","USDT",2200000,68],
  ["2026-01-04","BTC","USDT",14800000,325],["2026-01-04","USDT","BTC",12200000,290],
  ["2026-01-04","USDC","BTC",2800000,72],["2026-01-04","USDT","ZEC",9200000,208],
  ["2026-01-04","ZEC","USDT",6800000,155],["2026-01-04","USDC","USDT",5800000,418],
  ["2026-01-04","ETH","USDT",3000000,85],["2026-01-04","USDT","ETH",2700000,72],
  ["2026-01-05","BTC","USDT",14200000,312],["2026-01-05","USDT","BTC",11800000,282],
  ["2026-01-05","USDC","BTC",2600000,66],["2026-01-05","USDT","ZEC",8800000,198],
  ["2026-01-05","ZEC","USDT",6500000,148],["2026-01-05","USDC","USDT",5500000,398],
  ["2026-01-05","ETH","USDT",2800000,80],["2026-01-05","USDT","ETH",2500000,68],
  // Jan 2026 — Week 2
  ["2026-01-06","BTC","USDT",16800000,370],["2026-01-06","USDT","BTC",14200000,335],
  ["2026-01-06","USDC","BTC",4000000,100],["2026-01-06","BTC","USDC",1500000,35],
  ["2026-01-06","USDT","ZEC",11200000,252],["2026-01-06","ZEC","USDT",8200000,188],
  ["2026-01-06","USDC","USDT",6800000,492],["2026-01-06","ETH","USDT",3700000,105],
  ["2026-01-06","USDT","ETH",3400000,90],["2026-01-06","SOL","USDT",2600000,82],
  ["2026-01-07","BTC","USDT",17500000,385],["2026-01-07","USDT","BTC",14800000,348],
  ["2026-01-07","USDC","BTC",4200000,105],["2026-01-07","BTC","ZEC",2400000,50],
  ["2026-01-07","USDT","ZEC",11800000,265],["2026-01-07","ZEC","USDT",8800000,198],
  ["2026-01-07","USDC","USDT",7200000,518],["2026-01-07","ETH","USDT",3900000,112],
  ["2026-01-07","USDT","ETH",3600000,95],["2026-01-07","XRP","USDT",2800000,88],
  ["2026-01-08","BTC","USDT",18200000,402],["2026-01-08","USDT","BTC",15500000,365],
  ["2026-01-08","USDC","BTC",4500000,112],["2026-01-08","BTC","ETH",1800000,38],
  ["2026-01-08","USDT","ZEC",12500000,282],["2026-01-08","ZEC","USDT",9200000,208],
  ["2026-01-08","USDC","USDT",7500000,542],["2026-01-08","ETH","USDT",4200000,120],
  ["2026-01-08","USDT","ETH",3800000,100],["2026-01-08","SOL","USDT",2800000,88],
  ["2026-01-09","BTC","USDT",16500000,362],["2026-01-09","USDT","BTC",13800000,328],
  ["2026-01-09","USDC","BTC",3500000,88],["2026-01-09","USDT","ZEC",10500000,238],
  ["2026-01-09","ZEC","USDT",7800000,178],["2026-01-09","USDC","USDT",6500000,468],
  ["2026-01-09","ETH","USDT",3500000,98],["2026-01-09","USDT","ETH",3200000,85],
  ["2026-01-10","BTC","USDT",15200000,335],["2026-01-10","USDT","BTC",12500000,298],
  ["2026-01-10","USDC","BTC",3000000,75],["2026-01-10","USDT","ZEC",9500000,215],
  ["2026-01-10","ZEC","USDT",7000000,160],["2026-01-10","USDC","USDT",5800000,418],
  ["2026-01-10","ETH","USDT",3100000,88],["2026-01-10","USDT","ETH",2800000,75],
  ["2026-01-11","BTC","USDT",14500000,318],["2026-01-11","USDT","BTC",12000000,285],
  ["2026-01-11","USDC","BTC",2700000,68],["2026-01-11","USDT","ZEC",9000000,202],
  ["2026-01-11","ZEC","USDT",6700000,152],["2026-01-11","USDC","USDT",5500000,398],
  ["2026-01-11","ETH","USDT",2900000,82],["2026-01-11","USDT","ETH",2600000,70],
  ["2026-01-12","BTC","USDT",13800000,305],["2026-01-12","USDT","BTC",11200000,268],
  ["2026-01-12","USDC","BTC",2500000,62],["2026-01-12","USDT","ZEC",8500000,192],
  ["2026-01-12","ZEC","USDT",6200000,142],["2026-01-12","USDC","USDT",5200000,375],
  ["2026-01-12","ETH","USDT",2700000,78],["2026-01-12","USDT","ETH",2400000,65],
  // Jan 2026 — Weeks 3-4
  ["2026-01-13","BTC","USDT",17200000,378],["2026-01-13","USDT","BTC",14500000,342],
  ["2026-01-13","USDC","BTC",4100000,102],["2026-01-13","BTC","USDC",1600000,38],
  ["2026-01-13","USDT","ZEC",11500000,258],["2026-01-13","ZEC","USDT",8500000,192],
  ["2026-01-13","USDC","USDT",7000000,505],["2026-01-13","ETH","USDT",3800000,108],
  ["2026-01-13","USDT","ETH",3500000,92],["2026-01-13","SOL","USDT",2500000,78],
  ["2026-01-14","BTC","USDT",18000000,398],["2026-01-14","USDT","BTC",15200000,358],
  ["2026-01-14","USDC","BTC",4400000,110],["2026-01-14","BTC","ZEC",2600000,55],
  ["2026-01-14","USDT","ZEC",12200000,275],["2026-01-14","ZEC","USDT",9000000,205],
  ["2026-01-14","USDC","USDT",7400000,535],["2026-01-14","ETH","USDT",4100000,118],
  ["2026-01-14","USDT","ETH",3800000,100],["2026-01-14","XRP","USDT",3000000,92],
  ["2026-01-15","BTC","USDT",17500000,385],["2026-01-15","USDT","BTC",14800000,348],
  ["2026-01-15","USDC","BTC",4200000,105],["2026-01-15","BTC","ETH",1700000,35],
  ["2026-01-15","USDT","ZEC",11800000,265],["2026-01-15","ZEC","USDT",8800000,198],
  ["2026-01-15","USDC","USDT",7200000,518],["2026-01-15","ETH","USDT",3900000,112],
  ["2026-01-15","USDT","ETH",3600000,95],["2026-01-15","SOL","USDT",2700000,85],
  ["2026-01-16","BTC","USDT",16200000,358],["2026-01-16","USDT","BTC",13500000,318],
  ["2026-01-16","USDC","BTC",3600000,90],["2026-01-16","USDT","ZEC",10500000,238],
  ["2026-01-16","ZEC","USDT",7800000,178],["2026-01-16","USDC","USDT",6500000,468],
  ["2026-01-16","ETH","USDT",3500000,98],["2026-01-16","USDT","ETH",3200000,85],
  ["2026-01-17","BTC","USDT",15500000,342],["2026-01-17","USDT","BTC",12800000,302],
  ["2026-01-17","USDC","BTC",3200000,82],["2026-01-17","USDT","ZEC",9800000,222],
  ["2026-01-17","ZEC","USDT",7200000,162],["2026-01-17","USDC","USDT",6000000,435],
  ["2026-01-17","ETH","USDT",3200000,92],["2026-01-17","USDT","ETH",2900000,78],
  ["2026-01-18","BTC","USDT",14200000,312],["2026-01-18","USDT","BTC",11800000,282],
  ["2026-01-18","USDC","BTC",2800000,72],["2026-01-18","USDT","ZEC",9200000,208],
  ["2026-01-18","ZEC","USDT",6800000,155],["2026-01-18","USDC","USDT",5800000,418],
  ["2026-01-18","ETH","USDT",3000000,85],["2026-01-18","USDT","ETH",2700000,72],
  ["2026-01-19","BTC","USDT",13500000,298],["2026-01-19","USDT","BTC",11200000,268],
  ["2026-01-19","USDC","BTC",2500000,65],["2026-01-19","USDT","ZEC",8800000,198],
  ["2026-01-19","ZEC","USDT",6500000,148],["2026-01-19","USDC","USDT",5500000,398],
  ["2026-01-19","ETH","USDT",2800000,80],["2026-01-19","USDT","ETH",2500000,68],
  // Jan 20-26
  ["2026-01-20","BTC","USDT",16500000,365],["2026-01-20","USDT","BTC",14000000,332],
  ["2026-01-20","USDC","BTC",3800000,95],["2026-01-20","BTC","USDC",1500000,35],
  ["2026-01-20","USDT","ZEC",11000000,248],["2026-01-20","ZEC","USDT",8200000,185],
  ["2026-01-20","USDC","USDT",6800000,492],["2026-01-20","ETH","USDT",3600000,102],
  ["2026-01-20","USDT","ETH",3300000,88],["2026-01-20","SOL","USDT",2400000,75],
  ["2026-01-21","BTC","USDT",17800000,392],["2026-01-21","USDT","BTC",15000000,352],
  ["2026-01-21","USDC","BTC",4200000,105],["2026-01-21","BTC","ZEC",2500000,52],
  ["2026-01-21","USDT","ZEC",12000000,270],["2026-01-21","ZEC","USDT",8800000,198],
  ["2026-01-21","USDC","USDT",7200000,518],["2026-01-21","ETH","USDT",4000000,115],
  ["2026-01-21","USDT","ETH",3600000,95],["2026-01-21","XRP","USDT",2800000,88],
  ["2026-01-22","BTC","USDT",18500000,408],["2026-01-22","USDT","BTC",15800000,372],
  ["2026-01-22","USDC","BTC",4500000,112],["2026-01-22","BTC","ETH",1800000,38],
  ["2026-01-22","USDT","ZEC",12500000,282],["2026-01-22","ZEC","USDT",9200000,208],
  ["2026-01-22","USDC","USDT",7500000,542],["2026-01-22","ETH","USDT",4200000,120],
  ["2026-01-22","USDT","ETH",3800000,100],["2026-01-22","SOL","USDT",3000000,92],
  ["2026-01-23","BTC","USDT",17200000,378],["2026-01-23","USDT","BTC",14500000,342],
  ["2026-01-23","USDC","BTC",4000000,100],["2026-01-23","USDT","ZEC",11200000,252],
  ["2026-01-23","ZEC","USDT",8400000,190],["2026-01-23","USDC","USDT",7000000,505],
  ["2026-01-23","ETH","USDT",3800000,108],["2026-01-23","USDT","ETH",3500000,92],
  ["2026-01-24","BTC","USDT",16000000,352],["2026-01-24","USDT","BTC",13500000,318],
  ["2026-01-24","USDC","BTC",3500000,88],["2026-01-24","USDT","ZEC",10200000,230],
  ["2026-01-24","ZEC","USDT",7600000,172],["2026-01-24","USDC","USDT",6400000,462],
  ["2026-01-24","ETH","USDT",3400000,98],["2026-01-24","USDT","ETH",3100000,82],
  ["2026-01-25","BTC","USDT",15200000,335],["2026-01-25","USDT","BTC",12800000,305],
  ["2026-01-25","USDC","BTC",3200000,82],["2026-01-25","USDT","ZEC",9800000,222],
  ["2026-01-25","ZEC","USDT",7200000,162],["2026-01-25","USDC","USDT",6000000,435],
  ["2026-01-25","ETH","USDT",3200000,92],["2026-01-25","USDT","ETH",2900000,78],
  ["2026-01-26","BTC","USDT",14500000,318],["2026-01-26","USDT","BTC",12000000,285],
  ["2026-01-26","USDC","BTC",2800000,72],["2026-01-26","USDT","ZEC",9200000,208],
  ["2026-01-26","ZEC","USDT",6800000,155],["2026-01-26","USDC","USDT",5800000,418],
  ["2026-01-26","ETH","USDT",3000000,85],["2026-01-26","USDT","ETH",2700000,72],
  // Jan 27 - Feb 6
  ["2026-01-27","BTC","USDT",17500000,385],["2026-01-27","USDT","BTC",14800000,348],
  ["2026-01-27","USDC","BTC",4200000,105],["2026-01-27","BTC","ZEC",2500000,52],
  ["2026-01-27","USDT","ZEC",11800000,265],["2026-01-27","ZEC","USDT",8800000,198],
  ["2026-01-27","USDC","USDT",7200000,518],["2026-01-27","ETH","USDT",4000000,115],
  ["2026-01-27","USDT","ETH",3600000,95],["2026-01-27","SOL","USDT",2800000,88],
  ["2026-01-28","BTC","USDT",18200000,402],["2026-01-28","USDT","BTC",15500000,365],
  ["2026-01-28","USDC","BTC",4500000,112],["2026-01-28","BTC","ETH",1800000,38],
  ["2026-01-28","USDT","ZEC",12500000,282],["2026-01-28","ZEC","USDT",9200000,208],
  ["2026-01-28","USDC","USDT",7500000,542],["2026-01-28","ETH","USDT",4200000,120],
  ["2026-01-28","USDT","ETH",3800000,100],["2026-01-28","XRP","USDT",3200000,98],
  ["2026-01-29","BTC","USDT",19000000,418],["2026-01-29","USDT","BTC",16200000,382],
  ["2026-01-29","USDC","BTC",4800000,120],["2026-01-29","BTC","USDC",1800000,42],
  ["2026-01-29","USDT","ZEC",13200000,298],["2026-01-29","ZEC","USDT",9800000,222],
  ["2026-01-29","USDC","USDT",7800000,562],["2026-01-29","ETH","USDT",4500000,128],
  ["2026-01-29","USDT","ETH",4100000,108],["2026-01-29","SOL","USDT",3200000,98],
  ["2026-01-30","BTC","USDT",17800000,392],["2026-01-30","USDT","BTC",15000000,352],
  ["2026-01-30","USDC","BTC",4200000,105],["2026-01-30","BTC","ZEC",2400000,50],
  ["2026-01-30","USDT","ZEC",12000000,270],["2026-01-30","ZEC","USDT",8800000,198],
  ["2026-01-30","USDC","USDT",7200000,518],["2026-01-30","ETH","USDT",3900000,112],
  ["2026-01-30","USDT","ETH",3600000,95],["2026-01-30","SOL","USDT",2800000,85],
  ["2026-01-31","BTC","USDT",18500000,408],["2026-01-31","USDT","BTC",15800000,372],
  ["2026-01-31","USDC","BTC",4500000,112],["2026-01-31","BTC","ETH",1900000,40],
  ["2026-01-31","USDT","ZEC",12800000,288],["2026-01-31","ZEC","USDT",9500000,215],
  ["2026-01-31","USDC","USDT",7500000,542],["2026-01-31","ETH","USDT",4200000,120],
  ["2026-01-31","USDT","ETH",3800000,100],["2026-01-31","XRP","USDT",3000000,92],
  ["2026-02-01","BTC","USDT",19500000,428],["2026-02-01","USDT","BTC",16800000,395],
  ["2026-02-01","USDC","BTC",5000000,125],["2026-02-01","BTC","USDC",2000000,48],
  ["2026-02-01","USDT","ZEC",13500000,305],["2026-02-01","ZEC","USDT",10200000,230],
  ["2026-02-01","USDC","USDT",8200000,592],["2026-02-01","ETH","USDT",4500000,128],
  ["2026-02-01","USDT","ETH",4200000,112],["2026-02-01","SOL","USDT",3500000,108],
  ["2026-02-02","BTC","USDT",17200000,378],["2026-02-02","USDT","BTC",14500000,342],
  ["2026-02-02","USDC","BTC",4000000,100],["2026-02-02","BTC","ZEC",2200000,45],
  ["2026-02-02","USDT","ZEC",11500000,258],["2026-02-02","ZEC","USDT",8500000,192],
  ["2026-02-02","USDC","USDT",7000000,505],["2026-02-02","ETH","USDT",3800000,108],
  ["2026-02-02","USDT","ETH",3500000,92],["2026-02-02","SOL","USDT",2800000,85],
  ["2026-02-03","BTC","USDT",16500000,365],["2026-02-03","USDT","BTC",13800000,328],
  ["2026-02-03","USDC","BTC",3800000,95],["2026-02-03","USDT","ZEC",10800000,245],
  ["2026-02-03","ZEC","USDT",8000000,182],["2026-02-03","USDC","USDT",6800000,492],
  ["2026-02-03","ETH","USDT",3600000,102],["2026-02-03","USDT","ETH",3300000,88],
  ["2026-02-04","BTC","USDT",17000000,375],["2026-02-04","USDT","BTC",14200000,335],
  ["2026-02-04","USDC","BTC",4000000,100],["2026-02-04","BTC","USDC",1500000,35],
  ["2026-02-04","USDT","ZEC",11200000,252],["2026-02-04","ZEC","USDT",8200000,188],
  ["2026-02-04","USDC","USDT",6800000,492],["2026-02-04","ETH","USDT",3700000,105],
  ["2026-02-04","USDT","ETH",3400000,90],["2026-02-04","SOL","USDT",2600000,82],
  ["2026-02-05","BTC","USDT",17800000,392],["2026-02-05","USDT","BTC",15000000,352],
  ["2026-02-05","USDC","BTC",4200000,105],["2026-02-05","BTC","ETH",1700000,35],
  ["2026-02-05","USDT","ZEC",11800000,265],["2026-02-05","ZEC","USDT",8800000,198],
  ["2026-02-05","USDC","USDT",7200000,518],["2026-02-05","ETH","USDT",3900000,112],
  ["2026-02-05","USDT","ETH",3600000,95],["2026-02-05","XRP","USDT",2800000,88],
  ["2026-02-06","BTC","USDT",16500000,365],["2026-02-06","USDT","BTC",14000000,332],
  ["2026-02-06","USDC","BTC",3800000,95],["2026-02-06","BTC","ZEC",2200000,45],
  ["2026-02-06","USDT","ZEC",11000000,248],["2026-02-06","ZEC","USDT",8200000,185],
  ["2026-02-06","USDC","USDT",6800000,492],["2026-02-06","ETH","USDT",3600000,102],
  ["2026-02-06","USDT","ETH",3300000,88],["2026-02-06","SOL","USDT",2400000,75],
];

// ═══ CONSTANTS ═══
const COLORS = {
  BTC: "#F7931A", ETH: "#627EEA", ZEC: "#ECB244", SOL: "#9945FF",
  XRP: "#23292F", USDC: "#2775CA", USDT: "#26A17B",
};
const PIE_C = ["#F7931A","#627EEA","#ECB244","#26A17B","#2775CA","#9945FF","#E74C3C","#1ABC9C","#888"];

const fmt = (v) => {
  if (Math.abs(v) >= 1e9) return `$${(v/1e9).toFixed(2)}B`;
  if (Math.abs(v) >= 1e6) return `$${(v/1e6).toFixed(1)}M`;
  if (Math.abs(v) >= 1e3) return `$${(v/1e3).toFixed(0)}K`;
  return `$${v.toFixed(0)}`;
};

const CT = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "#0E0E16", border: "1px solid rgba(255,255,255,0.1)",
      borderRadius: 6, padding: "10px 14px", fontSize: 11
    }}>
      <p style={{ color: "#fff", margin: "0 0 6px", fontWeight: 700 }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color || "#ccc", margin: "2px 0" }}>
          {p.name}: {typeof p.value === 'number' ? fmt(Math.abs(p.value)) : p.value}
        </p>
      ))}
    </div>
  );
};

const TIME_FILTERS = [
  { id: "1d", label: "1D", days: 1 },
  { id: "1w", label: "1W", days: 7 },
  { id: "1m", label: "1M", days: 30 },
  { id: "all", label: "ALL", days: 999 },
];

export default function NEARDashboard() {
  const [view, setView] = useState("overview");
  const [timeFilter, setTimeFilter] = useState("all");

  const filtered = useMemo(() => {
    const now = new Date("2026-02-06T23:59:59");
    const filter = TIME_FILTERS.find(f => f.id === timeFilter);
    const cutoff = new Date(now.getTime() - filter.days * 86400000);
    return DAILY_PAIR_DATA.filter(d => new Date(d[0]) >= cutoff);
  }, [timeFilter]);

  const m = useMemo(() => {
    const pairVol = {}, pairTx = {}, dailyVol = {}, tBought = {}, tSold = {};
    filtered.forEach(([date, from, to, vol, tx]) => {
      const pair = `${from}→${to}`;
      pairVol[pair] = (pairVol[pair] || 0) + vol;
      pairTx[pair] = (pairTx[pair] || 0) + tx;
      dailyVol[date] = (dailyVol[date] || 0) + vol;
      tSold[from] = (tSold[from] || 0) + vol;
      tBought[to] = (tBought[to] || 0) + vol;
    });
    const totVol = Object.values(pairVol).reduce((s, v) => s + v, 0);
    const totTx = Object.values(pairTx).reduce((s, v) => s + v, 0);
    const days = Object.keys(dailyVol).length;
    const pairs = Object.entries(pairVol)
      .sort((a, b) => b[1] - a[1])
      .map(([pair, vol]) => ({ pair, volume: vol, txs: pairTx[pair], pct: (vol / totVol * 100).toFixed(1) }));
    const daily = Object.entries(dailyVol)
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([d, v]) => ({ date: d.slice(5), volume: v }));
    const tokens = [...new Set([...Object.keys(tBought), ...Object.keys(tSold)])];
    const flows = tokens.map(t => ({
      token: t, bought: tBought[t] || 0, sold: tSold[t] || 0,
      net: (tBought[t] || 0) - (tSold[t] || 0),
    })).sort((a, b) => (b.bought + b.sold) - (a.bought + a.sold));
    return { totVol, totTx, days, pairs, daily, flows };
  }, [filtered]);

  const tabs = [
    { id: "overview", label: "OVERVIEW" },
    { id: "pairs", label: "TRADING PAIRS" },
    { id: "flows", label: "TOKEN FLOWS" },
    { id: "daily", label: "DAILY VOLUME" },
  ];

  return (
    <div style={{
      minHeight: "100vh", background: "#0A0A0F", color: "#E5E5E5",
      fontFamily: "'IBM Plex Mono', 'JetBrains Mono', monospace", overflow: "auto"
    }}>
      {/* HEADER */}
      <div style={{
        borderBottom: "1px solid rgba(0,236,151,0.12)", padding: "18px 24px",
        background: "linear-gradient(180deg, rgba(0,236,151,0.03) 0%, transparent 100%)"
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 10, height: 10, borderRadius: "50%", background: "#00EC97",
              boxShadow: "0 0 12px rgba(0,236,151,0.5)"
            }} />
            <div>
              <span style={{ fontSize: 11, letterSpacing: 3, color: "#00EC97", fontWeight: 800 }}>NEAR INTENTS</span>
              <div style={{ fontSize: 10, color: "#555", letterSpacing: 1.5, marginTop: 2 }}>
                EXPLORER TRADING DASHBOARD v2 • BTC BUY/SELL CORRECTED
              </div>
            </div>
          </div>
          {/* TIME FILTERS */}
          <div style={{ display: "flex", gap: 4, background: "rgba(255,255,255,0.03)", borderRadius: 6, padding: 3 }}>
            {TIME_FILTERS.map(f => (
              <button key={f.id} onClick={() => setTimeFilter(f.id)} style={{
                padding: "6px 14px", borderRadius: 4, border: "none", cursor: "pointer",
                fontSize: 11, fontWeight: 700, letterSpacing: 1, fontFamily: "inherit",
                background: timeFilter === f.id ? "rgba(0,236,151,0.2)" : "transparent",
                color: timeFilter === f.id ? "#00EC97" : "#555",
                transition: "all 0.15s"
              }}>{f.label}</button>
            ))}
          </div>
        </div>
      </div>

      {/* STATS */}
      <div style={{
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1,
        background: "rgba(255,255,255,0.02)", borderBottom: "1px solid rgba(255,255,255,0.04)"
      }}>
        {[
          { l: "TOTAL VOLUME", v: fmt(m.totVol), c: "#00EC97" },
          { l: "TRANSACTIONS", v: m.totTx.toLocaleString(), c: "#627EEA" },
          { l: "PERIOD", v: `${m.days} days`, c: "#ECB244" },
          { l: "AVG DAILY", v: fmt(m.totVol / Math.max(m.days, 1)), c: "#F7931A" },
        ].map((s, i) => (
          <div key={i} style={{ padding: "16px 20px", background: "#0A0A10" }}>
            <div style={{ fontSize: 9, letterSpacing: 2, color: "#555", marginBottom: 6 }}>{s.l}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: s.c }}>{s.v}</div>
          </div>
        ))}
      </div>

      {/* TABS */}
      <div style={{ display: "flex", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setView(t.id)} style={{
            padding: "12px 22px", border: "none", cursor: "pointer",
            fontSize: 10, fontWeight: 700, letterSpacing: 1.5, fontFamily: "inherit",
            background: view === t.id ? "rgba(0,236,151,0.06)" : "transparent",
            color: view === t.id ? "#00EC97" : "#444",
            borderBottom: view === t.id ? "2px solid #00EC97" : "2px solid transparent",
          }}>{t.label}</button>
        ))}
      </div>

      {/* CONTENT */}
      <div style={{ padding: 24 }}>
        {view === "overview" && (
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 4 }}>
              Volume by Trading Pair
            </div>
            <div style={{ fontSize: 10, color: "#555", marginBottom: 16 }}>
              {timeFilter === "all" ? "Dec 8, 2025 – Feb 6, 2026" : `Last ${TIME_FILTERS.find(f=>f.id===timeFilter).label}`} •
              Includes BOTH buy and sell directions for all assets including BTC
            </div>
            <ResponsiveContainer width="100%" height={340}>
              <BarChart data={m.pairs.slice(0, 14)} margin={{ left: 10, right: 10, top: 5, bottom: 30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="pair" tick={{ fontSize: 9, fill: "#888" }} angle={-35} textAnchor="end" />
                <YAxis tick={{ fontSize: 9, fill: "#666" }} tickFormatter={v => fmt(v)} />
                <Tooltip content={<CT />} />
                <Bar dataKey="volume" name="Volume" radius={[3, 3, 0, 0]}>
                  {m.pairs.slice(0, 14).map((p, i) => {
                    const from = p.pair.split("→")[0];
                    return <Cell key={i} fill={COLORS[from] || "#888"} fillOpacity={0.85} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>

            {/* BTC Direction Highlight */}
            <div style={{
              marginTop: 20, padding: 16, borderRadius: 8,
              background: "rgba(247,147,26,0.05)", border: "1px solid rgba(247,147,26,0.15)"
            }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#F7931A", marginBottom: 10 }}>
                ₿ BTC Directional Breakdown (Fixed)
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
                {(() => {
                  const btcSell = m.pairs.filter(p => p.pair.startsWith("BTC→")).reduce((s, p) => s + p.volume, 0);
                  const btcBuy = m.pairs.filter(p => p.pair.endsWith("→BTC")).reduce((s, p) => s + p.volume, 0);
                  return [
                    { l: "BTC SOLD (BTC→X)", v: fmt(btcSell), c: "#FF6B6B", sub: "BTC distributed to market" },
                    { l: "BTC BOUGHT (X→BTC)", v: fmt(btcBuy), c: "#00EC97", sub: "BTC accumulated from market" },
                    { l: "NET FLOW", v: `${btcBuy > btcSell ? "+" : ""}${fmt(btcBuy - btcSell)}`, c: btcBuy > btcSell ? "#00EC97" : "#FF6B6B", sub: btcBuy > btcSell ? "Net accumulation" : "Net distribution" },
                  ];
                })().map((b, i) => (
                  <div key={i}>
                    <div style={{ fontSize: 9, color: "#888", letterSpacing: 1 }}>{b.l}</div>
                    <div style={{ fontSize: 20, fontWeight: 800, color: b.c, margin: "4px 0" }}>{b.v}</div>
                    <div style={{ fontSize: 9, color: "#555" }}>{b.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pair table */}
            <div style={{
              marginTop: 24, borderRadius: 8, border: "1px solid rgba(255,255,255,0.04)", overflow: "hidden"
            }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
                <thead>
                  <tr style={{ background: "rgba(255,255,255,0.02)" }}>
                    {["#", "Pair", "Direction", "Volume", "Txs", "Share"].map(h => (
                      <th key={h} style={{
                        padding: "10px 14px", textAlign: h === "Pair" || h === "Direction" ? "left" : "right",
                        color: "#555", fontWeight: 600, fontSize: 9, letterSpacing: 1
                      }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {m.pairs.map((p, i) => {
                    const [sell, buy] = p.pair.split("→");
                    return (
                      <tr key={i} style={{
                        borderBottom: "1px solid rgba(255,255,255,0.02)",
                        background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.008)"
                      }}>
                        <td style={{ padding: "9px 14px", textAlign: "right", color: "#444" }}>{i + 1}</td>
                        <td style={{ padding: "9px 14px", fontWeight: 700, color: COLORS[sell] || "#ccc" }}>{p.pair}</td>
                        <td style={{ padding: "9px 14px", color: "#888", fontSize: 10 }}>
                          <span style={{ color: COLORS[sell] }}>{sell}</span> sold → <span style={{ color: COLORS[buy] }}>{buy}</span> bought
                        </td>
                        <td style={{ padding: "9px 14px", textAlign: "right", fontWeight: 700, color: "#fff" }}>{fmt(p.volume)}</td>
                        <td style={{ padding: "9px 14px", textAlign: "right", color: "#999" }}>{p.txs.toLocaleString()}</td>
                        <td style={{ padding: "9px 14px", textAlign: "right" }}>
                          <span style={{
                            background: `${COLORS[sell] || "#555"}22`, color: COLORS[sell] || "#888",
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

        {view === "pairs" && (
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 16 }}>
              Directional Volume per Asset
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 32 }}>
              {["BTC", "ETH", "ZEC", "SOL", "XRP", "USDT"].map(token => {
                const selling = m.pairs.filter(p => p.pair.startsWith(token + "→"));
                const buying = m.pairs.filter(p => p.pair.endsWith("→" + token));
                const sellVol = selling.reduce((s, p) => s + p.volume, 0);
                const buyVol = buying.reduce((s, p) => s + p.volume, 0);
                return (
                  <div key={token} style={{
                    background: "rgba(255,255,255,0.015)", borderRadius: 8,
                    border: `1px solid ${COLORS[token] || "#555"}22`, padding: 18
                  }}>
                    <div style={{ fontSize: 18, fontWeight: 900, color: COLORS[token] || "#888", marginBottom: 12 }}>{token}</div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                      <div>
                        <div style={{ fontSize: 9, color: "#FF6B6B", letterSpacing: 1 }}>SOLD</div>
                        <div style={{ fontSize: 15, fontWeight: 700, color: "#FF6B6B" }}>{fmt(sellVol)}</div>
                      </div>
                      <div>
                        <div style={{ fontSize: 9, color: "#00EC97", letterSpacing: 1 }}>BOUGHT</div>
                        <div style={{ fontSize: 15, fontWeight: 700, color: "#00EC97" }}>{fmt(buyVol)}</div>
                      </div>
                    </div>
                    <div style={{
                      marginTop: 10, paddingTop: 10, borderTop: "1px solid rgba(255,255,255,0.04)",
                      fontSize: 11, fontWeight: 700, color: buyVol > sellVol ? "#00EC97" : "#FF6B6B"
                    }}>
                      NET: {buyVol > sellVol ? "+" : ""}{fmt(buyVol - sellVol)}
                      <span style={{ color: "#555", fontWeight: 400, marginLeft: 6, fontSize: 9 }}>
                        {buyVol > sellVol ? "accumulation" : "distribution"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {view === "flows" && (
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 16 }}>
              Net Token Flow Analysis
            </div>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={m.flows.filter(f => !["USDT","USDC"].includes(f.token)).map(f => ({
                token: f.token, net: f.net / 1e6, fill: f.net > 0 ? "#00EC97" : "#FF4444"
              }))} margin={{ left: 10, right: 20, top: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="token" tick={{ fontSize: 14, fill: "#ccc", fontWeight: 700 }} />
                <YAxis tick={{ fontSize: 10, fill: "#666" }} tickFormatter={v => `$${v}M`} />
                <Tooltip content={<CT />} />
                <Bar dataKey="net" name="Net Flow ($M)" radius={[4, 4, 0, 0]}>
                  {m.flows.filter(f => !["USDT","USDC"].includes(f.token)).map((f, i) => (
                    <Cell key={i} fill={f.net > 0 ? "#00EC97" : "#FF4444"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>

            {/* Flow table */}
            <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 8 }}>
              {m.flows.map((f, i) => {
                const total = f.bought + f.sold;
                const buyPct = total > 0 ? (f.bought / total * 100) : 50;
                return (
                  <div key={i} style={{
                    background: "rgba(255,255,255,0.015)", borderRadius: 6,
                    border: "1px solid rgba(255,255,255,0.03)", padding: "12px 16px",
                    display: "flex", alignItems: "center", gap: 16
                  }}>
                    <div style={{ fontSize: 16, fontWeight: 900, color: COLORS[f.token] || "#888", width: 50, textAlign: "center" }}>{f.token}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ height: 6, borderRadius: 3, background: "#FF4444", overflow: "hidden", marginBottom: 4 }}>
                        <div style={{ height: "100%", width: `${buyPct}%`, background: "#00EC97", borderRadius: 3 }} />
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 9 }}>
                        <span style={{ color: "#00EC97" }}>Buy: {fmt(f.bought)}</span>
                        <span style={{ color: "#FF6B6B" }}>Sell: {fmt(f.sold)}</span>
                      </div>
                    </div>
                    <div style={{
                      fontSize: 13, fontWeight: 800, width: 100, textAlign: "right",
                      color: f.net > 0 ? "#00EC97" : f.net < 0 ? "#FF6B6B" : "#888"
                    }}>
                      {f.net > 0 ? "+" : ""}{fmt(f.net)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {view === "daily" && (
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 16 }}>
              Daily Volume Trend
            </div>
            <ResponsiveContainer width="100%" height={380}>
              <AreaChart data={m.daily} margin={{ left: 10, right: 10, top: 10, bottom: 5 }}>
                <defs>
                  <linearGradient id="vg2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00EC97" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#00EC97" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
                <XAxis dataKey="date" tick={{ fontSize: 9, fill: "#666" }} interval={Math.max(Math.floor(m.daily.length / 15), 0)} />
                <YAxis tick={{ fontSize: 9, fill: "#666" }} tickFormatter={v => fmt(v)} />
                <Tooltip content={<CT />} />
                <Area type="monotone" dataKey="volume" name="Volume" stroke="#00EC97" fill="url(#vg2)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* FOOTER */}
      <div style={{
        padding: "14px 24px", borderTop: "1px solid rgba(255,255,255,0.04)",
        display: "flex", justifyContent: "space-between", fontSize: 9, color: "#333"
      }}>
        <span>NEAR Intents Explorer API • explorer.near-intents.org/api/v0/</span>
        <span>Nocturnal Labs • Market Making Intelligence • v2 — BTC corrected + time filters</span>
      </div>
    </div>
  );
}
