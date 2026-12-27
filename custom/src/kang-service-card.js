/**
 * Copyright 2026 Kang PesanWeb
 * @license Apache-2.0, see LICENSE for full text.
 */
import { html, css } from '@haxtheweb/haxcms-elements/lib/core/HAXCMSLitElementTheme.js';
import { DDD } from '@haxtheweb/d-d-d/d-d-d.js';

/**
 * `kang-service-card`
 * Kartu layanan glass gelap aksen amber (spesifikasi MotionSites via KiloCode).
 * Warna spesifikasi dipetakan ke token DDD: card gelap -> coalyGray,
 * aksen #F59E0B -> keystoneYellow.
 * @demo index.html
 * @element kang-service-card
 */
export class KangServiceCard extends DDD {
  static get tag() { return "kang-service-card"; }
  constructor() {
    super();
    this.icon = ""; this.title = ""; this.desc = ""; this.price = ""; this.badge = "";
    this.t = this.t || {};
  }
  static get properties() {
    return { ...super.properties, icon: { type: String }, title: { type: String }, desc: { type: String }, price: { type: String }, badge: { type: String } };
  }
  static get styles() {
    return [super.styles, css`
      :host { display: block; height: 100%; font-family: var(--ddd-font-navigation); }
      .kartu {
        box-sizing: border-box; height: 100%; display: flex; flex-direction: column;
        gap: var(--ddd-spacing-3); padding: var(--ddd-spacing-6);
        border: var(--ddd-border-sm); border-radius: var(--ddd-radius-lg);
        background-color: light-dark(var(--ddd-theme-default-white), var(--ddd-theme-default-coalyGray));
        color: light-dark(var(--ddd-theme-default-coalyGray), var(--ddd-theme-default-white));
        animation: muncul 0.6s ease both;
        transition: transform 0.25s ease, box-shadow 0.25s ease;
      }
      @keyframes muncul { from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: scale(1); } }
      @media (prefers-reduced-motion: reduce) { .kartu { animation: none; transition: none; } }
      .kartu:hover { transform: translateY(-6px); box-shadow: var(--ddd-boxShadow-lg); }
      .atas { display: flex; align-items: flex-start; justify-content: space-between; gap: var(--ddd-spacing-3); }
      .ikon { font-size: var(--ddd-font-size-xl); line-height: var(--ddd-lh-100); }
      .badge {
        padding: var(--ddd-spacing-1) var(--ddd-spacing-3); border-radius: var(--ddd-radius-rounded);
        background-color: var(--ddd-theme-default-keystoneYellow); color: var(--ddd-theme-default-coalyGray);
        font-size: var(--ddd-font-size-5xs); font-weight: var(--ddd-font-weight-bold);
        text-transform: uppercase; letter-spacing: var(--ddd-ls-14-lg);
      }
      h3 { margin: var(--ddd-spacing-0); font-size: var(--ddd-font-size-s); line-height: var(--ddd-lh-120); }
      .desc { margin: var(--ddd-spacing-0); font-size: var(--ddd-font-size-4xs); line-height: var(--ddd-lh-150); opacity: 0.85; }
      .price {
        margin: auto var(--ddd-spacing-0) var(--ddd-spacing-0); padding-top: var(--ddd-spacing-3);
        font-size: var(--ddd-font-size-m); font-weight: var(--ddd-font-weight-black);
        color: light-dark(var(--ddd-theme-default-nittanyNavy), var(--ddd-theme-default-keystoneYellow));
      }
      @media (max-width: 640px) { .kartu { padding: var(--ddd-spacing-5); } .ikon { font-size: var(--ddd-font-size-l); } }
    `];
  }
  render() {
    return html`<article class="kartu">
      <div class="atas">
        ${this.icon ? html`<span class="ikon" aria-hidden="true">${this.icon}</span>` : html`<span></span>`}
        ${this.badge ? html`<span class="badge">${this.badge}</span>` : ""}
      </div>
      <h3>${this.title}</h3>
      ${this.desc ? html`<p class="desc">${this.desc}</p>` : ""}
      <slot></slot>
      ${this.price ? html`<p class="price">${this.price}</p>` : ""}
    </article>`;
  }
  haxHooks() { return { gizmoRegistration: "haxgizmoRegistration" }; }
  haxgizmoRegistration(store) {
  }
  static get haxProperties() { return { canScale: true, canPosition: true, gizmo: { title: "kang-service-card", description: "Komponen motion Kang PesanWeb", icon: "icons:view-module", color: "amber", groups: ["Content"] }, settings: { configure: [], advanced: [] } }; }
}
globalThis.customElements.define(KangServiceCard.tag, KangServiceCard);
