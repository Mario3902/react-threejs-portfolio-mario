"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";
import personImage from "@/assets/orbit-hero-person.webp";
import orbitProjectA from "@/assets/securebankdash.jpg";
import orbitProjectB from "@/assets/onewa12.png";
import orbitProjectC from "@/assets/fubex.png";
import orbitProjectD from "@/assets/axelotlanding.png";
import orbitProjectE from "@/assets/netdashlanding.png";
import orbitProjectF from "@/assets/knifethrow_demonstration.jpg";
import orbitProjectG from "@/assets/hackoo.png";
import orbitProjectH from "@/assets/enterpriseapiui.png";
import orbitProjectI from "@/assets/FinancialFlowDemonstration.png";

// Portfolio palette: #050816 ground, #100d25 surfaces, #915EFF signal, #00BFFF secondary.
// Fonts: Inter and Newsreader are loaded from Google Fonts in index.html.
// Images: hero figure and orbit panels all use local assets.
const IMG = {
  man: personImage,
  m: orbitProjectA,
  n: orbitProjectB,
  h: orbitProjectC,
  d: orbitProjectD,
  e: orbitProjectE,
  f: orbitProjectF,
  g: orbitProjectG,
  j: orbitProjectH,
  k: orbitProjectI,
};

const CHAT = '<svg viewBox="0 0 12 12"><path d="M6 1.3C3.2 1.3 1.2 3.1 1.2 5.4c0 1.2.6 2.3 1.6 3l-.4 2 2.1-1.1c.5.1 1 .2 1.5.2 2.8 0 4.8-1.8 4.8-4.1S8.8 1.3 6 1.3z" fill="#fff"/></svg>';
type Panel = [number, number, number, number, string, any?];
// [angle, arc, y, height, kind, extra] — the cards carry the portfolio's stack.
const P: Panel[] = [[-18.1,33.5,-34.3,84.2,'card',['ic-g','React','Interfaces rápidas.','h']],
  [-4.9,29.2,102,74.5,'card',['ic-p','Python','Dados e automação.']],
  [47.3,38.9,43.6,74.1,'card',['ic-o','Cloud','Infra e deploy.']],
  [-41.5,29.6,86.4,89.7,'tile','m'],[44.3,29,157.6,75.6,'tile','n'],
  [-103.8,24,-30,92,'card',['ic-b','Design','UI/UX e 3D.']],[112.6,20.8,-22,90,'tile','g'],[-105.2,21,90.9,73,'tile','d'],
  [-127.3,16,72.5,78,'tile','e'],[115.5,25,120,70,'card',['ic-k','3D','Cenas em Three.js.']],[150,22,-30,92,'card',['ic-t','Redes','Segurança.']],
  [178,26,70,84,'tile','f'],[-150,22,-25,100,'tile','j'],[-175,18,150,50,'tile','k']];

function inner(k: string, x: any, W: string, H: number) {
  if (k === 'card') {
    const hz = x[3] ? 'background:linear-gradient(90deg,rgba(16,13,37,.96) 38%,rgba(16,13,37,.35)),url(' + IMG.h + ') center/cover;' : '';
    return '<div class="pn glass" style="width:' + W + 'px;height:' + H + 'px;' + hz + '"><div class="ct"><i class="' + x[0] + '">' + CHAT + '</i><b style="top:' + (H / 2 - 21) + 'px">' + x[1] + '</b><small style="top:' + (H / 2 + 4) + 'px">' + x[2] + '</small></div></div>';
  }
  if (k === 'tile') return '<div class="pn tile" style="width:' + W + 'px;height:' + H + 'px;background-image:url(' + (IMG as any)[x] + ');background-position:' + (x === 'n' ? '70% 100%' : '50% 40%') + '"></div>';
  return '<div class="pn ' + k + '" style="width:' + W + 'px;height:' + H + 'px"></div>';
}

