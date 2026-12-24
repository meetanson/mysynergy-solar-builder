import{u as pr,a as br,c as fr,f as dr,i as gr,b as we,d as xr,e as Z,I as Ue,r as f,j as r,g as pe,T as mr,A as Q,m as _,h as ur,k as hr,C as zr,l as fe,n as ve,o as ce,p as Te,q as $r,s as vr,O as yr,t as he,B as kr,v as wr,w as He,G as jr,x as me,W as Be,H as Wr,S as Hr,y as Xr,z as Yr,D as je,E as Nr,P as Mr,F as ee,J as Fr,K as Or,L as Sr,M as Cr,N as Er,Q as Rr,R as Ar,U as Br}from"./index-7LiJA294.js";function Ge(t,e){const o=pr(e()),a=()=>o.set(e());return a(),br(()=>{const i=()=>dr.preRender(a,!1,!0),s=t.map(n=>n.on("change",i));return()=>{s.forEach(n=>n()),fr(a)}}),o}const Ir=t=>t&&typeof t=="object"&&t.mix,qr=t=>Ir(t)?t.mix:void 0;function Lr(...t){const e=!Array.isArray(t[0]),o=e?0:-1,a=t[0+o],i=t[1+o],s=t[2+o],n=t[3+o],l=gr(i,s,{mixer:qr(s[0]),...n});return e?l(a):l}function Dr(t){we.current=[],t();const e=Ge(we.current,t);return we.current=void 0,e}function Pr(t,e,o,a){if(typeof t=="function")return Dr(t);const i=typeof e=="function"?e:Lr(e,o,a);return Array.isArray(t)?Ie(t,i):Ie([t],([s])=>i(s))}function Ie(t,e){const o=xr(()=>[]);return Ge(t,()=>{o.length=0;const a=t.length;for(let i=0;i<a;i++)o[i]=t[i].get();return e(o)})}function Vr({caseType:t,bill:e,onChange:o,onRecommend:a}){const{t:i}=Z(),s=Ue[t],[n,l]=s.billRange,c=g=>Math.min(l,Math.max(n,Math.round(g))),[b,d]=f.useState(null),p=(e-n)/(l-n)*100;return r.jsxs("section",{"aria-labelledby":"bill-q",children:[r.jsxs("div",{className:"flex flex-wrap items-end justify-between gap-2",children:[r.jsxs("div",{className:"min-w-0 basis-full sm:flex-1",children:[r.jsx("h2",{id:"bill-q",className:"font-display text-lg font-semibold tracking-[-0.02em]",children:i("billQ")}),r.jsx("p",{className:"tnum mt-2 text-sm leading-[1.6] text-zinc-600",children:i("billNote",{tariff:s.tariff.toFixed(2),kwh:pe(Math.round(e/s.tariff))})}),t==="commercial"&&r.jsx("p",{className:"mt-1 text-sm leading-[1.6] text-zinc-600",children:i("voltageNote")})]}),r.jsxs("label",{className:"ui tnum flex min-h-12 w-full items-center gap-2 sm:w-auto rounded-xl border border-zinc-200/80 bg-white px-3 hover:border-zinc-300 focus-within:border-ink focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink",children:[r.jsx("span",{className:"text-sm text-zinc-500",children:"RM"}),r.jsx("input",{id:"monthly-bill",type:"text",inputMode:"numeric","aria-label":i("billLabel"),value:b??pe(e),onChange:g=>{const x=g.target.value.replace(/\D/g,"").slice(0,7);d(x),x&&o(c(Number(x)))},onFocus:g=>g.currentTarget.select(),onBlur:()=>d(null),onKeyDown:g=>{g.key==="Enter"&&g.currentTarget.blur()},className:"tnum ml-auto bg-transparent text-right font-display text-2xl font-semibold tracking-[-0.02em] outline-none",style:{width:`${pe(l).length+.6}ch`}})]})]}),r.jsx("input",{id:"monthly-bill-range",type:"range","aria-label":i("billLabel"),min:n,max:l,step:s.billStep,value:c(e),onChange:g=>o(Number(g.target.value)),className:"bill-range mt-2 w-full",style:{"--pct":`${p}%`}}),r.jsxs("div",{className:"mt-1 flex flex-wrap items-center gap-x-4 gap-y-2",children:[r.jsx(mr,{type:"button",onClick:a,className:"tnum w-full text-sm sm:w-auto",innerClassName:"px-6",children:i("emptyCta",{bill:pe(e)})}),r.jsx("p",{className:"min-w-0 basis-full text-sm sm:flex-1 leading-[1.6] text-zinc-600",children:i("recommendHint")})]})]})}const Kr={peak:"gainPeak",daily:"gainDaily",store:"gainStore",output:"gainOutput"};function Qe(){const{t}=Z();return e=>{const o=t(Kr[e.kind],{v:ur(Math.abs(e.value))});return e.value<0?o.replace("+","−"):o}}function Ze({pops:t,onDone:e,size:o="lg"}){const a=Qe();return r.jsx(Q,{children:t.map(i=>{const s=i.value>0;return r.jsx(_.div,{"aria-hidden":"true",className:`tnum pointer-events-none absolute left-1/2 whitespace-nowrap rounded-full font-display font-semibold ${o==="lg"?"px-3 py-2 text-sm sm:text-base":"px-2 py-1 text-xs"} ${s?"bg-amber text-ink":"border border-zinc-700 bg-ink text-white"}`,style:{x:"-50%",top:o==="lg"?`${30+i.offset*9}%`:-6-i.offset*26},initial:{opacity:0,y:12,scale:.5},animate:{opacity:[0,1,1,0],y:s?[12,-6,-22,-54]:[0,6,14,30],scale:[.5,1.18,1,.94],rotate:s?[0,-4,2,0]:0},transition:{duration:1.35,times:[0,.18,.6,1],delay:i.offset*.08,ease:"easeOut"},onAnimationComplete:()=>e(i.id),children:a(i)},i.id)})})}function qe({label:t,onClick:e,disabled:o,children:a}){return r.jsx("button",{type:"button","aria-label":t,onClick:e,disabled:o,className:"ui grid h-11 w-11 place-items-center rounded-full text-lg font-medium text-ink hover:bg-zinc-100 active:scale-95 active:bg-zinc-200 disabled:cursor-not-allowed disabled:text-zinc-300 disabled:hover:bg-transparent disabled:active:scale-100",children:a})}function _r({comp:t,qty:e,onInc:o,onDec:a,badge:i,extraChip:s}){const{t:n,l}=Z(),c=l(t.name),b=e>0,d=hr(t),p=Qe(),[g,x]=f.useState([]),j=f.useCallback(u=>x(W=>W.filter(w=>w.id!==u)),[]),H=u=>{if(!d[0])return;const W=Date.now();x(w=>[...w.slice(-3),{...d[0],value:d[0].value*u,id:W+Math.random(),offset:0}])},$=()=>{e>=t.maxQty||(H(1),o())},z=()=>{e!==0&&(H(-1),a())};return r.jsxs("div",{className:`ui flex flex-col items-stretch gap-3 rounded-xl sm:flex-row sm:items-center border bg-white p-3 sm:p-4 ${b?"border-amber bg-amber-soft/40":"border-zinc-200/80 hover:border-zinc-300"}`,children:[r.jsxs("div",{className:"min-w-0 flex-1",children:[r.jsxs("div",{className:"flex flex-wrap items-center gap-x-2 gap-y-1",children:[r.jsx("span",{className:"font-medium leading-snug",children:c}),i&&r.jsx("span",{className:"rounded-full border border-amber-line bg-amber-soft px-2 py-0.5 text-xs font-medium text-amber-deep",children:i})]}),r.jsxs("div",{className:"mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm",children:[r.jsx("span",{className:"rounded-md bg-zinc-50 px-2 py-0.5 text-xs text-zinc-700",children:l(t.specLabel)}),r.jsx("span",{className:"tnum text-zinc-500",children:t.price===null?n("priceTbd"):r.jsxs(r.Fragment,{children:[zr," ",pe(t.price)," ",r.jsx("span",{children:n("perUnit",{unit:l(t.unit)})})]})})]}),d.length>0&&r.jsxs("div",{className:"mt-2 flex flex-wrap items-center gap-2 text-xs",children:[r.jsx("span",{className:"text-zinc-500",children:n("gainEach",{n:t.step??1,unit:l(t.unit)})}),d.map(u=>r.jsx("span",{className:"tnum rounded-full border border-amber-line bg-amber-soft px-2 py-0.5 font-medium text-amber-deep",children:p(u)},u.kind)),s&&r.jsx("span",{className:"tnum rounded-full border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 font-medium text-zinc-600",children:s})]})]}),r.jsxs("div",{className:`relative flex shrink-0 items-center self-end rounded-full sm:self-center ${b?"bg-amber-soft":"bg-zinc-50"}`,children:[r.jsx(Ze,{pops:g,onDone:j,size:"sm"}),r.jsx(qe,{label:n("remove",{name:c}),onClick:z,disabled:e===0,children:"−"}),r.jsx("div",{className:"tnum relative h-6 w-8 overflow-hidden text-center font-display text-base font-semibold","aria-live":"polite","aria-label":n("qtyOf",{name:c}),children:r.jsx(Q,{initial:!1,mode:"popLayout",children:r.jsx(_.span,{className:"absolute inset-0 leading-6",initial:{y:-12,opacity:0},animate:{y:0,opacity:1},exit:{y:12,opacity:0},transition:{duration:.2,ease:"easeOut"},children:e},e)})}),r.jsx(qe,{label:n("add",{name:c}),onClick:$,disabled:e>=t.maxQty,children:"+"})]})]})}const Ur={bulb:r.jsx("path",{d:"M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3Z"}),fridge:r.jsxs(r.Fragment,{children:[r.jsx("rect",{x:"6",y:"3",width:"12",height:"18",rx:"2"}),r.jsx("path",{d:"M6 10h12M9 6v2M9 13v3"})]}),tv:r.jsxs(r.Fragment,{children:[r.jsx("rect",{x:"3",y:"5",width:"18",height:"12",rx:"2"}),r.jsx("path",{d:"M8 21h8M12 17v4"})]}),fan:r.jsxs(r.Fragment,{children:[r.jsx("circle",{cx:"12",cy:"12",r:"1.6"}),r.jsx("path",{d:"M12 10.4C11.5 6 13 3 15.5 3.8S16 9 13.4 11.2M13.5 13c4 1.6 6.3 4.5 5 6s-4.6-.4-6-4M10.5 12.6c-4 1.4-7.2.6-7.2-1.4s4-2.8 7.2-.4"})]}),washer:r.jsxs(r.Fragment,{children:[r.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"2"}),r.jsx("circle",{cx:"12",cy:"13",r:"4.5"}),r.jsx("path",{d:"M7 6.5h2"})]}),aircon:r.jsxs(r.Fragment,{children:[r.jsx("rect",{x:"3",y:"5",width:"18",height:"8",rx:"2"}),r.jsx("path",{d:"M6 10h12M8 16l-1 3M12 16v3M16 16l1 3"})]}),heater:r.jsxs(r.Fragment,{children:[r.jsx("path",{d:"M12 3s5 5.5 5 10a5 5 0 0 1-10 0c0-4.5 5-10 5-10Z"}),r.jsx("path",{d:"M12 18a2 2 0 0 1-2-2c0-1.5 2-3.5 2-3.5s2 2 2 3.5a2 2 0 0 1-2 2Z"})]}),ev:r.jsxs(r.Fragment,{children:[r.jsx("path",{d:"M5 15v-4l2-4h10l2 4v4M3 15h18v3H3zM7 18v2M17 18v2"}),r.jsx("path",{d:"M12.6 8.6 11 11h2.4l-1.6 2.4"})]}),compressor:r.jsxs(r.Fragment,{children:[r.jsx("circle",{cx:"12",cy:"13",r:"7"}),r.jsx("path",{d:"M12 13l3.2-3.2M9 3h6M12 3v3"})]}),gear:r.jsxs(r.Fragment,{children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"})]}),panel:r.jsx("path",{d:"M4 7h16l-2 11H6L4 7ZM8.5 7 8 18M15.5 7l.5 11M5 12.5h14"}),inverter:r.jsxs(r.Fragment,{children:[r.jsx("rect",{x:"5",y:"3",width:"14",height:"18",rx:"2"}),r.jsx("path",{d:"M8 10c1-2 2-2 3 0s2 2 3 0 2-2 2.5 0M10 16h4"})]}),battery:r.jsxs(r.Fragment,{children:[r.jsx("rect",{x:"6",y:"4",width:"12",height:"17",rx:"2"}),r.jsx("path",{d:"M10 2h4M9 9h6M9 13h6M9 17h6"})]}),controller:r.jsxs(r.Fragment,{children:[r.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),r.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})};function Ne({name:t,className:e="h-5 w-5"}){return r.jsx("svg",{viewBox:"0 0 24 24",className:e,fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:Ur[t]})}const Tr={top:0,left:0,width:0,height:0},Je=f.createContext(void 0);function Gr(){const t=f.useContext(Je);if(!t)throw new Error("useHighlight must be used within a HighlightProvider");return t}function er({ref:t,...e}){const{as:o="div",children:a,value:i,defaultValue:s,onValueChange:n,className:l,style:c,transition:b={type:"spring",stiffness:350,damping:35},hover:d=!1,click:p=!0,enabled:g=!0,controlledItems:x,disabled:j=!1,exitDelay:H=200,mode:$="children"}=e,z=f.useRef(null);f.useImperativeHandle(t,()=>z.current);const W=(e==null?void 0:e.boundsOffset)??Tr,w=W.top??0,y=W.left??0,S=W.width??0,X=W.height??0,M=f.useRef({top:w,left:y,width:S,height:X});f.useEffect(()=>{M.current={top:w,left:y,width:S,height:X}},[w,y,S,X]);const[N,Y]=f.useState(i??s??null),[k,C]=f.useState(null),[U,G]=f.useState(""),L=v=>{Y(E=>E!==v?(n==null||n(v),v):E)},F=f.useRef(void 0);f.useEffect(()=>{F.current=v=>{if(!z.current)return;const E=z.current.getBoundingClientRect(),A=M.current,m={top:v.top-E.top+A.top,left:v.left-E.left+A.left,width:v.width+A.width,height:v.height+A.height};C(h=>h&&h.top===m.top&&h.left===m.left&&h.width===m.width&&h.height===m.height?h:m)}});const D=v=>{var E;(E=F.current)==null||E.call(F,v)},P=f.useCallback(()=>{C(v=>v===null?v:null)},[]);f.useEffect(()=>{i!==void 0?Y(i):s!==void 0&&Y(s)},[i,s]);const V=f.useId();f.useEffect(()=>{if($!=="parent")return;const v=z.current;if(!v)return;const E=()=>{var m;if(!N)return;const A=v.querySelector(`[data-value="${N}"][data-highlight="true"]`);A&&((m=F.current)==null||m.call(F,A.getBoundingClientRect()))};return v.addEventListener("scroll",E,{passive:!0}),()=>v.removeEventListener("scroll",E)},[$,N]);const O=v=>$==="parent"?r.jsxs(o,{ref:z,"data-slot":"motion-highlight-container",style:{position:"relative",zIndex:1},className:e==null?void 0:e.containerClassName,children:[r.jsx(Q,{initial:!1,mode:"wait",children:k&&r.jsx(_.div,{"data-slot":"motion-highlight",animate:{top:k.top,left:k.left,width:k.width,height:k.height,opacity:1},initial:{top:k.top,left:k.left,width:k.width,height:k.height,opacity:0},exit:{opacity:0,transition:{...b,delay:((b==null?void 0:b.delay)??0)+(H??0)/1e3}},transition:b,style:{position:"absolute",zIndex:0,...c},className:fe(l,U)})}),v]}):v;return r.jsx(Je.Provider,{value:{mode:$,activeValue:N,setActiveValue:L,id:V,hover:d,click:p,className:l,style:c,transition:b,disabled:j,enabled:g,exitDelay:H,setBounds:D,clearBounds:P,activeClassName:U,setActiveClassName:G,forceUpdateBounds:e==null?void 0:e.forceUpdateBounds},children:g?O(x?a:f.Children.map(a,(v,E)=>r.jsx(Me,{className:e==null?void 0:e.itemsClassName,children:v},E))):a})}function We(t,e){return Object.keys(e).reduce((o,a)=>(t.props[a]===void 0&&(o[a]=e[a]),o),{})}function Me({ref:t,as:e,children:o,id:a,value:i,className:s,style:n,transition:l,disabled:c=!1,activeClassName:b,exitDelay:d,asChild:p=!1,forceUpdateBounds:g,...x}){var h,q;const j=f.useId(),{activeValue:H,setActiveValue:$,mode:z,setBounds:u,clearBounds:W,hover:w,click:y,enabled:S,className:X,style:M,transition:N,id:Y,disabled:k,exitDelay:C,forceUpdateBounds:U,setActiveClassName:G}=Gr(),L=e??"div",F=o,D=a??i??((h=F.props)==null?void 0:h["data-value"])??((q=F.props)==null?void 0:q.id)??j,P=H===D,V=c===void 0?k:c,O=l??N,v=f.useRef(null);f.useImperativeHandle(t,()=>v.current);const E=f.useCallback(R=>{v.current=R},[]);if(f.useEffect(()=>{if(z!=="parent")return;let R,B=null;const K=g===!0||U&&g!==!1,oe=()=>{if(!v.current)return;const J=v.current.getBoundingClientRect();if(K){if(B&&B.top===J.top&&B.left===J.left&&B.width===J.width&&B.height===J.height){R=requestAnimationFrame(oe);return}B=J,R=requestAnimationFrame(oe)}u(J)};if(P?(oe(),G(b??"")):H||W(),K)return()=>cancelAnimationFrame(R)},[z,P,H,u,W,b,G,g,U]),!f.isValidElement(o))return o;const A={"data-active":P?"true":"false","data-disabled":V,"data-value":D,"data-highlight":!0},m=w?{onMouseEnter:R=>{var B,K;$(D),(K=(B=F.props).onMouseEnter)==null||K.call(B,R)},onMouseLeave:R=>{var B,K;$(null),(K=(B=F.props).onMouseLeave)==null||K.call(B,R)}}:y?{onClick:R=>{var B,K;$(D),(K=(B=F.props).onClick)==null||K.call(B,R)}}:{};return p?z==="children"?f.cloneElement(F,{key:D,ref:E,className:fe("relative",F.props.className),...We(F,{...A,"data-slot":"motion-highlight-item-container"}),...m,...x},r.jsxs(r.Fragment,{children:[r.jsx(Q,{initial:!1,mode:"wait",children:P&&!V&&r.jsx(_.div,{layoutId:`transition-background-${Y}`,"data-slot":"motion-highlight",style:{position:"absolute",zIndex:0,...M,...n},className:fe(X,b),transition:O,initial:{opacity:0},animate:{opacity:1},exit:{opacity:0,transition:{...O,delay:((O==null?void 0:O.delay)??0)+(d??C??0)/1e3}},...A})}),r.jsx(L,{"data-slot":"motion-highlight-item",style:{position:"relative",zIndex:1},className:s,...A,children:o})]})):f.cloneElement(F,{ref:E,...We(F,{...A,"data-slot":"motion-highlight-item"}),...m}):S?r.jsxs(L,{ref:v,"data-slot":"motion-highlight-item-container",className:fe(z==="children"&&"relative",s),...A,...x,...m,children:[z==="children"&&r.jsx(Q,{initial:!1,mode:"wait",children:P&&!V&&r.jsx(_.div,{layoutId:`transition-background-${Y}`,"data-slot":"motion-highlight",style:{position:"absolute",zIndex:0,...M,...n},className:fe(X,b),transition:O,initial:{opacity:0},animate:{opacity:1},exit:{opacity:0,transition:{...O,delay:((O==null?void 0:O.delay)??0)+(d??C??0)/1e3}},...A})}),f.cloneElement(F,{style:{position:"relative",zIndex:1},className:F.props.className,...We(F,{...A,"data-slot":"motion-highlight-item"})})]},D):o}function Qr(t,e){return t==="inverter"?e==="residential"?"hint_inverter_residential":"hint_inverter_commercial":`hint_${t}`}const Xe=t=>`cat-section-${t}`;function Zr({caseType:t,qty:e,kwp:o,onInc:a,onDec:i}){const{t:s}=Z(),n=$r(t,o),l=Ue[t].backupBasicKw;return r.jsx("div",{children:ce.map((c,b)=>{const d=vr(t,c);return d.length===0?null:r.jsxs("section",{id:Xe(c),"aria-labelledby":`cat-${c}`,className:`scroll-mt-36 lg:scroll-mt-24 ${b>0?"mt-8 border-t border-zinc-200/80 pt-8":""}`,children:[r.jsxs("div",{className:"mb-2 flex items-center gap-3",children:[r.jsx("span",{className:"grid h-8 w-8 place-items-center rounded-lg border border-zinc-200/80 text-ink",children:r.jsx(Ne,{name:Te[c],className:"h-4 w-4"})}),r.jsx("h2",{id:`cat-${c}`,className:"font-display text-lg font-semibold tracking-[-0.02em]",children:s(`cat_${c}`)}),yr.includes(c)&&r.jsx("span",{className:"text-sm text-zinc-500",children:s("optional")})]}),r.jsx("p",{className:"mb-4 text-sm leading-[1.6] text-zinc-600",children:s(Qr(c,t))}),r.jsx("div",{className:"grid gap-3",children:d.map(p=>r.jsx(_r,{comp:p,qty:e[p.id]??0,onInc:()=>a(p.id),onDec:()=>i(p.id),badge:(n==null?void 0:n.id)===p.id?`${s("recommended")} × ${n.units}`:void 0,extraChip:p.specs.kwh?s("gainBackup",{v:he(p.specs.kwh*kr/l,1)}):void 0},p.id))})]},c)})})}function Le(){const{t}=Z(),e=ve(),[o,a]=f.useState("panel");return f.useEffect(()=>{const i=()=>{const s=window.innerHeight*.4;let n=ce[0];for(const c of ce){const b=document.getElementById(Xe(c));b&&b.getBoundingClientRect().top<=s&&(n=c)}const l=window.scrollY>0&&window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2;a(l?ce[ce.length-1]:n)};return i(),window.addEventListener("scroll",i,{passive:!0}),window.addEventListener("resize",i),()=>{window.removeEventListener("scroll",i),window.removeEventListener("resize",i)}},[]),r.jsx("nav",{"aria-label":t("tabsLabel"),className:"min-w-0",children:r.jsx("div",{className:"grid grid-cols-[1fr_1.55fr_1fr_1.25fr] gap-1 sm:grid-cols-4 rounded-xl bg-zinc-100 p-1",children:r.jsx(er,{controlledItems:!0,click:!1,value:o,className:"inset-0 rounded-lg border border-zinc-200/80 bg-white",exitDelay:0,children:ce.map(i=>{const s=o===i;return r.jsx(Me,{value:i,className:"min-w-0",children:r.jsxs("button",{type:"button","aria-label":t(`cat_${i}`),"aria-current":s?"true":void 0,onClick:()=>{var n;(n=document.getElementById(Xe(i)))==null||n.scrollIntoView({behavior:e?"auto":"smooth",block:"start"})},className:`ui flex h-full min-h-11 w-full min-w-0 flex-col items-center justify-center gap-1 rounded-lg px-0.5 py-1 text-center text-[11px] font-medium leading-tight xl:flex-row xl:gap-2 xl:px-2 lg:text-sm ${s?"text-ink":"text-zinc-600 hover:text-ink active:bg-zinc-200/70"}`,children:[r.jsx(Ne,{name:Te[i],className:"h-4 w-4 shrink-0"}),r.jsx("span",{className:"w-full whitespace-normal break-words text-balance xl:w-auto",children:t(i==="controller"?"controllerTab":`cat_${i}`)})]})},i)})})})})}function re(t){if(t>=100)return String(Math.round(t));const e=he(Math.abs(t),2);if(t>=10||Number.isInteger(e))return e.toFixed(1);const o=e.toFixed(2);return o.endsWith("0")?e.toFixed(1):o}function Jr(t){const e=[];for(const o of t){const a=e[e.length-1];if(o.icon==="aircon"&&a&&a.icon==="aircon"&&a.kw===o.kw){a.ids.push(o.id),a.max=Math.max(a.ids.length,4);continue}e.push({key:o.id,name:o.name,icon:o.icon,kw:o.kw,max:o.icon==="aircon"?4:1,ids:[o.id]})}return e}function et(t,e,o){const a=new Set(e.slice(0,o).map(s=>s.id)),i={};for(const s of t)i[s.key]=s.ids.filter(n=>a.has(n)).length;return i}function De({label:t,disabled:e,onClick:o,children:a}){return r.jsx("button",{type:"button","aria-label":t,disabled:e,onClick:o,className:"ui grid h-11 w-11 place-items-center rounded-full text-lg text-ink hover:bg-white active:scale-95 active:bg-zinc-100 disabled:cursor-not-allowed disabled:text-zinc-300 disabled:hover:bg-transparent disabled:active:scale-100",children:a})}const rr=f.createContext(null);function tr(){const t=f.useContext(rr);if(!t)throw new Error("LoadSim missing");return t}function rt({impact:t,children:e}){const o=f.useMemo(()=>Jr(t.appliances),[t.appliances]),a=f.useMemo(()=>et(o,t.appliances,t.peakKw>0?t.unlocked:0),[o,t.appliances,t.unlocked,t.peakKw]),[i,s]=f.useState(null),n=i??a,l=o.reduce((p,g)=>p+(n[g.key]??0)*g.kw,0),c=t.peakKw,b=l>c+1e-6,d=f.useMemo(()=>({impact:t,chips:o,counts:n,custom:i!==null,used:l,peak:c,over:b,fill:c<=0?l>0?100:0:Math.min(100,l/c*100),remain:Math.max(0,c-l),shortfall:Math.max(0,l-c),reset:()=>s(null),setCount:(p,g)=>s(x=>({...x??a,[p]:g}))}),[t,o,n,i,l,c,b,a]);return r.jsx(rr.Provider,{value:d,children:e})}function or(){const{t,l:e}=Z(),{chips:o,counts:a,setCount:i}=tr();return r.jsx("ul",{className:"grid grid-flow-dense grid-cols-2 gap-2 lg:flex lg:flex-wrap short:!flex-nowrap short:overflow-x-auto short:pb-1 short:[scrollbar-width:thin]",children:o.map(s=>{const n=a[s.key]??0,l=n>0,c=e(s.name),b=re(s.kw),d=s.icon==="aircon";return r.jsx("li",{className:`min-w-0 max-w-full short:shrink-0 ${d?"col-span-2 lg:col-auto":""}`,children:r.jsxs("div",{className:`flex w-full max-w-full items-center rounded-full border lg:w-auto short:!flex-nowrap ${l?"border-amber-line bg-amber-soft":"border-zinc-200/80 bg-white"}`,children:[r.jsxs("button",{type:"button","aria-pressed":l,"aria-label":t("loadToggle",{name:c,kw:b}),onClick:()=>i(s.key,l?0:1),className:`ui flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-full px-3 text-left hover:bg-zinc-50 active:bg-zinc-100 lg:flex-none ${l?"text-amber-deep hover:bg-amber-soft":"text-zinc-600"}`,children:[r.jsx(Ne,{name:s.icon,className:"h-4 w-4 shrink-0"}),r.jsxs("span",{className:"flex min-w-0 flex-col lg:flex-row lg:items-baseline lg:gap-2",children:[r.jsx("span",{className:"truncate text-xs leading-tight lg:text-sm",children:c}),r.jsxs("span",{className:"tnum shrink-0 text-[11px] leading-tight lg:text-xs",children:[b," kW",d&&n>1?` ×${n}`:""]})]})]}),d&&l&&r.jsxs("span",{className:"flex shrink-0 items-center pr-1",children:[r.jsx(De,{label:t("remove",{name:c}),disabled:!1,onClick:()=>i(s.key,Math.max(0,n-1)),children:"−"}),r.jsx("span",{className:"tnum w-4 text-center text-sm font-semibold",children:n}),r.jsx(De,{label:t("add",{name:c}),disabled:n>=s.max,onClick:()=>i(s.key,Math.min(s.max,n+1)),children:"+"})]})]})},s.key)})})}function tt(){const{t}=Z(),{impact:e,custom:o,used:a,peak:i,over:s,fill:n,remain:l,shortfall:c,reset:b}=tr();return r.jsxs("div",{className:"shrink-0 border-t border-zinc-200/80 bg-white px-4 py-2 sm:px-6 sm:py-3 short:!py-2",children:[r.jsxs("div",{className:"flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3",children:[r.jsxs("div",{className:"min-w-0",children:[r.jsx("p",{className:"tnum text-xs leading-[1.6] text-zinc-500",children:t("peakCap",{kw:re(i)})}),r.jsx("p",{className:"tnum mt-1 text-sm font-semibold tracking-[-0.02em]",children:t("loadUsed",{used:re(a),peak:re(i)})})]}),r.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-1 empty:hidden sm:max-w-[45%] sm:flex-col sm:items-end sm:text-right",children:[e.aircons>0&&e.aircons<=20&&r.jsx("p",{className:"tnum text-xs font-medium text-amber-deep",children:t("airconOnly",{n:e.aircons})}),o?r.jsx("button",{type:"button",onClick:b,className:"ui min-h-11 rounded-full border border-zinc-200/80 px-3 text-xs font-medium text-zinc-600 hover:border-zinc-300 hover:text-ink active:bg-zinc-50",children:t("loadReset")}):null]})]}),r.jsx("div",{className:`mt-2 h-2 overflow-hidden rounded-full border bg-zinc-50 ${s?"border-rose-200":"border-zinc-200/80"}`,role:"meter","aria-valuemin":0,"aria-valuemax":Math.max(i,a),"aria-valuenow":a,"aria-label":t("loadUsed",{used:re(a),peak:re(i)}),children:r.jsx("div",{className:`ui h-full origin-left ${s?"bg-rose-600":"bg-amber"}`,style:{transform:`scaleX(${n/100})`}})}),r.jsx("div",{className:"mt-2 hidden lg:block",children:r.jsx(or,{})}),r.jsx("p",{className:`tnum mt-2 text-sm leading-[1.6] ${s?"text-rose-800":"text-zinc-700"}`,"aria-live":"polite",children:i<=0&&a<=0?t("noPeak"):s?t("loadOver",{kw:re(c)}):t("loadOk",{kw:re(l)})}),r.jsx("p",{className:"mt-1 text-[11px] leading-[1.6] text-zinc-500 short:hidden",children:t("loadNote")})]})}function ot(t,e,o){return!(e.inverterKw>0)&&(t==="day"?e.kwp>0:o.usableKwh>0)?"needInverter":t==="day"?e.kwp>0?"solar":"grid":t==="night"?o.batteryHours>0?"battery":"grid":o.usableKwh>0?"battery":"off"}const at={sm:{borderRadius:32,borderWidth:1,width:70,height:36},md:{borderRadius:16,borderWidth:1},line:{borderRadius:16,borderWidth:1},"pulse-outside":{borderRadius:16,borderWidth:1},"pulse-inner":{borderRadius:16,borderWidth:1}},st={sm:{dark:{strokeOpacity:.46,innerOpacity:.24,bloomOpacity:.38,innerShadow:"rgba(255, 255, 255, 0.3)",saturation:1.2},light:{strokeOpacity:.12,innerOpacity:.3,bloomOpacity:.16,innerShadow:"rgba(0, 0, 0, 0.14)",saturation:1.8}},md:{dark:{strokeOpacity:.26,innerOpacity:.42,bloomOpacity:.24,innerShadow:"rgba(255, 255, 255, 0.27)",saturation:1.2},light:{strokeOpacity:.12,innerOpacity:.26,bloomOpacity:.34,innerShadow:"rgba(0, 0, 0, 0.14)",saturation:1.5}},line:{dark:{strokeOpacity:1.14,innerOpacity:.7,bloomOpacity:.8,innerShadow:"rgba(255, 255, 255, 0.1)",saturation:1.2},light:{strokeOpacity:.16,innerOpacity:.32,bloomOpacity:.3,innerShadow:"rgba(0, 0, 0, 0.14)",saturation:1.95}},"pulse-outside":{dark:{strokeOpacity:.94,innerOpacity:.34,bloomOpacity:.3,innerShadow:"transparent",saturation:1.2,brightness:1.9,hairlineOpacity:0},light:{strokeOpacity:1.96,innerOpacity:1.04,bloomOpacity:.42,innerShadow:"transparent",saturation:.6,brightness:1.7,hairlineOpacity:0}},"pulse-inner":{dark:{strokeOpacity:1.54,innerOpacity:.44,bloomOpacity:.66,innerShadow:"transparent",saturation:1.2,brightness:.75},light:{strokeOpacity:.32,innerOpacity:.4,bloomOpacity:.8,innerShadow:"transparent",saturation:.75,brightness:1.3}}},se={colorful:{border:[{color:"rgb(255, 50, 100)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(40, 140, 255)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(50, 200, 80)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(30, 185, 170)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(100, 70, 255)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(40, 140, 255)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(255, 120, 40)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(240, 50, 180)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(180, 40, 240)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(255, 60, 80)",secondary:"rgba(40, 190, 180, 0.98)"},spikeLt:{primary:"rgb(200, 30, 60)",secondary:"rgb(20, 150, 140)"}},mono:{border:[{color:"rgb(180, 180, 180)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(140, 140, 140)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(160, 160, 160)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(130, 130, 130)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(170, 170, 170)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(150, 150, 150)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(190, 190, 190)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(145, 145, 145)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(165, 165, 165)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(200, 200, 200)",secondary:"rgb(170, 170, 170)"},spikeLt:{primary:"rgb(80, 80, 80)",secondary:"rgb(120, 120, 120)"}},ocean:{border:[{color:"rgb(100, 80, 220)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(60, 120, 255)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(80, 100, 200)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(50, 140, 220)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(120, 80, 255)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(70, 130, 255)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(140, 100, 240)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(90, 110, 230)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(130, 70, 255)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(100, 120, 255)",secondary:"rgba(130, 100, 220, 0.98)"},spikeLt:{primary:"rgb(60, 60, 180)",secondary:"rgb(80, 100, 200)"}},sunset:{border:[{color:"rgb(255, 80, 50)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(255, 160, 40)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(255, 120, 60)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(255, 200, 50)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(255, 100, 80)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(255, 180, 60)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(255, 60, 60)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(255, 140, 50)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(255, 90, 70)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(255, 140, 80)",secondary:"rgba(255, 100, 60, 0.98)"},spikeLt:{primary:"rgb(200, 80, 40)",secondary:"rgb(220, 120, 30)"}},forest:{border:[{color:"rgb(46, 160, 90)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(30, 190, 120)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(70, 180, 70)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(20, 150, 130)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(90, 200, 80)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(40, 170, 110)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(120, 210, 70)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(35, 145, 100)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(60, 195, 140)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(46, 160, 90)",secondary:"rgba(30, 190, 120,, 0.98)"},spikeLt:{primary:"rgb(33, 115, 65)",secondary:"rgb(22, 137, 86)"}},candy:{border:[{color:"rgb(240, 70, 170)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(255, 90, 140)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(215, 60, 200)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(255, 110, 180)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(200, 80, 240)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(250, 60, 150)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(230, 120, 220)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(245, 85, 165)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(210, 70, 230)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(240, 70, 170)",secondary:"rgba(255, 90, 140,, 0.98)"},spikeLt:{primary:"rgb(173, 50, 122)",secondary:"rgb(184, 65, 101)"}},ice:{border:[{color:"rgb(90, 200, 240)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(60, 175, 230)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(130, 220, 250)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(70, 190, 215)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(110, 210, 255)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(50, 165, 220)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(150, 230, 250)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(85, 195, 235)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(65, 180, 245)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(90, 200, 240)",secondary:"rgba(60, 175, 230,, 0.98)"},spikeLt:{primary:"rgb(65, 144, 173)",secondary:"rgb(43, 126, 166)"}},gold:{border:[{color:"rgb(240, 190, 60)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(255, 210, 90)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(225, 165, 40)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(250, 200, 70)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(255, 225, 120)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(230, 175, 50)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(245, 205, 85)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(215, 155, 35)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(255, 215, 100)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(240, 190, 60)",secondary:"rgba(255, 210, 90,, 0.98)"},spikeLt:{primary:"rgb(173, 137, 43)",secondary:"rgb(184, 151, 65)"}}},ar={colorful:{border:[{color:"rgb(50, 200, 80)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(30, 185, 170)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(255, 120, 40)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(100, 70, 255)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(240, 50, 180)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(180, 40, 240)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(40, 140, 255)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(255, 50, 100)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(50, 200, 80, 0.5)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(30, 185, 170, 0.45)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(255, 120, 40, 0.35)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(100, 70, 255, 0.35)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(240, 50, 180, 0.3)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(180, 40, 240, 0.4)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(40, 140, 255, 0.3)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(255, 50, 100, 0.3)",pos:"100% 27%",size:"11px 12px"}]},mono:{border:[{color:"rgb(160, 160, 160)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(140, 140, 140)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(180, 180, 180)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(150, 150, 150)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(170, 170, 170)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(155, 155, 155)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(145, 145, 145)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(165, 165, 165)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(160, 160, 160, 0.25)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(140, 140, 140, 0.22)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(180, 180, 180, 0.17)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(150, 150, 150, 0.17)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(170, 170, 170, 0.15)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(155, 155, 155, 0.20)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(145, 145, 145, 0.15)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(165, 165, 165, 0.15)",pos:"100% 27%",size:"11px 12px"}]},ocean:{border:[{color:"rgb(60, 140, 200)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(50, 120, 180)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(100, 80, 220)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(80, 100, 255)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(120, 70, 240)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(90, 80, 220)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(70, 110, 255)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(110, 90, 230)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(60, 140, 200, 0.5)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(50, 120, 180, 0.45)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(100, 80, 220, 0.35)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(80, 100, 255, 0.35)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(120, 70, 240, 0.3)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(90, 80, 220, 0.4)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(70, 110, 255, 0.3)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(110, 90, 230, 0.3)",pos:"100% 27%",size:"11px 12px"}]},sunset:{border:[{color:"rgb(255, 180, 50)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(255, 150, 40)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(255, 80, 60)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(255, 100, 80)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(255, 60, 80)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(255, 120, 60)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(255, 200, 50)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(255, 90, 70)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(255, 180, 50, 0.5)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(255, 150, 40, 0.45)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(255, 80, 60, 0.35)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(255, 100, 80, 0.35)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(255, 60, 80, 0.3)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(255, 120, 60, 0.4)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(255, 200, 50, 0.3)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(255, 90, 70, 0.3)",pos:"100% 27%",size:"11px 12px"}]},forest:{border:[{color:"rgb(46, 160, 90)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(30, 190, 120)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(70, 180, 70)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(20, 150, 130)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(90, 200, 80)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(40, 170, 110)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(120, 210, 70)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(35, 145, 100)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(60, 195, 140,, 0.5)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(46, 160, 90,, 0.45)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(30, 190, 120,, 0.35)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(70, 180, 70,, 0.35)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(20, 150, 130,, 0.3)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(90, 200, 80,, 0.4)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(40, 170, 110,, 0.3)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(120, 210, 70,, 0.3)",pos:"100% 27%",size:"11px 12px"}]},candy:{border:[{color:"rgb(240, 70, 170)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(255, 90, 140)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(215, 60, 200)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(255, 110, 180)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(200, 80, 240)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(250, 60, 150)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(230, 120, 220)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(245, 85, 165)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(210, 70, 230,, 0.5)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(240, 70, 170,, 0.45)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(255, 90, 140,, 0.35)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(215, 60, 200,, 0.35)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(255, 110, 180,, 0.3)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(200, 80, 240,, 0.4)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(250, 60, 150,, 0.3)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(230, 120, 220,, 0.3)",pos:"100% 27%",size:"11px 12px"}]},ice:{border:[{color:"rgb(90, 200, 240)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(60, 175, 230)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(130, 220, 250)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(70, 190, 215)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(110, 210, 255)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(50, 165, 220)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(150, 230, 250)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(85, 195, 235)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(65, 180, 245,, 0.5)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(90, 200, 240,, 0.45)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(60, 175, 230,, 0.35)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(130, 220, 250,, 0.35)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(70, 190, 215,, 0.3)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(110, 210, 255,, 0.4)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(50, 165, 220,, 0.3)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(150, 230, 250,, 0.3)",pos:"100% 27%",size:"11px 12px"}]},gold:{border:[{color:"rgb(240, 190, 60)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(255, 210, 90)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(225, 165, 40)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(250, 200, 70)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(255, 225, 120)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(230, 175, 50)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(245, 205, 85)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(215, 155, 35)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(255, 215, 100,, 0.5)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(240, 190, 60,, 0.45)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(255, 210, 90,, 0.35)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(225, 165, 40,, 0.35)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(250, 200, 70,, 0.3)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(255, 225, 120,, 0.4)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(230, 175, 50,, 0.3)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(245, 205, 85,, 0.3)",pos:"100% 27%",size:"11px 12px"}]}};function it(t){return ar[t].border.map(e=>`radial-gradient(ellipse ${e.size} at ${e.pos}, ${e.color}, transparent)`).join(`,
    `)}function nt(t){return ar[t].inner.map(e=>`radial-gradient(ellipse ${e.size} at ${e.pos}, ${e.color}, transparent)`).join(`,
    `)}function lt(t){return se[t].border.map(e=>`radial-gradient(ellipse ${e.size} at ${e.pos}, ${e.color}, transparent)`).join(`,
    `)}function ct(t){const e=se[t],o=t==="mono"?.225:.45;return e.border.map(a=>{const i=a.color.replace("rgb(","rgba(").replace(")",`, ${o})`);return`radial-gradient(ellipse ${a.size.split(" ").map(s=>{const n=parseInt(s);return`${Math.round(n*.9)}px`}).join(" ")} at ${a.pos}, ${i}, transparent)`}).join(`,
    `)}function pt(t,e){const o=se[t];return e?o.spike:o.spikeLt}const bt={colorful:{dark:[{color:"rgb(255, 50, 100)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(40, 180, 220)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(50, 200, 80)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(180, 40, 240)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(255, 160, 30)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(100, 70, 255)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(40, 140, 255)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(240, 50, 180)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(30, 185, 170)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(255, 50, 100)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(40, 140, 255)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(50, 200, 80)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(180, 40, 240)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(30, 185, 170)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(100, 70, 255)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(40, 140, 255)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(255, 120, 40)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(240, 50, 180)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]},mono:{dark:[{color:"rgb(200, 200, 200)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(170, 170, 170)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(155, 155, 155)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(185, 185, 185)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(165, 165, 165)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(180, 180, 180)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(160, 160, 160)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(175, 175, 175)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(190, 190, 190)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(100, 100, 100)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(80, 80, 80)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(90, 90, 90)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(70, 70, 70)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(85, 85, 85)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(95, 95, 95)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(75, 75, 75)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(105, 105, 105)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(65, 65, 65)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]},ocean:{dark:[{color:"rgb(100, 80, 220)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(60, 120, 255)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(80, 100, 200)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(130, 70, 255)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(70, 130, 255)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(120, 80, 255)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(90, 110, 230)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(110, 90, 240)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(140, 100, 255)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(80, 60, 200)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(50, 100, 220)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(70, 90, 190)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(110, 60, 220)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(60, 110, 230)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(100, 70, 240)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(80, 100, 210)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(90, 80, 225)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(120, 90, 245)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]},sunset:{dark:[{color:"rgb(255, 100, 60)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(255, 180, 50)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(255, 140, 70)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(255, 80, 80)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(255, 200, 60)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(255, 120, 50)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(255, 160, 80)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(255, 90, 60)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(255, 70, 70)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(220, 80, 40)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(230, 150, 30)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(210, 110, 50)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(200, 60, 60)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(220, 170, 40)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(210, 100, 30)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(230, 130, 60)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(190, 70, 50)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(180, 50, 50)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]},forest:{dark:[{color:"rgb(46, 160, 90)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(30, 190, 120)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(70, 180, 70)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(20, 150, 130)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(90, 200, 80)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(40, 170, 110)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(120, 210, 70)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(35, 145, 100)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(60, 195, 140)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(33, 115, 65)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(22, 137, 86)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(50, 130, 50)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(14, 108, 94)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(65, 144, 58)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(29, 122, 79)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(86, 151, 50)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(25, 104, 72)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(43, 140, 101)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]},candy:{dark:[{color:"rgb(240, 70, 170)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(255, 90, 140)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(215, 60, 200)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(255, 110, 180)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(200, 80, 240)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(250, 60, 150)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(230, 120, 220)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(245, 85, 165)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(210, 70, 230)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(173, 50, 122)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(184, 65, 101)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(155, 43, 144)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(184, 79, 130)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(144, 58, 173)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(180, 43, 108)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(166, 86, 158)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(176, 61, 119)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(151, 50, 166)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]},ice:{dark:[{color:"rgb(90, 200, 240)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(60, 175, 230)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(130, 220, 250)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(70, 190, 215)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(110, 210, 255)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(50, 165, 220)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(150, 230, 250)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(85, 195, 235)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(65, 180, 245)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(65, 144, 173)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(43, 126, 166)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(94, 158, 180)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(50, 137, 155)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(79, 151, 184)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(36, 119, 158)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(108, 166, 180)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(61, 140, 169)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(47, 130, 176)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]},gold:{dark:[{color:"rgb(240, 190, 60)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(255, 210, 90)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(225, 165, 40)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(250, 200, 70)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(255, 225, 120)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(230, 175, 50)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(245, 205, 85)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(215, 155, 35)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(255, 215, 100)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(173, 137, 43)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(184, 151, 65)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(162, 119, 29)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(180, 144, 50)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(184, 162, 86)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(166, 126, 36)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(176, 148, 61)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(155, 112, 25)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(184, 155, 72)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]}};function ft(t,e,o){return bt[t][e?"dark":"light"].map(a=>{const i=a.offsetX===0?"":a.offsetX>0?` + ${a.offsetX}px`:` - ${Math.abs(a.offsetX)}px`,s=a.offsetY===0?"":a.offsetY>0?` + ${a.offsetY}px`:` - ${Math.abs(a.offsetY)}px`;return`radial-gradient(ellipse calc(${a.sizeW}px * var(--beam-w-${o})) calc(${a.sizeH}px * var(--beam-h-${o})) at calc(var(--beam-x-${o}) * 100%${i}) calc(100%${s}), ${a.color}, transparent)`}).join(`,
       `)}const dt={colorful:[{color:"rgba(255, 50, 100, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(40, 180, 220, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(50, 200, 80, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(180, 40, 240, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(255, 160, 30, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(100, 70, 255, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(40, 140, 255, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(240, 50, 180, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(30, 185, 170, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}],mono:[{color:"rgba(200, 200, 200, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(170, 170, 170, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(155, 155, 155, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(185, 185, 185, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(165, 165, 165, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(180, 180, 180, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(160, 160, 160, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(175, 175, 175, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(190, 190, 190, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}],ocean:[{color:"rgba(100, 80, 220, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(60, 120, 255, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(80, 100, 200, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(130, 70, 255, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(70, 130, 255, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(120, 80, 255, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(90, 110, 230, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(110, 90, 240, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(140, 100, 255, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}],sunset:[{color:"rgba(255, 100, 60, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(255, 180, 50, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(255, 140, 70, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(255, 80, 80, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(255, 200, 60, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(255, 120, 50, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(255, 160, 80, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(255, 90, 60, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(255, 70, 70, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}],forest:[{color:"rgba(46, 160, 90,, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(30, 190, 120,, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(70, 180, 70,, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(20, 150, 130,, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(90, 200, 80,, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(40, 170, 110,, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(120, 210, 70,, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(35, 145, 100,, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(60, 195, 140,, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}],candy:[{color:"rgba(240, 70, 170,, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(255, 90, 140,, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(215, 60, 200,, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(255, 110, 180,, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(200, 80, 240,, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(250, 60, 150,, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(230, 120, 220,, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(245, 85, 165,, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(210, 70, 230,, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}],ice:[{color:"rgba(90, 200, 240,, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(60, 175, 230,, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(130, 220, 250,, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(70, 190, 215,, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(110, 210, 255,, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(50, 165, 220,, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(150, 230, 250,, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(85, 195, 235,, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(65, 180, 245,, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}],gold:[{color:"rgba(240, 190, 60,, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(255, 210, 90,, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(225, 165, 40,, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(250, 200, 70,, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(255, 225, 120,, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(230, 175, 50,, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(245, 205, 85,, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(215, 155, 35,, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(255, 215, 100,, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}]};function gt(t,e){return dt[t].map(o=>{const a=o.offsetX===0?"":o.offsetX>0?` + ${o.offsetX}px`:` - ${Math.abs(o.offsetX)}px`,i=o.offsetY===0?"":` - ${Math.abs(o.offsetY)}px`;return`radial-gradient(ellipse calc(${o.sizeW}px * var(--beam-w-${e})) calc(${o.sizeH}px * var(--beam-h-${e})) at calc(var(--beam-x-${e}) * 100%${a}) calc(100%${i}), ${o.color}, transparent)`}).join(`,
    `)}const xt={colorful:{dark:{spikes:[{color1:"rgb(100, 70, 255)",color2:"rgba(100, 70, 255, 1)"},{color1:"rgba(255, 170, 40, 0.59)",color2:"rgba(255, 170, 40, 0.29)"},{color1:"rgb(50, 200, 100)",color2:"rgba(50, 200, 100, 1)"},{color1:"rgba(200, 50, 240, 0.91)",color2:"rgba(200, 50, 240, 0.45)"},{color1:"rgb(40, 140, 255)",color2:"rgba(40, 140, 255, 1)"}]},light:{spikes:[{color1:"rgb(80, 50, 200)",color2:"rgba(80, 50, 200, 0.8)"},{color1:"rgba(210, 130, 0, 0.7)",color2:"rgba(210, 130, 0, 0.46)"},{color1:"rgb(30, 160, 70)",color2:"rgba(30, 160, 70, 0.82)"},{color1:"rgb(160, 30, 190)",color2:"rgba(160, 30, 190, 0.7)"},{color1:"rgb(30, 100, 200)",color2:"rgba(30, 100, 200, 0.78)"}]}},mono:{dark:{spikes:[{color1:"rgb(200, 200, 200)",color2:"rgba(200, 200, 200, 1)"},{color1:"rgba(180, 180, 180, 0.59)",color2:"rgba(180, 180, 180, 0.29)"},{color1:"rgb(190, 190, 190)",color2:"rgba(190, 190, 190, 1)"},{color1:"rgba(170, 170, 170, 0.91)",color2:"rgba(170, 170, 170, 0.45)"},{color1:"rgb(185, 185, 185)",color2:"rgba(185, 185, 185, 1)"}]},light:{spikes:[{color1:"rgb(80, 80, 80)",color2:"rgba(80, 80, 80, 0.8)"},{color1:"rgba(100, 100, 100, 0.7)",color2:"rgba(100, 100, 100, 0.46)"},{color1:"rgb(70, 70, 70)",color2:"rgba(70, 70, 70, 0.82)"},{color1:"rgb(90, 90, 90)",color2:"rgba(90, 90, 90, 0.7)"},{color1:"rgb(85, 85, 85)",color2:"rgba(85, 85, 85, 0.78)"}]}},ocean:{dark:{spikes:[{color1:"rgb(100, 80, 255)",color2:"rgb(100, 80, 255)"},{color1:"rgba(80, 130, 220, 0.59)",color2:"rgba(80, 130, 220, 0.29)"},{color1:"rgb(60, 100, 255)",color2:"rgb(60, 100, 255)"},{color1:"rgba(90, 120, 200, 0.91)",color2:"rgba(90, 120, 200, 0.45)"},{color1:"rgb(120, 90, 255)",color2:"rgb(120, 90, 255)"}]},light:{spikes:[{color1:"rgb(50, 40, 180)",color2:"rgba(50, 40, 180, 0.8)"},{color1:"rgba(40, 80, 200, 0.7)",color2:"rgba(40, 80, 200, 0.46)"},{color1:"rgb(30, 50, 190)",color2:"rgba(30, 50, 190, 0.82)"},{color1:"rgb(60, 90, 180)",color2:"rgba(60, 90, 180, 0.7)"},{color1:"rgb(70, 60, 200)",color2:"rgba(70, 60, 200, 0.78)"}]}},sunset:{dark:{spikes:[{color1:"rgb(255, 100, 80)",color2:"rgb(255, 100, 80)"},{color1:"rgba(255, 150, 80, 0.59)",color2:"rgba(255, 150, 80, 0.29)"},{color1:"rgb(255, 80, 60)",color2:"rgb(255, 80, 60)"},{color1:"rgba(255, 120, 50, 0.91)",color2:"rgba(255, 120, 50, 0.45)"},{color1:"rgb(255, 140, 70)",color2:"rgb(255, 140, 70)"}]},light:{spikes:[{color1:"rgb(200, 60, 30)",color2:"rgba(200, 60, 30, 0.8)"},{color1:"rgba(220, 100, 20, 0.7)",color2:"rgba(220, 100, 20, 0.46)"},{color1:"rgb(180, 40, 20)",color2:"rgba(180, 40, 20, 0.82)"},{color1:"rgb(210, 80, 10)",color2:"rgba(210, 80, 10, 0.7)"},{color1:"rgb(190, 70, 30)",color2:"rgba(190, 70, 30, 0.78)"}]}},forest:{dark:{spikes:[{color1:"rgb(46, 160, 90)",color2:"rgb(30, 190, 120)"},{color1:"rgba(70, 180, 70,, 0.59)",color2:"rgba(20, 150, 130,, 0.29)"},{color1:"rgb(90, 200, 80)",color2:"rgb(40, 170, 110)"},{color1:"rgba(120, 210, 70,, 0.91)",color2:"rgba(35, 145, 100,, 0.45)"},{color1:"rgb(60, 195, 140)",color2:"rgb(46, 160, 90)"}]},light:{spikes:[{color1:"rgb(33, 115, 65)",color2:"rgba(22, 137, 86,, 0.8)"},{color1:"rgba(50, 130, 50,, 0.7)",color2:"rgba(14, 108, 94,, 0.46)"},{color1:"rgb(65, 144, 58)",color2:"rgba(29, 122, 79,, 0.82)"},{color1:"rgb(86, 151, 50)",color2:"rgba(25, 104, 72,, 0.7)"},{color1:"rgb(43, 140, 101)",color2:"rgba(33, 115, 65,, 0.78)"}]}},candy:{dark:{spikes:[{color1:"rgb(240, 70, 170)",color2:"rgb(255, 90, 140)"},{color1:"rgba(215, 60, 200,, 0.59)",color2:"rgba(255, 110, 180,, 0.29)"},{color1:"rgb(200, 80, 240)",color2:"rgb(250, 60, 150)"},{color1:"rgba(230, 120, 220,, 0.91)",color2:"rgba(245, 85, 165,, 0.45)"},{color1:"rgb(210, 70, 230)",color2:"rgb(240, 70, 170)"}]},light:{spikes:[{color1:"rgb(173, 50, 122)",color2:"rgba(184, 65, 101,, 0.8)"},{color1:"rgba(155, 43, 144,, 0.7)",color2:"rgba(184, 79, 130,, 0.46)"},{color1:"rgb(144, 58, 173)",color2:"rgba(180, 43, 108,, 0.82)"},{color1:"rgb(166, 86, 158)",color2:"rgba(176, 61, 119,, 0.7)"},{color1:"rgb(151, 50, 166)",color2:"rgba(173, 50, 122,, 0.78)"}]}},ice:{dark:{spikes:[{color1:"rgb(90, 200, 240)",color2:"rgb(60, 175, 230)"},{color1:"rgba(130, 220, 250,, 0.59)",color2:"rgba(70, 190, 215,, 0.29)"},{color1:"rgb(110, 210, 255)",color2:"rgb(50, 165, 220)"},{color1:"rgba(150, 230, 250,, 0.91)",color2:"rgba(85, 195, 235,, 0.45)"},{color1:"rgb(65, 180, 245)",color2:"rgb(90, 200, 240)"}]},light:{spikes:[{color1:"rgb(65, 144, 173)",color2:"rgba(43, 126, 166,, 0.8)"},{color1:"rgba(94, 158, 180,, 0.7)",color2:"rgba(50, 137, 155,, 0.46)"},{color1:"rgb(79, 151, 184)",color2:"rgba(36, 119, 158,, 0.82)"},{color1:"rgb(108, 166, 180)",color2:"rgba(61, 140, 169,, 0.7)"},{color1:"rgb(47, 130, 176)",color2:"rgba(65, 144, 173,, 0.78)"}]}},gold:{dark:{spikes:[{color1:"rgb(240, 190, 60)",color2:"rgb(255, 210, 90)"},{color1:"rgba(225, 165, 40,, 0.59)",color2:"rgba(250, 200, 70,, 0.29)"},{color1:"rgb(255, 225, 120)",color2:"rgb(230, 175, 50)"},{color1:"rgba(245, 205, 85,, 0.91)",color2:"rgba(215, 155, 35,, 0.45)"},{color1:"rgb(255, 215, 100)",color2:"rgb(240, 190, 60)"}]},light:{spikes:[{color1:"rgb(173, 137, 43)",color2:"rgba(184, 151, 65,, 0.8)"},{color1:"rgba(162, 119, 29,, 0.7)",color2:"rgba(180, 144, 50,, 0.46)"},{color1:"rgb(184, 162, 86)",color2:"rgba(166, 126, 36,, 0.82)"},{color1:"rgb(176, 148, 61)",color2:"rgba(155, 112, 25,, 0.7)"},{color1:"rgb(184, 155, 72)",color2:"rgba(173, 137, 43,, 0.78)"}]}}};function ue(t,e){const o=t.match(/^rgba\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*[\d.]+\s*\)$/);if(o)return`rgba(${o[1]}, ${o[2]}, ${o[3]}, ${e})`;const a=t.match(/^rgb\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/);return a?`rgba(${a[1]}, ${a[2]}, ${a[3]}, ${e})`:t}function ae(t,e){const o=t.match(/^rgba\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/);if(o)return`rgba(${o[1]}, ${o[2]}, ${o[3]}, ${(parseFloat(o[4])*e).toFixed(2)})`;const a=t.match(/^rgb\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/);return a?`rgba(${a[1]}, ${a[2]}, ${a[3]}, ${e.toFixed(2)})`:t}function mt(t,e,o){const a=pt(t,e),i=xt[t][e?"dark":"light"],s=t==="mono",n=s?.14:1,l=s?ae(a.primary,.14):a.primary,c=s?ae(a.primary,.09):a.primary,b=s?ae(a.secondary,.12):a.secondary,d=s?ue(a.secondary,.06):ue(a.secondary,.49),p=i.spikes.map(k=>s?{color1:ae(k.color1,n),color2:ae(k.color2,n*.7)}:k),g=s?"12px":"0.8px",x=s?"14px":"2px",j=s?"12px":"1.2px",H=s?"10px":"0.6px",$=s?"42px":"92px",z=s?"38px":"72px",u=s?"40px":"85px",W=s?"32px":"60px",w=s?"12px":"1px",y=s?"rgba(255, 255, 255, 0.5)":"rgba(255, 255, 255, 1)",S=s?"rgba(255, 255, 255, 0.45)":"rgba(255, 255, 255, 0.9)",X=s?"rgba(255, 255, 255, 0.25)":"rgba(255, 255, 255, 0.5)",M=s?"rgba(255, 255, 255, 0.15)":"rgba(255, 255, 255, 0.3)",N=s?"rgba(255, 255, 255, 0.06)":"rgba(255, 255, 255, 0.12)",Y=s?"rgba(255, 255, 255, 0.015)":"rgba(255, 255, 255, 0.03)";if(e)return`radial-gradient(ellipse calc(${g} * var(--beam-spike-${o}) * var(--beam-spike-mul, 1)) calc(${$} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 8% calc(100% - 2px), ${l}, ${c} 30%, transparent 88%),
       radial-gradient(ellipse calc(10px * var(--beam-spike2-${o}) * var(--beam-spike-mul, 1)) calc(35px * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 22% calc(100% - 4px), ${b}, ${d} 50%, transparent 95%),
       radial-gradient(ellipse calc(${x} * (2 - var(--beam-spike-${o})) * var(--beam-spike-mul, 1)) calc(${z} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 36% calc(100% - 3px), ${p[0].color1}, ${p[0].color2} 40%, transparent 90%),
       radial-gradient(ellipse calc(14px * var(--beam-spike2-${o}) * var(--beam-spike-mul, 1)) calc(28px * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 50% calc(100% - 2px), ${p[1].color1}, ${p[1].color2} 55%, transparent 96%),
       radial-gradient(ellipse calc(${j} * (2 - var(--beam-spike2-${o})) * var(--beam-spike-mul, 1)) calc(${u} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 64% calc(100% - 4px), ${p[2].color1}, ${p[2].color2} 35%, transparent 89%),
       radial-gradient(ellipse calc(7px * var(--beam-spike-${o}) * var(--beam-spike-mul, 1)) calc(45px * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 78% calc(100% - 2px), ${p[3].color1}, ${p[3].color2} 48%, transparent 94%),
       radial-gradient(ellipse calc(${H} * (2 - var(--beam-spike-${o})) * var(--beam-spike-mul, 1)) calc(${W} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 92% calc(100% - 3px), ${p[4].color1}, ${p[4].color2} 42%, transparent 91%),
       radial-gradient(ellipse calc(21px * var(--beam-spike-${o})) calc(15px * var(--beam-spike2-${o})) at calc(var(--beam-x-${o}) * 100%) calc(100% + 1px), ${y} 0%, ${S} 20%, ${X} 50%, transparent 100%),
       radial-gradient(ellipse calc(42px * var(--beam-w-${o})) calc(40px * var(--beam-h-${o})) at calc(var(--beam-x-${o}) * 100%) 100%, ${M} 0%, ${N} 25%, ${Y} 55%, transparent 80%)`;{const k=s?ae(a.primary,.11):ue(a.primary,.85),C=s?ae(a.secondary,.09):ue(a.secondary,.7);return`radial-gradient(ellipse calc(${g} * var(--beam-spike-${o}) * var(--beam-spike-mul, 1)) calc(${$} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 8% calc(100% - 2px), ${l}, ${k} 30%, transparent 88%),
       radial-gradient(ellipse calc(10px * var(--beam-spike2-${o}) * var(--beam-spike-mul, 1)) calc(35px * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 22% calc(100% - 4px), ${b}, ${C} 50%, transparent 95%),
       radial-gradient(ellipse calc(${x} * (2 - var(--beam-spike-${o})) * var(--beam-spike-mul, 1)) calc(${z} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 36% calc(100% - 3px), ${p[0].color1}, ${p[0].color2} 40%, transparent 90%),
       radial-gradient(ellipse calc(14px * var(--beam-spike2-${o}) * var(--beam-spike-mul, 1)) calc(28px * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 50% calc(100% - 2px), ${p[1].color1}, ${p[1].color2} 55%, transparent 96%),
       radial-gradient(ellipse calc(${j} * (2 - var(--beam-spike2-${o})) * var(--beam-spike-mul, 1)) calc(${u} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 64% calc(100% - 4px), ${p[2].color1}, ${p[2].color2} 35%, transparent 89%),
       radial-gradient(ellipse calc(7px * var(--beam-spike-${o}) * var(--beam-spike-mul, 1)) calc(45px * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 78% calc(100% - 2px), ${p[3].color1}, ${p[3].color2} 48%, transparent 94%),
       radial-gradient(ellipse calc(${w} * (2 - var(--beam-spike-${o})) * var(--beam-spike-mul, 1)) calc(${W} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 92% calc(100% - 3px), ${p[4].color1}, ${p[4].color2} 42%, transparent 91%),
       radial-gradient(ellipse calc(50px * var(--beam-w-${o})) calc(32px * var(--beam-h-${o})) at calc(var(--beam-x-${o}) * 100%) calc(100%), rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.18) 30%, rgba(0, 0, 0, 0.03) 60%, transparent 85%)`}}const sr=[{region:1,quad:"tl"},{region:2,quad:"tl"},{region:3,quad:"bl"},{region:1,quad:"bl"},{region:2,quad:"br"},{region:3,quad:"br"},{region:1,quad:"tr"},{region:2,quad:"tr"},{region:3,quad:"tr"}],ut=[[65,35],[55,30],[35,65],[15,30],[173,28],[80,22],[69,28],[22,38],[47,44]],ht=[{ci:0,region:1,quad:"tl",w:84,h:48},{ci:1,region:2,quad:"tl",w:72,h:42},{ci:2,region:3,quad:"bl",w:48,h:84},{ci:4,region:2,quad:"br",w:216,h:38},{ci:5,region:3,quad:"br",w:102,h:31},{ci:6,region:1,quad:"tr",w:89,h:38},{ci:8,region:3,quad:"tr",w:62,h:58}],Pe=[{ci:0,region:1,quad:"tl",w:80,h:19,x:"27%",y:"0%"},{ci:6,region:2,quad:"tr",w:74,h:11,x:"73%",y:"-1%"},{ci:7,region:3,quad:"tr",w:15,h:44,x:"100%",y:"33%"},{ci:8,region:1,quad:"br",w:19,h:38,x:"101%",y:"72%"},{ci:4,region:2,quad:"br",w:84,h:13,x:"67%",y:"100%"},{ci:1,region:3,quad:"bl",w:60,h:21,x:"24%",y:"101%"},{ci:2,region:1,quad:"bl",w:17,h:40,x:"0%",y:"60%"},{ci:3,region:2,quad:"tl",w:13,h:32,x:"-1%",y:"28%"}],zt=[{ci:0,region:1,quad:"tl",w:110,h:30,x:"27%",y:"3%"},{ci:6,region:2,quad:"tr",w:100,h:20,x:"73%",y:"1%"},{ci:7,region:3,quad:"tr",w:26,h:62,x:"100%",y:"33%"},{ci:8,region:1,quad:"br",w:30,h:56,x:"101%",y:"72%"},{ci:4,region:2,quad:"br",w:120,h:22,x:"67%",y:"99%"},{ci:1,region:3,quad:"bl",w:88,h:32,x:"24%",y:"99%"},{ci:2,region:1,quad:"bl",w:28,h:58,x:"0%",y:"60%"}];function $t(t,e,o){const a=t.match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/);return`rgba(${a?`${a[1]}, ${a[2]}, ${a[3]}`:"255, 255, 255"}, var(--bop-${e}-${o}))`}function Fe(t,e,o,a,i,s,n,l){return`radial-gradient(ellipse calc(${e}px * var(--bw${a}-${l}) * var(--pulse-glow-sx, 1) * var(--pulse-glow-boost, 1)) calc(${o}px * var(--bh${a}-${l}) * var(--bgh-${l}) * var(--pulse-glow-sy, 1) * var(--pulse-glow-boost, 1)) at calc(${s} + var(--bx${a}-${l})) calc(${n} + var(--by${a}-${l})), ${$t(t,i,l)}, transparent)`}function vt(t,e){return se[t].border.map((o,a)=>{const{region:i,quad:s}=sr[a],[n,l]=o.pos.split(" "),[c,b]=o.size.split(" ").map(parseFloat);return Fe(o.color,c,b,i,s,n,l,e)}).join(`,
    `)}function yt(t,e,o){const a=se[t].border.map((l,c)=>{const{region:b,quad:d}=sr[c],[p,g]=l.pos.split(" "),[x,j]=ut[c];return Fe(l.color,x,j,b,d,p,g,e)}),i=o?"255, 255, 255":"0, 0, 0",s=o?.18:.08,n=[["0%","0%","tl"],["100%","0%","tr"],["0%","100%","bl"],["100%","100%","br"]].map(([l,c,b])=>`radial-gradient(ellipse 60px 60px at ${l} ${c}, rgba(${i}, calc(${s} * var(--bop-${b}-${e}))), transparent 70%)`);return[...a,...n].join(`,
    `)}function Ve(t,e,o){const a=se[e].border;return t.map(i=>{const s=a[i.ci],[n,l]=s.pos.split(" ");return Fe(s.color,i.w,i.h,i.region,i.quad,i.x??n,i.y??l,o)}).join(`,
    `)}function ir(t,e,o){const a=se[e].border,i=+o.toFixed(3);return t.map(s=>{const n=a[s.ci],[l,c]=n.pos.split(" "),b=s.x??l,d=s.y??c,p=n.color.match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/),g=p?`${p[1]}, ${p[2]}, ${p[3]}`:"255, 255, 255";return`radial-gradient(ellipse calc(${s.w}px * var(--pulse-glow-sx, 1) * var(--pulse-glow-boost, 1)) calc(${s.h}px * var(--pulse-glow-sy, 1) * var(--pulse-glow-boost, 1)) at ${b} ${d}, rgba(${g}, ${i}), transparent)`}).join(`,
    `)}function de(t){return`
[data-beam="${t}"][data-paused],
[data-beam="${t}"][data-paused]::after,
[data-beam="${t}"][data-paused]::before,
[data-beam="${t}"][data-paused] [data-beam-bloom] {
  animation-play-state: paused !important;
}`}function nr(t){const e=["bw1","bh1","bw2","bh2","bw3","bh3","bgh","bop-tl","bop-tr","bop-bl","bop-br"],o=["bx1","by1","bx2","by2","bx3","by3"],a=e.map(s=>`@property --${s}-${t} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}`).join(`

`),i=o.map(s=>`@property --${s}-${t} {
  syntax: "<length>";
  initial-value: 0px;
  inherits: true;
}`).join(`

`);return`${a}

${i}

@property --beam-opacity-${t} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

@property --beam-hue-${t} {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: true;
}`}function Oe(t,e,o){const a=e==="dark",i=o/2.3;return t==="pulse-inner"?{sp:.28,dr:a?33:40,op:a?.48:.45,gh:a?.34:.22,bs:(a?1.9:2.6)*i,ss:(a?2.6:4.6)*i,ghs:(a?2.4:5.5)*i,huePeriod:16}:{sp:a?.28:.36,dr:a?14:19,op:a?.46:0,gh:a?.16:.58,bs:(a?2.3:3.7)*i,ss:(a?6.4:4.6)*i,ghs:(a?2.4:3.8)*i,huePeriod:14}}function kt(t,e){const{sp:o,dr:a,op:i,gh:s,bs:n,ss:l,ghs:c}=e;return[{prop:`--bw1-${t}`,a:1-o,b:1+o*1.1,period:l*.9,delay:0,unit:""},{prop:`--bh1-${t}`,a:1+o*.9,b:1-o*.85,period:l*1.26,delay:0,unit:""},{prop:`--bx1-${t}`,a:-a,b:a*.9,period:n*1.6,delay:0,unit:"px"},{prop:`--by1-${t}`,a:a*.55,b:-a*.7,period:n*1.6,delay:0,unit:"px"},{prop:`--bw2-${t}`,a:1+o,b:1-o*.85,period:l*1.1,delay:0,unit:""},{prop:`--bh2-${t}`,a:1-o*.8,b:1+o*1.05,period:l*.81,delay:0,unit:""},{prop:`--bx2-${t}`,a:a*.8,b:-a*.9,period:n*1.88,delay:0,unit:"px"},{prop:`--by2-${t}`,a:-a,b:a*.65,period:n*1.88,delay:0,unit:"px"},{prop:`--bw3-${t}`,a:1-o*.6,b:1+o*1.15,period:l*.98,delay:0,unit:""},{prop:`--bh3-${t}`,a:1+o*.75,b:1-o,period:l*1.4,delay:0,unit:""},{prop:`--bx3-${t}`,a:-a*.6,b:a,period:n*1.45,delay:0,unit:"px"},{prop:`--by3-${t}`,a:-a*.85,b:a*.45,period:n*1.45,delay:0,unit:"px"},{prop:`--bgh-${t}`,a:1-s,b:1+s,period:c,delay:0,unit:""},{prop:`--bop-tl-${t}`,a:1-i,b:1,period:n,delay:0,unit:""},{prop:`--bop-tr-${t}`,a:1-i,b:1,period:n*1.32,delay:n*.28,unit:""},{prop:`--bop-bl-${t}`,a:1-i,b:1,period:n*.84,delay:n*.55,unit:""},{prop:`--bop-br-${t}`,a:1-i,b:1,period:n*1.58,delay:n*.83,unit:""}]}function wt(t,e,o,a,i,s){if(t!=="pulse-inner"&&t!=="pulse-outside")return null;const n=Oe(t,e,o);return{oscillators:kt(s,n),hue:i?null:{prop:`--beam-hue-${s}`,range:360,period:n.huePeriod,continuous:!0}}}function ze(t,e,o){return`  animation: ${e}-${t} ${o}s ease forwards;`}function te(t,e=1){return Math.max(.5,Math.round(t*e*100)/100)}function jt(t){const{size:e}=t;return e==="line"?Nt(t):e==="sm"?Wt(t):e==="pulse-inner"?Xt(t):e==="pulse-outside"?Yt(t):Ht(t)}function Wt(t){const{id:e,borderRadius:o,borderWidth:a,duration:i,strokeOpacity:s,innerOpacity:n,bloomOpacity:l,innerShadow:c,colorVariant:b,staticColors:d,brightness:p,saturation:g,hueRange:x,theme:j,glowSize:H=1}=t,$=Math.max(0,o-a),z=b==="mono"?.5:1,u=s*z,W=n*z,w=l*z,y=d?"":`animation: beam-hue-shift-${e} 12s ease-in-out infinite;`,S=d?"":`
@keyframes beam-hue-shift-${e} {
  0% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${x}deg)) brightness(${p.toFixed(2)}) saturate(${g.toFixed(2)}); }
  50% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + ${x}deg)) brightness(${p.toFixed(2)}) saturate(${g.toFixed(2)}); }
  100% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${x}deg)) brightness(${p.toFixed(2)}) saturate(${g.toFixed(2)}); }
}`,X=j==="dark",M=X?`conic-gradient(
        from var(--beam-angle-${e}),
        transparent 0%, transparent 54%,
        rgba(255, 255, 255, 0.1) 57%,
        rgba(255, 255, 255, 0.3) 60%,
        rgba(255, 255, 255, 0.6) 63%,
        rgba(255, 255, 255, 0.75) 66%,
        rgba(255, 255, 255, 0.6) 69%,
        rgba(255, 255, 255, 0.3) 72%,
        rgba(255, 255, 255, 0.1) 75%,
        transparent 78%, transparent 100%
      )`:`conic-gradient(
        from var(--beam-angle-${e}),
        transparent 0%, transparent 54%,
        rgba(0, 0, 0, 0.08) 57%,
        rgba(0, 0, 0, 0.2) 60%,
        rgba(0, 0, 0, 0.4) 63%,
        rgba(0, 0, 0, 0.55) 66%,
        rgba(0, 0, 0, 0.4) 69%,
        rgba(0, 0, 0, 0.2) 72%,
        rgba(0, 0, 0, 0.08) 75%,
        transparent 78%, transparent 100%
      )`,N=it(b),Y=nt(b),k=X?`conic-gradient(
        from var(--beam-angle-${e}),
        transparent 0%, transparent 58%,
        rgba(255, 255, 255, 0.03) 62%,
        rgba(255, 255, 255, 0.08) 65%,
        rgba(255, 255, 255, 0.2) 67%,
        rgba(255, 255, 255, 0.45) 69%,
        rgba(255, 255, 255, 0.85) 70%,
        rgba(255, 255, 255, 0.85) 70.5%,
        rgba(255, 255, 255, 0.45) 71.5%,
        rgba(255, 255, 255, 0.2) 73%,
        rgba(255, 255, 255, 0.08) 75%,
        rgba(255, 255, 255, 0.03) 78%,
        transparent 82%
      )`:`conic-gradient(
        from var(--beam-angle-${e}),
        transparent 0%, transparent 58%,
        rgba(0, 0, 0, 0.02) 62%,
        rgba(0, 0, 0, 0.08) 65%,
        rgba(0, 0, 0, 0.2) 67%,
        rgba(0, 0, 0, 0.4) 69%,
        rgba(0, 0, 0, 0.6) 70%,
        rgba(0, 0, 0, 0.6) 70.5%,
        rgba(0, 0, 0, 0.4) 71.5%,
        rgba(0, 0, 0, 0.2) 73%,
        rgba(0, 0, 0, 0.08) 75%,
        rgba(0, 0, 0, 0.02) 78%,
        transparent 82%
      )`,C=`conic-gradient(
    from var(--beam-angle-${e}),
    transparent 0%, transparent 22%,
    rgba(255, 255, 255, 0.12) 28%, rgba(255, 255, 255, 0.4) 36%,
    white 46%, white 82%,
    rgba(255, 255, 255, 0.4) 88%, rgba(255, 255, 255, 0.12) 94%,
    transparent 97%, transparent 100%
  )`;return`
@property --beam-angle-${e} {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: true;
}

@property --beam-opacity-${e} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

[data-beam="${e}"] {
  position: relative;
  border-radius: ${o}px;
  overflow: hidden;
}

[data-beam="${e}"][data-active] {
  animation:
    beam-spin-${e} ${i}s linear infinite,
    beam-fade-in-${e} 0.6s ease forwards;
}

[data-beam="${e}"][data-fading] {
  animation:
    beam-spin-${e} ${i}s linear infinite,
    beam-fade-out-${e} 0.5s ease forwards;
}

[data-beam="${e}"][data-active]::after,
[data-beam="${e}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${$}px;
  padding: ${a}px;
  clip-path: inset(0 round ${o}px);
  background: ${M},${N};
  -webkit-mask:
    conic-gradient(
      from var(--beam-angle-${e}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: source-in, xor;
  mask:
    conic-gradient(
      from var(--beam-angle-${e}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: intersect, exclude;
  pointer-events: none;
  z-index: 2;
  opacity: calc(var(--beam-opacity-${e}) * ${u.toFixed(2)} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${y}
}

[data-beam="${e}"][data-active]::before,
[data-beam="${e}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${o}px;
  clip-path: inset(0 round ${o}px);
  background: ${Y};
  box-shadow: inset 0 0 5px 1px ${c};
  -webkit-mask-image: ${C};
  -webkit-mask-composite: source-over;
  mask-image: ${C};
  mask-composite: add;
  pointer-events: none;
  z-index: 1;
  opacity: calc(var(--beam-opacity-${e}) * ${W.toFixed(2)} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  ${y}
}

[data-beam="${e}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${$}px;
  clip-path: inset(0 round ${o}px);
  background: ${k};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  padding: ${a}px;
  filter: blur(${te(8,H)}px) brightness(${p.toFixed(2)}) saturate(${g.toFixed(2)});
  pointer-events: none;
  z-index: 3;
  opacity: 0;
}

[data-beam="${e}"][data-active] [data-beam-bloom],
[data-beam="${e}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${e}) * ${w.toFixed(2)} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
}

@keyframes beam-spin-${e} {
  to { --beam-angle-${e}: 360deg; }
}

@keyframes beam-fade-in-${e} {
  to { --beam-opacity-${e}: 1; }
}

@keyframes beam-fade-out-${e} {
  from { --beam-opacity-${e}: 1; }
  to { --beam-opacity-${e}: 0; }
}
${S}
${de(e)}
`}function Ht(t){const{id:e,borderRadius:o,borderWidth:a,duration:i,strokeOpacity:s,innerOpacity:n,bloomOpacity:l,innerShadow:c,colorVariant:b,staticColors:d,brightness:p,saturation:g,hueRange:x,theme:j,glowSize:H=1}=t,$=Math.max(0,o-a),z=b==="mono"?.5:1,u=s*z,W=n*z,w=l*z,y=d?"":`animation: beam-hue-shift-${e} 12s ease-in-out infinite;`,S=d?"":`
@keyframes beam-hue-shift-${e} {
  0% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${x}deg)) brightness(${p.toFixed(2)}) saturate(${g.toFixed(2)}); }
  50% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + ${x}deg)) brightness(${p.toFixed(2)}) saturate(${g.toFixed(2)}); }
  100% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${x}deg)) brightness(${p.toFixed(2)}) saturate(${g.toFixed(2)}); }
}`,X=j==="dark",M=X?`conic-gradient(
        from var(--beam-angle-${e}),
        transparent 0%, transparent 54%,
        rgba(255, 255, 255, 0.1) 57%,
        rgba(255, 255, 255, 0.3) 60%,
        rgba(255, 255, 255, 0.6) 63%,
        rgba(255, 255, 255, 0.75) 66%,
        rgba(255, 255, 255, 0.6) 69%,
        rgba(255, 255, 255, 0.3) 72%,
        rgba(255, 255, 255, 0.1) 75%,
        transparent 78%, transparent 100%
      )`:`conic-gradient(
        from var(--beam-angle-${e}),
        transparent 0%, transparent 54%,
        rgba(0, 0, 0, 0.08) 57%,
        rgba(0, 0, 0, 0.2) 60%,
        rgba(0, 0, 0, 0.4) 63%,
        rgba(0, 0, 0, 0.55) 66%,
        rgba(0, 0, 0, 0.4) 69%,
        rgba(0, 0, 0, 0.2) 72%,
        rgba(0, 0, 0, 0.08) 75%,
        transparent 78%, transparent 100%
      )`,N=lt(b),Y=ct(b),k=X?`conic-gradient(
        from var(--beam-angle-${e}),
        transparent 0%, transparent 58%,
        rgba(255, 255, 255, 0.03) 62%,
        rgba(255, 255, 255, 0.08) 65%,
        rgba(255, 255, 255, 0.2) 67%,
        rgba(255, 255, 255, 0.45) 69%,
        rgba(255, 255, 255, 0.85) 70%,
        rgba(255, 255, 255, 0.85) 70.5%,
        rgba(255, 255, 255, 0.45) 71.5%,
        rgba(255, 255, 255, 0.2) 73%,
        rgba(255, 255, 255, 0.08) 75%,
        rgba(255, 255, 255, 0.03) 78%,
        transparent 82%
      )`:`conic-gradient(
        from var(--beam-angle-${e}),
        transparent 0%, transparent 58%,
        rgba(0, 0, 0, 0.02) 62%,
        rgba(0, 0, 0, 0.08) 65%,
        rgba(0, 0, 0, 0.2) 67%,
        rgba(0, 0, 0, 0.4) 69%,
        rgba(0, 0, 0, 0.6) 70%,
        rgba(0, 0, 0, 0.6) 70.5%,
        rgba(0, 0, 0, 0.4) 71.5%,
        rgba(0, 0, 0, 0.2) 73%,
        rgba(0, 0, 0, 0.08) 75%,
        rgba(0, 0, 0, 0.02) 78%,
        transparent 82%
      )`;return`
@property --beam-angle-${e} {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: true;
}

@property --beam-opacity-${e} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

[data-beam="${e}"] {
  position: relative;
  border-radius: ${o}px;
  overflow: hidden;
}

[data-beam="${e}"][data-active] {
  animation:
    beam-spin-${e} ${i}s linear infinite,
    beam-fade-in-${e} 0.6s ease forwards;
}

[data-beam="${e}"][data-fading] {
  animation:
    beam-spin-${e} ${i}s linear infinite,
    beam-fade-out-${e} 0.5s ease forwards;
}

[data-beam="${e}"][data-active]::after,
[data-beam="${e}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${$}px;
  padding: ${a}px;
  clip-path: inset(0 round ${o}px);
  background: ${M},${N};
  -webkit-mask:
    conic-gradient(
      from var(--beam-angle-${e}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: source-in, xor;
  mask:
    conic-gradient(
      from var(--beam-angle-${e}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: intersect, exclude;
  pointer-events: none;
  z-index: 2;
  opacity: calc(var(--beam-opacity-${e}) * ${u.toFixed(2)} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${y}
}

[data-beam="${e}"][data-active]::before,
[data-beam="${e}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${o}px;
  background: ${Y};
  box-shadow: inset 0 0 9px 1px ${c};
  -webkit-mask-image:
    conic-gradient(
      from var(--beam-angle-${e}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  -webkit-mask-composite: source-in, source-over;
  mask-image:
    conic-gradient(
      from var(--beam-angle-${e}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  mask-composite: intersect, add;
  pointer-events: none;
  z-index: 1;
  opacity: calc(var(--beam-opacity-${e}) * ${W.toFixed(2)} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  clip-path: inset(0 round ${o}px);
  ${y}
}

[data-beam="${e}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${$}px;
  clip-path: inset(0 round ${o}px);
  background: ${k};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  padding: ${a}px;
  filter: blur(${te(8,H)}px) brightness(${p.toFixed(2)}) saturate(${g.toFixed(2)});
  pointer-events: none;
  z-index: 3;
  opacity: 0;
}

[data-beam="${e}"][data-active] [data-beam-bloom],
[data-beam="${e}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${e}) * ${w.toFixed(2)} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
}

@keyframes beam-spin-${e} {
  to { --beam-angle-${e}: 360deg; }
}

@keyframes beam-fade-in-${e} {
  to { --beam-opacity-${e}: 1; }
}

@keyframes beam-fade-out-${e} {
  from { --beam-opacity-${e}: 1; }
  to { --beam-opacity-${e}: 0; }
}
${S}
${de(e)}
`}function Xt(t){const{id:e,borderRadius:o,borderWidth:a,duration:i,strokeOpacity:s,innerOpacity:n,bloomOpacity:l,colorVariant:c,staticColors:b,brightness:d,saturation:p,hueRange:g,theme:x,glowSize:j=1}=t,H=x==="dark",$=c==="mono"?.5:1,z=(s*$).toFixed(2),u=(n*$).toFixed(2),W=(l*$).toFixed(2),{op:w}=Oe("pulse-inner",x,i),y=te(8,j),S=d.toFixed(2),X=p.toFixed(2),M=b?`filter: brightness(${S}) saturate(${X});`:`filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${e}))) brightness(${S}) saturate(${X});`,N=b?`filter: blur(${y}px) brightness(${S}) saturate(${X});`:`filter: blur(${y}px) hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${e}))) brightness(${S}) saturate(${X});`,Y=vt(c,e),k=yt(c,e,H),C=ir(ht,c,1-w*.5);return`
${nr(e)}

[data-beam="${e}"] {
  position: relative;
  border-radius: ${o}px;
  overflow: hidden;
  isolation: isolate;
}

[data-beam="${e}"][data-active] {
${ze(e,"beam-fade-in",.6)}
}

[data-beam="${e}"][data-fading] {
${ze(e,"beam-fade-out",.5)}
}

[data-beam="${e}"][data-active]::after,
[data-beam="${e}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${o}px;
  padding: ${a}px;
  clip-path: inset(0 round ${o}px);
  background: ${Y};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
  z-index: 2;
  will-change: opacity, filter;
  opacity: calc(var(--beam-opacity-${e}) * ${z} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${M}
}

[data-beam="${e}"][data-active]::before,
[data-beam="${e}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${o}px;
  clip-path: inset(0 round ${o}px);
  background: ${k};
  -webkit-mask-image:
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  -webkit-mask-composite: source-over;
  mask-image:
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  mask-composite: add;
  pointer-events: none;
  z-index: 1;
  will-change: opacity, filter;
  opacity: calc(var(--beam-opacity-${e}) * ${u} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  ${M}
}

[data-beam="${e}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${o}px;
  clip-path: inset(0 round ${o}px);
  background: ${C};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  padding: ${a}px;
  pointer-events: none;
  z-index: 3;
  will-change: opacity;
  opacity: 0;
}

[data-beam="${e}"][data-active] [data-beam-bloom],
[data-beam="${e}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${e}) * ${W} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
  ${N}
}

@keyframes beam-fade-in-${e} { to { --beam-opacity-${e}: 1; } }
@keyframes beam-fade-out-${e} { from { --beam-opacity-${e}: 1; } to { --beam-opacity-${e}: 0; } }
${de(e)}

@media (prefers-reduced-motion: reduce) {
  [data-beam="${e}"][data-active],
  [data-beam="${e}"][data-fading],
  [data-beam="${e}"][data-active]::after,
  [data-beam="${e}"][data-fading]::after,
  [data-beam="${e}"][data-active]::before,
  [data-beam="${e}"][data-fading]::before,
  [data-beam="${e}"][data-active] [data-beam-bloom],
  [data-beam="${e}"][data-fading] [data-beam-bloom] {
    animation: none !important;
  }
}
`}function Yt(t){const{id:e,borderRadius:o,duration:a,strokeOpacity:i,innerOpacity:s,bloomOpacity:n,colorVariant:l,staticColors:c,brightness:b,saturation:d,hueRange:p,theme:g,hairlineOpacity:x=0,glowSize:j=1}=t,H=g==="dark",$=l==="mono"?.5:1,z=(i*$).toFixed(2),u=(s*$).toFixed(2),W=(n*$).toFixed(2),w=H?"70, 70, 70":"0, 0, 0",y=x.toFixed(2),S=`linear-gradient(rgba(${w}, ${y}), rgba(${w}, ${y}))`,{op:X}=Oe("pulse-outside",g,a),M=.95,N=.9,Y=te(H?3:6,j),k=te(H?22.5:15,j),C=b.toFixed(2),U=d.toFixed(2),G=c?`filter: brightness(${C}) saturate(${U});`:`filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${e}))) brightness(${C}) saturate(${U});`,L=`brightness(var(--beam-glow-brightness, ${C})) saturate(var(--beam-glow-saturate, ${U}))`,F=c?`filter: blur(var(--beam-core-blur, ${Y}px)) ${L};`:`filter: blur(var(--beam-core-blur, ${Y}px)) hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${e}))) ${L};`,D=c?`filter: blur(var(--beam-bloom-blur, ${k}px)) ${L};`:`filter: blur(var(--beam-bloom-blur, ${k}px)) hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${e}))) ${L};`,P=Ve(Pe,l,e),V=Ve(Pe,l,e),O=ir(zt,l,1-X*.5),v=x>0?`${P},
    ${S}`:P;return`
${nr(e)}

[data-beam="${e}"] {
  position: relative;
  border-radius: ${o}px;
  overflow: visible;
  isolation: isolate;
}

[data-beam="${e}"][data-active] {
${ze(e,"beam-fade-in",.6)}
}

[data-beam="${e}"][data-fading] {
${ze(e,"beam-fade-out",.5)}
}
${x>0?`
/* Idle hairline — painted above the (opaque) child in the inner 1px edge ring so
   it overlaps a standard inset component border exactly. */
[data-beam="${e}"]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${o}px;
  padding: 1px;
  clip-path: inset(0 round ${o}px);
  background: ${S};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
  z-index: 2;
}
`:""}
[data-beam="${e}"][data-active]::after,
[data-beam="${e}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${o}px;
  padding: 1px;
  clip-path: inset(0 round ${o}px);
  background: ${v};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
  z-index: 2;
  will-change: opacity, filter;
  opacity: calc(var(--beam-opacity-${e}) * ${z} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${G}
}

[data-beam="${e}"][data-active]::before,
[data-beam="${e}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: -10px;
  z-index: -1;
  border-radius: ${o+10}px;
  background: ${V};
  transform: scale(${M}, ${N});
  pointer-events: none;
  will-change: opacity, filter;
  opacity: calc(var(--beam-opacity-${e}) * ${u} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  ${F}
}

[data-beam="${e}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: -30px;
  z-index: -1;
  border-radius: ${o+30}px;
  background: ${O};
  transform: scale(${M}, ${N});
  pointer-events: none;
  will-change: transform;
  opacity: 0;
}

[data-beam="${e}"][data-active] [data-beam-bloom],
[data-beam="${e}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${e}) * ${W} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
  ${D}
}

@keyframes beam-fade-in-${e} { to { --beam-opacity-${e}: 1; } }
@keyframes beam-fade-out-${e} { from { --beam-opacity-${e}: 1; } to { --beam-opacity-${e}: 0; } }
${de(e)}

@media (prefers-reduced-motion: reduce) {
  [data-beam="${e}"][data-active],
  [data-beam="${e}"][data-fading],
  [data-beam="${e}"][data-active]::after,
  [data-beam="${e}"][data-fading]::after,
  [data-beam="${e}"][data-active]::before,
  [data-beam="${e}"][data-fading]::before,
  [data-beam="${e}"][data-active] [data-beam-bloom],
  [data-beam="${e}"][data-fading] [data-beam-bloom] {
    animation: none !important;
  }
}
`}function Nt(t){const{id:e,borderRadius:o,borderWidth:a,duration:i,strokeOpacity:s,innerOpacity:n,bloomOpacity:l,innerShadow:c,colorVariant:b,staticColors:d,brightness:p,saturation:g,hueRange:x,theme:j,glowSize:H=1}=t,$=Math.max(0,o-a),z=j==="dark",u=s,W=n,w=l,y=d?"":`animation: beam-hue-shift-${e} 12s ease-in-out infinite;`,S=d?"":`animation: beam-hue-shift-bloom-${e} 8s ease-in-out infinite;`,X=d?"":`
@keyframes beam-hue-shift-${e} {
  0% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${x}deg)) brightness(${p.toFixed(2)}) saturate(${g.toFixed(2)}); }
  50% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + ${x}deg)) brightness(${p.toFixed(2)}) saturate(${g.toFixed(2)}); }
  100% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${x}deg)) brightness(${p.toFixed(2)}) saturate(${g.toFixed(2)}); }
}

@keyframes beam-hue-shift-bloom-${e} {
  0% { filter: blur(${te(8,H)}px) hue-rotate(calc(var(--beam-hue-base, 0deg) - ${x+10}deg)) brightness(${p.toFixed(2)}) saturate(${g.toFixed(2)}); }
  50% { filter: blur(${te(8,H)}px) hue-rotate(calc(var(--beam-hue-base, 0deg) + ${x+10}deg)) brightness(${p.toFixed(2)}) saturate(${g.toFixed(2)}); }
  100% { filter: blur(${te(8,H)}px) hue-rotate(calc(var(--beam-hue-base, 0deg) - ${x+10}deg)) brightness(${p.toFixed(2)}) saturate(${g.toFixed(2)}); }
}`,M=z?`radial-gradient(
        ellipse calc(24px * var(--beam-w-${e})) calc(28px * var(--beam-h-${e})) at calc(var(--beam-x-${e}) * 100%) calc(100% + 2px),
        rgba(255, 255, 255, 0.38) 0%,
        rgba(255, 255, 255, 0.12) 30%,
        transparent 65%
      )`:`radial-gradient(
        ellipse calc(35px * var(--beam-w-${e})) calc(28px * var(--beam-h-${e})) at calc(var(--beam-x-${e}) * 100%) calc(100% + 2px),
        rgba(0, 0, 0, 0.6) 0%,
        rgba(0, 0, 0, 0.25) 35%,
        transparent 70%
      )`,N=ft(b,z,e),Y=gt(b,e),k=mt(b,z,e),C=b==="mono"?"filter: blur(6px);":"";return`
@property --beam-x-${e} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

@property --beam-w-${e} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-h-${e} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-spike-${e} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-spike2-${e} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-edge-${e} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-opacity-${e} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

[data-beam="${e}"] {
  position: relative;
  border-radius: ${o}px;
  overflow: hidden;
}

[data-beam="${e}"][data-active] {
  animation:
    beam-travel-${e} ${i}s linear infinite,
    beam-edge-fade-${e} ${i}s linear infinite,
    beam-breathe-${e} ${(i*1.3).toFixed(1)}s ease-in-out infinite,
    beam-spike-${e} ${(i*1.33).toFixed(1)}s ease-in-out infinite,
    beam-spike2-${e} ${(i*1.7).toFixed(1)}s ease-in-out infinite,
    beam-fade-in-${e} 0.6s ease forwards;
}

[data-beam="${e}"][data-fading] {
  animation:
    beam-travel-${e} ${i}s linear infinite,
    beam-edge-fade-${e} ${i}s linear infinite,
    beam-breathe-${e} ${(i*1.3).toFixed(1)}s ease-in-out infinite,
    beam-spike-${e} ${(i*1.33).toFixed(1)}s ease-in-out infinite,
    beam-spike2-${e} ${(i*1.7).toFixed(1)}s ease-in-out infinite,
    beam-fade-out-${e} 0.5s ease forwards;
}

[data-beam="${e}"][data-active]::after,
[data-beam="${e}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${$}px;
  padding: ${a}px;
  clip-path: inset(0 round ${o}px);
  background: ${M}, ${N};
  -webkit-mask:
    radial-gradient(
      ellipse calc(78px * var(--beam-w-${e})) calc(60px * var(--beam-h-${e})) at calc(var(--beam-x-${e}) * 100%) 100%,
      white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: source-in, xor;
  mask:
    radial-gradient(
      ellipse calc(78px * var(--beam-w-${e})) calc(60px * var(--beam-h-${e})) at calc(var(--beam-x-${e}) * 100%) 100%,
      white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: intersect, exclude;
  pointer-events: none;
  z-index: 2;
  opacity: calc(var(--beam-opacity-${e}) * var(--beam-edge-${e}) * ${u.toFixed(2)} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${y}
}

[data-beam="${e}"][data-active]::before,
[data-beam="${e}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${o}px;
  background: ${Y};
  box-shadow: inset 0 0 9px 1px ${c};
  -webkit-mask-image:
    radial-gradient(
      ellipse calc(78px * var(--beam-w-${e})) calc(60px * var(--beam-h-${e})) at calc(var(--beam-x-${e}) * 100%) 100%,
      white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%
    ),
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  -webkit-mask-composite: source-in, source-over;
  mask-image:
    radial-gradient(
      ellipse calc(78px * var(--beam-w-${e})) calc(60px * var(--beam-h-${e})) at calc(var(--beam-x-${e}) * 100%) 100%,
      white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%
    ),
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  mask-composite: intersect, add;
  pointer-events: none;
  z-index: 1;
  opacity: calc(var(--beam-opacity-${e}) * var(--beam-edge-${e}) * ${W.toFixed(2)} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  clip-path: inset(0 round ${o}px);
  ${y}
}

[data-beam="${e}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${$}px;
  clip-path: inset(0 round ${o}px);
  padding: 0;
  -webkit-mask: radial-gradient(
    ellipse calc(84px * var(--beam-w-${e})) calc(110px * var(--beam-h-${e})) at calc(var(--beam-x-${e}) * 100%) 100%,
    white 0%, rgba(255, 255, 255, 0.5) 35%, transparent 100%
  );
  -webkit-mask-composite: source-over;
  mask: radial-gradient(
    ellipse calc(84px * var(--beam-w-${e})) calc(110px * var(--beam-h-${e})) at calc(var(--beam-x-${e}) * 100%) 100%,
    white 0%, rgba(255, 255, 255, 0.5) 35%, transparent 100%
  );
  mask-composite: add;
  background: ${k};
  ${C}
  pointer-events: none;
  z-index: 3;
  opacity: 0;
}

[data-beam="${e}"][data-active] [data-beam-bloom],
[data-beam="${e}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${e}) * var(--beam-edge-${e}) * ${w.toFixed(2)} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
  ${S}
}

@keyframes beam-travel-${e} {
  0%   { --beam-x-${e}: 0.06;  --beam-w-${e}: 0.5; }
  10%  { --beam-x-${e}: 0.15;  --beam-w-${e}: 0.8; }
  20%  { --beam-x-${e}: 0.25;  --beam-w-${e}: 1.1; }
  30%  { --beam-x-${e}: 0.35;  --beam-w-${e}: 1.3; }
  40%  { --beam-x-${e}: 0.44;  --beam-w-${e}: 1.45; }
  50%  { --beam-x-${e}: 0.5;   --beam-w-${e}: 1.5; }
  60%  { --beam-x-${e}: 0.56;  --beam-w-${e}: 1.45; }
  70%  { --beam-x-${e}: 0.65;  --beam-w-${e}: 1.3; }
  80%  { --beam-x-${e}: 0.75;  --beam-w-${e}: 1.1; }
  90%  { --beam-x-${e}: 0.85;  --beam-w-${e}: 0.8; }
  100% { --beam-x-${e}: 0.94;  --beam-w-${e}: 0.5; }
}

@keyframes beam-edge-fade-${e} {
  0%    { --beam-edge-${e}: 0; }
  12.5% { --beam-edge-${e}: 0; }
  32.5% { --beam-edge-${e}: 1; }
  67.5% { --beam-edge-${e}: 1; }
  87.5% { --beam-edge-${e}: 0; }
  100%  { --beam-edge-${e}: 0; }
}

@keyframes beam-breathe-${e} {
  0%, 100% { --beam-h-${e}: 0.8; }
  25%      { --beam-h-${e}: 1.25; }
  55%      { --beam-h-${e}: 0.85; }
  80%      { --beam-h-${e}: 1.3; }
}

@keyframes beam-spike-${e} {
  0%   { --beam-spike-${e}: 0.8; }
  25%  { --beam-spike-${e}: 1.3; }
  50%  { --beam-spike-${e}: 0.9; }
  75%  { --beam-spike-${e}: 1.4; }
  100% { --beam-spike-${e}: 0.8; }
}

@keyframes beam-spike2-${e} {
  0%   { --beam-spike2-${e}: 1.2; }
  25%  { --beam-spike2-${e}: 0.7; }
  50%  { --beam-spike2-${e}: 1.4; }
  75%  { --beam-spike2-${e}: 0.8; }
  100% { --beam-spike2-${e}: 1.2; }
}

@keyframes beam-fade-in-${e} {
  to { --beam-opacity-${e}: 1; }
}

@keyframes beam-fade-out-${e} {
  from { --beam-opacity-${e}: 1; }
  to { --beam-opacity-${e}: 0; }
}
${X}
${de(e)}
`}const $e=new Set;let be=null,Ye=0;const Mt=1e3/30-2,Ft=Math.PI*2;function Ke(t){return(1-Math.cos(Ft*t))/2}function lr(t){if(be=requestAnimationFrame(lr),t-Ye<Mt)return;Ye=t;const e=t/1e3;$e.forEach(({el:o,config:a})=>{for(const i of a.oscillators){const s=(e-i.delay)/i.period,n=i.a+(i.b-i.a)*Ke(s);o.style.setProperty(i.prop,i.unit==="px"?`${n.toFixed(2)}px`:n.toFixed(4))}if(a.hue){const{prop:i,range:s,period:n,continuous:l}=a.hue,c=l?e/n%1*s:-s+2*s*Ke(e/n);o.style.setProperty(i,`${c.toFixed(2)}deg`)}})}function Ot(){be==null&&(Ye=0,be=requestAnimationFrame(lr))}function St(){$e.size===0&&be!=null&&(cancelAnimationFrame(be),be=null)}function Ct(t,e){const o={el:t,config:e};return $e.add(o),Ot(),()=>{$e.delete(o),St()}}function Et(){const[t,e]=f.useState(()=>typeof window>"u"||window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");return f.useEffect(()=>{if(typeof window>"u")return;const o=window.matchMedia("(prefers-color-scheme: dark)"),a=i=>{e(i.matches?"dark":"light")};return o.addEventListener("change",a),()=>o.removeEventListener("change",a)},[]),t}function Rt(t,e){return t==="auto"?e:t}const At=f.forwardRef(function({children:t,size:e="md",colorVariant:o="colorful",theme:a="dark",staticColors:i=!1,duration:s,active:n=!0,borderRadius:l,brightness:c,saturation:b,hueRange:d=30,glowSize:p=1,strength:g=1,className:x,style:j,css:H,onActivate:$,onDeactivate:z,onAnimationEnd:u,...W},w){const y=f.useId().replace(/:/g,"-"),S=Et(),X=f.useRef(null),[M,N]=f.useState(n),[Y,k]=f.useState(!1),[C,U]=f.useState(!0),[G,L]=f.useState(null),[F,D]=f.useState({x:1,y:1});f.useEffect(()=>{if(l!=null)return;const I=X.current;if(!I)return;const T=()=>{const ne=I.firstElementChild;if(!ne)return;const ye=getComputedStyle(ne),le=parseFloat(ye.borderTopLeftRadius);!isNaN(le)&&le>0&&L(le)};T();const ie=new MutationObserver(T);return ie.observe(I,{childList:!0,subtree:!1}),()=>ie.disconnect()},[l,t]),f.useEffect(()=>{n&&!M&&!Y?N(!0):!n&&M&&!Y&&k(!0)},[n,M,Y]),f.useEffect(()=>{const I=X.current;if(!I||typeof IntersectionObserver>"u")return;const T=new IntersectionObserver(ie=>{for(const ne of ie)U(ne.isIntersecting)},{rootMargin:"256px"});return T.observe(I),()=>T.disconnect()},[]),f.useEffect(()=>{if(e!=="pulse-outside"){D({x:1,y:1});return}const I=X.current;if(!I)return;const T=350,ie=140,ne=.35,ye=4,le=ge=>Math.max(ne,Math.min(ye,ge)),Se=()=>{const ge=I.firstElementChild;if(!ge)return;const xe=ge.getBoundingClientRect();if(!xe.width||!xe.height)return;const Re=+le(xe.width/T).toFixed(3),Ae=+le(xe.height/ie).toFixed(3);D(ke=>ke.x===Re&&ke.y===Ae?ke:{x:Re,y:Ae})};if(Se(),typeof ResizeObserver>"u")return;const Ce=I.firstElementChild;if(!Ce)return;const Ee=new ResizeObserver(Se);return Ee.observe(Ce),()=>Ee.disconnect()},[e,t]);const P=f.useCallback(I=>{const T=I.animationName;T.includes("fade-out")?(N(!1),k(!1),z==null||z()):T.includes("fade-in")&&($==null||$()),u==null||u(I)},[$,z,u]),V=Rt(a,S),O=st[e][V],v=at[e],E=e==="pulse-inner"||e==="pulse-outside",A=l??G??v.borderRadius,m=s??(e==="line"?3.1:E?2.3:1.96),h=b??O.saturation,q=c??O.brightness??1.3,R=e==="line"?Math.min(d,13):d,B=o==="mono"?!0:i,K=f.useMemo(()=>jt({id:y,borderRadius:A,borderWidth:v.borderWidth,duration:m,strokeOpacity:O.strokeOpacity,innerOpacity:O.innerOpacity,bloomOpacity:O.bloomOpacity,innerShadow:O.innerShadow,size:e,colorVariant:o,staticColors:B,brightness:q,saturation:h,hueRange:R,theme:V,hairlineOpacity:O.hairlineOpacity,glowSize:p}),[y,A,v.borderWidth,m,O.strokeOpacity,O.innerOpacity,O.bloomOpacity,O.innerShadow,O.hairlineOpacity,e,o,B,q,h,R,p,V]),oe=f.useMemo(()=>E?wt(e,V,m,R,B,y):null,[E,e,V,m,R,B,y]);f.useEffect(()=>{var I;if(!oe||!(M||Y)||!C)return;const T=X.current;if(T&&!(typeof window<"u"&&(I=window.matchMedia)!=null&&I.call(window,"(prefers-reduced-motion: reduce)").matches))return Ct(T,oe)},[oe,M,Y,C]);const J=f.useCallback(I=>{X.current=I,typeof w=="function"?w(I):w&&(w.current=I)},[w]),cr={...j??{},"--beam-strength":Math.max(0,Math.min(1,g)),...e==="pulse-outside"?{"--pulse-glow-sx":F.x,"--pulse-glow-sy":F.y}:{}};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:H?`${K}
${H.split("{id}").join(y)}`:K}),r.jsxs("div",{...W,ref:J,"data-beam":y,"data-active":M&&!Y?"":void 0,"data-fading":Y?"":void 0,"data-paused":M&&!Y&&!C?"":void 0,className:x,style:cr,onAnimationEnd:P,children:[t,r.jsx("div",{"data-beam-bloom":!0})]})]})}),Bt={stiffness:280,damping:30,mass:.6};function It({value:t,reduce:e}){const o=wr(t,Bt);return f.useEffect(()=>{e?o.jump(t):o.set(t)},[e,o,t]),r.jsx("span",{className:"relative inline-block h-[1em] w-[1ch] overflow-hidden leading-none",children:Array.from({length:10},(a,i)=>r.jsx(qt,{mv:o,number:i},i))})}function qt({mv:t,number:e}){const o=Pr(t,a=>{const i=(10+e-a%10)%10;return`${i>5?i-10:i}em`});return r.jsx(_.span,{style:{y:o},className:"absolute inset-0 flex items-center justify-center",children:e})}function Lt({value:t}){const e=ve()??!1,o=Math.round(Math.abs(t)).toLocaleString("en-US");return r.jsxs("span",{className:"inline-flex",children:[r.jsx("span",{className:"sr-only",children:o}),r.jsx("span",{"aria-hidden":"true",className:"tnum inline-flex",children:o.split("").map((a,i)=>{const s=o.length-i;return a===","?r.jsx("span",{className:"leading-none",children:","},s):r.jsx(It,{value:Number(a),reduce:e},s)})})]})}const _e={type:"spring",stiffness:360,damping:14,mass:.9};function Dt({caseType:t,summary:e,intensity:o,mode:a,power:i}){const s=ve(),n=jr[t],l=He[t],c=[];for(const{comp:m,qty:h}of e.items.filter(q=>q.comp.category==="panel")){const q=Math.ceil(h/l.panelsPerTile);for(let R=0;R<q;R++)c.push({key:`${m.id}-${R}`,hi:m.tier>1})}const b=Math.max(0,c.length-l.roofSlots),p=e.items.filter(m=>m.comp.category==="inverter").flatMap(({comp:m,qty:h})=>Array.from({length:h},(q,R)=>`${m.id}-${R}`)),g=p.slice(0,3),x=e.items.filter(m=>m.comp.category==="battery").reduce((m,h)=>m+h.qty,0),j=Math.min(x,10),H=e.items.filter(m=>m.comp.category==="controller").flatMap(({comp:m,qty:h})=>Array.from({length:Math.min(h,2)},(q,R)=>`${m.id}-${R}`)).slice(0,3),$=20,z=30,u=ee-z,W=n.equipX+76,w=26,y=7,S=1.6,X=c.length>0,M=p.length>0,N=a!=="day",Y=i==="solar"&&X&&M,k=i==="battery",C=Y||k,U=C||a==="night"&&i!=="off",G=`${(2.2-1.7*o).toFixed(2)}s`,L=me(t,.97,.98),F=[n.equipX+$/2,u],D=`M ${L[0]} ${L[1]} C ${L[0]+18} ${L[1]+2}, ${F[0]} ${L[1]+6}, ${F[0]} ${F[1]}`,P=ee-16,V=`M ${n.equipX} ${P} L ${n.wall.x+n.wall.w-2} ${P}`,O=n.equipX+Math.max(1,g.length)*24-4,v=ee-12,E=`M ${O} ${v} L ${W} ${v}`,A=.25+.75*o;return r.jsxs("svg",{viewBox:`0 0 ${Be} ${Wr}`,className:"h-full w-full overflow-visible",preserveAspectRatio:"xMidYMax meet",role:"img","aria-hidden":"true",children:[r.jsx(Hr,{}),r.jsx(Xr,{mode:a}),r.jsxs("g",{style:{opacity:N?1:0,transition:"opacity 700ms ease-out"},children:[r.jsx("circle",{cx:398,cy:44,r:14,fill:"#F4F1E4"}),r.jsx("circle",{cx:404,cy:40,r:12,fill:"#122341"})]}),r.jsxs("g",{style:{opacity:N?0:1,transition:"opacity 700ms ease-out"},children:[r.jsx(_.circle,{cx:398,cy:44,r:90,fill:"url(#sunGlow)",initial:{opacity:A},animate:{opacity:A},transition:{duration:.8}}),r.jsx("g",{className:"sun-rays",style:{transformOrigin:"398px 44px"},children:Array.from({length:10}).map((m,h)=>{const q=h/10*Math.PI*2;return r.jsx("line",{x1:398+Math.cos(q)*24,y1:44+Math.sin(q)*24,x2:398+Math.cos(q)*31,y2:44+Math.sin(q)*31,stroke:"#F59E0B",strokeWidth:"2.4",strokeLinecap:"round",opacity:.35+.55*o},h)})}),r.jsx("circle",{cx:398,cy:44,r:17,fill:"#F59E0B"})]}),r.jsx(Yr,{caseType:t,mode:a,lit:U}),Array.from({length:l.roofSlots}).map((m,h)=>r.jsx("polygon",{points:je(Nr(t,h).pts),fill:"rgba(255,255,255,0.03)",stroke:"rgba(255,255,255,0.28)",strokeWidth:"0.6",strokeDasharray:"2 2"},`s${h}`)),r.jsx(Q,{children:c.slice(0,l.roofSlots).map((m,h)=>r.jsx(_.g,{initial:s?{opacity:0}:{y:-90,opacity:0},animate:s?{opacity:1}:{y:0,opacity:1},exit:s?{opacity:0}:{y:-18,opacity:0,transition:{duration:.18}},transition:s?{duration:.2}:{y:_e,opacity:{duration:.1}},children:r.jsx(Mr,{caseType:t,slot:h,hi:m.hi})},m.key))}),r.jsx("polygon",{points:je([n.roof.tl,n.roof.tr,n.roof.br,n.roof.bl]),fill:"#0B1730",style:{opacity:N?.45:0,transition:"opacity 700ms ease-out"}}),X&&!s&&r.jsxs("g",{clipPath:"url(#roofClip)",children:[r.jsx("clipPath",{id:"roofClip",children:r.jsx("polygon",{points:je([n.roof.tl,n.roof.tr,n.roof.br,n.roof.bl])})}),r.jsx(_.rect,{x:0,y:n.roof.tl[1],width:46,height:n.roof.bl[1]-n.roof.tl[1],fill:"url(#scan)",initial:{x:-60,opacity:1},animate:{x:340,opacity:[1,1,0]},transition:{duration:1.1,delay:.45,ease:"easeInOut"}},`${t}-${e.kwp}`)]}),Y&&r.jsxs("g",{children:[r.jsx("path",{d:`M${me(t,.86,.3).join(" ")}L${n.roof.tr[0]+14} ${n.roof.tr[1]-16}H${n.roof.tr[0]+22}`,stroke:"#0E7490",strokeWidth:"1",fill:"none"}),r.jsx("circle",{cx:me(t,.86,.3)[0],cy:me(t,.86,.3)[1],r:"2.4",fill:"#FFFFFF",stroke:"#0E7490",strokeWidth:"1.2"}),r.jsx("rect",{x:n.roof.tr[0]+22,y:n.roof.tr[1]-26,width:56,height:20,rx:5,fill:"#0B1730"}),r.jsx("circle",{cx:n.roof.tr[0]+30,cy:n.roof.tr[1]-16,r:"2.2",fill:"#67E8F9"}),r.jsxs("text",{x:n.roof.tr[0]+73,y:n.roof.tr[1]-12,textAnchor:"end",fontSize:"11",fontWeight:"600",fill:"#ECFEFF",style:{fontVariantNumeric:"tabular-nums"},children:[e.peakKw>=100?Math.round(e.peakKw):e.peakKw.toFixed(1),"kW"]})]}),b>0&&r.jsxs("g",{children:[r.jsx("rect",{x:n.roof.tr[0]-34,y:n.roof.tr[1]-18,width:42,height:15,rx:7.5,fill:"#F59E0B"}),r.jsxs("text",{x:n.roof.tr[0]-13,y:n.roof.tr[1]-7.5,textAnchor:"middle",fontSize:"11",fontWeight:"600",fill:"#09090B",style:{fontVariantNumeric:"tabular-nums"},children:["+",b*l.panelsPerTile]})]}),C&&r.jsx("g",{fill:"none",strokeLinecap:"round",stroke:"#D97706",children:[Y&&D,V,j>0&&E].map(m=>m&&r.jsxs("g",{children:[r.jsx("path",{d:m,strokeOpacity:"0.3",strokeWidth:"3.5"}),r.jsx("path",{d:m,stroke:N?"#FBBF24":"#D97706",strokeWidth:"2",className:"flow",style:{animationDuration:G,animationDirection:k&&m===E?"reverse":void 0}}),!s&&[0,.5].map(h=>r.jsx("circle",{r:"2.6",fill:"#FFF7D6",stroke:"#F59E0B",strokeWidth:"1.2",children:r.jsx("animateMotion",{path:m,dur:"1.8s",begin:`${-h*1.8}s`,repeatCount:"indefinite",keyPoints:k&&m===E?"1;0":"0;1",keyTimes:"0;1",calcMode:"linear"})},h))]},m))}),r.jsx(Q,{children:H.map((m,h)=>r.jsxs(_.g,{initial:s?{opacity:0}:{y:-120,opacity:0},animate:s?{opacity:1}:{y:0,opacity:1},exit:{opacity:0},transition:s?{duration:.2}:{y:_e,opacity:{duration:.1}},children:[r.jsx("rect",{x:n.equipX+h*19,y:u-26,width:15,height:18,rx:2.5,fill:"#18181B",stroke:"#09090B",strokeWidth:"0.8"}),r.jsx("circle",{cx:n.equipX+h*19+7.5,cy:u-13,r:1.8,fill:"#F59E0B"}),r.jsx("rect",{x:n.equipX+h*19+3.5,y:u-22,width:8,height:2,rx:1,fill:"rgba(255,255,255,0.5)"})]},m))}),r.jsx(Q,{children:g.map((m,h)=>r.jsxs(_.g,{style:{transformBox:"fill-box",originY:1},initial:s?{opacity:0}:{y:-150,opacity:0},animate:s?{opacity:1}:{y:0,opacity:1,scaleY:[1,1,.84,1.04,1]},exit:{opacity:0,transition:{duration:.15}},transition:s?{duration:.2}:{y:{type:"spring",stiffness:420,damping:16},opacity:{duration:.1},scaleY:{duration:.55,times:[0,.32,.45,.7,1]}},children:[r.jsx("rect",{x:n.equipX+h*24,y:u,width:$,height:z,rx:3,fill:"#FAFAFA",stroke:"#D4D4D8",strokeWidth:"1"}),r.jsx("rect",{x:n.equipX+h*24,y:u+z-3,width:$,height:3,rx:1,fill:"#D4D4D8"}),r.jsx("rect",{x:n.equipX+h*24+4,y:u+5,width:12,height:7,rx:1.2,fill:"#18181B"}),r.jsx("circle",{cx:n.equipX+h*24+10,cy:u+17,r:1.8,fill:C?"#F59E0B":"#A1A1AA"})]},m))}),p.length>3&&r.jsxs("text",{x:n.equipX+70,y:u-3,textAnchor:"end",fontSize:"11",fontWeight:"600",fill:N?"#FDE68A":"#92400E",style:{fontVariantNumeric:"tabular-nums"},children:["×",p.length]}),M&&r.jsxs("text",{x:n.equipX+(g.length*24-4)/2,y:ee+13,textAnchor:"middle",fontSize:"11",fontWeight:"600",fill:N?"#F4F4F5":"#27272A",style:{fontVariantNumeric:"tabular-nums"},children:[e.inverterKw,"kW"]}),j>0&&r.jsx("rect",{x:W-2,y:ee-j*(y+S)-3,width:w+4,height:j*(y+S)+3,rx:3,fill:"#E4E4E7"}),r.jsx(Q,{children:Array.from({length:j}).map((m,h)=>{const q=ee-(h+1)*(y+S);return r.jsxs(_.g,{initial:s?{opacity:0}:{y:-140,opacity:0},animate:s?{opacity:1}:{y:0,opacity:1},exit:{opacity:0,transition:{duration:.12}},transition:s?{duration:.2}:{y:{type:"spring",stiffness:420,damping:15},opacity:{duration:.1}},children:[r.jsx("rect",{x:W,y:q,width:w,height:y,rx:1.5,fill:"#18181B"}),r.jsx("rect",{x:W+2,y:q+1.6,width:w-4,height:y-3.2,rx:1,fill:"#F59E0B",className:C?"charge":void 0,style:{animationDelay:`${h*.12}s`}})]},h)})}),x>10&&r.jsxs("text",{x:W+w+3,y:ee-j*(y+S)-4,textAnchor:"end",fontSize:"11",fontWeight:"600",fill:N?"#FDE68A":"#92400E",style:{fontVariantNumeric:"tabular-nums"},children:["×",x]}),j>0&&r.jsxs("text",{x:t==="commercial"?Be-1:W+w/2,y:ee+13,textAnchor:t==="commercial"?"end":"middle",fontSize:"11",fontWeight:"600",fill:N?"#F4F4F5":"#27272A",style:{fontVariantNumeric:"tabular-nums"},children:[e.batteryKwh,"kWh"]})]})}const Pt=f.memo(Dt);function Vt(t){const e=f.useRef(t),[o,a]=f.useState([]);f.useEffect(()=>{const s=e.current;e.current=t;const n=[],l=(t.kwp-s.kwp)*Er,c=t.inverterKw-s.inverterKw,b=t.batteryKwh-s.batteryKwh;if(Math.abs(l)>1e-6&&n.push({kind:"peak",value:l}),Math.abs(c)>1e-6&&n.push({kind:"output",value:c}),Math.abs(b)>1e-6&&n.push({kind:"store",value:b}),!n.length||n.length>2)return;const d=Date.now();a(p=>[...p.slice(-4),...n.map((g,x)=>({...g,id:d+x+Math.random(),offset:x}))])},[t]);const i=f.useCallback(s=>a(n=>n.filter(l=>l.id!==s)),[]);return{pops:o,drop:i}}function Kt(){return r.jsxs("svg",{viewBox:"0 0 20 20",className:"mt-0.5 h-4 w-4 shrink-0",fill:"none",stroke:"currentColor",strokeWidth:"1.6","aria-hidden":"true",children:[r.jsx("circle",{cx:"10",cy:"10",r:"7.25"}),r.jsx("path",{d:"M10 6.5v4.25M10 13.6v.01",strokeLinecap:"round"})]})}function _t(){const{t}=Z(),[e,o]=f.useState(!1);return r.jsxs("span",{className:"relative inline-flex",children:[r.jsx("button",{type:"button","aria-label":t("kwpInfoLabel"),"aria-expanded":e,onClick:()=>o(a=>!a),onBlur:()=>o(!1),className:"ui -my-3 grid h-11 w-11 place-items-center rounded-full text-zinc-500 hover:bg-zinc-100 hover:text-ink active:bg-zinc-200",children:r.jsxs("svg",{viewBox:"0 0 20 20",className:"h-4 w-4",fill:"none",stroke:"currentColor",strokeWidth:"1.6","aria-hidden":"true",children:[r.jsx("circle",{cx:"10",cy:"10",r:"7.5"}),r.jsx("path",{d:"M10 9v4.5M10 6.5v.01",strokeLinecap:"round"})]})}),r.jsx(Q,{children:e&&r.jsx(_.span,{role:"tooltip",initial:{opacity:0,y:4},animate:{opacity:1,y:0},exit:{opacity:0},className:"absolute right-0 top-8 z-20 w-56 lg:-right-12 rounded-xl border border-zinc-200/80 bg-white p-3 text-xs leading-[1.6] text-ink",children:t("kwpInfo")})})]})}function Ut({value:t}){return r.jsxs(r.Fragment,{children:[Math.round(Rr(t,.7)),"%"]})}const Tt=f.forwardRef(function({caseType:e,summary:o,impact:a},i){const{t:s}=Z(),n=ve(),l=Fr(),[c,b]=f.useState("day"),d=ot(c,o,a),[,p]=He[e].kwpRange,g=Math.min(1,o.kwp/p),x=o.warnings[0],{pops:j,drop:H}=Vt(o),$=d==="needInverter"?s("sceneNeedInverter"):d==="off"?s("sceneOff"):d==="solar"?s("sceneSolar"):d==="grid"?s(c==="day"?"emptyStage":"sceneGrid"):c==="outage"?s("sceneOutage",{h:l(a.backupBasicH)}):a.batteryHours>=13.9?s("sceneNightAll"):s("sceneNight",{time:Or(a.batteryEnd)}),z=[{v:"day",label:s("modeDay")},{v:"night",label:s("modeNight")},{v:"outage",label:s("modeOutage")}];return r.jsx(At,{className:"lg:h-full",size:"md",theme:"light",colorVariant:"gold",strength:.75,duration:6,borderRadius:16,active:!n&&(d==="solar"||d==="battery"),children:r.jsxs("div",{ref:i,className:"relative flex h-auto min-h-0 flex-col overflow-x-hidden overflow-y-auto rounded-2xl border border-zinc-200/80 bg-white text-ink lg:h-full",children:[r.jsxs("div",{className:"relative z-10 grid grid-cols-[minmax(0,1fr)_auto] gap-3 px-4 pb-3 pt-4 sm:gap-4 sm:px-6 sm:pt-6 short:!pt-4","aria-live":"polite",children:[r.jsxs("div",{className:"min-w-0",children:[r.jsxs("div",{className:"flex items-center gap-2 text-xs text-zinc-500 sm:text-sm",children:[s("kpiSave"),r.jsx("span",{className:"rounded-md border border-zinc-200/80 px-1.5 py-px text-xs text-zinc-500",children:s("estimate")})]}),r.jsxs("div",{className:"tnum mt-2 flex font-display text-[32px] font-semibold leading-none tracking-[-0.02em] text-amber sm:text-5xl",children:[r.jsx("span",{children:"RM "}),r.jsx(Lt,{value:a.savingsRm})]}),r.jsxs("div",{className:"tnum mt-2 flex items-center gap-1 text-xs leading-[1.6] text-zinc-500",children:[r.jsx("span",{children:s("sizeLine",{kwp:he(o.kwp,2).toFixed(2),kwh:o.dailyKwh>=100?pe(Math.round(o.dailyKwh)):he(o.dailyKwh,1)})}),r.jsx(_t,{})]})]}),r.jsxs("div",{className:"tnum w-28 space-y-3 sm:w-36",children:[r.jsxs("div",{children:[r.jsxs("div",{className:"flex items-baseline justify-between gap-2 text-xs text-zinc-500",children:[r.jsx("span",{children:s("kpiCover")}),r.jsx("span",{className:"font-display text-base font-semibold tracking-[-0.02em] text-ink",children:r.jsx(Ut,{value:a.coverage*100})})]}),r.jsx("div",{className:"mt-2 h-1 overflow-hidden rounded-full bg-zinc-100",children:r.jsx(_.div,{className:"h-full w-full origin-left rounded-full bg-amber",initial:!1,animate:{scaleX:a.coverage},transition:{type:"spring",stiffness:120,damping:20}})})]}),r.jsxs("div",{children:[r.jsx("div",{className:"text-xs text-zinc-500",children:s("kpiBackup")}),a.usableKwh>0?r.jsx("div",{className:"font-display text-base font-semibold tracking-[-0.02em]",children:l(a.backupBasicH)}):r.jsx("div",{className:"text-xs text-zinc-500",children:s("kpiBackupNone")})]})]})]}),r.jsxs("div",{className:"relative h-72 shrink-0 overflow-hidden sm:h-80 lg:h-auto lg:min-h-48 lg:flex-1 lg:shrink short:!min-h-40",children:[r.jsx(Sr,{className:"h-full w-full",max:4,children:r.jsx(Pt,{caseType:e,summary:o,intensity:g,mode:c,power:d})}),r.jsxs("div",{className:"absolute inset-x-3 top-3 z-10 flex flex-col items-start gap-1.5 sm:inset-x-4",children:[r.jsx("div",{role:"group","aria-label":s("modeLabel"),className:"flex rounded-full bg-white p-0.5 text-sm",children:r.jsx(er,{controlledItems:!0,click:!1,value:c,className:"inset-0 rounded-full bg-ink",exitDelay:0,children:z.map(u=>r.jsx(Me,{value:u.v,children:r.jsx("button",{type:"button","aria-pressed":c===u.v,onClick:()=>b(u.v),className:`ui min-h-11 rounded-full px-3.5 font-medium lg:min-h-9 ${c===u.v?"text-white":"text-zinc-700 hover:text-ink"}`,children:u.label})},u.v))})}),x?r.jsxs("div",{role:"status",className:"flex max-w-md items-start gap-2 rounded-xl border border-amber-line bg-amber-soft px-3 py-2 text-xs leading-[1.6] text-amber-deep sm:text-sm",children:[r.jsx(Kt,{}),r.jsx("span",{children:Cr(x,s)})]}):r.jsx("p",{"aria-live":"polite",className:"tnum max-w-[62%] rounded-lg bg-white/90 px-2.5 py-1 text-xs leading-[1.6] text-ink",children:$})]}),e==="commercial"&&o.kwp>0&&r.jsx("p",{className:"tnum pointer-events-none absolute bottom-2 left-3 rounded-lg bg-white/90 px-2 py-0.5 text-xs text-zinc-700 sm:left-4",children:s("tileNote",{n:He.commercial.panelsPerTile})})]}),r.jsx(tt,{}),r.jsx(Ze,{pops:j,onDone:H})]})})});function Qt({caseType:t,summary:e,impact:o,qty:a,bill:i,dispatch:s,stageRef:n,applyRecommended:l,backToCases:c}){const{t:b}=Z();return r.jsx(rt,{impact:o,children:r.jsxs("div",{className:"pb-44 pt-4 lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:pb-32 lg:pt-0 xl:gap-x-12",children:[r.jsx("div",{className:"lg:col-start-2 lg:row-start-1 lg:pt-8 short:!pt-4",children:r.jsx(Vr,{caseType:t,bill:i,onChange:d=>s({type:"setBill",bill:d}),onRecommend:l})}),r.jsxs("div",{className:"mt-4 lg:sticky lg:top-16 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:flex lg:h-[calc(100dvh-152px)] lg:flex-col lg:gap-4 lg:self-start lg:pt-8 short:!gap-3 short:!pt-4",children:[r.jsx("div",{className:"lg:min-h-0 lg:flex-1",children:r.jsx(Tt,{ref:n,caseType:t,summary:e,impact:o})}),r.jsx("div",{className:"hidden lg:block",children:r.jsx(Le,{})})]}),r.jsxs("div",{className:"min-w-0 lg:col-start-2 lg:row-start-2",children:[r.jsx("div",{className:"mt-4 lg:hidden",children:r.jsx(or,{})}),r.jsx("div",{className:"my-8 hidden border-t border-zinc-200/80 lg:block"}),r.jsx(Ar,{impact:o,caseType:t,className:"hidden lg:block"}),r.jsx(Br,{caseType:t,summary:e,className:"mt-6 hidden lg:block"}),r.jsx("div",{className:"mb-6 mt-8 border-t border-zinc-200/80 lg:my-8"}),r.jsx("div",{className:"sticky top-16 z-10 -mx-4 mb-6 border-b border-zinc-200/80 bg-canvas px-4 py-2 sm:-mx-6 sm:px-6 lg:hidden",children:r.jsx(Le,{})}),r.jsxs("div",{className:"mb-6 flex items-end justify-between gap-4",children:[r.jsx("h1",{className:"font-display text-2xl font-semibold tracking-[-0.02em]",children:b(t)}),r.jsx("button",{type:"button",onClick:c,className:"ui min-h-11 shrink-0 rounded-full border border-zinc-200/80 bg-white px-4 text-sm text-zinc-600 hover:border-zinc-300 hover:text-ink active:bg-zinc-50 sm:hidden",children:b("changeCase")})]}),r.jsx(Zr,{caseType:t,qty:a,kwp:e.kwp,onInc:d=>s({type:"inc",id:d}),onDec:d=>s({type:"dec",id:d})})]})]})})}export{Qt as default};
