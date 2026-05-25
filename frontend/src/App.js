
// ============================================================
// 🍜 DormFood — Enhanced Version with Image Upload + Luxury UI
// ============================================================

import { useState, useEffect, useRef, useCallback } from "react";
import axios from 'axios';

// ── Design tokens (Warm Luxury — matching reference image) ──
const T = {
  bg:      "#1A1208",
  surface: "#221A0E",
  card:    "#2C2010",
  cardHov: "#352818",
  border:  "#3D2E18",
  borderL: "#4A3820",
  accent:  "#F07A28",
  accentL: "#F59A4A",
  accentD: "#C45A0A",
  accentGlow: "#F07A2844",
  gold:    "#E8C840",
  cream:   "#F5EDD8",
  creamS:  "#C8B898",
  creamM:  "#E0D0B8",
  danger:  "#E84040",
  success: "#3DCC7E",
  info:    "#5AAAF0",
  overlay: "#00000088",
};

const css = String.raw;

const GLOBAL_CSS = css`
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Noto+Sans+Thai:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: ${T.bg};
    color: ${T.cream};
    font-family: 'Noto Sans Thai', sans-serif;
    font-size: 14px;
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: ${T.surface}; }
  ::-webkit-scrollbar-thumb { background: ${T.border}; border-radius: 2px; }

  input, textarea, select {
    font-family: 'Noto Sans Thai', sans-serif;
    font-size: 14px;
    background: ${T.surface};
    border: 1px solid ${T.border};
    color: ${T.cream};
    border-radius: 10px;
    padding: 12px 16px;
    width: 100%;
    outline: none;
    transition: border-color .2s, box-shadow .2s;
  }
  input:focus, textarea:focus, select:focus {
    border-color: ${T.accent};
    box-shadow: 0 0 0 3px ${T.accentGlow};
  }
  input::placeholder, textarea::placeholder { color: ${T.creamS}; opacity: .6; }
  select option { background: ${T.surface}; }
  button { cursor: pointer; font-family: 'Noto Sans Thai', sans-serif; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }
  @keyframes spin { from{transform:rotate(0)} to{transform:rotate(360deg)} }
  @keyframes slideIn { from{transform:translateX(100%);opacity:0} to{transform:translateX(0);opacity:1} }
  @keyframes heartPop { 0%{transform:scale(1)} 50%{transform:scale(1.45)} 100%{transform:scale(1)} }
  @keyframes glow {
    0%,100% { box-shadow: 0 0 12px ${T.accentGlow}; }
    50%     { box-shadow: 0 0 28px ${T.accent}66; }
  }
  @keyframes barGrow {
    from { width: 0; }
    to   { width: var(--w); }
  }

  .fade-up  { animation: fadeUp .35s ease both; }
  .slide-in { animation: slideIn .3s ease both; }

  .btn-primary {
    background: linear-gradient(135deg, ${T.accent} 0%, ${T.accentD} 100%);
    color: #fff;
    border: none;
    border-radius: 12px;
    padding: 13px 24px;
    font-weight: 600;
    font-size: 14px;
    transition: transform .15s, box-shadow .15s, opacity .15s;
    box-shadow: 0 4px 20px ${T.accent}44;
    letter-spacing: .02em;
  }
  .btn-primary:hover  { transform: translateY(-1px); box-shadow: 0 8px 28px ${T.accent}55; }
  .btn-primary:active { transform: translateY(0) scale(.97); }
  .btn-primary:disabled { opacity: .45; pointer-events: none; }

  .btn-ghost {
    background: transparent;
    border: 1px solid ${T.border};
    color: ${T.creamM};
    border-radius: 12px;
    padding: 12px 20px;
    font-size: 13px;
    transition: border-color .2s, color .2s, background .2s;
  }
  .btn-ghost:hover { border-color: ${T.accent}; color: ${T.accent}; background: ${T.accent}18; }

  .btn-danger {
    background: ${T.danger}22;
    border: 1px solid ${T.danger}44;
    color: ${T.danger};
    border-radius: 10px;
    padding: 8px 14px;
    font-size: 12px;
    transition: background .2s;
  }
  .btn-danger:hover { background: ${T.danger}33; }

  .btn-icon {
    background: ${T.card};
    border: 1px solid ${T.border};
    color: ${T.creamS};
    border-radius: 10px;
    padding: 8px 12px;
    font-size: 13px;
    transition: all .2s;
  }
  .btn-icon:hover { border-color: ${T.accent}; color: ${T.accent}; }

  .card {
    background: ${T.card};
    border: 1px solid ${T.border};
    border-radius: 16px;
    transition: border-color .2s, transform .2s, box-shadow .2s;
  }
  .card:hover { border-color: ${T.borderL}; }

  .chip {
    display: inline-block;
    padding: 3px 10px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    background: ${T.accent}28;
    color: ${T.accentL};
    border: 1px solid ${T.accent}44;
    letter-spacing: .03em;
  }

  .toast {
    position: fixed; bottom: 24px; right: 20px; z-index: 9999;
    background: ${T.card};
    border: 1px solid ${T.accent}44;
    border-left: 3px solid ${T.accent};
    border-radius: 14px; padding: 14px 20px;
    display: flex; align-items: center; gap: 10px;
    font-size: 13px; box-shadow: 0 8px 32px #00000077;
    animation: slideIn .3s ease;
    max-width: calc(100vw - 40px);
  }

  /* Mobile nav */
  .bottom-nav {
    position: fixed; bottom: 0; left: 0; right: 0;
    background: ${T.surface}F0;
    backdrop-filter: blur(20px);
    border-top: 1px solid ${T.border};
    display: flex; z-index: 100;
    padding-bottom: env(safe-area-inset-bottom);
  }
  .bottom-nav-item {
    flex: 1; display: flex; flex-direction: column;
    align-items: center; gap: 3px;
    padding: 10px 0; font-size: 10px; color: ${T.creamS};
    background: none; border: none;
    transition: color .2s;
  }
  .bottom-nav-item.active { color: ${T.accent}; }
  .bottom-nav-item .nav-icon { font-size: 21px; line-height: 1; }

  /* Desktop sidebar */
  @media (min-width: 768px) {
    .bottom-nav { display: none; }
    .layout { display: flex; min-height: 100vh; }
    .sidebar {
      width: 245px; flex-shrink: 0;
      background: ${T.surface};
      border-right: 1px solid ${T.border};
      position: sticky; top: 0; height: 100vh;
      overflow-y: auto; padding: 24px 16px;
      display: flex; flex-direction: column; gap: 4px;
    }
    .main-content { flex: 1; overflow: hidden; }
    .mobile-header { display: none !important; }
  }

  @media (max-width: 767px) {
    .sidebar { display: none !important; }
    .main-content { padding-bottom: 72px; }
  }

  .side-item {
    display: flex; align-items: center; gap: 12px;
    padding: 11px 14px; border-radius: 12px;
    font-size: 14px; color: ${T.creamM};
    background: none; border: none; width: 100%;
    text-align: left; cursor: pointer;
    transition: background .15s, color .15s;
  }
  .side-item:hover { background: ${T.card}; color: ${T.cream}; }
  .side-item.active {
    background: linear-gradient(135deg, ${T.accent}22, ${T.accent}10);
    color: ${T.accentL};
    font-weight: 600;
    border: 1px solid ${T.accent}33;
  }
  .side-item .s-icon { font-size: 17px; width: 24px; text-align: center; }

  /* Modal */
  .modal-overlay {
    position: fixed; inset: 0; z-index: 500;
    background: #000000CC;
    backdrop-filter: blur(8px);
    display: flex; align-items: flex-end; justify-content: center;
    padding: 0;
  }
  @media (min-width: 768px) {
    .modal-overlay { align-items: center; padding: 20px; }
    .modal-box { border-radius: 20px !important; max-height: 90vh !important; }
  }
  .modal-box {
    background: ${T.surface};
    border: 1px solid ${T.border};
    border-radius: 20px 20px 0 0;
    padding: 24px 20px;
    width: 100%; max-width: 520px;
    max-height: 92vh;
    overflow-y: auto;
    animation: fadeUp .25s ease;
  }
  .modal-handle {
    width: 40px; height: 4px;
    background: ${T.borderL};
    border-radius: 2px;
    margin: 0 auto 20px;
  }

  .tags-scroll {
    display: flex; gap: 8px; overflow-x: auto;
    padding-bottom: 4px; scrollbar-width: none;
  }
  .tags-scroll::-webkit-scrollbar { display: none; }

  .tag-pill {
    white-space: nowrap; padding: 7px 16px;
    border-radius: 20px; font-size: 13px;
    border: 1px solid ${T.border}; background: ${T.card};
    color: ${T.creamM}; cursor: pointer;
    transition: all .2s; flex-shrink: 0;
  }
  .tag-pill.active {
    background: ${T.accent}; border-color: ${T.accent};
    color: #fff; font-weight: 600;
  }

  /* Menu card */
  .menu-card {
    background: ${T.card};
    border: 1px solid ${T.border};
    border-radius: 16px;
    overflow: hidden;
    cursor: pointer;
    transition: transform .25s, border-color .25s, box-shadow .25s;
  }
  .menu-card:hover {
    transform: translateY(-4px);
    border-color: ${T.accent}66;
    box-shadow: 0 16px 48px #00000066, 0 0 20px ${T.accentGlow};
  }
  .menu-card-img {
    height: 120px;
    overflow: hidden;
    position: relative;
    background: ${T.surface};
  }
  .menu-card-img img {
    width: 100%; height: 100%;
    object-fit: cover;
    transition: transform .4s ease;
  }
  .menu-card:hover .menu-card-img img {
    transform: scale(1.07);
  }
  .menu-card-fallback {
    height: 120px; display: flex; align-items: center;
    justify-content: center; font-size: 52px;
    background: linear-gradient(135deg, ${T.surface}, ${T.card});
  }

  /* Search bar */
  .search-wrap { position: relative; }
  .search-wrap input { padding-left: 42px; }
  .search-icon {
    position: absolute; left: 14px; top: 50%;
    transform: translateY(-50%);
    font-size: 16px; pointer-events: none; opacity: .5;
  }

  /* Stat cards */
  .stat-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
  @media (min-width: 640px) {
    .stat-grid { grid-template-columns: repeat(4, 1fr); }
  }

  .form-label {
    display: block; font-size: 12px;
    font-weight: 600; color: ${T.creamS};
    text-transform: uppercase; letter-spacing: .06em;
    margin-bottom: 6px;
  }

  .liked { animation: heartPop .3s ease; }

  .empty {
    text-align: center; padding: 48px 20px;
    color: ${T.creamS};
  }
  .empty-icon { font-size: 48px; margin-bottom: 12px; }

  .page-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 24px; font-weight: 700;
    color: ${T.cream};
    letter-spacing: .02em;
  }

  .detail-hero {
    height: 240px;
    overflow: hidden;
    border-radius: 20px;
    position: relative;
    background: ${T.card};
  }
  .detail-hero img {
    width: 100%; height: 100%;
    object-fit: cover;
  }
  .detail-hero-fallback {
    height: 240px; display: flex; align-items: center;
    justify-content: center; font-size: 110px;
    background: linear-gradient(160deg, ${T.surface} 0%, ${T.card} 100%);
    border-radius: 20px;
  }
  .detail-hero::after {
    content: '';
    position: absolute; inset: 0;
    background: linear-gradient(to bottom, transparent 55%, ${T.bg}99);
    pointer-events: none;
  }

  .divider { height: 1px; background: ${T.border}; margin: 16px 0; }

  .comment {
    display: flex; gap: 10px;
    padding: 12px;
    background: ${T.bg};
    border-radius: 12px;
    margin-bottom: 8px;
    border: 1px solid ${T.border};
  }

  /* Admin table */
  .data-table { width: 100%; border-collapse: collapse; }
  .data-table th {
    font-size: 11px; text-transform: uppercase;
    letter-spacing: .06em; color: ${T.creamS};
    padding: 10px 14px; text-align: left;
    border-bottom: 1px solid ${T.border};
    font-weight: 600;
  }
  .data-table td {
    padding: 12px 14px; font-size: 13px;
    border-bottom: 1px solid ${T.border}66;
    color: ${T.creamM};
    vertical-align: middle;
  }
  .data-table tr:last-child td { border-bottom: none; }
  .data-table tr:hover td { background: ${T.cardHov}; }

  .num-badge {
    min-width: 20px; height: 20px; border-radius: 10px;
    background: ${T.accent};
    color: #fff; font-size: 11px; font-weight: 700;
    display: inline-flex; align-items: center; justify-content: center;
    padding: 0 5px;
  }

  /* Menu grid */
  .menu-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
  }
  @media (min-width: 540px) {
    .menu-grid { grid-template-columns: repeat(3, 1fr); }
  }
  @media (min-width: 900px) {
    .menu-grid { grid-template-columns: repeat(4, 1fr); }
  }

  /* Image upload zone */
  .upload-zone {
    border: 2px dashed ${T.border};
    border-radius: 14px;
    padding: 24px;
    text-align: center;
    cursor: pointer;
    transition: border-color .2s, background .2s;
    position: relative;
  }
  .upload-zone:hover {
    border-color: ${T.accent};
    background: ${T.accent}0A;
  }
  .upload-zone input[type="file"] {
    position: absolute; inset: 0; opacity: 0;
    cursor: pointer; width: 100%; height: 100%;
    border: none; background: none; padding: 0;
  }

  /* Admin chart bar */
  .bar-chart { display: flex; flex-direction: column; gap: 10px; }
  .bar-row { display: flex; align-items: center; gap: 10px; }
  .bar-label { font-size: 12px; color: ${T.creamS}; width: 100px; flex-shrink: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .bar-track { flex: 1; height: 8px; background: ${T.border}; border-radius: 4px; overflow: hidden; }
  .bar-fill {
    height: 100%; border-radius: 4px;
    background: linear-gradient(90deg, ${T.accent}, ${T.accentL});
    transition: width 1s ease;
  }
  .bar-val { font-size: 12px; color: ${T.accentL}; font-weight: 600; width: 28px; text-align: right; flex-shrink: 0; }

  /* Stat card luxe */
  .stat-luxe {
    background: ${T.card};
    border: 1px solid ${T.border};
    border-radius: 16px;
    padding: 18px 16px;
    position: relative; overflow: hidden;
  }
  .stat-luxe::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, var(--sc), transparent);
  }

  /* Sidebar logo glow */
  .logo-wrap {
    display: flex; align-items: center; gap: 10px;
    padding: 8px 8px 24px;
    border-bottom: 1px solid ${T.border};
    margin-bottom: 8px;
  }
  .logo-icon {
    width: 40px; height: 40px; border-radius: 12px;
    background: linear-gradient(135deg, ${T.accent}, ${T.accentD});
    display: flex; align-items: center; justify-content: center;
    font-size: 20px;
    box-shadow: 0 4px 14px ${T.accent}44;
  }

  /* Trend dot */
  .trend-up   { color: ${T.success}; font-size: 11px; }
  .trend-down { color: ${T.danger};  font-size: 11px; }

  /* Hero banner */
  .hero-banner {
    background: linear-gradient(135deg, ${T.accent}30 0%, ${T.card} 60%, ${T.surface} 100%);
    border: 1px solid ${T.accent}44;
    border-radius: 22px;
    padding: 22px 22px 26px;
    margin-bottom: 22px;
    position: relative;
    overflow: hidden;
  }
  .hero-banner::before {
    content: '';
    position: absolute; right: -20px; top: -20px;
    width: 150px; height: 150px;
    background: radial-gradient(circle, ${T.accent}22 0%, transparent 70%);
    border-radius: 50%;
  }

  /* Activity feed */
  .activity-item {
    display: flex; align-items: flex-start; gap: 12px;
    padding: 10px 0;
    border-bottom: 1px solid ${T.border}55;
  }
  .activity-item:last-child { border-bottom: none; }
  .activity-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: ${T.accent};
    margin-top: 5px; flex-shrink: 0;
    box-shadow: 0 0 8px ${T.accent}88;
  }

  /* Admin sidebar special */
  .admin-badge {
    font-size: 10px; font-weight: 700;
    background: ${T.accent}; color: #fff;
    border-radius: 6px; padding: 2px 7px;
    letter-spacing: .05em;
  }

  /* Profile header */
  .profile-bg {
    height: 100px;
    background: linear-gradient(135deg, ${T.accent}44, ${T.accentD}22);
    border-radius: 16px 16px 0 0;
    position: relative;
  }
  .profile-avatar-wrap {
    position: absolute; bottom: -28px; left: 20px;
    width: 56px; height: 56px; border-radius: 50%;
    border: 3px solid ${T.card};
  }

  /* Shimmer loading */
  .shimmer {
    background: linear-gradient(90deg, ${T.card} 25%, ${T.cardHov} 50%, ${T.card} 75%);
    background-size: 200% 100%;
    animation: shimmer 1.4s infinite;
  }
`;

