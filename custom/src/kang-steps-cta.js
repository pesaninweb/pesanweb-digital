/**
 * Copyright 2026 Kang PesanWeb
 * @license Apache-2.0, see LICENSE for full text.
 */
import { html, css } from '@haxtheweb/haxcms-elements/lib/core/HAXCMSLitElementTheme.js';
import { DDD } from '@haxtheweb/d-d-d/d-d-d.js';
/** `kang-steps-cta` — bar hitam + manifesto kata terisi saat scroll (signature Orvante Agency) + 4 langkah. @element kang-steps-cta */
export class KangStepsCta extends DDD {
  static get tag(){return "kang-steps-cta";}
  constructor(){super();this.manifesto="Usaha yang kuat dibangun dengan strategi dan praktik, bukan sekadar tampilan. Setiap langkah dirancang untuk menarik perhatian, menggerakkan tindakan, dan menumbuhkan usaha Anda.";this.steps="";this.ctaLabel="Konsultasi Gratis";this.ctaHref="hubungi";this._fill=0;}
  static get properties(){return{...super.properties,manifesto:{type:String},steps:{type:String},ctaLabel:{type:String,attribute:"cta-label"},ctaHref:{type:String,attribute:"cta-href"},_fill:{type:Number,state:true}};}
  connectedCallback(){super.connectedCallback();
    this._onScroll=()=>{if(this._raf)return;this._raf=requestAnimationFrame(()=>{this._raf=null;
      const r=this.getBoundingClientRect(),vh=innerHeight;
      this._fill=Math.min(1,Math.max(0,(vh-r.top)/(vh+r.height*.6)));});};
    addEventListener("scroll",this._onScroll,{passive:true});this._onScroll();}
  disconnectedCallback(){removeEventListener("scroll",this._onScroll);super.disconnectedCallback();}
  static get styles(){return[super.styles,css`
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
  `];}
  render(){
    const words=(this.manifesto||"").split(/\s+/).filter(Boolean);
    const lit=Math.round(this._fill*words.length);
    const steps=(this.steps||"").split("|").filter(Boolean).map(s=>{const i=s.indexOf(":");return i<0?{t:s,d:""}:{t:s.slice(0,i),d:s.slice(i+1)};});
    return html`<div class="bar"><span>Ngadiluwih, <span class="muted">Kediri</span></span><span class="mid muted">Scroll down ↓</span><span>Praktik <span class="muted">sampai bisa</span></span></div>
    <div class="body">
      <p class="manifesto">${words.map((w,i)=>html`<span class="w ${i<lit?"on":""}">${w} </span>`)}</p>
      <div class="steps">${steps.map((s,i)=>html`<div class="step"><div class="num">${i+1}</div><h3>${s.t}</h3>${s.d?html`<p>${s.d}</p>`:html``}</div>`)}</div>
      <div class="cta-wrap"><a class="cta" href="${this.ctaHref}">${this.ctaLabel} ↗</a></div>
    </div>`;
  }
  static get haxProperties(){return{canScale:false,canPosition:true,canEditSource:true,
    gizmo:{title:"Kang Steps CTA",description:"Manifesto + langkah + CTA Kang PesanWeb",icon:"editor:format-list-numbered",color:"orange",tags:["Content","cta"],handles:[]},
    settings:{configure:[
      {property:"manifesto",title:"Manifesto",inputMethod:"textarea"},
      {property:"steps",title:"Langkah (Judul:deskripsi|...)",inputMethod:"textarea"},
      {property:"cta-label",title:"Label CTA",inputMethod:"textfield"},
      {property:"cta-href",title:"Tautan CTA",inputMethod:"textfield"}],advanced:[]},
    demoSchema:[{tag:"kang-steps-cta",properties:{steps:"Konsultasi Kebutuhan:|Tentukan Target:","cta-label":"Konsultasi Gratis","cta-href":"hubungi"},content:""}]};}
}
globalThis.customElements.define(KangStepsCta.tag,KangStepsCta);
