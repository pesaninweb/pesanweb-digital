/**
 * Copyright 2026 Kang PesanWeb
 * @license Apache-2.0, see LICENSE for full text.
 */
import { html, css } from '@haxtheweb/haxcms-elements/lib/core/HAXCMSLitElementTheme.js';
import { DDD } from '@haxtheweb/d-d-d/d-d-d.js';

/**
 * `kang-steps-cta`
 * Langkah bernomor besar + CTA amber (spesifikasi MotionSites via KiloCode).
 * Properti steps: "Judul:deskripsi|Judul:deskripsi|..." (atribut HTML).
 * Warna dipetakan ke token DDD: #F59E0B -> keystoneYellow, #111827 -> coalyGray.
 * @demo index.html
 * @element kang-steps-cta
 */
export class KangStepsCta extends DDD {
  static get tag() { return "kang-steps-cta"; }
  constructor() {
    super();
    this.steps = ""; this.ctaLabel = ""; this.ctaHref = "";
    this.t = this.t || {};
    this.t = { ...this.t, ctaLabel: "Mulai Konsultasi Gratis" };
  }
  static get properties() {
    return { ...super.properties, steps: { type: String }, ctaLabel: { type: String, attribute: "cta-label" }, ctaHref: { type: String, attribute: "cta-href" } };
  }
  static get styles() {
    return [super.styles, css`
      :host { display: block; font-family: var(--ddd-font-navigation); }
      .bungkus {
        box-sizing: border-box; padding: var(--ddd-spacing-10) var(--ddd-spacing-8);
        border-radius: var(--ddd-radius-lg);
        background-color: light-dark(var(--ddd-theme-default-limestoneLight), var(--ddd-theme-default-coalyGray));
        color: light-dark(var(--ddd-theme-default-coalyGray), var(--ddd-theme-default-white));
        display: flex; flex-direction: column; gap: var(--ddd-spacing-8);
      }
      ol { margin: var(--ddd-spacing-0); padding: var(--ddd-spacing-0); list-style: none;
        display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: var(--ddd-spacing-8); }
      li { animation: geser 0.7s ease both; }
      li:nth-child(2) { animation-delay: 0.15s; }
      li:nth-child(3) { animation-delay: 0.3s; }
      li:nth-child(4) { animation-delay: 0.45s; }
      @keyframes geser { from { opacity: 0; transform: translateX(-24px); } to { opacity: 1; transform: translateX(0); } }
      @media (prefers-reduced-motion: reduce) { li { animation: none; } .cta { animation: none; } }
      .nomor {
        display: inline-block; font-size: var(--ddd-font-size-3xl); font-weight: var(--ddd-font-weight-black);
        line-height: var(--ddd-lh-100);
        color: light-dark(var(--ddd-theme-default-nittanyNavy), var(--ddd-theme-default-keystoneYellow));
        transition: transform 0.25s ease;
      }
      li:hover .nomor { transform: rotate(6deg); }
      h3 { margin: var(--ddd-spacing-3) var(--ddd-spacing-0) var(--ddd-spacing-2); font-size: var(--ddd-font-size-s); }
      .desc { margin: var(--ddd-spacing-0); font-size: var(--ddd-font-size-4xs); line-height: var(--ddd-lh-150); opacity: 0.85; }
      .cta {
        align-self: center; padding: var(--ddd-spacing-4) var(--ddd-spacing-10);
        border-radius: var(--ddd-radius-rounded);
        background-color: var(--ddd-theme-default-keystoneYellow); color: var(--ddd-theme-default-coalyGray);
        font-size: var(--ddd-font-size-s); font-weight: var(--ddd-font-weight-black);
        text-decoration: none; animation: denyut 2.4s ease-in-out infinite;
      }
      @keyframes denyut { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.04); } }
      .cta:hover, .cta:focus-visible { animation: none; box-shadow: var(--ddd-boxShadow-lg); outline: var(--ddd-border-md); outline-offset: var(--ddd-spacing-1); }
      @media (max-width: 640px) {
        .bungkus { padding: var(--ddd-spacing-8) var(--ddd-spacing-5); }
        ol { grid-template-columns: 1fr; gap: var(--ddd-spacing-6); }
        .cta { align-self: stretch; text-align: center; }
      }
    `];
  }
  get daftarSteps() {
    return (this.steps || "").split("|").map((s) => s.trim()).filter(Boolean).map((s) => {
      const [judul, ...desc] = s.split(":");
      return { judul: judul.trim(), desc: desc.join(":").trim() };
    });
  }
  render() {
    return html`<section class="bungkus">
      <slot></slot>
      ${this.daftarSteps.length ? html`<ol>${this.daftarSteps.map((s, i) => html`<li>
        <span class="nomor" aria-hidden="true">${i + 1}</span>
        <h3>${s.judul}</h3>
        ${s.desc ? html`<p class="desc">${s.desc}</p>` : ""}
      </li>`)}</ol>` : ""}
      ${this.ctaHref ? html`<a class="cta" href=${this.ctaHref}>${this.ctaLabel || this.t.ctaLabel}</a>` : ""}
    </section>`;
  }
  haxHooks() { return { gizmoRegistration: "haxgizmoRegistration" }; }
  haxgizmoRegistration(store) {
  }
  static get haxProperties() { return { canScale: true, canPosition: true, gizmo: { title: "kang-steps-cta", description: "Komponen motion Kang PesanWeb", icon: "icons:view-module", color: "amber", groups: ["Content"] }, settings: { configure: [], advanced: [] } }; }
}
globalThis.customElements.define(KangStepsCta.tag, KangStepsCta);
