/**
 * Copyright 2026 Kang PesanWeb
 * @license Apache-2.0, see LICENSE for full text.
 */
import { html, css } from '@haxtheweb/haxcms-elements/lib/core/HAXCMSLitElementTheme.js';
import { DDD } from '@haxtheweb/d-d-d/d-d-d.js';

/**
 * `kang-hero`
 * Hero sinematik gelap aksen amber (spesifikasi MotionSites via KiloCode):
 * headline besar, CTA pill tunggal, stat bar minimal, video latar opsional.
 * Warna spesifikasi dipetakan ke token DDD terdekat agar lolos audit:
 * #0B1020/#111827 -> nittanyNavy/coalyGray, #F8FAFC -> white, #F59E0B -> keystoneYellow.
 *
 * @demo index.html
 * @element kang-hero
 */
export class KangHero extends DDD {
  static get tag() {
    return "kang-hero";
  }

  constructor() {
    super();
    this.title = "";
    this.subtitle = "";
    this.ctaLabel = "";
    this.ctaHref = "";
    this.backgroundVideo = "";
    this.stats = "";
    this.t = this.t || {};
    this.t = { ...this.t, ctaLabel: "Konsultasi Gratis" };
  }

  static get properties() {
    return {
      ...super.properties,
      title: { type: String },
      subtitle: { type: String },
      ctaLabel: { type: String, attribute: "cta-label" },
      ctaHref: { type: String, attribute: "cta-href" },
      backgroundVideo: { type: String, attribute: "background-video" },
      stats: { type: String },
    };
  }

  static get styles() {
    return [
      super.styles,
      css`
        :host {
          display: block;
          font-family: var(--ddd-font-navigation);
          color: var(--ddd-theme-default-white);
        }
        .hero {
          position: relative;
          overflow: hidden;
          box-sizing: border-box;
          min-height: 92vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: var(--ddd-spacing-6);
          padding: var(--ddd-spacing-16) var(--ddd-spacing-8);
          background-color: var(--ddd-theme-default-nittanyNavy);
          background-image: linear-gradient(
            160deg,
            var(--ddd-theme-default-nittanyNavy),
            var(--ddd-theme-default-coalyGray)
          );
        }
        video {
          position: absolute;
          inset: var(--ddd-spacing-0);
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.35;
        }
        .isi {
          position: relative;
          max-width: 56rem;
          display: flex;
          flex-direction: column;
          gap: var(--ddd-spacing-5);
        }
        .isi > * {
          animation: muncul 0.8s ease both;
        }
        .isi > *:nth-child(2) {
          animation-delay: 0.15s;
        }
        .isi > *:nth-child(3) {
          animation-delay: 0.3s;
        }
        @keyframes muncul {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .isi > * {
            animation: none;
          }
        }
        h1 {
          margin: var(--ddd-spacing-0);
          font-size: var(--ddd-font-size-4xl);
          font-weight: var(--ddd-font-weight-black);
          line-height: var(--ddd-lh-110);
        }
        .subtitle {
          margin: var(--ddd-spacing-0);
          font-size: var(--ddd-font-size-s);
          line-height: var(--ddd-lh-150);
          max-width: 38rem;
        }
        .cta {
          align-self: flex-start;
          padding: var(--ddd-spacing-4) var(--ddd-spacing-8);
          border-radius: var(--ddd-radius-rounded);
          background-color: var(--ddd-theme-default-keystoneYellow);
          color: var(--ddd-theme-default-coalyGray);
          font-weight: var(--ddd-font-weight-bold);
          text-decoration: none;
          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }
        .cta:hover,
        .cta:focus-visible {
          transform: scale(1.03);
          box-shadow: var(--ddd-boxShadow-lg);
          outline: var(--ddd-border-md);
          outline-offset: var(--ddd-spacing-1);
        }
        .stats {
          position: relative;
          display: flex;
          flex-wrap: wrap;
          gap: var(--ddd-spacing-8);
          margin: var(--ddd-spacing-0);
          padding: var(--ddd-spacing-6) var(--ddd-spacing-0) var(--ddd-spacing-0);
          list-style: none;
          border-top: var(--ddd-border-sm);
          font-size: var(--ddd-font-size-4xs);
        }
        .stats strong {
          display: block;
          font-size: var(--ddd-font-size-m);
          color: var(--ddd-theme-default-keystoneYellow);
        }
        @media (max-width: 640px) {
          .hero {
            padding: var(--ddd-spacing-10) var(--ddd-spacing-5);
          }
          .cta {
            align-self: stretch;
            text-align: center;
          }
          h1 {
            font-size: var(--ddd-font-size-xxl);
          }
        }
      `,
    ];
  }

  get daftarStats() {
    return (this.stats || "")
      .split("|")
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => {
        const [angka, ...label] = s.split(":");
        return { angka: angka.trim(), label: label.join(":").trim() };
      });
  }

  render() {
    return html`
      <section class="hero">
        ${this.backgroundVideo
          ? html`<video
              src=${this.backgroundVideo}
              autoplay
              muted
              loop
              playsinline
              aria-hidden="true"
            ></video>`
          : ""}
        <div class="isi">
          <h1>${this.title}</h1>
          ${this.subtitle
            ? html`<p class="subtitle">${this.subtitle}</p>`
            : ""}
          ${this.ctaHref
            ? html`<a class="cta" href=${this.ctaHref}
                >${this.ctaLabel || this.t.ctaLabel}</a
              >`
            : ""}
          <slot></slot>
        </div>
        ${this.daftarStats.length
          ? html`<ul class="stats">
              ${this.daftarStats.map(
                (s) =>
                  html`<li><strong>${s.angka}</strong>${s.label}</li>`,
              )}
            </ul>`
          : ""}
      </section>
    `;
  }

  haxHooks() {
    return { gizmoRegistration: "haxgizmoRegistration" };
  }


  static get haxProperties() { return { canScale: true, canPosition: true, gizmo: { title: "kang-hero", description: "Komponen motion Kang PesanWeb", icon: "icons:view-module", color: "amber", groups: ["Content"] }, settings: { configure: [], advanced: [] } }; }
}

globalThis.customElements.define(KangHero.tag, KangHero);
