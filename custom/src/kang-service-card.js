/**
 * Copyright 2026 Kang PesanWeb
 * @license Apache-2.0, see LICENSE for full text.
 */
import { html, css } from '@haxtheweb/haxcms-elements/lib/core/HAXCMSLitElementTheme.js';
import { DDD } from '@haxtheweb/d-d-d/d-d-d.js';
/** `kang-service-card` — kartu editorial kertas hangat, referensi Orvante Agency. @element kang-service-card */
export class KangServiceCard extends DDD {
  static get tag(){return "kang-service-card";}
  constructor(){super();this.icon="";this.title="";this.desc="";this.price="";this.badge="";this.href="";}
  static get properties(){return{...super.properties,icon:{type:String},title:{type:String},desc:{type:String},price:{type:String},badge:{type:String},href:{type:String}};}
  static get styles(){return[super.styles,css`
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
  `];}
  render(){
    const inner=html`<div class="card">
      ${this.badge?html`<span class="badge">${this.badge}</span>`:html``}
      ${this.icon?html`<div class="icon" aria-hidden="true">${this.icon}</div>`:html``}
      <h3>${this.title}</h3><p>${this.desc}</p>
      ${this.price?html`<div class="price">${this.price}</div>`:html``}</div>`;
    return this.href?html`<a href="${this.href}">${inner}</a>`:inner;
  }
  static get haxProperties(){return{canScale:false,canPosition:true,canEditSource:true,
    gizmo:{title:"Kang Service Card",description:"Kartu layanan/paket Kang PesanWeb",icon:"editor:insert-chart",color:"orange",tags:["Content","card"],handles:[]},
    settings:{configure:[
      {property:"title",title:"Judul",inputMethod:"textfield"},
      {property:"desc",title:"Deskripsi",inputMethod:"textarea"},
      {property:"price",title:"Harga",inputMethod:"textfield"},
      {property:"badge",title:"Badge",inputMethod:"textfield"},
      {property:"href",title:"Tautan",inputMethod:"textfield"}],advanced:[]},
    demoSchema:[{tag:"kang-service-card",properties:{title:"Privat Digital & AI",desc:"Belajar 1-on-1 full praktik.",price:"Rp499.000"},content:""}]};}
}
globalThis.customElements.define(KangServiceCard.tag,KangServiceCard);
