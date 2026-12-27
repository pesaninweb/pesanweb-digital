import{css as i,html as t}from"@haxtheweb/haxcms-elements/lib/core/HAXCMSLitElementTheme.js";import{DDD as r}from"@haxtheweb/d-d-d/d-d-d.js";class n extends r{static get tag(){return"kang-hero"}constructor(){super(),this.title="",this.subtitle="",this.ctaLabel="",this.ctaHref="",this.backgroundVideo="",this.stats="",this.t=this.t||{},this.t={...this.t,ctaLabel:"Konsultasi Gratis"}}static get properties(){return{...super.properties,title:{type:String},subtitle:{type:String},ctaLabel:{type:String,attribute:"cta-label"},ctaHref:{type:String,attribute:"cta-href"},backgroundVideo:{type:String,attribute:"background-video"},stats:{type:String}}}static get styles(){return[super.styles,i`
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
      `]}get daftarStats(){return(this.stats||"").split("|").map(a=>a.trim()).filter(Boolean).map(a=>{const[e,...d]=a.split(":");return{angka:e.trim(),label:d.join(":").trim()}})}render(){return t`
      <section class="hero">
        ${this.backgroundVideo?t`<video
              src=${this.backgroundVideo}
              autoplay
              muted
              loop
              playsinline
              aria-hidden="true"
            ></video>`:""}
        <div class="isi">
          <h1>${this.title}</h1>
          ${this.subtitle?t`<p class="subtitle">${this.subtitle}</p>`:""}
          ${this.ctaHref?t`<a class="cta" href=${this.ctaHref}
                >${this.ctaLabel||this.t.ctaLabel}</a
              >`:""}
          <slot></slot>
        </div>
        ${this.daftarStats.length?t`<ul class="stats">
              ${this.daftarStats.map(a=>t`<li><strong>${a.angka}</strong>${a.label}</li>`)}
            </ul>`:""}
      </section>
    `}haxHooks(){return{gizmoRegistration:"haxgizmoRegistration"}}static get haxProperties(){return{canScale:!0,canPosition:!0,gizmo:{title:"kang-hero",description:"Komponen motion Kang PesanWeb",icon:"icons:view-module",color:"amber",groups:["Content"]},settings:{configure:[],advanced:[]}}}}globalThis.customElements.define(n.tag,n);class o extends r{static get tag(){return"kang-service-card"}constructor(){super(),this.icon="",this.title="",this.desc="",this.price="",this.badge="",this.t=this.t||{}}static get properties(){return{...super.properties,icon:{type:String},title:{type:String},desc:{type:String},price:{type:String},badge:{type:String}}}static get styles(){return[super.styles,i`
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
    `]}render(){return t`<article class="kartu">
      <div class="atas">
        ${this.icon?t`<span class="ikon" aria-hidden="true">${this.icon}</span>`:t`<span></span>`}
        ${this.badge?t`<span class="badge">${this.badge}</span>`:""}
      </div>
      <h3>${this.title}</h3>
      ${this.desc?t`<p class="desc">${this.desc}</p>`:""}
      <slot></slot>
      ${this.price?t`<p class="price">${this.price}</p>`:""}
    </article>`}haxHooks(){return{gizmoRegistration:"haxgizmoRegistration"}}haxgizmoRegistration(a){}static get haxProperties(){return{canScale:!0,canPosition:!0,gizmo:{title:"kang-service-card",description:"Komponen motion Kang PesanWeb",icon:"icons:view-module",color:"amber",groups:["Content"]},settings:{configure:[],advanced:[]}}}}globalThis.customElements.define(o.tag,o);class l extends r{static get tag(){return"kang-steps-cta"}constructor(){super(),this.steps="",this.ctaLabel="",this.ctaHref="",this.t=this.t||{},this.t={...this.t,ctaLabel:"Mulai Konsultasi Gratis"}}static get properties(){return{...super.properties,steps:{type:String},ctaLabel:{type:String,attribute:"cta-label"},ctaHref:{type:String,attribute:"cta-href"}}}static get styles(){return[super.styles,i`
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
    `]}get daftarSteps(){return(this.steps||"").split("|").map(a=>a.trim()).filter(Boolean).map(a=>{const[e,...d]=a.split(":");return{judul:e.trim(),desc:d.join(":").trim()}})}render(){return t`<section class="bungkus">
      <slot></slot>
      ${this.daftarSteps.length?t`<ol>${this.daftarSteps.map((a,e)=>t`<li>
        <span class="nomor" aria-hidden="true">${e+1}</span>
        <h3>${a.judul}</h3>
        ${a.desc?t`<p class="desc">${a.desc}</p>`:""}
      </li>`)}</ol>`:""}
      ${this.ctaHref?t`<a class="cta" href=${this.ctaHref}>${this.ctaLabel||this.t.ctaLabel}</a>`:""}
    </section>`}haxHooks(){return{gizmoRegistration:"haxgizmoRegistration"}}haxgizmoRegistration(a){}static get haxProperties(){return{canScale:!0,canPosition:!0,gizmo:{title:"kang-steps-cta",description:"Komponen motion Kang PesanWeb",icon:"icons:view-module",color:"amber",groups:["Content"]},settings:{configure:[],advanced:[]}}}}globalThis.customElements.define(l.tag,l);
