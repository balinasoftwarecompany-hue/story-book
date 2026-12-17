import{n as e}from"./rolldown-runtime-D_-wTCJc.js";import{$ as t,Jn as n,Qn as r,U as i,V as a,j as o,q as s}from"./angular-platform-C2xhbe0Q.js";var c;function init_vite_plugin_angular_raw_L2hvbWUvYXRvbWljL1ZpZGVvcy9CYWxpbmEgUHJvamVjdC9zdG9yeS1ib29rLW1haW4vcHJvamVjdHMvYmFsaW5hdWktY29tcG9uZW50cy9zcmMvbGliL2ZpZWxkLWNvbnRhaW5lci9maWVsZC1jb250YWluZXIuaHRtbA(){return(init_vite_plugin_angular_raw_L2hvbWUvYXRvbWljL1ZpZGVvcy9CYWxpbmEgUHJvamVjdC9zdG9yeS1ib29rLW1haW4vcHJvamVjdHMvYmFsaW5hdWktY29tcG9uZW50cy9zcmMvbGliL2ZpZWxkLWNvbnRhaW5lci9maWVsZC1jb250YWluZXIuaHRtbA=e((()=>{c=`<fieldset
  class="field-container"
  [class.has-title]="hasTitle"
  [attr.aria-label]="!hasTitle && ariaLabel ? ariaLabel : null"
>

  @if (hasTitle) {
    <legend class="field-container-title">
      {{ title }}
    </legend>
  }

  <div class="field-container-content">
    <ng-content></ng-content>
  </div>

</fieldset>
`})))()}var l;function init_field_container(){return(init_field_container=e((()=>{l=`:host{--field-container-width:100%;--field-container-min-height:auto;--field-container-background:#faf9fc;--field-container-border:1px solid #dedbe3;--field-container-radius:12px;--field-container-padding:20px;--field-container-gap:16px;--field-container-title-color:#333;--field-container-title-size:16px;--field-container-title-weight:600;--field-container-title-padding:0 8px;--field-container-content-gap:16px;box-sizing:border-box;width:100%;min-width:0;display:block}.field-container{width:var(--field-container-width);min-height:var(--field-container-min-height);min-width:0;padding:var(--field-container-padding);background:var(--field-container-background);border:var(--field-container-border);border-radius:var(--field-container-radius);gap:var(--field-container-gap);box-sizing:border-box;flex-direction:column;margin:0;display:flex}.field-container-title{padding:var(--field-container-title-padding);color:var(--field-container-title-color);font-size:var(--field-container-title-size);font-weight:var(--field-container-title-weight);overflow-wrap:anywhere;line-height:1.4}.field-container-content{align-items:flex-start;gap:var(--field-container-content-gap);box-sizing:border-box;flex-flow:wrap;width:100%;min-width:0;display:flex}.field-container-content>*{box-sizing:border-box;min-width:0;max-width:100%}@media (width<=768px){:host{--field-container-padding:16px;--field-container-content-gap:12px}.field-container-content{flex-wrap:wrap}}@media (width<=480px){:host{--field-container-padding:12px;--field-container-radius:8px}.field-container-content{flex-direction:column;align-items:stretch}.field-container-content>*{width:100%;max-width:100%}}`})))()}var u;function init_field_container$1(){return(init_field_container$1=e((()=>{r(),init_vite_plugin_angular_raw_L2hvbWUvYXRvbWljL1ZpZGVvcy9CYWxpbmEgUHJvamVjdC9zdG9yeS1ib29rLW1haW4vcHJvamVjdHMvYmFsaW5hdWktY29tcG9uZW50cy9zcmMvbGliL2ZpZWxkLWNvbnRhaW5lci9maWVsZC1jb250YWluZXIuaHRtbA(),init_field_container(),o(),u=class FieldContainer{title=``;customClass=``;ariaLabel=``;get hostClasses(){return[`brb-field-container`,this.customClass].filter(Boolean).join(` `)}get hasTitle(){return this.title.trim().length>0}static propDecorators={title:[{type:t}],customClass:[{type:t}],ariaLabel:[{type:t}],hostClasses:[{type:s,args:[`class`]}]}},u=n([i({selector:`brb-field-container`,standalone:!0,template:c,changeDetection:a.OnPush,styles:[l]})],u)})))()}var d,f,p,m,h,g;function init_field_container_stories(){return(init_field_container_stories=e((()=>{init_field_container$1(),d={title:`Components/Field Container`,component:u,tags:[`autodocs`],parameters:{layout:`padded`,docs:{description:{component:`
A reusable bordered content container with an optional title.

Developers can insert any HTML or Angular components
using content projection.

The title is optional. The container can also be used
without a title.
        `}}},argTypes:{title:{control:`text`,description:`Optional title displayed on the container border.`},customClass:{control:`text`,description:`Developer-defined CSS class.`},ariaLabel:{control:`text`,description:`Accessible label when no title is provided.`}}},f={args:{title:`Aged 1`,customClass:``,ariaLabel:``},render:e=>({props:e,template:`
      <brb-field-container
        [title]="title"
        [customClass]="customClass"
        [ariaLabel]="ariaLabel"
      >
        <div style="
          display: flex;
          flex: 1 1 140px;
          flex-direction: column;
          gap: 8px;
        ">
          <label>Sample</label>
          <input value="1" />
        </div>

        <div style="
          display: flex;
          flex: 1 1 140px;
          flex-direction: column;
          gap: 8px;
        ">
          <label>Location</label>
          <input value="LSD" />
        </div>

        <div style="
          display: flex;
          flex: 1 1 140px;
          flex-direction: column;
          gap: 8px;
        ">
          <label>Word</label>
          <input placeholder="e.g. 12" />
        </div>

        <div style="
          display: flex;
          flex: 1 1 140px;
          flex-direction: column;
          gap: 8px;
        ">
          <label>Subframe</label>
          <input placeholder="Select subframe" />
        </div>

        <div style="
          display: flex;
          flex: 1 1 140px;
          flex-direction: column;
          gap: 8px;
        ">
          <label>Start Bit</label>
          <input placeholder="Select start bit" />
        </div>

      </brb-field-container>
    `})},p={args:{title:``,customClass:``,ariaLabel:`Parameter information`},render:e=>({props:e,template:`
      <brb-field-container
        [title]="title"
        [customClass]="customClass"
        [ariaLabel]="ariaLabel"
      >
        <p>
          Developers can use the container without a title.
        </p>
      </brb-field-container>
    `})},m={args:{title:`Custom Container`,customClass:`my-custom-container`,ariaLabel:``},render:e=>({props:e,template:`
      <brb-field-container
        [title]="title"
        [customClass]="customClass"
        [ariaLabel]="ariaLabel"
        style="
          --field-container-background: #f0f4ff;
          --field-container-border: 2px solid #6366f1;
          --field-container-radius: 16px;
          --field-container-padding: 24px;
          --field-container-title-color: #4338ca;
        "
      >
        <p>
          This container uses customized CSS variables.
        </p>
      </brb-field-container>
    `})},h={args:{title:`Flexible Container`,customClass:``,ariaLabel:``},render:e=>({props:e,template:`
      <brb-field-container
        [title]="title"
        [customClass]="customClass"
        [ariaLabel]="ariaLabel"
      >
        <div style="
          flex: 1 1 200px;
          min-width: 0;
          overflow-wrap: anywhere;
        ">
          This is a flexible content section that can
          wrap and resize according to the available
          container space.
        </div>

        <div style="
          flex: 1 1 200px;
          min-width: 0;
        ">
          Another developer-provided content section.
        </div>
      </brb-field-container>
    `})},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Aged 1',
    customClass: '',
    ariaLabel: ''
  },
  render: args => ({
    props: args,
    template: \`
      <brb-field-container
        [title]="title"
        [customClass]="customClass"
        [ariaLabel]="ariaLabel"
      >
        <div style="
          display: flex;
          flex: 1 1 140px;
          flex-direction: column;
          gap: 8px;
        ">
          <label>Sample</label>
          <input value="1" />
        </div>

        <div style="
          display: flex;
          flex: 1 1 140px;
          flex-direction: column;
          gap: 8px;
        ">
          <label>Location</label>
          <input value="LSD" />
        </div>

        <div style="
          display: flex;
          flex: 1 1 140px;
          flex-direction: column;
          gap: 8px;
        ">
          <label>Word</label>
          <input placeholder="e.g. 12" />
        </div>

        <div style="
          display: flex;
          flex: 1 1 140px;
          flex-direction: column;
          gap: 8px;
        ">
          <label>Subframe</label>
          <input placeholder="Select subframe" />
        </div>

        <div style="
          display: flex;
          flex: 1 1 140px;
          flex-direction: column;
          gap: 8px;
        ">
          <label>Start Bit</label>
          <input placeholder="Select start bit" />
        </div>

      </brb-field-container>
    \`
  })
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    title: '',
    customClass: '',
    ariaLabel: 'Parameter information'
  },
  render: args => ({
    props: args,
    template: \`
      <brb-field-container
        [title]="title"
        [customClass]="customClass"
        [ariaLabel]="ariaLabel"
      >
        <p>
          Developers can use the container without a title.
        </p>
      </brb-field-container>
    \`
  })
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Custom Container',
    customClass: 'my-custom-container',
    ariaLabel: ''
  },
  render: args => ({
    props: args,
    template: \`
      <brb-field-container
        [title]="title"
        [customClass]="customClass"
        [ariaLabel]="ariaLabel"
        style="
          --field-container-background: #f0f4ff;
          --field-container-border: 2px solid #6366f1;
          --field-container-radius: 16px;
          --field-container-padding: 24px;
          --field-container-title-color: #4338ca;
        "
      >
        <p>
          This container uses customized CSS variables.
        </p>
      </brb-field-container>
    \`
  })
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Flexible Container',
    customClass: '',
    ariaLabel: ''
  },
  render: args => ({
    props: args,
    template: \`
      <brb-field-container
        [title]="title"
        [customClass]="customClass"
        [ariaLabel]="ariaLabel"
      >
        <div style="
          flex: 1 1 200px;
          min-width: 0;
          overflow-wrap: anywhere;
        ">
          This is a flexible content section that can
          wrap and resize according to the available
          container space.
        </div>

        <div style="
          flex: 1 1 200px;
          min-width: 0;
        ">
          Another developer-provided content section.
        </div>
      </brb-field-container>
    \`
  })
}`,...h.parameters?.docs?.source}}},g=[`Default`,`WithoutTitle`,`CustomStyling`,`FlexibleContent`]})))()}init_field_container_stories();export{m as CustomStyling,f as Default,h as FlexibleContent,p as WithoutTitle,g as __namedExportsOrder,d as default};