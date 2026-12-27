/**
 * Copyright 2026 Kang PesanWeb
 * @license Apache-2.0, see LICENSE for full text.
 */
import { html, css } from '@haxtheweb/haxcms-elements/lib/core/HAXCMSLitElementTheme.js';
import { DDD } from '@haxtheweb/d-d-d/d-d-d.js';
/** `kang-hero` — hero editorial kertas hangat, referensi Orvante Agency (MotionSites). Spec: prompt-motion-referensi.md. @element kang-hero */
export class KangHero extends DDD {
  static get tag(){return "kang-hero";}
  constructor(){super();this.eyebrow="Mentor Bisnis Online & Pengajar Informatika";this.title="GO DIGITAL|GO ONLINE!";this.subtitle="";this.ctaLabel="Konsultasi Gratis";this.ctaHref="hubungi";this.secondaryLabel="Lihat Paket";this.secondaryHref="paket-harga";this.plate="KANG PESANWEB";this.stats="4:Buku pemrograman|2:Akun Instagram aktif|Rp499rb:Privat mulai dari";}
  static get properties(){return{...super.properties,eyebrow:{type:String},title:{type:String},subtitle:{type:String},ctaLabel:{type:String,attribute:"cta-label"},ctaHref:{type:String,attribute:"cta-href"},secondaryLabel:{type:String,attribute:"secondary-label"},secondaryHref:{type:String,attribute:"secondary-href"},plate:{type:String},stats:{type:String}};}
  static get styles(){return[super.styles,css`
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
  `];}
  render(){
    const lines=(this.title||"").split("|");
    const stats=(this.stats||"").split("|").filter(Boolean).map(s=>{const i=s.indexOf(":");return{n:s.slice(0,i),l:s.slice(i+1)};});
    return html`<p class="eyebrow"><b>●</b> ${this.eyebrow}</p>
      <h1>${lines.map(l=>html`<span class="line"><span>${l}</span></span>`)}</h1>
      <p class="sub">${this.subtitle}</p>
      <div class="cta-row"><a class="cta" href="${this.ctaHref}">${this.ctaLabel} ↗</a><a class="second" href="${this.secondaryHref}">${this.secondaryLabel}</a></div>
      <div><span class="plate">${this.plate}</span></div>
      <div class="stats">${stats.map(s=>html`<div class="stat"><div class="num">${s.n}</div><div class="lab">${s.l}</div></div>`)}</div>`;
  }
  static get haxProperties(){return{canScale:false,canPosition:true,canEditSource:true,
    gizmo:{title:"Kang Hero",description:"Hero editorial Kang PesanWeb",icon:"editor:title",color:"orange",tags:["Content","hero"],handles:[]},
    settings:{configure:[
      {property:"eyebrow",title:"Eyebrow",inputMethod:"textfield"},
      {property:"title",title:"Judul (pisah baris dengan |)",inputMethod:"textfield"},
      {property:"subtitle",title:"Subjudul",inputMethod:"textarea"},
      {property:"cta-label",title:"Label CTA",inputMethod:"textfield"},
      {property:"cta-href",title:"Tautan CTA",inputMethod:"textfield"},
      {property:"stats",title:"Statistik (angka:label|...)",inputMethod:"textfield"}],advanced:[]},
    demoSchema:[{tag:"kang-hero",properties:{title:"GO DIGITAL|GO ONLINE!",subtitle:"Siap bantu Anda go digital, go online!","cta-label":"Konsultasi Gratis","cta-href":"hubungi"},content:""}]};}
}
globalThis.customElements.define(KangHero.tag,KangHero);
