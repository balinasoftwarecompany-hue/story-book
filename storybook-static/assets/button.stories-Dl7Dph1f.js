import{n as e}from"./rolldown-runtime-D_-wTCJc.js";import{n as t,t as n}from"./button-BSUMm2RH.js";var r,i,a,o,s,c,l,u;function init_button_stories(){return(init_button_stories=e((()=>{t(),r={title:`Balina UI/Button`,component:n,tags:[`autodocs`],parameters:{layout:`centered`},argTypes:{label:{control:`text`,description:`Text displayed inside the button.`},type:{control:`select`,options:[`button`,`submit`,`reset`]},disabled:{control:`boolean`},loading:{control:`boolean`},clickable:{control:`boolean`,description:`Controls whether the button can be clicked.`},customClass:{control:`text`,description:`Developer custom CSS class.`},clicked:{action:`clicked`,description:`Emitted when the button is clicked.`}}},i={args:{label:`Button`,type:`button`,disabled:!1,loading:!1,clickable:!0,customClass:``}},a={args:{label:`Submit`,type:`submit`,disabled:!1,loading:!1,clickable:!0,customClass:``}},o={args:{label:`Not Clickable`,type:`button`,disabled:!1,loading:!1,clickable:!1,customClass:``}},s={args:{label:`Submit`,type:`button`,disabled:!1,loading:!0,clickable:!0,customClass:``}},c={args:{label:`Disabled`,type:`button`,disabled:!0,loading:!1,clickable:!0,customClass:``}},l={args:{label:`Custom Button`,type:`button`,disabled:!1,loading:!1,clickable:!0,customClass:`custom-balina-button`}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Button',
    type: 'button',
    disabled: false,
    loading: false,
    clickable: true,
    customClass: ''
  }
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Submit',
    type: 'submit',
    disabled: false,
    loading: false,
    clickable: true,
    customClass: ''
  }
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Not Clickable',
    type: 'button',
    disabled: false,
    loading: false,
    clickable: false,
    customClass: ''
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Submit',
    type: 'button',
    disabled: false,
    loading: true,
    clickable: true,
    customClass: ''
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Disabled',
    type: 'button',
    disabled: true,
    loading: false,
    clickable: true,
    customClass: ''
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Custom Button',
    type: 'button',
    disabled: false,
    loading: false,
    clickable: true,
    customClass: 'custom-balina-button'
  }
}`,...l.parameters?.docs?.source}}},u=[`Default`,`Primary`,`NotClickable`,`Loading`,`Disabled`,`CustomStyle`]})))()}init_button_stories();export{l as CustomStyle,i as Default,c as Disabled,s as Loading,o as NotClickable,a as Primary,u as __namedExportsOrder,r as default};