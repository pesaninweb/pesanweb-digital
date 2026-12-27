import{css as n,html as t}from"@haxtheweb/haxcms-elements/lib/core/HAXCMSLitElementTheme.js";import{DDD as o}from"@haxtheweb/d-d-d/d-d-d.js";class l extends o{static get tag(){return"kang-hero"}constructor(){super(),this.eyebrow="Mentor Bisnis Online & Pengajar Informatika",this.title="GO DIGITAL|GO ONLINE!",this.subtitle="",this.ctaLabel="Konsultasi Gratis",this.ctaHref="hubungi",this.secondaryLabel="Lihat Paket",this.secondaryHref="paket-harga",this.plate="KANG PESANWEB",this.stats="4:Buku pemrograman|2:Akun Instagram aktif|Rp499rb:Privat mulai dari"}static get properties(){return{...super.properties,eyebrow:{type:String},title:{type:String},subtitle:{type:String},ctaLabel:{type:String,attribute:"cta-label"},ctaHref:{type:String,attribute:"cta-href"},secondaryLabel:{type:String,attribute:"secondary-label"},secondaryHref:{type:String,attribute:"secondary-href"},plate:{type:String},stats:{type:String}}}static get styles(){return[super.styles,n`
    @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Archivo:wdth,wght@62..125,400..800&display=swap');
    :host{display:block;background:#f3ede3;color:#141210;font-family:"Inter Tight",system-ui,sans-serif;padding:clamp(28px,6vw,72px);border-radius:20px;overflow:hidden}
    .eyebrow{font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#6f6a61;animation:reveal .7s cubic-bezier(.22,1,.36,1) both}
    .eyebrow b{color:#d97706}
    h1{font-family:Archivo,"Inter Tight",system-ui,sans-serif;font-weight:640;font-size:clamp(52px,11vw,150px);line-height:.86;letter-spacing:-.06em;margin:18px 0 22px;text-transform:uppercase}
    .line{display:block;overflow:hidden;padding-bottom:.08em;margin-bottom:-.08em}
    .line>span{display:block;transform:translateY(110%);animation:rise 1s cubic-bezier(.22,1,.36,1) forwards}
    .line:nth-child(2)>span{animation-delay:110ms;color:#d97706}
    @keyframes rise{to{transform:translateY(0)}}
    @keyframes reveal{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
    .sub{font-size:17px;line-height:1.6;color:rgba(20,18,16,.72);max-width:52ch;margin:0 0 28px;animation:reveal .7s cubic-bezier(.22,1,.36,1) 220ms both}
    .cta-row{display:flex;gap:22px;align-items:center;flex-wrap:wrap;animation:reveal .7s cubic-bezier(.22,1,.36,1) 300ms both}
    .cta{background:#141210;color:#f6f1e7;padding:14px 26px;border-radius:999px;font-weight:600;font-size:15px;text-decoration:none;transition:transform .25s,background .25s}
    .cta:hover{transform:translateY(-1px);background:#d97706}
    .cta:focus-visible,.second:focus-visible{outline:3px solid #d97706;outline-offset:3px}
    .second{color:#141210;font-weight:500;font-size:15px;text-underline-offset:4px}
    .second:hover{color:#d97706}
    .plate{display:inline-block;margin-top:36px;background:rgba(13,12,10,.86);color:#f6f1e7;border-radius:14px;padding:16px 22px;font-family:Archivo,system-ui,sans-serif;font-weight:640;letter-spacing:.08em;font-size:20px;animation:reveal .7s cubic-bezier(.22,1,.36,1) 380ms both}
    .stats{display:grid;grid-template-columns:repeat(3,1fr);margin-top:28px;border-top:1px solid rgba(20,18,16,.16)}
    .stat{padding:20px 18px 4px 0}.stat+.stat{border-left:1px solid rgba(20,18,16,.16);padding-left:18px}
    .num{font-family:Archivo,system-ui,sans-serif;font-weight:640;font-size:clamp(28px,4vw,48px);letter-spacing:-.03em;line-height:1}
    .lab{font-size:13px;color:#6f6a61;margin-top:6px}
    @media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.line>span{transform:none}}
  `]}render(){const i=(this.title||"").split("|"),r=(this.stats||"").split("|").filter(Boolean).map(a=>{const e=a.indexOf(":");return{n:a.slice(0,e),l:a.slice(e+1)}});return t`<p class="eyebrow"><b>●</b> ${this.eyebrow}</p>
      <h1>${i.map(a=>t`<span class="line"><span>${a}</span></span>`)}</h1>
      <p class="sub">${this.subtitle}</p>
      <div class="cta-row"><a class="cta" href="${this.ctaHref}">${this.ctaLabel} ↗</a><a class="second" href="${this.secondaryHref}">${this.secondaryLabel}</a></div>
      <div><span class="plate">${this.plate}</span></div>
      <div class="stats">${r.map(a=>t`<div class="stat"><div class="num">${a.n}</div><div class="lab">${a.l}</div></div>`)}</div>`}static get haxProperties(){return{canScale:!1,canPosition:!0,canEditSource:!0,gizmo:{title:"Kang Hero",description:"Hero editorial Kang PesanWeb",icon:"editor:title",color:"orange",tags:["Content","hero"],handles:[]},settings:{configure:[{property:"eyebrow",title:"Eyebrow",inputMethod:"textfield"},{property:"title",title:"Judul (pisah baris dengan |)",inputMethod:"textfield"},{property:"subtitle",title:"Subjudul",inputMethod:"textarea"},{property:"cta-label",title:"Label CTA",inputMethod:"textfield"},{property:"cta-href",title:"Tautan CTA",inputMethod:"textfield"},{property:"stats",title:"Statistik (angka:label|...)",inputMethod:"textfield"}],advanced:[]},demoSchema:[{tag:"kang-hero",properties:{title:"GO DIGITAL|GO ONLINE!",subtitle:"Siap bantu Anda go digital, go online!","cta-label":"Konsultasi Gratis","cta-href":"hubungi"},content:""}]}}}globalThis.customElements.define(l.tag,l);class c extends o{static get tag(){return"kang-service-card"}constructor(){super(),this.icon="",this.title="",this.desc="",this.price="",this.badge="",this.href=""}static get properties(){return{...super.properties,icon:{type:String},title:{type:String},desc:{type:String},price:{type:String},badge:{type:String},href:{type:String}}}static get styles(){return[super.styles,n`
    @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Archivo:wdth,wght@62..125,400..800&display=swap');
    :host{display:block;height:100%}
    .card{height:100%;box-sizing:border-box;background:#fffdf8;border:1px solid rgba(20,18,16,.16);border-radius:14px;padding:28px;color:#141210;font-family:"Inter Tight",system-ui,sans-serif;transition:transform .25s cubic-bezier(.22,1,.36,1),border-color .25s}
    .card:hover{transform:translateY(-6px);border-color:#d97706}
    .icon{font-size:28px;line-height:1;color:#d97706}
    .badge{display:inline-block;background:#d97706;color:#fff;font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;padding:4px 10px;border-radius:999px;margin-bottom:12px}
    h3{font-size:20px;font-weight:600;margin:14px 0 8px;letter-spacing:-.01em}
    p{font-size:15px;line-height:1.6;color:rgba(20,18,16,.72);margin:0}
    .price{font-family:Archivo,system-ui,sans-serif;font-weight:640;font-size:26px;letter-spacing:-.02em;color:#d97706;margin-top:16px}
    a{color:inherit;text-decoration:none;display:block;height:100%}
    a:focus-visible{outline:3px solid #d97706;outline-offset:3px;border-radius:14px}
    @media (prefers-reduced-motion:reduce){.card{transition:none}.card:hover{transform:none}}
  `]}render(){const i=t`<div class="card">
      ${this.badge?t`<span class="badge">${this.badge}</span>`:t``}
      ${this.icon?t`<div class="icon" aria-hidden="true">${this.icon}</div>`:t``}
      <h3>${this.title}</h3><p>${this.desc}</p>
      ${this.price?t`<div class="price">${this.price}</div>`:t``}</div>`;return this.href?t`<a href="${this.href}">${i}</a>`:i}static get haxProperties(){return{canScale:!1,canPosition:!0,canEditSource:!0,gizmo:{title:"Kang Service Card",description:"Kartu layanan/paket Kang PesanWeb",icon:"editor:insert-chart",color:"orange",tags:["Content","card"],handles:[]},settings:{configure:[{property:"title",title:"Judul",inputMethod:"textfield"},{property:"desc",title:"Deskripsi",inputMethod:"textarea"},{property:"price",title:"Harga",inputMethod:"textfield"},{property:"badge",title:"Badge",inputMethod:"textfield"},{property:"href",title:"Tautan",inputMethod:"textfield"}],advanced:[]},demoSchema:[{tag:"kang-service-card",properties:{title:"Privat Digital & AI",desc:"Belajar 1-on-1 full praktik.",price:"Rp499.000"},content:""}]}}}globalThis.customElements.define(c.tag,c);class d extends o{static get tag(){return"kang-steps-cta"}constructor(){super(),this.manifesto="Usaha yang kuat dibangun dengan strategi dan praktik, bukan sekadar tampilan. Setiap langkah dirancang untuk menarik perhatian, menggerakkan tindakan, dan menumbuhkan usaha Anda.",this.steps="",this.ctaLabel="Konsultasi Gratis",this.ctaHref="hubungi",this._fill=0}static get properties(){return{...super.properties,manifesto:{type:String},steps:{type:String},ctaLabel:{type:String,attribute:"cta-label"},ctaHref:{type:String,attribute:"cta-href"},_fill:{type:Number,state:!0}}}connectedCallback(){super.connectedCallback(),this._onScroll=()=>{this._raf||(this._raf=requestAnimationFrame(()=>{this._raf=null;const i=this.getBoundingClientRect(),r=innerHeight;this._fill=Math.min(1,Math.max(0,(r-i.top)/(r+i.height*.6)))}))},addEventListener("scroll",this._onScroll,{passive:!0}),this._onScroll()}disconnectedCallback(){removeEventListener("scroll",this._onScroll),super.disconnectedCallback()}static get styles(){return[super.styles,n`
    @import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Archivo:wdth,wght@62..125,400..800&display=swap');
    :host{display:block;background:#0d0c0a;color:#f6f1e7;border-radius:20px;overflow:hidden;font-family:"Inter Tight",system-ui,sans-serif}
    .bar{display:flex;justify-content:space-between;gap:16px;padding:22px clamp(20px,5vw,56px);border-bottom:1px solid rgba(246,241,231,.16);font-family:Archivo,system-ui,sans-serif;font-size:13px;font-weight:600;letter-spacing:.1em;text-transform:uppercase}
    .bar .muted{color:#8a8478}
    .body{padding:clamp(36px,7vw,84px) clamp(20px,5vw,56px)}
    .manifesto{font-size:clamp(27px,4.2vw,52px);line-height:1.33;letter-spacing:-.028em;font-weight:500;max-width:830px;margin:0 auto;text-align:center}
    .manifesto .w{color:#5c574e;transition:color .3s}
    .manifesto .w.on{color:#f6f1e7}
    .steps{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin:56px 0 40px}
    .num{font-family:Archivo,system-ui,sans-serif;font-weight:640;font-size:44px;color:#d97706;line-height:1;transition:transform .25s}
    .step:hover .num{transform:rotate(6deg)}
    .step h3{font-size:17px;font-weight:600;margin:12px 0 6px}
    .step p{font-size:14px;line-height:1.55;color:rgba(246,241,231,.68);margin:0}
    .cta-wrap{text-align:center}
    .cta{display:inline-block;background:#d97706;color:#141210;font-weight:600;font-size:16px;padding:16px 34px;border-radius:999px;text-decoration:none;transition:transform .25s}
    .cta:hover{transform:translateY(-2px)}
    .cta:focus-visible{outline:3px solid #f6f1e7;outline-offset:3px}
    @media (max-width:760px){.steps{grid-template-columns:1fr 1fr}.bar .mid{display:none}.cta{display:block}}
    @media (max-width:440px){.steps{grid-template-columns:1fr}}
    @media (prefers-reduced-motion:reduce){*{transition:none!important}.manifesto .w{color:#f6f1e7}}
  `]}render(){const i=(this.manifesto||"").split(/\s+/).filter(Boolean),r=Math.round(this._fill*i.length),a=(this.steps||"").split("|").filter(Boolean).map(e=>{const s=e.indexOf(":");return s<0?{t:e,d:""}:{t:e.slice(0,s),d:e.slice(s+1)}});return t`<div class="bar"><span>Ngadiluwih, <span class="muted">Kediri</span></span><span class="mid muted">Scroll down ↓</span><span>Praktik <span class="muted">sampai bisa</span></span></div>
    <div class="body">
      <p class="manifesto">${i.map((e,s)=>t`<span class="w ${s<r?"on":""}">${e} </span>`)}</p>
      <div class="steps">${a.map((e,s)=>t`<div class="step"><div class="num">${s+1}</div><h3>${e.t}</h3>${e.d?t`<p>${e.d}</p>`:t``}</div>`)}</div>
      <div class="cta-wrap"><a class="cta" href="${this.ctaHref}">${this.ctaLabel} ↗</a></div>
    </div>`}static get haxProperties(){return{canScale:!1,canPosition:!0,canEditSource:!0,gizmo:{title:"Kang Steps CTA",description:"Manifesto + langkah + CTA Kang PesanWeb",icon:"editor:format-list-numbered",color:"orange",tags:["Content","cta"],handles:[]},settings:{configure:[{property:"manifesto",title:"Manifesto",inputMethod:"textarea"},{property:"steps",title:"Langkah (Judul:deskripsi|...)",inputMethod:"textarea"},{property:"cta-label",title:"Label CTA",inputMethod:"textfield"},{property:"cta-href",title:"Tautan CTA",inputMethod:"textfield"}],advanced:[]},demoSchema:[{tag:"kang-steps-cta",properties:{steps:"Konsultasi Kebutuhan:|Tentukan Target:","cta-label":"Konsultasi Gratis","cta-href":"hubungi"},content:""}]}}}globalThis.customElements.define(d.tag,d);