// ── Categories & Emoji fallback ──────────────────────────────
const CATEGORIES = ["ทั้งหมด","อาหารเช้า","อาหารกลางวัน","อาหารเย็น","ของหวาน","เครื่องดื่ม","อาหารคลีน","มังสวิรัติ"];
const EMOJIS = ["🍛","🍜","🍝","🍲","🥘","🍳","🥚","🍱","🥗","🍔","🌮","🍕","🍣","🥪","🫕"];

// ── Mock data ────────────────────────────────────────────────
const MOCK_MENUS = [
  {_id:"m1",title:"ผัดกะเพราหมูสับ",category:"อาหารกลางวัน",budget:30,time:15,ingredients:"หมูสับ 100g\nกระเทียม 3 กลีบ\nพริกขี้หนู 5 เม็ด\nใบกะเพรา\nน้ำมันหอย ซีอิ๊วขาว น้ำตาล",instructions:"1. ตั้งกระทะร้อน ใส่น้ำมัน\n2. ผัดกระเทียมพริกให้หอม\n3. ใส่หมูสับ ผัดจนสุก\n4. ปรุงรสด้วยน้ำมันหอย ซีอิ๊ว\n5. ใส่ใบกะเพรา ผัดให้เข้ากัน",image:null,emoji:"🍛",userId:"u2",userName:"น้องมิน",likes:["u3","u4","u5"],saved:["u3"],comments:[{_id:"c1",userId:"u3",userName:"พิม",text:"อร่อยมากค่ะ ทำตามแล้วออกมาดีมาก! 🔥",date:"2024-01-15"}],date:"2024-01-15"},
  {_id:"m2",title:"มาม่าต้มยำกุ้ง",category:"อาหารเย็น",budget:25,time:10,ingredients:"มาม่าต้มยำ 1 ซอง\nกุ้ง 3 ตัว\nเห็ดฟาง\nผักชี มะนาว",instructions:"1. ต้มน้ำให้เดือด\n2. ใส่ซองปรุงรสและซองเครื่อง\n3. ใส่กุ้ง เห็ด รอสุก\n4. ตักใส่ชาม โรยผักชี",image:null,emoji:"🍜",userId:"u3",userName:"พิม",likes:["u2","u4"],saved:["u2"],comments:[],date:"2024-01-14"},
  {_id:"m3",title:"ข้าวผัดไข่",category:"อาหารเช้า",budget:20,time:10,ingredients:"ข้าวสวย 1 ถ้วย\nไข่ 2 ฟอง\nซีอิ๊วขาว น้ำมัน\nหัวหอม ต้นหอม",instructions:"1. ตั้งกระทะ ใส่น้ำมัน\n2. ผัดไข่ให้สุกครึ่งหนึ่ง\n3. ใส่ข้าว ผัดให้เข้ากัน\n4. ปรุงรส โรยต้นหอม",image:null,emoji:"🍳",userId:"u4",userName:"เฟิน",likes:["u2"],saved:[],comments:[],date:"2024-01-13"},
  {_id:"m4",title:"สมูทตี้กล้วยนม",category:"เครื่องดื่ม",budget:20,time:5,ingredients:"กล้วยหอม 2 ลูก\nนมสด 200ml\nน้ำผึ้ง 1 ช้อน\nน้ำแข็ง",instructions:"1. ปอกกล้วย หักเป็นชิ้น\n2. ใส่ทุกอย่างลงในเครื่องปั่น\n3. ปั่นให้ละเอียด\n4. เทใส่แก้ว",image:null,emoji:"🥤",userId:"u2",userName:"น้องมิน",likes:["u3","u5"],saved:["u5"],comments:[],date:"2024-01-12"},
  {_id:"m5",title:"ไข่เจียวหมูสับ",category:"อาหารเช้า",budget:25,time:15,ingredients:"ไข่ 3 ฟอง\nหมูสับ 50g\nซีอิ๊วขาว พริกไทย\nน้ำมัน",instructions:"1. ตีไข่ใส่ซีอิ๊ว\n2. ผสมหมูสับ คนให้เข้ากัน\n3. เทน้ำมันลงกระทะ รอร้อน\n4. เทไข่ลง ทอดด้วยไฟกลาง",image:null,emoji:"🥚",userId:"u5",userName:"บิ๊ก",likes:["u2","u3","u4"],saved:["u4"],comments:[{_id:"c2",userId:"u2",userName:"น้องมิน",text:"ฟูมากเลยครับ เคล็ดลับคือกระทะร้อนพอดี",date:"2024-01-12"}],date:"2024-01-11"},
  {_id:"m6",title:"สปาเก็ตตี้ซีอิ๊ว",category:"อาหารเย็น",budget:35,time:20,ingredients:"สปาเก็ตตี้ 100g\nซีอิ๊วดำ หมูยอ\nไข่ดาว พริกแดง\nน้ำมันพืช",instructions:"1. ต้มสปาเก็ตตี้ให้สุก\n2. ผัดซีอิ๊วกับหมูยอ\n3. ใส่สปาเก็ตตี้ คลุกเคล้า\n4. วางไข่ดาวด้านบน",image:null,emoji:"🍝",userId:"u3",userName:"พิม",likes:["u2","u4"],saved:["u2"],comments:[],date:"2024-01-10"},
];