// The design is a fixed 1440x981 stage; it is scaled to the section's width.
const CSS = `
:where(.oh *){box-sizing:border-box;margin:0;padding:0}
.oh{position:relative;width:100%;height:calc(981px * var(--oh-s,1));overflow:hidden;background:radial-gradient(60% 55% at 50% 62%,rgba(145,94,255,.16),transparent 70%),radial-gradient(35% 35% at 82% 18%,rgba(0,191,255,.08),transparent 70%),#050816}
.oh,.oh *{font-family:"Inter",Inter,system-ui,sans-serif}
.oh .h1,.oh .h1 *{font-family:"Newsreader",Newsreader,serif}
.oh .oh-stage{position:absolute;left:0;top:0;width:1440px;height:981px;transform:scale(var(--oh-s,1));transform-origin:0 0;font-family:"Inter",Inter,system-ui,sans-serif;color:#f3f3f3;-webkit-font-smoothing:antialiased;line-height:normal;letter-spacing:normal;text-align:left;font-weight:400}
.oh a{color:inherit;text-decoration:none}
.oh .abs{position:absolute}
.oh .oh-mobile{display:none}

/* nav (hidden on the portfolio home, which uses the site's own Navbar) */
.oh .logo{left:84px;top:30px;font-size:22px;font-weight:600;letter-spacing:-.035em;line-height:28px;color:#f3f3f3}
.oh .logo sup{font-size:10px;font-weight:500;vertical-align:top;position:relative;top:-1px;margin-left:1px;line-height:inherit}
.oh .menu{left:555px;top:26px;width:330px;height:38px;border-radius:19px;background:rgba(16,13,37,.8);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),0 1px 2px rgba(0,0,0,.3);display:flex;align-items:center;justify-content:center;padding:0 4px}
.oh .menu a{height:30px;padding:0;border-radius:15px;display:grid;place-items:center;font-size:13.4px;font-weight:500;color:#cfc9e6;letter-spacing:-.01em;transition:background .25s,color .25s}
.oh .menu a:hover{background:rgba(145,94,255,.18);color:#fff}
.oh .menu a:nth-child(1){width:64px}.oh .menu a:nth-child(2){width:86px}.oh .menu a:nth-child(3){width:102px}.oh .menu a:nth-child(4){width:66px}
.oh .menu a.on{background:#915EFF;color:#fff;box-shadow:0 4px 14px -4px rgba(145,94,255,.8)}
.oh .app{left:1224px;top:26px;width:133px;height:38px;border-radius:19px;background:#915EFF;color:#fff;display:flex;align-items:center;justify-content:center;gap:7px;font-size:13.5px;font-weight:500;letter-spacing:-.01em;transition:background .25s}
.oh .app:hover{background:#7c4dff}
.oh .app svg,.oh .btn svg{width:12px;height:12px;transition:transform .3s cubic-bezier(.3,1.4,.5,1)}
.oh .app:hover svg{transform:translate(2px,-2px)}

/* headline */
.oh .h1{left:0;right:0;top:131px;padding:0 24px;text-align:center;font-family:"Newsreader",Newsreader,serif;color:#f3f3f3}
.oh .h1 .l1{display:block;font-weight:500;font-size:101.8px;line-height:88px;font-variation-settings:'opsz' 72;letter-spacing:-.077em;word-spacing:.09em;transform:translateX(-4.5px) scaleX(.935)}
.oh .h1 .l2{display:block;font-style:italic;font-weight:400;font-size:98.4px;line-height:88px;font-variation-settings:'opsz' 72;letter-spacing:-.072em;word-spacing:.09em;transform:translateX(2.5px) scaleX(.987);background:linear-gradient(92deg,#c4b5fd 0%,#915EFF 45%,#00BFFF 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent;padding-right:.06em}
.oh .sub{left:0;right:0;top:325px;text-align:center;font-size:16.5px;line-height:21.5px;color:#aaa6c3;letter-spacing:-.01em}
.oh .btn{top:392px;height:48px;border-radius:24px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15.5px;font-weight:500;letter-spacing:-.015em;cursor:pointer}
.oh .go{left:541px;width:180px;background:linear-gradient(135deg,#915EFF,#7c4dff);color:#fff;box-shadow:0 10px 30px -10px rgba(145,94,255,.85);transition:transform .3s,box-shadow .3s}
.oh .go:hover{transform:translateY(-2px);box-shadow:0 14px 34px -10px rgba(145,94,255,.95)}
.oh .go:hover svg{transform:translateX(3px)}
.oh .watch{left:736px;width:160px;background:rgba(255,255,255,.04);color:#f3f3f3;box-shadow:inset 0 0 0 1px rgba(145,94,255,.32),0 6px 18px -12px rgba(0,0,0,.6);transition:background .25s}
.oh .watch:hover{background:rgba(145,94,255,.14)}
.oh .watch i{width:21px;height:21px;border-radius:50%;background:#915EFF;display:grid;place-items:center}
.oh .watch i svg{width:8px;height:8px;margin-left:1.5px}

/* centre: the figure inside its orbit of cards */
.oh .scene{left:0;top:0;width:1440px;height:981px;perspective:1980px;perspective-origin:720px 490px;pointer-events:none}
.oh .world{position:absolute;inset:0;transform-style:preserve-3d}
.oh .man{position:absolute;left:489px;top:314px;width:462px;height:822px;max-width:none;transform:translateZ(0);filter:drop-shadow(0 30px 70px rgba(145,94,255,.32))}
.oh .ringwrap{position:absolute;left:729px;top:689px;width:0;height:0;transform-style:preserve-3d}
.oh .orb{position:absolute;left:0;top:0;transform-style:preserve-3d;transform:rotateX(15.7deg) rotateZ(-2.8deg)}
.oh .spin,.oh .pnl{position:absolute;left:0;top:0;transform-style:preserve-3d}
.oh .path{position:absolute;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(145,94,255,.25);clip-path:inset(0 0 50% 0)}
.oh .st{position:absolute;overflow:hidden;transition:opacity .5s}
.oh .pn{position:absolute;left:0;top:0;border-radius:14px;overflow:hidden}
.oh .pn.glass{background:linear-gradient(100deg,#151030,#211a47 42%,#100d25);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1),inset 0 -14px 24px rgba(0,0,0,.35)}
.oh .pn.tile{background:#100d25 center/cover no-repeat;box-shadow:inset 0 0 0 2px rgba(145,94,255,.3);filter:saturate(.82) brightness(.92)}
.oh .pn.drk{background:linear-gradient(90deg,#151030,#3b2d7a 65%,#100d25)}
.oh .pn .ct{position:absolute;inset:0;transition:opacity .35s}
.oh .bk .pn .ct{opacity:0}
.oh .bk .pn,.oh .bk .pn.tile,.oh .bk .pn.drk{background:#0b0920!important;box-shadow:none}
.oh .pn i{position:absolute;left:20px;top:50%;width:27px;height:27px;margin-top:-13.5px;border-radius:8px;display:grid;place-items:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.35)}
.oh .pn i svg{width:13px;height:13px}
.oh .pn b{position:absolute;left:58px;font-size:19.5px;font-weight:500;letter-spacing:-.025em;color:#f3f3f3;line-height:20px}
.oh .pn small{position:absolute;left:58px;font-size:10.4px;color:#aaa6c3;letter-spacing:-.005em;white-space:nowrap}
.oh .ic-g{background:linear-gradient(150deg,#e2fc94,#acdf40)}.oh .ic-p{background:linear-gradient(150deg,#d2c3ff,#9c84f4)}.oh .ic-o{background:linear-gradient(150deg,#ffc996,#ff964a)}.oh .ic-b{background:linear-gradient(150deg,#b9d4ff,#5e8ff0)}.oh .ic-k{background:linear-gradient(150deg,#ffc0d2,#ef6f98)}.oh .ic-t{background:linear-gradient(150deg,#a8f0de,#38c4a2)}
.oh .lines{left:0;top:0;width:1440px;height:981px;pointer-events:none;overflow:visible}
.oh .lines path{fill:none;stroke:#2c2556;stroke-width:1.1}
.oh .lines .pulse{stroke:#915EFF;stroke-width:1.6;stroke-linecap:round;stroke-dasharray:26 600;animation:oh-pulse 5.5s cubic-bezier(.45,0,.3,1) 2.6s infinite both}
.oh .lines .pulse.r{animation-delay:4.4s}

/* floating cards */
.oh .card{position:absolute;border-radius:24px;background:rgba(16,13,37,.92);box-shadow:0 1px 0 rgba(255,255,255,.06) inset,0 0 0 1px rgba(145,94,255,.16),0 24px 50px -22px rgba(0,0,0,.9)}
.oh .cardL{left:110px;top:264px;width:201px;height:197px;transform:rotate(-6deg)}
.oh .cardR{left:1137px;top:366px;width:187px;height:185px;transform:rotate(8deg);border-radius:22px}
.oh .cardL .wave{position:absolute;left:30px;top:31px;width:33px;height:33px;border-radius:50%;background:#151030;display:flex;align-items:center;justify-content:center;gap:2.4px}
.oh .wave b{width:2px;border-radius:2px;background:#915EFF;animation:oh-eq 1.2s ease-in-out infinite}
.oh .wave b:nth-child(1){height:5px;animation-delay:-.2s}.oh .wave b:nth-child(2){height:11px;animation-delay:-.5s}.oh .wave b:nth-child(3){height:16px;animation-delay:-.1s}.oh .wave b:nth-child(4){height:11px;animation-delay:-.7s}.oh .wave b:nth-child(5){height:5px;animation-delay:-.35s}
.oh .card h4{position:absolute;font-size:17px;line-height:20px;font-weight:500;letter-spacing:-.025em;color:#f3f3f3}
.oh .card p{position:absolute;font-size:13.5px;line-height:17px;color:#aaa6c3;letter-spacing:-.01em}
.oh .cardL h4{left:31px;top:83px;font-size:17.5px;line-height:20.5px}.oh .cardL p{left:31px;top:128px}
.oh .cardR h4{left:27px;top:81px;font-size:17.5px;line-height:20.5px}.oh .cardR p{left:25px;top:129px}
.oh .stack{position:absolute;left:30px;top:26px;display:flex}
.oh .stack i{width:30px;height:30px;border-radius:50%;background:#151030 center/cover;box-shadow:0 0 0 2px #100d25;margin-right:-8px;filter:grayscale(.25)}
.oh .stack i.tech{display:grid;place-items:center;font-style:normal;font-size:9px;font-weight:700;letter-spacing:-.02em;color:#fff;filter:none}
.oh .stack i.plus{background:#151030;display:grid;place-items:center;font-style:normal;font-size:17px;font-weight:300;color:#fff;box-shadow:0 4px 12px -4px rgba(0,0,0,.6),0 0 0 2px #100d25;filter:none}

/* badge */
.oh .badge{left:1265px;top:165px;width:90px;height:90px}
.oh .badge .orb{width:90px;height:90px;animation:oh-spin 22s linear infinite}
.oh .badge text{font-family:"Inter",Inter,sans-serif;font-size:8.6px;font-weight:600;letter-spacing:.2em;fill:#aaa6c3}
.oh .badge .star{position:absolute;left:30.5px;top:30.5px;width:29px;height:29px}

/* corners */
.oh .tl-line{left:84px;top:731px;width:29px;height:2px;background:rgba(145,94,255,.7);border-radius:1px}
.oh .trusted{left:84px;top:747px;font-size:15.5px;line-height:19.5px;color:#aaa6c3;letter-spacing:-.01em}
.oh .br-star{left:1271px;top:771px;width:22px;height:24px}
.oh .br-line{left:1224px;top:814px;width:28px;height:2px;background:rgba(145,94,255,.7);border-radius:1px}
.oh .calm{left:1270px;top:810px;font-size:16.2px;line-height:18.5px;color:#aaa6c3;letter-spacing:-.01em}

/* motion */
@keyframes oh-rise{from{opacity:0;translate:0 18px;filter:blur(12px)}to{opacity:1;translate:0 0;filter:blur(0)}}
@keyframes oh-drop{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:none}}
@keyframes oh-head{from{opacity:0;transform:translateY(70px) scale(.96);filter:blur(14px)}to{opacity:1;transform:none;filter:none}}
@keyframes oh-popL{from{opacity:0;transform:rotate(-16deg) translate(-30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(-6deg);filter:none}}
@keyframes oh-popR{from{opacity:0;transform:rotate(18deg) translate(30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(8deg);filter:none}}
@keyframes oh-floatA{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -9px;rotate:-1.2deg}}
@keyframes oh-floatB{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -8px;rotate:1.4deg}}
@keyframes oh-draw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}
@keyframes oh-pulse{0%{stroke-dashoffset:26;opacity:0}8%{opacity:1}55%{opacity:1}70%,100%{stroke-dashoffset:-330;opacity:0}}
@keyframes oh-spin{to{transform:rotate(360deg)}}
@keyframes oh-twinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.78) rotate(45deg)}}
@keyframes oh-eq{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.45)}}
@keyframes oh-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes oh-ringin{from{transform:translateY(60px) scale(.72)}to{transform:none}}
@keyframes oh-facein{from{opacity:0}to{opacity:1}}

.oh .in-nav{animation:oh-drop .8s cubic-bezier(.2,.8,.2,1) .1s both}
.oh .h1 .l1{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .25s both}
.oh .h1 .l2{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .42s both}
.oh .sub{animation:oh-rise .9s cubic-bezier(.2,.8,.2,1) .62s both}
.oh .go{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .78s both}
.oh .watch{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .86s both}
.oh .man{animation:oh-head 1.5s cubic-bezier(.2,.8,.2,1) .45s both}
.oh .ringwrap{animation:oh-ringin 1.8s cubic-bezier(.2,.8,.2,1) .7s both}
.oh .st,.oh .path{animation:oh-facein 1.2s ease .9s both}
.oh .cardL{animation:oh-popL 1.1s cubic-bezier(.2,1.25,.35,1) 1.05s both}
.oh .cardR{animation:oh-popR 1.1s cubic-bezier(.2,1.25,.35,1) 1.2s both}
.oh .cardL .float{animation:oh-floatA 6s ease-in-out 2.2s infinite}
.oh .cardR .float{animation:oh-floatB 6.8s ease-in-out 2.6s infinite}
.oh .float{position:absolute;inset:0;border-radius:inherit}
.oh .lines .base{stroke-dasharray:var(--len);animation:oh-draw 1.3s cubic-bezier(.5,0,.2,1) 1.5s both}
.oh .badge{animation:oh-pop .9s cubic-bezier(.2,1.3,.4,1) 1s both}
.oh .badge .star,.oh .br-star{animation:oh-twinkle 4s ease-in-out 2s infinite}
.oh .corner{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) 1.25s both}

/* screenshots and ?still: show the settled design */
.oh.still *,.oh.still *::before{animation:none!important}
.oh.still .lines .pulse{display:none}

@media (prefers-reduced-motion: reduce){
  .oh *,.oh *::before{animation:none!important}
  .oh .lines .pulse{display:none}
}

/* stacked layout for tablets and phones */
@media (max-width: 1100px){
  .oh{height:auto}
  .oh .oh-stage{display:none}
  .oh .oh-mobile{display:block;padding:112px 24px 40px;color:#f3f3f3}
  .oh .oh-mobile-inner{max-width:560px;margin:0 auto;text-align:center}
  .oh .oh-m-title{font-family:"Newsreader",Newsreader,serif;font-weight:500;font-size:clamp(42px,9vw,64px);line-height:.98;letter-spacing:-.055em;color:#f3f3f3}
  .oh .oh-m-title em{display:block;font-style:italic;font-weight:400;background:linear-gradient(92deg,#c4b5fd 0%,#915EFF 45%,#00BFFF 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent;padding-right:.06em}
  .oh .oh-m-sub{margin:18px auto 0;max-width:30rem;font-size:15.5px;line-height:1.55;color:#aaa6c3}
  .oh .oh-m-actions{margin-top:26px;display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
  .oh .oh-m-go,.oh .oh-m-watch{height:46px;border-radius:23px;display:inline-flex;align-items:center;justify-content:center;gap:9px;padding:0 22px;font-size:14.5px;font-weight:500;letter-spacing:-.01em}
  .oh .oh-m-go{background:linear-gradient(135deg,#915EFF,#7c4dff);color:#fff;box-shadow:0 10px 28px -12px rgba(145,94,255,.9)}
  .oh .oh-m-go svg{width:12px;height:12px}
  .oh .oh-m-watch{background:rgba(255,255,255,.04);color:#f3f3f3;box-shadow:inset 0 0 0 1px rgba(145,94,255,.32)}
  .oh .oh-m-watch:hover{background:rgba(145,94,255,.14)}
  .oh .oh-m-man{display:block;width:min(100%,340px);height:400px;object-fit:cover;object-position:50% 45%;margin:10px auto 0;filter:drop-shadow(0 24px 50px rgba(145,94,255,.35))}
  .oh .oh-m-foot{display:flex;justify-content:space-between;gap:16px;margin-top:18px;padding-top:16px;border-top:1px solid rgba(145,94,255,.22);text-align:left;font-size:12.5px;line-height:1.45;color:#aaa6c3}
  .oh .oh-m-foot span:last-child{text-align:right}
}
`;

