import{n as e}from"./rolldown-runtime-D_-wTCJc.js";import{$ as t,Jn as n,Qn as r,Rt as i,U as a,V as o,j as s,nt as c,q as l}from"./angular-platform-C2xhbe0Q.js";import{i as u,t as d}from"./dist-Bzwz1pge.js";var f;function init_vite_plugin_angular_raw_L2hvbWUvYXRvbWljL1ZpZGVvcy9CYWxpbmEgUHJvamVjdC9zdG9yeS1ib29rLW1haW4vcHJvamVjdHMvYmFsaW5hdWktY29tcG9uZW50cy9zcmMvbGliL3RvZ2dsZS90b2dnbGUuaHRtbA(){return(init_vite_plugin_angular_raw_L2hvbWUvYXRvbWljL1ZpZGVvcy9CYWxpbmEgUHJvamVjdC9zdG9yeS1ib29rLW1haW4vcHJvamVjdHMvYmFsaW5hdWktY29tcG9uZW50cy9zcmMvbGliL3RvZ2dsZS90b2dnbGUuaHRtbA=e((()=>{f=`<div
  class="toggle-container"
  role="radiogroup"
  [attr.aria-label]="ariaLabel"
  [attr.aria-disabled]="disabled"
>

  <!-- YES OPTION -->
  <button
    type="button"
    class="toggle-option"
    [class.active]="value === true"
    [disabled]="disabled"
    role="radio"
    [attr.aria-checked]="value === true"
    (click)="selectValue(true)"
  >
    {{ yesLabel }}
  </button>

  <!-- NO OPTION -->
  <button
    type="button"
    class="toggle-option"
    [class.active]="value === false"
    [disabled]="disabled"
    role="radio"
    [attr.aria-checked]="value === false"
    (click)="selectValue(false)"
  >
    {{ noLabel }}
  </button>

</div>
`})))()}var p;function init_toggle(){return(init_toggle=e((()=>{p=`:host{--toggle-width:132px;--toggle-height:42px;--toggle-background:#fff;--toggle-active-background:#68459a;--toggle-text-color:#999;--toggle-active-text-color:#fff;--toggle-border:1px solid #bdb9c3;--toggle-radius:9px;--toggle-font-family:Arial, Helvetica, sans-serif;--toggle-font-size:14px;--toggle-font-weight:600;--toggle-padding:2px;width:var(--toggle-width);box-sizing:border-box;min-width:0;max-width:100%;font-family:var(--toggle-font-family);display:inline-flex}.toggle-container{width:100%;min-width:0;height:var(--toggle-height);padding:var(--toggle-padding);background:var(--toggle-background);border:var(--toggle-border);border-radius:var(--toggle-radius);box-sizing:border-box;align-items:stretch;display:flex;overflow:hidden}.toggle-option{appearance:none;min-width:0;color:var(--toggle-text-color);font-family:var(--toggle-font-family);font-size:var(--toggle-font-size);font-weight:var(--toggle-font-weight);text-align:center;white-space:nowrap;cursor:pointer;-webkit-user-select:none;user-select:none;background:0 0;border:none;border-radius:0;flex:50%;justify-content:center;align-items:center;padding:4px 8px;line-height:1.2;transition:background .16s,color .16s,opacity .16s;display:flex}.toggle-option:first-child{border-radius:calc(var(--toggle-radius) - 2px) 0 0 calc(var(--toggle-radius) - 2px)}.toggle-option:last-child{border-radius:0 calc(var(--toggle-radius) - 2px) calc(var(--toggle-radius) - 2px) 0}.toggle-option.active{background:var(--toggle-active-background);color:var(--toggle-active-text-color)}.toggle-option:focus-visible{z-index:1;outline:2px solid var(--toggle-active-background);outline-offset:-3px;position:relative}:host(.toggle-disabled){opacity:.55;cursor:not-allowed}:host(.toggle-disabled) .toggle-container{pointer-events:none}.toggle-option:disabled{cursor:not-allowed}@media (width<=480px){:host{--toggle-width:100%;--toggle-height:42px}}@media (prefers-reduced-motion:reduce){.toggle-option{transition:none}}`})))()}var m;function init_toggle$1(){return(init_toggle$1=e((()=>{r(),init_vite_plugin_angular_raw_L2hvbWUvYXRvbWljL1ZpZGVvcy9CYWxpbmEgUHJvamVjdC9zdG9yeS1ib29rLW1haW4vcHJvamVjdHMvYmFsaW5hdWktY29tcG9uZW50cy9zcmMvbGliL3RvZ2dsZS90b2dnbGUuaHRtbA(),init_toggle(),s(),m=class Toggle{value=!1;yesLabel=`Yes`;noLabel=`No`;disabled=!1;customClass=``;ariaLabel=`Toggle selection`;valueChange=new i;get hostClasses(){return[`brb-toggle`,this.customClass,this.disabled?`toggle-disabled`:``].filter(Boolean).join(` `)}selectValue(e){this.disabled||this.value===e||this.valueChange.emit(e)}static propDecorators={value:[{type:t}],yesLabel:[{type:t}],noLabel:[{type:t}],disabled:[{type:t}],customClass:[{type:t}],ariaLabel:[{type:t}],valueChange:[{type:c}],hostClasses:[{type:l,args:[`class`]}]}},m=n([a({selector:`brb-toggle`,standalone:!0,template:f,changeDetection:o.OnPush,styles:[p]})],m)})))()}var h,g,_,v,y,b,x,S;function init_toggle_stories(){return(init_toggle_stories=e((()=>{d(),init_toggle$1(),h={title:`Components/Toggle`,component:m,decorators:[u({imports:[m]})],tags:[`autodocs`],parameters:{docs:{description:{component:`
A reusable two-option toggle component.

Developers can customize labels, selected value,
disabled state, CSS classes and CSS variables.
        `}}},argTypes:{value:{control:`boolean`,description:`True selects Yes; false selects No.`},yesLabel:{control:`text`,description:`Label for the Yes option.`},noLabel:{control:`text`,description:`Label for the No option.`},disabled:{control:`boolean`,description:`Disables both options.`},customClass:{control:`text`,description:`Developer custom CSS class.`},ariaLabel:{control:`text`,description:`Accessible group label.`},valueChange:{action:`valueChange`,description:`Emits the newly selected boolean value.`}}},g={args:{value:!1,yesLabel:`Yes`,noLabel:`No`,disabled:!1,customClass:``,ariaLabel:`Toggle selection`},render:e=>({props:e,template:`
      <brb-toggle
        [value]="value"
        [yesLabel]="yesLabel"
        [noLabel]="noLabel"
        [disabled]="disabled"
        [customClass]="customClass"
        [ariaLabel]="ariaLabel"
        (valueChange)="valueChange($event)"
      ></brb-toggle>
    `})},_={args:{...g.args,value:!0}},v={args:{...g.args,value:!1}},y={args:{...g.args,disabled:!0}},b={args:{...g.args,yesLabel:`Active`,noLabel:`Inactive`,value:!0}},x={args:{...g.args,customClass:`custom-toggle`},render:e=>({props:e,template:`
      <brb-toggle
        [value]="value"
        [yesLabel]="yesLabel"
        [noLabel]="noLabel"
        [disabled]="disabled"
        [customClass]="customClass"
        [ariaLabel]="ariaLabel"
        [style.--toggle-width]="'180px'"
        [style.--toggle-height]="'50px'"
        [style.--toggle-active-background]="'#2563eb'"
        [style.--toggle-radius]="'12px'"
        [style.--toggle-font-size]="'16px'"
        (valueChange)="valueChange($event)"
      ></brb-toggle>
    `})},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    value: false,
    yesLabel: 'Yes',
    noLabel: 'No',
    disabled: false,
    customClass: '',
    ariaLabel: 'Toggle selection'
  },
  render: args => ({
    props: args,
    template: \`
      <brb-toggle
        [value]="value"
        [yesLabel]="yesLabel"
        [noLabel]="noLabel"
        [disabled]="disabled"
        [customClass]="customClass"
        [ariaLabel]="ariaLabel"
        (valueChange)="valueChange($event)"
      ></brb-toggle>
    \`
  })
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: true
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    value: false
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    disabled: true
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    yesLabel: 'Active',
    noLabel: 'Inactive',
    value: true
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    customClass: 'custom-toggle'
  },
  render: args => ({
    props: args,
    template: \`
      <brb-toggle
        [value]="value"
        [yesLabel]="yesLabel"
        [noLabel]="noLabel"
        [disabled]="disabled"
        [customClass]="customClass"
        [ariaLabel]="ariaLabel"
        [style.--toggle-width]="'180px'"
        [style.--toggle-height]="'50px'"
        [style.--toggle-active-background]="'#2563eb'"
        [style.--toggle-radius]="'12px'"
        [style.--toggle-font-size]="'16px'"
        (valueChange)="valueChange($event)"
      ></brb-toggle>
    \`
  })
}`,...x.parameters?.docs?.source}}},S=[`Default`,`YesSelected`,`NoSelected`,`Disabled`,`CustomLabels`,`CustomStyling`]})))()}init_toggle_stories();export{b as CustomLabels,x as CustomStyling,g as Default,y as Disabled,v as NoSelected,_ as YesSelected,S as __namedExportsOrder,h as default};