const MOCK_USERS = [
  {_id:"u1",name:"Admin",email:"admin@dorm.com",password:"admin123",role:"admin"},
  {_id:"u2",name:"น้องมิน",email:"min@dorm.com",password:"pass123",role:"user"},
  {_id:"u3",name:"พิม",email:"pim@dorm.com",password:"pass123",role:"user"},
  {_id:"u4",name:"เฟิน",email:"fern@dorm.com",password:"pass123",role:"user"},
  {_id:"u5",name:"บิ๊ก",email:"big@dorm.com",password:"pass123",role:"user"},
];

// ── Helpers ──────────────────────────────────────────────────
function useToast() {
  const [toast, setToast] = useState(null);
  const show = (msg, type="success") => {
    setToast({msg, type});
    setTimeout(()=>setToast(null), 3000);
  };
  return [toast, show];
}

function Avatar({name, size=36, image=null}) {
  const letter = name ? name[0] : "?";
  if (image) {
    return (
      <div style={{width:size,height:size,borderRadius:"50%",overflow:"hidden",flexShrink:0}}>
        <img src={image} alt={name} style={{width:"100%",height:"100%",objectFit:"cover"}} />
      </div>
    );
  }
  const colors = ["#F07A28","#E84040","#3DCC7E","#5AAAF0","#E8C840","#C45ACA","#40C4C4"];
  const idx = name ? name.charCodeAt(0) % colors.length : 0;
  return (
    <div style={{
      width:size, height:size, borderRadius:"50%",
      background:`linear-gradient(135deg, ${colors[idx]}, ${colors[(idx+2)%colors.length]})`,
      display:"flex", alignItems:"center", justifyContent:"center",
      fontSize:size*0.38, fontWeight:700, color:"#fff", flexShrink:0,
      border:`2px solid ${T.border}`
    }}>{letter}</div>
  );
}

function Loader() {
  return <div style={{width:20,height:20,border:`2px solid ${T.border}`,borderTopColor:T.accent,borderRadius:"50%",animation:"spin .7s linear infinite"}} />;
}

function Toast({toast}) {
  if (!toast) return null;
  const icons = {success:"✅", error:"❌", info:"ℹ️"};
  return (
    <div className="toast">
      <span style={{fontSize:18}}>{icons[toast.type]||"🔔"}</span>
      <span style={{color:T.creamM}}>{toast.msg}</span>
    </div>
  );
}

// Image display helper
function MenuImage({image, emoji, height=120, fallbackSize=52}) {
  if (image) {
    return (
      <div className="menu-card-img" style={{height}}>
        <img src={image} alt="" />
      </div>
    );
  }
  return (
    <div className="menu-card-fallback" style={{height, fontSize:fallbackSize}}>
      {emoji || "🍽️"}
    </div>
  );
}

// ── Image Upload Component ───────────────────────────────────
function ImageUpload({value, onChange, label="รูปภาพเมนู"}) {
  const fileRef = useRef();

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => onChange(ev.target.result);
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <label className="form-label">{label}</label>
      {value ? (
        <div style={{position:"relative",borderRadius:12,overflow:"hidden",marginBottom:8}}>
          <img src={value} alt="" style={{width:"100%",height:160,objectFit:"cover",display:"block"}} />
          <button
            onClick={()=>onChange(null)}
            style={{position:"absolute",top:8,right:8,background:"#000000AA",border:`1px solid ${T.border}`,color:T.cream,borderRadius:8,padding:"4px 10px",fontSize:12}}
          >
            ✕ ลบรูป
          </button>
        </div>
      ) : (
        <div className="upload-zone" onClick={()=>fileRef.current?.click()}>
          <input type="file" accept="image/*" onChange={handleFile} ref={fileRef} style={{display:"none"}} />
          <div style={{fontSize:32,marginBottom:8,opacity:.6}}>📸</div>
          <div style={{fontSize:13,color:T.creamS}}>กดเพื่อเลือกรูปภาพ</div>
          <div style={{fontSize:11,color:T.creamS,opacity:.7,marginTop:4}}>รองรับ JPG, PNG, WEBP</div>
          <button
            className="btn-ghost"
            style={{marginTop:12,padding:"8px 20px",fontSize:12}}
            onClick={e=>{e.stopPropagation();fileRef.current?.click();}}
          >
            📁 เลือกจากอุปกรณ์
          </button>
        </div>
      )}
    </div>
  );
}

