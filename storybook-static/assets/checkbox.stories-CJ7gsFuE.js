import{n as e}from"./rolldown-runtime-D_-wTCJc.js";import{$ as t,Jn as n,Qn as r,Rt as i,U as a,j as o,nt as s,q as c}from"./angular-platform-C2xhbe0Q.js";var l;function init_vite_plugin_angular_raw_L2hvbWUvYXRvbWljL1ZpZGVvcy9CYWxpbmEgUHJvamVjdC9zdG9yeS1ib29rLW1haW4vcHJvamVjdHMvYmFsaW5hdWktY29tcG9uZW50cy9zcmMvbGliL2NoZWNrYm94L2NoZWNrYm94Lmh0bWw(){return(init_vite_plugin_angular_raw_L2hvbWUvYXRvbWljL1ZpZGVvcy9CYWxpbmEgUHJvamVjdC9zdG9yeS1ib29rLW1haW4vcHJvamVjdHMvYmFsaW5hdWktY29tcG9uZW50cy9zcmMvbGliL2NoZWNrYm94L2NoZWNrYm94Lmh0bWw=e((()=>{l=`<label
  class="balina-checkbox"
  [class.checkbox-clickable]="clickable"
  [class.checkbox-disabled]="disabled"
  [class.checkbox-checked]="checked"
  (click)="onClick($event)"
>

  <input
    type="checkbox"
    [checked]="checked"
    [disabled]="disabled || !clickable"
    (change)="onChange($event)"
  />

  <span class="checkbox-box">

    @if (checked) {
      <span class="checkbox-checkmark">
        ✓
      </span>
    }

  </span>


  <!-- TEXT CONTENT -->

  <span class="checkbox-content">

    @if (label) {
      <span class="checkbox-label">
        {{ label }}
      </span>
    }

    @if (description) {
      <span class="checkbox-description">
        {{ description }}
      </span>
    }

  </span>

</label>`})))()}var u;function init_checkbox(){return(init_checkbox=e((()=>{u=`:host{--checkbox-size:30px;--checkbox-width:auto;--checkbox-max-width:100%;--checkbox-gap:8px;--checkbox-padding:0;--checkbox-background:#fff;--checkbox-checked-background:#000;--checkbox-border:#222;--checkbox-checked-border:#000;--checkbox-checkmark-color:#fff;--checkbox-label-color:#111;--checkbox-disabled-background:#eee;--checkbox-disabled-border:#ccc;--checkbox-disabled-text:#999;--checkbox-border-width:2px;--checkbox-radius:6px;--checkbox-label-size:18px;--checkbox-label-weight:400;--checkbox-checkmark-size:22px;--checkbox-font-family:Arial, Helvetica, sans-serif;width:var(--checkbox-width);max-width:var(--checkbox-max-width);box-sizing:border-box;min-width:0;font-family:var(--checkbox-font-family);flex:0 auto;display:flex}:host .balina-checkbox{align-items:center;gap:var(--checkbox-gap);width:100%;min-width:0;padding:var(--checkbox-padding);box-sizing:border-box;cursor:pointer;-webkit-user-select:none;user-select:none;flex-direction:row;display:flex}:host .balina-checkbox input{opacity:0;pointer-events:none;width:1px;height:1px;position:absolute}:host .checkbox-box{width:var(--checkbox-size);height:var(--checkbox-size);min-width:var(--checkbox-size);min-height:var(--checkbox-size);flex:0 0 var(--checkbox-size);box-sizing:border-box;background:var(--checkbox-background);border:var(--checkbox-border-width) solid var(--checkbox-border);border-radius:var(--checkbox-radius);color:var(--checkbox-checkmark-color);justify-content:center;align-items:center;transition:background-color .15s,border-color .15s,transform .15s,box-shadow .15s;display:flex}:host(.checkbox-checked) .checkbox-box{background:var(--checkbox-checked-background);border-color:var(--checkbox-checked-border)}:host .checkbox-checkmark{color:var(--checkbox-checkmark-color);font-size:var(--checkbox-checkmark-size);justify-content:center;align-items:center;font-weight:400;line-height:1;display:flex}:host .checkbox-content{flex-direction:column;flex:auto;justify-content:center;gap:4px;min-width:0;display:flex}:host .checkbox-label{color:var(--checkbox-label-color);font-family:var(--checkbox-font-family);font-size:var(--checkbox-label-size);font-weight:var(--checkbox-label-weight);line-height:1.3;display:block}:host .checkbox-description{color:var(--checkbox-description-color);font-family:var(--checkbox-font-family);font-size:var(--checkbox-description-size);font-weight:var(--checkbox-description-weight);line-height:1.4;display:block}:host(.checkbox-clickable) .balina-checkbox:hover .checkbox-box{transform:scale(1.03)}:host(.checkbox-clickable) .balina-checkbox:active .checkbox-box{transform:scale(.97)}:host .balina-checkbox input:focus-visible+.checkbox-box{outline-offset:2px;outline:2px solid #2962ff}:host(.checkbox-disabled){opacity:.6}:host(.checkbox-disabled) .balina-checkbox{cursor:not-allowed}:host(.checkbox-disabled) .checkbox-box{background:var(--checkbox-disabled-background);border-color:var(--checkbox-disabled-border)}:host(.checkbox-disabled) .checkbox-label{color:var(--checkbox-disabled-text)}@media (width<=768px){:host{--checkbox-size:28px;--checkbox-label-size:17px}}@media (width<=480px){:host{--checkbox-size:26px;--checkbox-label-size:16px;--checkbox-gap:7px;--checkbox-radius:5px}}@media (width<=360px){:host{--checkbox-size:24px;--checkbox-label-size:15px}}`})))()}var d;function init_checkbox$1(){return(init_checkbox$1=e((()=>{r(),init_vite_plugin_angular_raw_L2hvbWUvYXRvbWljL1ZpZGVvcy9CYWxpbmEgUHJvamVjdC9zdG9yeS1ib29rLW1haW4vcHJvamVjdHMvYmFsaW5hdWktY29tcG9uZW50cy9zcmMvbGliL2NoZWNrYm94L2NoZWNrYm94Lmh0bWw(),init_checkbox(),o(),d=class Checkbox{label=` `;description=``;checked=!1;disabled=!1;clickable=!0;customClass=``;get hostClasses(){return[this.customClass,this.clickable?`checkbox-clickable`:``,this.disabled?`checkbox-disabled`:``,this.checked?`checkbox-checked`:``].filter(Boolean).join(` `)}changed=new i;clicked=new i;onChange(e){if(this.disabled||!this.clickable)return;let t=e.target;this.checked=t.checked,this.changed.emit(this.checked)}onClick(e){this.disabled||!this.clickable||this.clicked.emit(e)}static propDecorators={label:[{type:t}],description:[{type:t}],checked:[{type:t}],disabled:[{type:t}],clickable:[{type:t}],customClass:[{type:t}],hostClasses:[{type:c,args:[`class`]}],changed:[{type:s}],clicked:[{type:s}]}},d=n([a({selector:`brb-checkbox`,standalone:!0,imports:[],template:l,styles:[u]})],d)})))()}var f,p,m,h,g,_,v;function init_checkbox_stories(){return(init_checkbox_stories=e((()=>{init_checkbox$1(),f={title:`Components/Checkbox`,component:d,tags:[`autodocs`],parameters:{docs:{description:{component:`A reusable checkbox component that supports an optional label and description.`}}},argTypes:{label:{control:`text`,description:`Checkbox label.`},description:{control:`text`,description:`Optional description displayed below the label.`},checked:{control:`boolean`,description:`Controls whether the checkbox is checked.`},disabled:{control:`boolean`,description:`Disables the checkbox.`},clickable:{control:`boolean`,description:`Controls whether the checkbox can be clicked.`},customClass:{control:`text`,description:`Custom CSS class applied to the component host.`},changed:{action:`changed`},clicked:{action:`clicked`}}},p={args:{label:`Admin`,description:``,checked:!1,disabled:!1,clickable:!0}},m={args:{label:`VERTACC`,description:`This name will help you identify this profile.`,checked:!1,disabled:!1,clickable:!0}},h={args:{label:`Admin`,description:`Administrator profile`,checked:!0,disabled:!1,clickable:!0}},g={args:{label:`Admin`,description:`This option is currently unavailable.`,checked:!1,disabled:!0,clickable:!0}},_={args:{label:`VERTACC`,description:`This name will help you identify this profile.`,checked:!1,disabled:!1,clickable:!0,customClass:`my-profile-checkbox`}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Admin',
    description: '',
    checked: false,
    disabled: false,
    clickable: true
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'VERTACC',
    description: 'This name will help you identify this profile.',
    checked: false,
    disabled: false,
    clickable: true
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Admin',
    description: 'Administrator profile',
    checked: true,
    disabled: false,
    clickable: true
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Admin',
    description: 'This option is currently unavailable.',
    checked: false,
    disabled: true,
    clickable: true
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'VERTACC',
    description: 'This name will help you identify this profile.',
    checked: false,
    disabled: false,
    clickable: true,
    customClass: 'my-profile-checkbox'
  }
}`,..._.parameters?.docs?.source}}},v=[`Default`,`WithDescription`,`Checked`,`Disabled`,`CustomStyle`]})))()}init_checkbox_stories();export{h as Checked,_ as CustomStyle,p as Default,g as Disabled,m as WithDescription,v as __namedExportsOrder,f as default};