const Arrow = ({ d }: { d: string }) => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);

export interface OrbitHeroProps {
  id?: string;
  brand?: string;
  titleLine1?: string;
  titleLine2?: string;
  /** Use "\n" for the line break. */
  subtitle?: string;
  primaryCta?: string;
  secondaryCta?: string;
  primaryHref?: string;
  secondaryHref?: string;
  badgeText?: string;
  cornerTop?: string;
  cornerBottom?: string;
  /** Show the hero's own nav; off by default because the portfolio has its own Navbar. */
  showNav?: boolean;
  /** Seconds for one full turn of the card ring. */
  ringSeconds?: number;
  className?: string;
}

export function OrbitHero({
  id = "home",
  brand = "Mário",
  titleLine1 = "Olá, sou o",
  titleLine2 = "Mário Fernandes.",
  subtitle = "Software Engineer com mais de 3 anos de experiência,\nem desenvolvimento, cloud e automação.",
  primaryCta = "Ver projetos",
  secondaryCta = "Sobre mim",
  primaryHref = "#projects",
  secondaryHref = "#about",
  badgeText = "MÁRIO FERNANDES • PORTFÓLIO —",
  cornerTop = "Software Engineer\n3+ anos de experiência.",
  cornerBottom = "Código, design\ne curiosidade.",
  showNav = false,
  ringSeconds = 46,
  className,
}: OrbitHeroProps) {
  const root = useRef<HTMLElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);

  // Scale the 1440px stage to the section's width.
  useLayoutEffect(() => {
    const el = root.current!;
    if (navigator.webdriver || /[?&]still/.test(location.search)) el.classList.add("still");
    const ro = new ResizeObserver(([e]) => el.style.setProperty("--oh-s", String(e.contentRect.width / 1440)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // A ring of curved glass panels around the figure. Each panel is cut into thin vertical strips placed on a
  // cylinder (R), so it bends. The ring is tilted (pitch/roll on .orb) and seen from below.
  useLayoutEffect(() => {
    const rootEl = root.current!, spin = spinRef.current!;
    const R = 339, MAXSTEP = 3.4, SPEED = 360 / ringSeconds;
    spin.innerHTML = "";
    spin.parentNode!.querySelector(".path")?.remove();
    const path = document.createElement("div"); path.className = "path";
    path.style.cssText = "width:" + 2 * (R + 3) + "px;height:" + 2 * (R + 3) + "px;left:" + -(R + 3) + "px;top:" + -(R + 3) + "px;transform:translateY(-52px) rotateX(90deg)";
    spin.parentNode!.insertBefore(path, spin);
    const panels = P.map((p) => {
      const phi = p[0], arc = p[1], y = p[2], H = p[3], k = p[4], n = Math.ceil(arc / MAXSTEP), d = arc / n, rad = Math.PI / 180,
        W = R * arc * rad, slice = W / n, chord = 2 * R * Math.sin(d * rad / 2) + 1.2, el = document.createElement("div");
      let html = "";
      el.className = "pnl";
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + .5);
        html += '<div class="st" style="width:' + chord.toFixed(2) + 'px;height:' + H + 'px;left:' + (-chord / 2).toFixed(2) + 'px;top:' + (y - H / 2) + 'px;transform:rotateY(' + a.toFixed(3) + 'deg) translateZ(' + (R * Math.cos(d * rad / 2)).toFixed(2) + 'px)"><div style="position:absolute;top:0;left:' + (-(i * slice) - (chord - slice) / 2).toFixed(2) + 'px">' + inner(k, p[5], W.toFixed(1), H) + '</div></div>';
      }
      el.innerHTML = html; spin.appendChild(el);
      return { el, phi, back: null as boolean | null };
    });
    const place = (a: number) => {
      spin.style.transform = "rotateY(" + a.toFixed(2) + "deg)";
      panels.forEach((p) => { const b = Math.cos((p.phi + a) * Math.PI / 180) < 0.02; if (b !== p.back) { p.back = b; p.el.classList.toggle("bk", b); } });
    };
    place(0);
    if (rootEl.classList.contains("still")) return () => path.remove();
    let raf = 0;
    const t0 = performance.now();
    const f = (now: number) => { place((now - t0) / 1000 * SPEED); raf = requestAnimationFrame(f); };
    f(t0);
    return () => { cancelAnimationFrame(raf); path.remove(); };
  }, [ringSeconds]);

  const lines = (s: string) => s.split("\n").map((l, i) => (<span key={i}>{i > 0 && <br />}{l}</span>));

  return (
    <section
      id={id}
      ref={root}
      className={"oh" + (className ? " " + className : "")}
    >
      <style>{CSS}</style>
      <div className="oh-stage">
        {showNav && (
          <>
            <a href={`#${id}`} className="abs logo in-nav">{brand}<sup>°</sup></a>
            <nav className="abs menu in-nav">
              <a href="#about">Sobre</a>
              <a href="#education">Formação</a>
              <a href="#work">Experiência</a>
              <a href="#projects">Projetos</a>
            </nav>
            <a href="#contact" className="abs app in-nav">Contacto <Arrow d="M3 9L9 3M4 3h5v5" /></a>
          </>
        )}

        <h1 className="abs h1"><span className="l1">{titleLine1}</span><span className="l2">{titleLine2}</span></h1>
        <p className="abs sub">{lines(subtitle)}</p>
        <a href={primaryHref} className="abs btn go">{primaryCta} <Arrow d="M1.5 6h9M7 2.5L10.5 6 7 9.5" /></a>
        <a href={secondaryHref} className="abs btn watch"><i><svg viewBox="0 0 8 8"><path d="M4 1v6M1.5 4.5L4 7l2.5-2.5" fill="none" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg></i>{secondaryCta}</a>

        <svg className="abs lines" viewBox="0 0 1440 981">
          <path className="base" style={{ "--len": "240" } as CSSProperties} d="M219 446C219 520 262 598 420 612" />
          <path className="base" style={{ "--len": "230" } as CSSProperties} d="M1216 548C1214 604 1176 646 1016 662" />
          <path className="pulse" d="M219 446C219 520 262 598 420 612" />
          <path className="pulse r" d="M1216 548C1214 604 1176 646 1016 662" />
        </svg>
        <div className="abs scene"><div className="world">
          <img className="man" src={IMG.man} alt="Mário Fernandes" />
          <div className="ringwrap"><div className="orb"><div className="spin" ref={spinRef} /></div></div>
        </div></div>

        <div className="card cardL"><div className="float card" style={{ position: "absolute", inset: 0, boxShadow: "none", background: "transparent" }}>
          <span className="wave"><b /><b /><b /><b /><b /></span>
          <h4>Do código<br />ao design.</h4>
          <p>Software, cloud<br />e automação.</p>
        </div></div>
        <div className="card cardR"><div className="float card" style={{ position: "absolute", inset: 0, boxShadow: "none", background: "transparent" }}>
          <span className="stack">
            <i className="tech" style={{ background: "linear-gradient(135deg,#f7df1e,#d4b800)", color: "#111" }}>JS</i>
            <i className="tech" style={{ background: "linear-gradient(135deg,#3178c6,#235a9e)" }}>TS</i>
            <i className="tech" style={{ background: "linear-gradient(135deg,#3776ab,#2b5d8a)" }}>Py</i>
            <i className="plus">+</i>
          </span>
          <h4>Tecnologia<br />com propósito.</h4>
          <p>Do front-end<br />à infraestrutura.</p>
        </div></div>

        <div className="abs badge">
          <svg className="orb" viewBox="0 0 90 90"><defs><path id="oh-circ" d="M45 45m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0" /></defs>
            <text><textPath href="#oh-circ" startOffset="0" textLength="222">{badgeText}</textPath></text></svg>
          <svg className="star" viewBox="-15 -15 30 30"><path d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z" fill="#915EFF" /></svg>
        </div>

        <span className="abs tl-line corner" />
        <p className="abs trusted corner">{lines(cornerTop)}</p>

        <svg className="abs br-star" viewBox="-11 -12 22 24"><path d="M0-12C.8-3.2 2.4-1.2 10 0C2.4 1.2.8 3.2 0 12C-.8 3.2-2.4 1.2-10 0C-2.4-1.2-.8-3.2 0-12Z" fill="#a78bfa" /></svg>
        <span className="abs br-line corner" />
        <p className="abs calm corner">{lines(cornerBottom)}</p>
      </div>

      <div className="oh-mobile">
        <div className="oh-mobile-inner">
          <h1 className="oh-m-title">{titleLine1}<em>{titleLine2}</em></h1>
          <p className="oh-m-sub">{lines(subtitle)}</p>
          <div className="oh-m-actions">
            <a href={primaryHref} className="oh-m-go">{primaryCta} <Arrow d="M1.5 6h9M7 2.5L10.5 6 7 9.5" /></a>
            <a href={secondaryHref} className="oh-m-watch">{secondaryCta}</a>
          </div>
          <img className="oh-m-man" src={IMG.man} alt="" />
          <div className="oh-m-foot">
            <span>{lines(cornerTop)}</span>
            <span>{lines(cornerBottom)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default OrbitHero;