// ── Main App ─────────────────────────────────────────────────
export default function App() {
  const [users,    setUsers]    = useState(MOCK_USERS);
  const [menus, setMenus] = useState([]);
  const [cats,     setCats]     = useState(CATEGORIES);
  const [user,     setUser]     = useState(null);
  const [page,     setPage]     = useState("home");
  const [selMenu,  setSelMenu]  = useState(null);
  const [modal,    setModal]    = useState(null);
  const [editData, setEditData] = useState(null);
  const [search,   setSearch]   = useState("");
  const [catFilter,setCatFilter]= useState("ทั้งหมด");
  const [toast,    showToast]   = useToast();

  useEffect(() => {

  fetchMenus();

}, []);

const fetchMenus = async () => {
  try {

    const res = await axios.get(
      "http://localhost:5000/api/menus"
    );

    setMenus(res.data.menus);

  } catch (err) {
    console.log(err);
  }
};

const filteredMenus = Array.isArray(menus)
  ? menus.filter(m => {

      const q = search.toLowerCase();

      const matchQ =
        !q ||
        m.title?.toLowerCase().includes(q) ||
        m.ingredients?.toLowerCase().includes(q);

      const matchC =
        catFilter === "ทั้งหมด" ||
        m.category === catFilter;

      return matchQ && matchC;

    })
  : [];
  const login = (email, pass) => {
    const u = users.find(x=>x.email===email && x.password===pass);
    if (!u) return false;
    setUser(u);
    setModal(null);
    setPage(u.role==="admin" ? "admin" : "home");
    showToast(`ยินดีต้อนรับ, ${u.name}! 👋`);
    return true;
  };

  const register = (name, email, pass) => {
    if (users.find(x=>x.email===email)) return false;
    const nu = {_id:"u"+Date.now(), name, email, password:pass, role:"user"};
    setUsers(p=>[...p,nu]);
    setUser(nu);
    setModal(null);
    setPage("home");
    showToast("สมัครสมาชิกสำเร็จ! 🎉");
    return true;
  };

  const logout = () => { setUser(null); setPage("home"); };

  const createMenu = (data) => {
    const m = {...data, _id:"m"+Date.now(), userId:user._id, userName:user.name,
      likes:[], saved:[], comments:[], date:new Date().toISOString().slice(0,10)};
    setMenus(p=>[m,...p]);
    setModal(null);
    showToast("เพิ่มเมนูเรียบร้อย 🍽️");
  };

  const updateMenu = (id, data) => {
    setMenus(p=>p.map(m=>m._id===id?{...m,...data}:m));
    if(selMenu?._id===id) setSelMenu(p=>({...p,...data}));
    setModal(null); setEditData(null);
    showToast("แก้ไขเมนูแล้ว ✏️");
  };

  const deleteMenu = (id) => {
    setMenus(p=>p.filter(m=>m._id!==id));
    if(selMenu?._id===id) { setSelMenu(null); setPage("home"); }
    showToast("ลบเมนูแล้ว 🗑️", "info");
  };

  const toggleLike = (menuId) => {
    if(!user){setModal("login");return;}
    setMenus(p=>p.map(m=>{
      if(m._id!==menuId) return m;
      const has = m.likes.includes(user._id);
      return {...m, likes: has ? m.likes.filter(x=>x!==user._id) : [...m.likes, user._id]};
    }));
    if(selMenu?._id===menuId) setSelMenu(p=>{
      const has = p.likes.includes(user._id);
      return {...p, likes: has ? p.likes.filter(x=>x!==user._id) : [...p.likes, user._id]};
    });
  };

  const toggleSave = (menuId) => {
    if(!user){setModal("login");return;}
    setMenus(p=>p.map(m=>{
      if(m._id!==menuId) return m;
      const has = m.saved.includes(user._id);
      return {...m, saved: has ? m.saved.filter(x=>x!==user._id) : [...m.saved, user._id]};
    }));
  };

  const addComment = (menuId, text) => {
    if(!user) return;
    const c = {_id:"c"+Date.now(), userId:user._id, userName:user.name, text, date:new Date().toISOString().slice(0,10)};
    setMenus(p=>p.map(m=>m._id===menuId?{...m,comments:[...m.comments,c]}:m));
    setSelMenu(p=>p?{...p,comments:[...p.comments,c]}:p);
  };

  const deleteComment = (menuId, cId) => {
    setMenus(p=>p.map(m=>m._id===menuId?{...m,comments:m.comments.filter(c=>c._id!==cId)}:m));
    setSelMenu(p=>p?{...p,comments:p.comments.filter(c=>c._id!==cId)}:p);
    showToast("ลบความคิดเห็นแล้ว", "info");
  };

  const deleteUser = (uid) => {
    setUsers(p=>p.filter(u=>u._id!==uid));
    showToast("ลบสมาชิกแล้ว", "info");
  };

  const openMenu = (m) => { setSelMenu(menus.find(x=>x._id===m._id)||m); setPage("detail"); };

  const navItems = user?.role==="admin"
    ? [{p:"admin",icon:"📊",label:"แดชบอร์ด"},{p:"admin-users",icon:"👥",label:"สมาชิก"},{p:"admin-menus",icon:"🍽️",label:"เมนู"},{p:"admin-cats",icon:"📂",label:"หมวดหมู่"}]
    : [{p:"home",icon:"🏠",label:"หน้าหลัก"},{p:"search",icon:"🔍",label:"ค้นหา"},{p:"favorites",icon:"❤️",label:"โปรด"},{p:"mymenus",icon:"📝",label:"ของฉัน"},{p:"profile",icon:"👤",label:"โปรไฟล์"}];

  return (
    <>
      <style>{GLOBAL_CSS}</style>
      <Toast toast={toast} />

      {modal==="login"    && <LoginModal    onLogin={login}    onClose={()=>setModal(null)} onSwitch={()=>setModal("register")} />}
      {modal==="register" && <RegisterModal onRegister={register} onClose={()=>setModal(null)} onSwitch={()=>setModal("login")} />}
      {modal==="addMenu"  && <MenuFormModal categories={cats.slice(1)} onSave={createMenu} onClose={()=>setModal(null)} />}
      {modal==="editMenu" && editData && <MenuFormModal categories={cats.slice(1)} initial={editData} onSave={d=>updateMenu(editData._id,d)} onClose={()=>{setModal(null);setEditData(null);}} edit />}

      <div className="layout">
        {/* Desktop Sidebar */}
        <aside className="sidebar">
          <div className="logo-wrap">
            <div className="logo-icon">🍜</div>
            <div>
              <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:16,fontWeight:700,color:T.cream,lineHeight:1.2,letterSpacing:".04em"}}>DormFood</div>
              <div style={{fontSize:10,color:T.creamS,letterSpacing:".04em"}}>แชร์เมนูหอพัก</div>
            </div>
            {user?.role==="admin" && <span className="admin-badge" style={{marginLeft:"auto"}}>ADMIN</span>}
          </div>

          {navItems.map(n=>(
            <button key={n.p} className={`side-item${page===n.p?" active":""}`} onClick={()=>setPage(n.p)}>
              <span className="s-icon">{n.icon}</span>{n.label}
            </button>
          ))}

          <div style={{flex:1}} />

          {user ? (
            <div style={{borderTop:`1px solid ${T.border}`,paddingTop:16,marginTop:8}}>
              <div style={{display:"flex",alignItems:"center",gap:10,padding:"0 8px 12px"}}>
                <Avatar name={user.name} size={32} />
                <div style={{overflow:"hidden"}}>
                  <div style={{fontSize:13,fontWeight:600,color:T.cream,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{user.name}</div>
                  <div style={{fontSize:11,color:T.creamS}}>{user.role==="admin"?"ผู้ดูแลระบบ":"สมาชิก"}</div>
                </div>
              </div>
              <button className="side-item" onClick={logout} style={{color:T.danger}}>
                <span className="s-icon">🚪</span>ออกจากระบบ
              </button>
            </div>
          ) : (
            <button className="btn-primary" style={{width:"100%",marginTop:8}} onClick={()=>setModal("login")}>เข้าสู่ระบบ</button>
          )}
        </aside>

        {/* Main Content */}
        <main className="main-content">
          {/* Mobile Header */}
          <div className="mobile-header" style={{
            display:"flex", alignItems:"center", justifyContent:"space-between",
            padding:"14px 16px", background:T.surface,
            borderBottom:`1px solid ${T.border}`, position:"sticky", top:0, zIndex:90,
            backdropFilter:"blur(12px)"
          }}>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <div className="logo-icon" style={{width:32,height:32,borderRadius:9,fontSize:15}}>🍜</div>
              <span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:17,fontWeight:700,letterSpacing:".03em"}}>DormFood</span>
            </div>
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              {user && <button className="btn-icon" style={{fontSize:12,padding:"7px 12px"}} onClick={()=>setModal("addMenu")}>＋ เพิ่มเมนู</button>}
              {user
                ? <Avatar name={user.name} size={32} />
                : <button className="btn-primary" style={{padding:"8px 16px",fontSize:12}} onClick={()=>setModal("login")}>เข้าสู่ระบบ</button>
              }
            </div>
          </div>

          <div style={{padding:"20px 16px"}}>
            {page==="home"        && <HomePage menus={filteredMenus} cats={cats} catFilter={catFilter} setCatFilter={setCatFilter} search={search} setSearch={setSearch} onOpen={openMenu} onLike={toggleLike} onSave={toggleSave} user={user} onAdd={()=>user?setModal("addMenu"):setModal("login")} />}
            {page==="search"      && <SearchPage menus={filteredMenus} cats={cats} catFilter={catFilter} setCatFilter={setCatFilter} search={search} setSearch={setSearch} onOpen={openMenu} onLike={toggleLike} onSave={toggleSave} user={user} />}
            {page==="favorites"   && <FavPage menus={menus.filter(m=>m.saved.includes(user?._id||""))} onOpen={openMenu} onSave={toggleSave} user={user} />}
            {page==="mymenus"     && <MyMenusPage menus={menus.filter(m=>m.userId===user?._id)} onOpen={openMenu} onEdit={m=>{setEditData(m);setModal("editMenu");}} onDelete={deleteMenu} />}
            {page==="profile"     && user && <ProfilePage user={user} menus={menus} onUpdate={d=>{setUsers(p=>p.map(u=>u._id===user._id?{...u,...d}:u));setUser(p=>({...p,...d}));showToast("บันทึกแล้ว ✅");}} />}
            {page==="detail"      && selMenu && <DetailPage menu={menus.find(m=>m._id===selMenu._id)||selMenu} user={user} onBack={()=>setPage("home")} onLike={toggleLike} onSave={toggleSave} onComment={addComment} onDelComment={deleteComment} onEdit={m=>{setEditData(m);setModal("editMenu");}} onDelete={id=>{deleteMenu(id);setPage("home");}} />}
            {page==="admin"       && user?.role==="admin" && <AdminDash menus={menus} users={users} />}
            {page==="admin-users" && user?.role==="admin" && <AdminUsers users={users.filter(u=>u.role!=="admin")} onDelete={deleteUser} />}
            {page==="admin-menus" && user?.role==="admin" && <AdminMenusPage menus={menus} onDelete={deleteMenu} onEdit={m=>{setEditData(m);setModal("editMenu");}} />}
            {page==="admin-cats"  && user?.role==="admin" && <AdminCats cats={cats} setCats={setCats} showToast={showToast} />}
          </div>
        </main>
      </div>

      {/* Bottom Nav */}
      <nav className="bottom-nav">
        {navItems.map(n=>(
          <button key={n.p} className={`bottom-nav-item${page===n.p?" active":""}`} onClick={()=>setPage(n.p)}>
            <span className="nav-icon">{n.icon}</span>
            <span>{n.label}</span>
          </button>
        ))}
        {!user && (
          <button className="bottom-nav-item" onClick={()=>setModal("login")}>
            <span className="nav-icon">🔑</span><span>เข้าสู่ระบบ</span>
          </button>
        )}
      </nav>
    </>
  );
}

