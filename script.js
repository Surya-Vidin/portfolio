:root{--purple:#8b5cf6;--g:linear-gradient(90deg,#e83fd0,#5b8def);--ga:linear-gradient(90deg,#f59e0b,#e83fd0,#5b8def);color-scheme:dark;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
html{scroll-padding-top:80px;scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{margin:0;background:#000;color:#fff;font-family:Inter,system-ui,sans-serif;line-height:1.6;overflow-x:hidden}
a,a:hover{color:inherit;text-decoration:none}
:focus-visible{outline:2px solid var(--purple);outline-offset:3px}
section{padding:56px 0;color:var(--text)}
@media(min-width:768px){section{padding:88px 0}}
h1,h2,h3{font-weight:800;letter-spacing:-.025em;line-height:1.12;margin:0}
h2{font-size:clamp(27px,5vw,44px);text-align:center;margin-bottom:14px}
h1{font-size:clamp(36px,9vw,68px)}
em{font-family:"Playfair Display",serif;font-style:italic;font-weight:600;background:var(--ga);-webkit-background-clip:text;background-clip:text;color:transparent;padding-right:.06em}
.sub{color:var(--muted);text-align:center;max-width:640px;margin:0 auto 36px}
.bt{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:48px;padding:12px 24px;border-radius:12px;font-weight:600;font-size:15px;transition:transform .2s;color:#fff}
.bt:hover{transform:translateY(-2px);color:#fff}
.bt.g{background:var(--g)}.bt.o{border:1px solid #2d2745;background:#0d0b16}.bt.k{background:#000}
.i{width:1.2em;height:1.2em;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
/* themes */
.dk{--card:#0d0b16;--line:#26213a;--text:#fff;--muted:#a3a9b8;--pill:#1a1530;--pilltx:#c4b5fd;--sh:0 10px 30px rgba(0,0,0,.5);background:#000 radial-gradient(60% 50% at 80% 0,rgba(139,92,246,.2),transparent 70%)}
.lt{--card:#fff;--line:#e5e7eb;--text:#0f172a;--muted:#475569;--pill:#f5f3ff;--pilltx:#5b3fd0;--sh:0 10px 30px rgba(15,23,42,.07);background:linear-gradient(135deg,#f0fdf4 0%,#fafaf5 55%,#fefce8 100%)}
/* header */
.navbar{background:rgba(0,0,0,.92);backdrop-filter:blur(10px);border-bottom:1px solid #1f1b2e;top:env(safe-area-inset-top,0px);padding:10px 0}
.logo{font-weight:800;font-size:17px;color:#fff}
.logo span{background:var(--g);-webkit-background-clip:text;background-clip:text;color:transparent}
.navbar-toggler{border:1px solid #2d2745;padding:6px 10px}.navbar-toggler:focus{box-shadow:none}.navbar-toggler-icon{filter:invert(1)}
.navbar .nav-link{color:#fff;font-weight:500;padding:12px 0}.navbar .nav-link:hover{color:var(--purple)}
@media(min-width:992px){.navbar .nav-link{padding:8px 14px}}
/* hero */
.hero{padding:40px 0 56px;overflow:hidden;background:#000 radial-gradient(60% 50% at 75% 30%,rgba(139,92,246,.22),transparent 70%)}
@media(min-width:768px){.hero{padding:72px 0 88px}}
.tag{display:inline-block;border:1px solid #26213a;background:#0d0b16;color:#a3a9b8;font-size:13px;padding:6px 14px;border-radius:99px;margin-bottom:20px}
.lead{color:#a3a9b8;font-size:17px;font-weight:400;max-width:540px;margin:20px 0 28px}
.visual{position:relative;width:100%;max-width:460px;aspect-ratio:1;margin:0 auto;perspective:900px}
.stage{position:absolute;inset:0;transition:transform .2s ease-out}
.photo{position:absolute;inset:10%;z-index:10;border-radius:50%;overflow:hidden;background:#0a0a12;border:3px solid #2d2745;box-shadow:0 0 90px rgba(139,92,246,.45),0 30px 50px rgba(0,0,0,.6)}
.photo img{width:100%;height:100%;object-fit:cover;object-position:50% 22%;display:block}
.oring{position:absolute;left:50%;top:50%;border-radius:50%;border:1px dashed rgba(139,92,246,.5);transform:translate(-50%,-50%);box-shadow:0 0 30px rgba(139,92,246,.15)}
.fl{position:absolute;left:50%;top:50%;display:flex;align-items:center;gap:8px;padding:6px 12px 6px 7px;border-radius:12px;background:linear-gradient(145deg,#171226,#0a0a12);border:1px solid #2d2745;font-size:12px;font-weight:600;white-space:nowrap;box-shadow:0 14px 28px rgba(0,0,0,.6),0 0 20px rgba(139,92,246,.2);will-change:transform}
@media(min-width:576px){.fl{font-size:13px}}
.fl b{display:grid;place-items:center;width:26px;height:26px;border-radius:8px;background:var(--g);box-shadow:0 4px 10px rgba(232,63,208,.45)}
.fl b .i{width:15px;height:15px}
/* cards */
.card{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:22px;color:var(--text);transition:transform .3s,box-shadow .3s;box-shadow:var(--sh)}
@media(min-width:768px){.card{padding:28px}.card:hover{transform:perspective(800px) translateY(-6px) rotateX(3deg) rotateY(-3deg);box-shadow:0 22px 44px rgba(139,92,246,.22)}}
.card h3{font-size:19px;margin-bottom:6px}.card p{color:var(--muted);font-size:15px;margin:6px 0 0}
.ic{width:48px;height:48px;border-radius:13px;background:var(--g);color:#fff;display:grid;place-items:center;margin-bottom:16px;box-shadow:0 10px 20px rgba(139,92,246,.35)}
.ic .i{width:24px;height:24px}
.stat{text-align:center;padding:20px 14px}
.stat .n{font-size:clamp(32px,8vw,46px);font-weight:800;line-height:1.1;background:var(--g);-webkit-background-clip:text;background-clip:text;color:transparent}
.stat h3{font-size:16px;margin:8px 0 4px}.stat p{font-size:14px}
/* about photo */
.aboutimg{max-width:360px;margin:0 auto;border-radius:24px;overflow:hidden;border:2px solid #2d2745;box-shadow:0 0 70px rgba(139,92,246,.3),0 24px 44px rgba(0,0,0,.55)}
.aboutimg img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover;object-position:50% 12%}
.about h2{text-align:center}.about p{color:var(--muted)}
@media(min-width:992px){.about h2{text-align:left}}
.ticks{list-style:none;padding:0;margin:18px 0 0;display:grid;gap:10px;font-weight:600;font-size:15px}
.ticks li{display:flex;gap:10px;align-items:flex-start}.ticks .i{color:var(--purple);margin-top:3px}
.tools{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.tools span{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;padding:5px 11px;border-radius:99px;background:var(--pill);color:var(--pilltx)}
.cmp ul{margin:12px 0 0;padding-left:18px;color:var(--muted);font-size:15px}
.cmp .bad{border-top:4px solid #ef4444}.cmp .good{border-top:4px solid #22c55e}
.panel{background:#0d0b16;color:#fff;border:1px solid #2d2745;border-radius:22px;padding:28px 16px;box-shadow:0 24px 50px rgba(0,0,0,.5),0 0 40px rgba(139,92,246,.18)}
.panel h3{text-align:center;font-size:17px;margin-bottom:22px}
.flow{display:flex;flex-wrap:wrap;gap:12px 8px;justify-content:center;align-items:flex-start}
.flow div{display:flex;flex-direction:column;align-items:center;gap:8px;font-size:12px;font-weight:600;min-width:84px;text-align:center}
.flow div b{width:52px;height:52px;border-radius:14px;background:var(--g);display:grid;place-items:center;box-shadow:0 12px 24px rgba(232,63,208,.4);transform:perspective(300px) rotateX(12deg) rotateY(-12deg)}
.flow .i{width:26px;height:26px}.flow>i{color:#8b5cf6;font-style:normal;font-size:22px;align-self:center}
@media(max-width:575px){.flow{display:grid;grid-template-columns:repeat(3,1fr)}.flow>i{display:none}}
.brow{display:grid;grid-template-columns:150px 1fr;gap:12px 20px;align-items:center;border-top:1px solid var(--line);padding-top:20px;margin-top:20px}
.brow h3{font-size:16px;color:var(--purple)}
.chips{display:flex;flex-wrap:wrap;gap:10px}
.chips span{padding:9px 14px;border-radius:10px;background:var(--card);border:1px solid var(--line);font-weight:600;font-size:14px}
@media(max-width:575px){.brow{grid-template-columns:1fr}}
.pill{display:inline-block;font-size:12px;font-weight:700;color:var(--pilltx);background:var(--pill);padding:3px 11px;border-radius:99px;margin:0 0 12px}
.pj dl{margin:10px 0 0;font-size:14px}.pj dt{font-weight:700;margin-top:10px}.pj dd{margin:2px 0 0;color:var(--muted)}
.big{font-size:26px;font-weight:800;background:var(--g);-webkit-background-clip:text;background-clip:text;color:transparent;display:block;line-height:1.2}
.kw{display:inline-flex;gap:6px;align-items:center;margin:8px 8px 0 0;padding:9px 13px;border-radius:10px;background:var(--pill);color:var(--pilltx);font-size:13px;font-weight:600}
.kw:hover{filter:brightness(1.15);color:var(--pilltx)}.kw .i{width:14px;height:14px}
.lp{display:flex;flex-direction:column}
/* process: side by side (2 columns on mobile, 5 across on desktop) */
.steps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;counter-reset:s}
.steps .card{counter-increment:s;padding:16px 14px}
.steps .card::before{content:counter(s);display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--g);color:#fff;font-weight:800;font-size:14px;margin-bottom:10px}
.steps .card h3{font-size:17px}
.steps .card p{font-size:13.5px;line-height:1.5}
.steps .card:last-child{grid-column:1/-1}
@media(min-width:576px){.steps .card{padding:20px}.steps .card h3{font-size:19px}.steps .card p{font-size:15px}}
@media(min-width:992px){.steps{grid-template-columns:repeat(5,minmax(0,1fr));gap:20px}.steps .card:last-child{grid-column:auto}}
.cbox{background:#000;color:#fff;border-radius:24px;padding:36px 20px;text-align:center;box-shadow:0 24px 50px rgba(15,23,42,.25);background-image:radial-gradient(50% 80% at 50% 0,rgba(232,63,208,.25),transparent 70%)}
.cbox .sub{color:#a3a9b8;margin-bottom:0}
footer{background:#000;border-top:1px solid #1f1b2e;padding:24px 0;text-align:center;color:#a3a9b8;font-size:14px}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.stage{transition:none}}
