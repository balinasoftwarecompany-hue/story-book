import{n as e}from"./rolldown-runtime-D_-wTCJc.js";import{$ as t,Jn as n,Qn as r,U as i,j as a,q as o}from"./angular-platform-C2xhbe0Q.js";var s;function init_vite_plugin_angular_raw_L2hvbWUvYXRvbWljL1ZpZGVvcy9CYWxpbmEgUHJvamVjdC9zdG9yeS1ib29rLW1haW4vcHJvamVjdHMvYmFsaW5hdWktY29tcG9uZW50cy9zcmMvbGliL2Zvb3Rlci9mb290ZXIuaHRtbA(){return(init_vite_plugin_angular_raw_L2hvbWUvYXRvbWljL1ZpZGVvcy9CYWxpbmEgUHJvamVjdC9zdG9yeS1ib29rLW1haW4vcHJvamVjdHMvYmFsaW5hdWktY29tcG9uZW50cy9zcmMvbGliL2Zvb3Rlci9mb290ZXIuaHRtbA=e((()=>{s=`<footer class="balina-footer">

  <!-- LEFT -->
  <div class="footer-section footer-brand">

    @if (showIcon && icon) {
    <img
        class="footer-icon"
        [src]="icon"
        alt="Footer icon"
    />
    }

    <span class="footer-brand-text">
      {{ brand }}
    </span>

  </div>


  <!-- DIVIDER -->
  @if (showDividers) {
    <span class="footer-divider"></span>
  }


  <!-- CENTER -->
  <div class="footer-section footer-copyright">

    <span>
      {{ copyright }}
    </span>

  </div>


  <!-- DIVIDER -->
  @if (showDividers) {
    <span class="footer-divider"></span>
  }


  <!-- RIGHT -->
  <div class="footer-section footer-updated">

    <span>
      Last Updated : {{ lastUpdated }}
    </span>

  </div>

</footer>`})))()}var c;function init_footer(){return(init_footer=e((()=>{c=`:host{--footer-width:100%;--footer-min-height:130px;--footer-padding:24px 40px;--footer-background:#fff;--footer-text-color:#5c5c5c;--footer-icon-color:#3478f6;--footer-divider-color:#dbd9d9;--footer-brand-size:15px;--footer-text-size:15px;--footer-font-weight:700;--footer-divider-height:76px;width:var(--footer-width);box-sizing:border-box;min-width:0;display:flex}:host .balina-footer{width:100%;min-height:var(--footer-min-height);padding:var(--footer-padding);box-sizing:border-box;background:var(--footer-background);border:1px solid var(--footer-divider-color);color:var(--footer-text-color);justify-content:space-between;align-items:center;gap:24px;font-family:Inter,sans-serif;display:flex}:host .footer-section{flex:1 1 0;align-items:center;min-width:0;display:flex}:host .footer-brand{justify-content:flex-start;gap:28px}:host .footer-icon{object-fit:contain;width:55px;height:55px;color:var(--footer-icon-color);flex:none;justify-content:center;align-items:center;font-size:48px;line-height:1;display:flex}:host .footer-brand-text{min-width:0;color:var(--footer-text-color);font-size:var(--footer-brand-size);font-weight:var(--footer-font-weight);line-height:1.3}:host .footer-copyright{text-align:center;justify-content:center}:host .footer-updated{text-align:right;justify-content:flex-end}:host .footer-copyright span,:host .footer-updated span{font-size:var(--footer-text-size);font-weight:var(--footer-font-weight);line-height:1.3}:host .footer-divider{width:1px;height:var(--footer-divider-height);background:var(--footer-divider-color);opacity:.8;flex:0 0 1px}@media (width<=900px){:host{--footer-padding:20px 24px;--footer-brand-size:20px;--footer-text-size:18px;--footer-divider-height:60px}:host .footer-brand{gap:16px}:host .footer-icon{font-size:38px}}@media (width<=600px){:host .balina-footer{flex-direction:column;justify-content:center;gap:16px;padding:24px 16px}:host .footer-section{text-align:center;flex:0 auto;justify-content:center;width:100%}:host .footer-brand,:host .footer-updated{justify-content:center}:host .footer-divider{width:80%;height:1px}}@media (width<=400px){:host{--footer-brand-size:17px;--footer-text-size:15px}:host .footer-icon{font-size:30px}:host .footer-brand{gap:10px}}`})))()}var l;function init_footer$1(){return(init_footer$1=e((()=>{r(),init_vite_plugin_angular_raw_L2hvbWUvYXRvbWljL1ZpZGVvcy9CYWxpbmEgUHJvamVjdC9zdG9yeS1ib29rLW1haW4vcHJvamVjdHMvYmFsaW5hdWktY29tcG9uZW50cy9zcmMvbGliL2Zvb3Rlci9mb290ZXIuaHRtbA(),init_footer(),a(),l=class Footer{brand=``;copyright=``;lastUpdated=``;icon=``;showIcon=!0;showDividers=!0;customClass=``;get hostClasses(){return[this.customClass,this.showDividers?`footer-dividers`:``].filter(Boolean).join(` `)}static propDecorators={brand:[{type:t}],copyright:[{type:t}],lastUpdated:[{type:t}],icon:[{type:t}],showIcon:[{type:t}],showDividers:[{type:t}],customClass:[{type:t}],hostClasses:[{type:o,args:[`class`]}]}},l=n([i({selector:`brb-footer`,standalone:!0,imports:[],template:s,styles:[c]})],l)})))()}var u,d,f,p,m,h,g;function init_footer_stories(){return(init_footer_stories=e((()=>{init_footer$1(),u={title:`Components/Footer`,component:l,tags:[`autodocs`],parameters:{docs:{description:{component:`A responsive footer component with brand, copyright, last updated information, optional icon, dividers, and custom styling.`}}},argTypes:{brand:{control:`text`,description:`Footer brand or application name.`},copyright:{control:`text`,description:`Copyright or footer message.`},lastUpdated:{control:`text`,description:`Last updated date displayed on the right.`},icon:{control:`text`,description:`Icon displayed beside the brand.`},showIcon:{control:`boolean`,description:`Shows or hides the footer icon.`},showDividers:{control:`boolean`,description:`Shows or hides the section dividers.`},customClass:{control:`text`,description:`Custom CSS class applied to the footer host.`}},args:{brand:`Flight Data Monitoring System`,copyright:`All Rights Are Reserved`,lastUpdated:`June 14, 2026`}},d={args:{icon:`assets/airplane-logo.png`,showIcon:!0,showDividers:!0}},f={args:{showIcon:!1,showDividers:!0}},p={args:{icon:`✈`,showIcon:!0,showDividers:!1}},m={args:{brand:`My Application`,copyright:`© 2026 My Application`,lastUpdated:`August 17, 2026`,icon:`✈`,showIcon:!0,showDividers:!0}},h={args:{icon:`✈`,showIcon:!0,showDividers:!0,customClass:`my-custom-footer`}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    icon: 'assets/airplane-logo.png',
    showIcon: true,
    showDividers: true
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    showIcon: false,
    showDividers: true
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    icon: '✈',
    showIcon: true,
    showDividers: false
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    brand: 'My Application',
    copyright: '© 2026 My Application',
    lastUpdated: 'August 17, 2026',
    icon: '✈',
    showIcon: true,
    showDividers: true
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    icon: '✈',
    showIcon: true,
    showDividers: true,
    customClass: 'my-custom-footer'
  }
}`,...h.parameters?.docs?.source}}},g=[`Default`,`WithoutIcon`,`WithoutDividers`,`CustomContent`,`CustomStyle`]})))()}init_footer_stories();export{m as CustomContent,h as CustomStyle,d as Default,p as WithoutDividers,f as WithoutIcon,g as __namedExportsOrder,u as default};