// ── Menu Card ────────────────────────────────────────────────
function MenuCard({menu, onOpen, onLike, onSave, user}) {
  const liked = user && menu.likes.includes(user._id);
  const saved = user && menu.saved.includes(user._id);
  return (
    <div className="menu-card fade-up" onClick={()=>onOpen(menu)}>
      <MenuImage image={menu.image} emoji={menu.emoji} />
      <div style={{padding:"10px 12px 4px"}}>
        <span className="chip">{menu.category}</span>
        <div style={{fontWeight:600,fontSize:13,color:T.cream,margin:"6px 0 3px",lineHeight:1.3}}>{menu.title}</div>
        <div style={{fontSize:11,color:T.creamS,display:"flex",gap:8}}>
          <span>⏱ {menu.time}น.</span><span>💰 {menu.budget}฿</span>
        </div>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 12px 10px",borderTop:`1px solid ${T.border}`,marginTop:6}}>
        <span style={{fontSize:11,color:T.creamS}}>@{menu.userName}</span>
        <div style={{display:"flex",gap:10}} onClick={e=>e.stopPropagation()}>
          <button style={{background:"none",border:"none",color:liked?T.danger:T.creamS,fontSize:13,display:"flex",alignItems:"center",gap:3,transition:"color .2s"}} onClick={()=>onLike(menu._id)}>
            {liked?"❤️":"🤍"} {menu.likes.length}
          </button>
          <button style={{background:"none",border:"none",color:saved?T.gold:T.creamS,fontSize:13,transition:"color .2s"}} onClick={()=>onSave(menu._id)}>
            {saved?"🔖":"🏷️"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Home ─────────────────────────────────────────────────────
function HomePage({menus, cats, catFilter, setCatFilter, search, setSearch, onOpen, onLike, onSave, user, onAdd}) {
  const top = [...menus].sort((a,b)=>b.likes.length-a.likes.length).slice(0,2);
  const latest = [...menus].sort(
  (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
);
  return (
    <div>
      {/* Hero Banner */}
      <div className="hero-banner">
        <div style={{position:"absolute",right:16,top:"50%",transform:"translateY(-50%)",fontSize:64,opacity:.25}}>🍜</div>
        <div className="chip" style={{marginBottom:10,letterSpacing:".05em"}}>✨ DormFood</div>
        <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:22,fontWeight:700,color:T.cream,marginBottom:6,lineHeight:1.3}}>
          แชร์เมนูอาหารง่ายๆ<br/>สำหรับชีวิตในหอพัก
        </div>
        <div style={{fontSize:12,color:T.creamS,marginBottom:18,letterSpacing:".02em"}}>อร่อย · ประหยัด · ทำง่าย · ทำได้จริง</div>
        <button className="btn-primary" onClick={onAdd} style={{fontSize:13,padding:"10px 22px"}}>
          ＋ เพิ่มเมนูของคุณ
        </button>
      </div>

      {/* Search */}
      <div className="search-wrap" style={{marginBottom:14}}>
        <span className="search-icon">🔍</span>
        <input placeholder="ค้นหาเมนู, วัตถุดิบ..." value={search} onChange={e=>setSearch(e.target.value)} />
      </div>

      {/* Category pills */}
      <div className="tags-scroll" style={{marginBottom:22}}>
        {cats.map(c=><button key={c} className={`tag-pill${catFilter===c?" active":""}`} onClick={()=>setCatFilter(c)}>{c}</button>)}
      </div>

      {/* Featured */}
      {top.length > 0 && <>
        <SectionHead title="🔥 เมนูยอดนิยม" />
        <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:12,marginBottom:26}}>
          {top.map(m=><MenuCard key={m._id} menu={m} onOpen={onOpen} onLike={onLike} onSave={onSave} user={user} />)}
        </div>
      </>}

      <SectionHead title="🆕 เมนูล่าสุด" />
      {latest.length===0
        ? <EmptyState icon="🍽️" text="ไม่พบเมนูที่ตรงกัน" />
        : <div className="menu-grid">{latest.map(m=><MenuCard key={m._id} menu={m} onOpen={onOpen} onLike={onLike} onSave={onSave} user={user} />)}</div>
      }
    </div>
  );
}

function SectionHead({title}) {
  return <div style={{fontSize:15,fontWeight:700,color:T.cream,marginBottom:13,display:"flex",alignItems:"center",gap:8}}>{title}</div>;
}

function EmptyState({icon,text,sub}) {
  return (
    <div className="empty">
      <div className="empty-icon">{icon}</div>
      <div style={{color:T.creamM,fontWeight:500}}>{text}</div>
      {sub&&<div style={{fontSize:12,color:T.creamS,marginTop:6}}>{sub}</div>}
    </div>
  );
}

// ── Search ───────────────────────────────────────────────────
function SearchPage({menus,cats,catFilter,setCatFilter,search,setSearch,onOpen,onLike,onSave,user}) {
  return (
    <div>
      <div className="page-title" style={{marginBottom:14}}>ค้นหาเมนู</div>
      <div className="search-wrap" style={{marginBottom:12}}>
        <span className="search-icon">🔍</span>
        <input placeholder="ชื่อเมนู, วัตถุดิบ..." value={search} onChange={e=>setSearch(e.target.value)} autoFocus />
      </div>
      <div className="tags-scroll" style={{marginBottom:16}}>
        {cats.map(c=><button key={c} className={`tag-pill${catFilter===c?" active":""}`} onClick={()=>setCatFilter(c)}>{c}</button>)}
      </div>
      <div style={{fontSize:12,color:T.creamS,marginBottom:14}}>พบ {menus.length} รายการ</div>
      {menus.length===0
        ? <EmptyState icon="🔍" text="ไม่พบเมนู" sub="ลองค้นหาด้วยคำอื่น" />
        : <div className="menu-grid">{menus.map(m=><MenuCard key={m._id} menu={m} onOpen={onOpen} onLike={onLike} onSave={onSave} user={user} />)}</div>
      }
    </div>
  );
}

// ── Fav ──────────────────────────────────────────────────────
function FavPage({menus,onOpen,onSave,user}) {
  return (
    <div>
      <div className="page-title" style={{marginBottom:16}}>❤️ เมนูโปรด</div>
      {menus.length===0
        ? <EmptyState icon="🔖" text="ยังไม่มีเมนูโปรด" sub="กดไอคอน 🏷️ บนเมนูที่ชอบ" />
        : <div className="menu-grid">{menus.map(m=><MenuCard key={m._id} menu={m} onOpen={onOpen} onLike={()=>{}} onSave={onSave} user={user} />)}</div>
      }
    </div>
  );
}

// ── My Menus ─────────────────────────────────────────────────
function MyMenusPage({menus,onOpen,onEdit,onDelete}) {
  return (
    <div>
      <div className="page-title" style={{marginBottom:16}}>📝 เมนูของฉัน</div>
      {menus.length===0
        ? <EmptyState icon="🍳" text="ยังไม่มีเมนู" sub="เพิ่มเมนูแรกของคุณได้เลย!" />
        : <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {menus.map(m=>(
              <div key={m._id} className="card" style={{display:"flex",alignItems:"center",gap:12,padding:"12px 14px",cursor:"pointer"}} onClick={()=>onOpen(m)}>
                <div style={{width:52,height:52,borderRadius:12,overflow:"hidden",flexShrink:0,border:`1px solid ${T.border}`}}>
                  {m.image
                    ? (
      <img
        src={`http://localhost:5000${m.image}`}
        alt=""
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover"
        }}
      />
    )
                    : <div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,background:T.surface}}>{m.emoji||"🍽️"}</div>
                  }
                </div>
                <div style={{flex:1,overflow:"hidden"}}>
                  <div style={{fontWeight:600,fontSize:14,color:T.cream,marginBottom:2}}>{m.title}</div>
                  <div style={{fontSize:12,color:T.creamS,display:"flex",gap:10}}>
                    <span>⏱ {m.time}น.</span><span>💰 {m.budget}฿</span><span>❤️ {m.likes.length}</span><span>💬 {m.comments.length}</span>
                  </div>
                </div>
                <div style={{display:"flex",gap:6}} onClick={e=>e.stopPropagation()}>
                  <button className="btn-icon" style={{padding:"7px 10px",fontSize:12}} onClick={()=>onEdit(m)}>✏️</button>
                  <button className="btn-danger" onClick={()=>confirm("ลบเมนูนี้?")&&onDelete(m._id)}>🗑</button>
                </div>
              </div>
            ))}
          </div>
      }
    </div>
  );
}

// ── Detail ───────────────────────────────────────────────────
function DetailPage({menu,user,onBack,onLike,onSave,onComment,onDelComment,onEdit,onDelete}) {
  const [cText, setCText] = useState("");
  const liked = user && menu.likes.includes(user._id);
  const saved = user && menu.saved.includes(user._id);
  const isOwner = user && menu.userId===user._id;
  const isAdmin = user?.role==="admin";
  return (
    <div className="fade-up">
      <button className="btn-ghost" style={{marginBottom:16,padding:"8px 14px",fontSize:13}} onClick={onBack}>← กลับ</button>

      {/* Hero image or emoji */}
      {menu.image
        ? <div className="detail-hero" style={{marginBottom:20}}>
            <img src={menu.image} alt={menu.title} />
          </div>
        : <div className="detail-hero-fallback" style={{marginBottom:20}}>{menu.emoji||"🍽️"}</div>
      }

      <div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12,gap:10}}>
          <div>
            <span className="chip" style={{marginBottom:7,display:"inline-block"}}>{menu.category}</span>
            <h1 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:24,fontWeight:700,color:T.cream,lineHeight:1.2}}>{menu.title}</h1>
            <div style={{fontSize:12,color:T.creamS,marginTop:5}}>โดย @{menu.userName} · {menu.date}</div>
          </div>
          {(isOwner||isAdmin) && (
            <div style={{display:"flex",gap:6,flexShrink:0}}>
              <button className="btn-icon" style={{fontSize:12}} onClick={()=>onEdit(menu)}>✏️</button>
              <button className="btn-danger" onClick={()=>confirm("ลบ?")&&onDelete(menu._id)}>🗑</button>
            </div>
          )}
        </div>

        {/* Stats */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginBottom:16}}>
          {[["⏱",menu.time,"นาที"],["💰",menu.budget,"บาท"],["❤️",menu.likes.length,"ถูกใจ"],["💬",menu.comments.length,"ความเห็น"]].map(([i,v,l])=>(
            <div key={l} style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:12,padding:"10px 6px",textAlign:"center"}}>
              <div style={{fontSize:16}}>{i}</div>
              <div style={{fontWeight:700,fontSize:15,color:T.accent}}>{v}</div>
              <div style={{fontSize:10,color:T.creamS}}>{l}</div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div style={{display:"flex",gap:8,marginBottom:22}}>
          <button className="btn-primary" style={{flex:1,background:liked?`linear-gradient(135deg,${T.danger},#aa2222)`:undefined}} onClick={()=>onLike(menu._id)}>
            {liked?"❤️ ถูกใจแล้ว":"🤍 ถูกใจ"}
          </button>
          <button className="btn-ghost" style={{flex:1,borderColor:saved?T.gold:undefined,color:saved?T.gold:undefined}} onClick={()=>onSave(menu._id)}>
            {saved?"🔖 บันทึกแล้ว":"🏷️ บันทึก"}
          </button>
        </div>

        <Section title="🥬 วัตถุดิบ">
          <div style={{background:T.bg,borderRadius:12,padding:14,fontSize:13,lineHeight:2,color:T.creamM,whiteSpace:"pre-line",border:`1px solid ${T.border}`}}>{menu.ingredients}</div>
        </Section>

        <Section title="📋 วิธีทำ">
          <div style={{background:T.bg,borderRadius:12,padding:14,fontSize:13,lineHeight:2,color:T.creamM,whiteSpace:"pre-line",border:`1px solid ${T.border}`}}>{menu.instructions}</div>
        </Section>

        <Section title={`💬 ความคิดเห็น (${menu.comments.length})`}>
          {menu.comments.length===0 && <div style={{textAlign:"center",color:T.creamS,fontSize:13,padding:"12px 0"}}>ยังไม่มีความคิดเห็น เป็นคนแรกเลย!</div>}
          {menu.comments.map(c=>(
            <div key={c._id} className="comment">
              <Avatar name={c.userName} size={32} />
              <div style={{flex:1}}>
                <div style={{fontSize:12,fontWeight:600,color:T.cream,marginBottom:2}}>{c.userName} <span style={{color:T.creamS,fontWeight:400}}>· {c.date}</span></div>
                <div style={{fontSize:13,color:T.creamM,lineHeight:1.5}}>{c.text}</div>
              </div>
              {(user?._id===c.userId||user?.role==="admin") && (
                <button className="btn-danger" style={{padding:"4px 8px",fontSize:11,alignSelf:"flex-start"}} onClick={()=>onDelComment(menu._id,c._id)}>✕</button>
              )}
            </div>
          ))}
          {user && (
            <div style={{display:"flex",gap:8,marginTop:12}}>
              <input value={cText} onChange={e=>setCText(e.target.value)} placeholder="แสดงความคิดเห็น..." onKeyDown={e=>{if(e.key==="Enter"&&cText.trim()){onComment(menu._id,cText.trim());setCText("");}}} />
              <button className="btn-primary" style={{flexShrink:0,padding:"0 18px"}} onClick={()=>{if(cText.trim()){onComment(menu._id,cText.trim());setCText("");}}}>ส่ง</button>
            </div>
          )}
          {!user && <div style={{textAlign:"center",fontSize:12,color:T.creamS,padding:10,background:T.bg,borderRadius:10,marginTop:8}}>เข้าสู่ระบบเพื่อแสดงความคิดเห็น</div>}
        </Section>
      </div>
    </div>
  );
}

function Section({title,children}) {
  return (
    <div style={{marginBottom:22}}>
      <div style={{fontWeight:700,fontSize:14,color:T.cream,marginBottom:10,display:"flex",alignItems:"center",gap:6}}>{title}</div>
      {children}
    </div>
  );
}

// ── Profile ──────────────────────────────────────────────────
function ProfilePage({user, menus, onUpdate}) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const myMenus = menus.filter(m=>m.userId===user._id);
  const mySaved = menus.filter(m=>m.saved.includes(user._id));
  const myLiked = menus.filter(m=>m.likes.includes(user._id));
  return (
    <div>
      <div className="card" style={{padding:0,marginBottom:16,overflow:"hidden"}}>
        <div className="profile-bg">
          <div style={{position:"absolute",bottom:-28,left:20}}>
            <Avatar name={user.name} size={56} />
          </div>
        </div>
        <div style={{padding:"38px 20px 20px"}}>
          <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:20,fontWeight:700,marginBottom:2}}>{user.name}</div>
          <div style={{fontSize:12,color:T.creamS,marginBottom:16}}>{user.email}</div>
          <div style={{display:"flex",gap:24}}>
            {[["เมนู",myMenus.length],["บันทึก",mySaved.length],["ถูกใจ",myLiked.length]].map(([l,v])=>(
              <div key={l}>
                <div style={{fontWeight:700,fontSize:20,color:T.accent}}>{v}</div>
                <div style={{fontSize:11,color:T.creamS}}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card" style={{padding:20}}>
        <div style={{fontWeight:700,fontSize:14,marginBottom:14,color:T.cream}}>✏️ แก้ไขข้อมูล</div>
        <div style={{display:"grid",gap:12}}>
          <div><label className="form-label">ชื่อ</label><input value={name} onChange={e=>setName(e.target.value)} /></div>
          <div><label className="form-label">อีเมล</label><input value={email} onChange={e=>setEmail(e.target.value)} /></div>
          <button className="btn-primary" onClick={()=>onUpdate({name,email})}>💾 บันทึกข้อมูล</button>
        </div>
      </div>
    </div>
  );
}

// ── Admin Dashboard (Enhanced) ───────────────────────────────
function AdminDash({menus,users}) {
  const [activeTab, setActiveTab] = useState("overview");
  const nonAdmin = users.filter(u=>u.role!=="admin");
  const allComments = menus.flatMap(m=>m.comments);
  const topMenus = [...menus].sort((a,b)=>b.likes.length-a.likes.length).slice(0,6);
  const totalLikes = menus.reduce((s,m)=>s+m.likes.length,0);

  // Category breakdown
  const catData = {};
  menus.forEach(m=>{ catData[m.category] = (catData[m.category]||0)+1; });
  const catEntries = Object.entries(catData).sort((a,b)=>b[1]-a[1]);
  const maxCat = Math.max(...catEntries.map(x=>x[1]),1);

  // Simulated monthly data
  const months = ["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย."];
  const monthData = [12,28,22,45,38,menus.length];
  const maxMonth = Math.max(...monthData);

  const stats = [
    {icon:"👥",val:nonAdmin.length,label:"สมาชิก",color:T.info,trend:"+3"},
    {icon:"🍽️",val:menus.length,label:"เมนูทั้งหมด",color:T.success,trend:"+2"},
    {icon:"❤️",val:totalLikes,label:"ถูกใจรวม",color:T.danger,trend:"+8"},
    {icon:"💬",val:allComments.length,label:"ความคิดเห็น",color:T.gold,trend:"+5"},
  ];

  const tabs = [{k:"overview",l:"ภาพรวม"},{k:"charts",l:"กราฟ"},{k:"activity",l:"กิจกรรม"}];

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
        <div className="page-title">📊 แดชบอร์ด</div>
        <div style={{fontSize:11,color:T.creamS,background:T.card,padding:"5px 12px",borderRadius:8,border:`1px solid ${T.border}`}}>
          🕐 อัพเดตล่าสุดวันนี้
        </div>
      </div>

      {/* Stat cards */}
      <div className="stat-grid" style={{marginBottom:22}}>
        {stats.map(s=>(
          <div key={s.label} className="stat-luxe" style={{"--sc":s.color}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
              <div style={{fontSize:24}}>{s.icon}</div>
              <span className="trend-up">▲ {s.trend}</span>
            </div>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:28,fontWeight:700,color:s.color,lineHeight:1}}>{s.val}</div>
            <div style={{fontSize:12,color:T.creamS,marginTop:4}}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tab bar */}
      <div style={{display:"flex",gap:4,marginBottom:16,background:T.card,borderRadius:12,padding:4,border:`1px solid ${T.border}`}}>
        {tabs.map(t=>(
          <button key={t.k}
            onClick={()=>setActiveTab(t.k)}
            style={{
              flex:1,padding:"8px 0",borderRadius:9,border:"none",fontSize:13,fontWeight:600,
              background:activeTab===t.k?T.accent:"transparent",
              color:activeTab===t.k?"#fff":T.creamS,
              transition:"all .2s"
            }}
          >{t.l}</button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab==="overview" && (
        <div style={{display:"grid",gap:14}}>
          {/* Top menus */}
          <div className="card" style={{padding:16}}>
            <div style={{fontWeight:700,fontSize:14,marginBottom:14,color:T.cream,display:"flex",alignItems:"center",gap:8}}>
              🏆 เมนูยอดนิยม
            </div>
            {topMenus.map((m,i)=>(
              <div key={m._id} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:i<topMenus.length-1?`1px solid ${T.border}55`:"none"}}>
                <div style={{
                  width:26,height:26,borderRadius:8,
                  background:i===0?`linear-gradient(135deg,${T.accent},${T.accentD})`:i===1?`linear-gradient(135deg,${T.gold},#B8960A)`:T.card,
                  display:"flex",alignItems:"center",justifyContent:"center",
                  fontSize:11,fontWeight:700,color:i<2?"#fff":T.creamS,
                  border:`1px solid ${T.border}`,flexShrink:0
                }}>{i+1}</div>
                <div style={{width:34,height:34,borderRadius:8,overflow:"hidden",flexShrink:0,border:`1px solid ${T.border}`}}>
                  {m.image
                    ? <img src={m.image} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}} />
                    : <div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,background:T.surface}}>{m.emoji||"🍽️"}</div>
                  }
                </div>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:500,color:T.cream}}>{m.title}</div>
                  <div style={{fontSize:11,color:T.creamS}}>@{m.userName} · {m.category}</div>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:10,fontSize:12}}>
                  <span style={{color:T.danger}}>❤️ {m.likes.length}</span>
                  <span style={{color:T.creamS}}>💬 {m.comments.length}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Recent activity */}
          <div className="card" style={{padding:16}}>
            <div style={{fontWeight:700,fontSize:14,marginBottom:14,color:T.cream}}>⚡ กิจกรรมล่าสุด</div>
            {[...menus].slice(0,4).map((m,i)=>(
              <div key={m._id} className="activity-item">
                <div className="activity-dot" style={{background:i===0?T.accent:i===1?T.success:i===2?T.info:T.gold}} />
                <div>
                  <div style={{fontSize:13,color:T.cream}}>
                    <span style={{color:T.accentL,fontWeight:600}}>@{m.userName}</span> เพิ่มเมนู "{m.title}"
                  </div>
                  <div style={{fontSize:11,color:T.creamS,marginTop:2}}>{m.date} · {m.likes.length} ถูกใจ</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Charts Tab */}
      {activeTab==="charts" && (
        <div style={{display:"grid",gap:14}}>
          {/* Monthly chart */}
          <div className="card" style={{padding:16}}>
            <div style={{fontWeight:700,fontSize:14,marginBottom:16,color:T.cream}}>📈 เมนูที่เพิ่มรายเดือน</div>
            <div style={{display:"flex",alignItems:"flex-end",gap:8,height:120}}>
              {monthData.map((v,i)=>(
                <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                  <div style={{fontSize:11,color:T.accent,fontWeight:600}}>{v}</div>
                  <div style={{
                    width:"100%",borderRadius:"4px 4px 0 0",
                    height:`${(v/maxMonth)*90}px`,
                    background:i===monthData.length-1
                      ? `linear-gradient(to top, ${T.accent}, ${T.accentL})`
                      : `linear-gradient(to top, ${T.accent}66, ${T.accentL}44)`,
                    transition:"height .8s ease",
                    boxShadow:i===monthData.length-1?`0 0 12px ${T.accent}66`:"none"
                  }} />
                  <div style={{fontSize:10,color:T.creamS}}>{months[i]}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Category bar chart */}
          <div className="card" style={{padding:16}}>
            <div style={{fontWeight:700,fontSize:14,marginBottom:14,color:T.cream}}>📂 เมนูตามหมวดหมู่</div>
            <div className="bar-chart">
              {catEntries.map(([cat,count])=>(
                <div key={cat} className="bar-row">
                  <div className="bar-label">{cat}</div>
                  <div className="bar-track">
                    <div className="bar-fill" style={{width:`${(count/maxCat)*100}%`}} />
                  </div>
                  <div className="bar-val">{count}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Budget distribution */}
          <div className="card" style={{padding:16}}>
            <div style={{fontWeight:700,fontSize:14,marginBottom:14,color:T.cream}}>💰 งบประมาณเฉลี่ย</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
              {[
                {label:"ต่ำกว่า 20฿",val:menus.filter(m=>m.budget<20).length,color:T.success},
                {label:"20–30฿",val:menus.filter(m=>m.budget>=20&&m.budget<=30).length,color:T.accent},
                {label:"มากกว่า 30฿",val:menus.filter(m=>m.budget>30).length,color:T.danger},
              ].map(x=>(
                <div key={x.label} style={{background:T.bg,borderRadius:10,padding:"12px 10px",textAlign:"center",border:`1px solid ${T.border}`}}>
                  <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:26,fontWeight:700,color:x.color}}>{x.val}</div>
                  <div style={{fontSize:11,color:T.creamS,marginTop:4}}>{x.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Activity Tab */}
      {activeTab==="activity" && (
        <div className="card" style={{padding:16}}>
          <div style={{fontWeight:700,fontSize:14,marginBottom:14,color:T.cream}}>📋 ทุกกิจกรรม</div>
          {menus.flatMap(m=>[
            {type:"menu",text:`@${m.userName} เพิ่มเมนู "${m.title}"`,date:m.date,color:T.accent},
            ...m.comments.map(c=>({type:"comment",text:`@${c.userName} คอมเมนต์บน "${m.title}"`,date:c.date,color:T.info})),
          ]).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,15).map((act,i)=>(
            <div key={i} className="activity-item">
              <div className="activity-dot" style={{background:act.color}} />
              <div>
                <div style={{fontSize:13,color:T.cream}} dangerouslySetInnerHTML={{__html:act.text.replace(/@(\S+)/g,`<span style="color:${T.accentL};font-weight:600">@$1</span>`)}} />
                <div style={{fontSize:11,color:T.creamS,marginTop:2}}>{act.date}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AdminUsers({users,onDelete}) {
  return (
    <div>
      <div className="page-title" style={{marginBottom:16}}>👥 จัดการสมาชิก</div>
      <div className="card" style={{overflow:"auto"}}>
        <table className="data-table">
          <thead><tr><th>#</th><th>สมาชิก</th><th>อีเมล</th><th>สถานะ</th><th>จัดการ</th></tr></thead>
          <tbody>
            {users.map((u,i)=>(
              <tr key={u._id}>
                <td style={{color:T.creamS}}>{i+1}</td>
                <td><div style={{display:"flex",alignItems:"center",gap:8}}><Avatar name={u.name} size={28}/>{u.name}</div></td>
                <td style={{color:T.creamS,fontSize:12}}>{u.email}</td>
                <td><span style={{fontSize:11,padding:"3px 8px",borderRadius:6,background:T.success+"22",color:T.success,border:`1px solid ${T.success}44`}}>● ใช้งาน</span></td>
                <td><button className="btn-danger" onClick={()=>confirm(`ลบ ${u.name}?`)&&onDelete(u._id)}>🗑 ลบ</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminMenusPage({menus,onDelete,onEdit}) {
  return (
    <div>
      <div className="page-title" style={{marginBottom:16}}>🍽️ จัดการเมนู</div>
      <div className="card" style={{overflow:"auto"}}>
        <table className="data-table">
          <thead><tr><th>เมนู</th><th>หมวดหมู่</th><th>โดย</th><th>❤️</th><th>จัดการ</th></tr></thead>
          <tbody>
            {menus.map(m=>(
              <tr key={m._id}>
                <td>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <div style={{width:34,height:34,borderRadius:8,overflow:"hidden",flexShrink:0,border:`1px solid ${T.border}`}}>
                      {m.image
                        ? <img src={m.image} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}} />
                        : <div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,background:T.surface}}>{m.emoji||"🍽️"}</div>
                      }
                    </div>
                    <span style={{fontWeight:500}}>{m.title}</span>
                  </div>
                </td>
                <td><span className="chip">{m.category}</span></td>
                <td style={{color:T.creamS}}>@{m.userName}</td>
                <td style={{color:T.danger,fontWeight:700}}>{m.likes.length}</td>
                <td><div style={{display:"flex",gap:6}}>
                  <button className="btn-icon" style={{fontSize:11}} onClick={()=>onEdit(m)}>✏️</button>
                  <button className="btn-danger" onClick={()=>confirm("ลบ?")&&onDelete(m._id)}>🗑</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminCats({cats,setCats,showToast}) {
  const [newCat,setNewCat]=useState("");
  const editable = cats.slice(1);
  const icons = {"อาหารเช้า":"🌅","อาหารกลางวัน":"☀️","อาหารเย็น":"🌙","ของหวาน":"🍰","เครื่องดื่ม":"🥤","อาหารคลีน":"🥗","มังสวิรัติ":"🌿"};
  return (
    <div>
      <div className="page-title" style={{marginBottom:16}}>📂 จัดการหมวดหมู่</div>
      <div style={{display:"flex",gap:8,marginBottom:16}}>
        <input placeholder="ชื่อหมวดหมู่ใหม่" value={newCat} onChange={e=>setNewCat(e.target.value)}
          onKeyDown={e=>{if(e.key==="Enter"&&newCat.trim()){setCats(p=>[...p,newCat.trim()]);showToast("เพิ่มหมวดหมู่แล้ว");setNewCat("");}}} />
        <button className="btn-primary" style={{flexShrink:0,padding:"0 20px"}}
          onClick={()=>{if(newCat.trim()){setCats(p=>[...p,newCat.trim()]);showToast("เพิ่มหมวดหมู่แล้ว");setNewCat("");}}}>＋ เพิ่ม</button>
      </div>
      <div style={{display:"grid",gap:8}}>
        {editable.map(c=>(
          <div key={c} className="card" style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 16px"}}>
            <span style={{fontSize:14,color:T.creamM}}>{icons[c]||"📂"} {c}</span>
            <button className="btn-danger" onClick={()=>{setCats(p=>p.filter(x=>x!==c));showToast("ลบหมวดหมู่แล้ว","info");}}>✕ ลบ</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Modals ────────────────────────────────────────────────────
function LoginModal({onLogin,onClose,onSwitch}) {
  const [email,setEmail]=useState("pimjai@example.com");
  const [pass,setPass]=useState("pass123");
  const [err,setErr]=useState("");
  const [loading,setLoading]=useState(false);
  const submit = async () => {
    setLoading(true);
    await new Promise(r=>setTimeout(r,500));
    if(!onLogin(email,pass)) setErr("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
    setLoading(false);
  };
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e=>e.stopPropagation()}>
        <div className="modal-handle"/>
        <div style={{textAlign:"center",marginBottom:24}}>
          <div style={{
            width:64,height:64,borderRadius:18,
            background:`linear-gradient(135deg,${T.accent},${T.accentD})`,
            display:"flex",alignItems:"center",justifyContent:"center",
            fontSize:28,margin:"0 auto 12px",
            boxShadow:`0 8px 24px ${T.accent}44`
          }}>🍜</div>
          <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:22,fontWeight:700,color:T.cream}}>ยินดีต้อนรับกลับ</div>
          <div style={{fontSize:13,color:T.creamS,marginTop:4}}>เข้าสู่ระบบเพื่อใช้งาน DormFood</div>
        </div>
        {err && <div style={{background:T.danger+"22",border:`1px solid ${T.danger}44`,color:T.danger,borderRadius:10,padding:"10px 14px",fontSize:13,marginBottom:12}}>{err}</div>}
        <div style={{display:"grid",gap:12,marginBottom:16}}>
          <div><label className="form-label">อีเมล</label><input value={email} onChange={e=>setEmail(e.target.value)} /></div>
          <div><label className="form-label">รหัสผ่าน</label><input type="password" value={pass} onChange={e=>setPass(e.target.value)} onKeyDown={e=>e.key==="Enter"&&submit()} /></div>
        </div>
        <button className="btn-primary" style={{width:"100%",display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginBottom:14}} onClick={submit} disabled={loading}>
          {loading?<Loader/>:"เข้าสู่ระบบ"}
        </button>
        <div style={{textAlign:"center",fontSize:13,color:T.creamS}}>
          ยังไม่มีบัญชี? <span style={{color:T.accent,cursor:"pointer",fontWeight:600}} onClick={onSwitch}>สมัครสมาชิก</span>
        </div>
        <div style={{marginTop:14,background:T.bg,borderRadius:10,padding:"10px 14px",fontSize:12,color:T.creamS,lineHeight:1.9,border:`1px solid ${T.border}`}}>
          <strong style={{color:T.creamM}}>ทดสอบได้เลย:</strong><br/>
          👨‍💼 Admin: admin@dorm.com / admin123<br/>
          👩 User: min@dorm.com / pass123
        </div>
      </div>
    </div>
  );
}

function RegisterModal({onRegister,onClose,onSwitch}) {
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [pass,setPass]=useState("");
  const [err,setErr]=useState("");
  const submit = () => {
    if(!name.trim()||!email.trim()||!pass.trim()){setErr("กรุณากรอกให้ครบ");return;}
    if(!onRegister(name,email,pass)) setErr("อีเมลนี้มีผู้ใช้งานแล้ว");
  };
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e=>e.stopPropagation()}>
        <div className="modal-handle"/>
        <div style={{textAlign:"center",marginBottom:24}}>
          <div style={{fontSize:40,marginBottom:8}}>✨</div>
          <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:22,fontWeight:700,color:T.cream}}>สมัครสมาชิก</div>
          <div style={{fontSize:13,color:T.creamS,marginTop:4}}>เริ่มแชร์เมนูของคุณวันนี้</div>
        </div>
        {err && <div style={{background:T.danger+"22",border:`1px solid ${T.danger}44`,color:T.danger,borderRadius:10,padding:"10px 14px",fontSize:13,marginBottom:12}}>{err}</div>}
        <div style={{display:"grid",gap:12,marginBottom:16}}>
          <div><label className="form-label">ชื่อ</label><input value={name} onChange={e=>setName(e.target.value)} placeholder="ชื่อที่ใช้แสดง" /></div>
          <div><label className="form-label">อีเมล</label><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="your@email.com" /></div>
          <div><label className="form-label">รหัสผ่าน</label><input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="อย่างน้อย 6 ตัว" /></div>
        </div>
        <button className="btn-primary" style={{width:"100%",marginBottom:14}} onClick={submit}>สมัครสมาชิก</button>
        <div style={{textAlign:"center",fontSize:13,color:T.creamS}}>
          มีบัญชีแล้ว? <span style={{color:T.accent,cursor:"pointer",fontWeight:600}} onClick={onSwitch}>เข้าสู่ระบบ</span>
        </div>
      </div>
    </div>
  );
}

function MenuFormModal({categories,initial,onSave,onClose,edit}) {
  const [title,setTitle]=useState(initial?.title||"");
  const [cat,setCat]=useState(initial?.category||categories[0]||"");
  const [budget,setBudget]=useState(initial?.budget||"");
  const [time,setTime]=useState(initial?.time||"");
  const [ing,setIng]=useState(initial?.ingredients||"");
  const [inst,setInst]=useState(initial?.instructions||"");
  const [image,setImage]=useState(initial?.image||null);
  const [emoji,setEmoji]=useState(initial?.emoji||"🍛");
  const [err,setErr]=useState("");

  const submit = () => {
    if(!title.trim()||!ing.trim()||!inst.trim()){setErr("กรุณากรอกข้อมูลที่จำเป็น (*)");return;}
    onSave({title,category:cat,budget:Number(budget)||0,time:Number(time)||0,ingredients:ing,instructions:inst,image,emoji});
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={e=>e.stopPropagation()}>
        <div className="modal-handle"/>
        <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:20,fontWeight:700,marginBottom:20,color:T.cream}}>
          {edit?"✏️ แก้ไขเมนู":"🍽️ เพิ่มเมนูใหม่"}
        </div>
        {err && <div style={{background:T.danger+"22",color:T.danger,borderRadius:10,padding:"10px 14px",fontSize:13,marginBottom:12,border:`1px solid ${T.danger}44`}}>{err}</div>}
        <div style={{display:"grid",gap:14}}>

          {/* Image upload */}
          <ImageUpload value={image} onChange={setImage} label="รูปภาพเมนู (ไม่บังคับ)" />

          {/* Emoji fallback */}
          {!image && (
            <div>
              <label className="form-label">ไอคอนสำรอง (ใช้เมื่อไม่มีรูป)</label>
              <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                {EMOJIS.map(e=>(
                  <button key={e} onClick={()=>setEmoji(e)} style={{
                    width:38,height:38,border:`2px solid ${emoji===e?T.accent:T.border}`,
                    borderRadius:10,background:emoji===e?T.accent+"22":T.card,
                    fontSize:20,cursor:"pointer",transition:"all .15s"
                  }}>{e}</button>
                ))}
              </div>
            </div>
          )}

          <div><label className="form-label">ชื่อเมนู *</label><input value={title} onChange={e=>setTitle(e.target.value)} placeholder="เช่น ผัดกะเพราหมูสับ" /></div>

          <div>
            <label className="form-label">หมวดหมู่</label>
            <select value={cat} onChange={e=>setCat(e.target.value)}>
              {categories.map(c=><option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            <div><label className="form-label">งบประมาณ (฿)</label><input type="number" value={budget} onChange={e=>setBudget(e.target.value)} placeholder="30" /></div>
            <div><label className="form-label">เวลา (นาที)</label><input type="number" value={time} onChange={e=>setTime(e.target.value)} placeholder="15" /></div>
          </div>

          <div><label className="form-label">วัตถุดิบ *</label><textarea value={ing} onChange={e=>setIng(e.target.value)} placeholder="วัตถุดิบแต่ละรายการ (แยกบรรทัด)" style={{minHeight:80}} /></div>
          <div><label className="form-label">วิธีทำ *</label><textarea value={inst} onChange={e=>setInst(e.target.value)} placeholder="1. ขั้นตอนแรก&#10;2. ขั้นตอนถัดไป" style={{minHeight:100}} /></div>

          <div style={{display:"flex",gap:10}}>
            <button className="btn-primary" style={{flex:1}} onClick={submit}>{edit?"💾 บันทึก":"➕ เพิ่มเมนู"}</button>
            <button className="btn-ghost" style={{flex:1}} onClick={onClose}>ยกเลิก</button>
          </div>
        </div>
      </div>
    </div>
  );
}
