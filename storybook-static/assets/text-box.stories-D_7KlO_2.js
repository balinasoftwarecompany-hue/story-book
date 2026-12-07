import{n as e}from"./rolldown-runtime-D_-wTCJc.js";import{n as t,t as n}from"./text-box-QJVMLaAU.js";var r,i,a,o,s,c,l,u,d,f;function init_text_box_stories(){return(init_text_box_stories=e((()=>{t(),r={title:`Components/Text Box`,component:n,tags:[`autodocs`],parameters:{layout:`centered`},argTypes:{placeholder:{control:`text`,description:`Placeholder text displayed inside the text box`},value:{control:`text`,description:`Current value of the text box`},type:{control:`select`,options:[`text`,`password`,`email`,`number`,`tel`,`search`],description:`Input type`},disabled:{control:`boolean`,description:`Disable the text box`},readonly:{control:`boolean`,description:`Make the text box read-only`},customClass:{control:`text`,description:`Custom CSS class provided by the developer`},valueChange:{action:`valueChange`,description:`Emitted when the value changes`},inputChange:{action:`inputChange`,description:`Emitted when the user types`},clicked:{action:`clicked`,description:`Emitted when the text box is clicked`}}},i={args:{placeholder:`Flight Numbers.......`,value:``,type:`text`,disabled:!1,readonly:!1,customClass:``}},a={args:{placeholder:`Flight Numbers.......`,value:`ET123`,type:`text`,disabled:!1,readonly:!1,customClass:``}},o={args:{placeholder:`Enter password`,value:``,type:`password`,disabled:!1,readonly:!1,customClass:``}},s={args:{placeholder:`Enter email`,value:``,type:`email`,disabled:!1,readonly:!1,customClass:``}},c={args:{placeholder:`Enter number`,value:``,type:`number`,disabled:!1,readonly:!1,customClass:``}},l={args:{placeholder:`Flight Numbers.......`,value:``,type:`text`,disabled:!0,readonly:!1,customClass:``}},u={args:{placeholder:`Flight Numbers.......`,value:`ET123`,type:`text`,disabled:!1,readonly:!0,customClass:``}},d={args:{placeholder:`Flight Numbers.......`,value:``,type:`text`,disabled:!1,readonly:!1,customClass:`custom-text-box`},parameters:{docs:{description:{story:`Demonstrates how developers can customize the component using customClass and CSS custom properties.`}}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Flight Numbers.......',
    value: '',
    type: 'text',
    disabled: false,
    readonly: false,
    customClass: ''
  }
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Flight Numbers.......',
    value: 'ET123',
    type: 'text',
    disabled: false,
    readonly: false,
    customClass: ''
  }
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Enter password',
    value: '',
    type: 'password',
    disabled: false,
    readonly: false,
    customClass: ''
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Enter email',
    value: '',
    type: 'email',
    disabled: false,
    readonly: false,
    customClass: ''
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Enter number',
    value: '',
    type: 'number',
    disabled: false,
    readonly: false,
    customClass: ''
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Flight Numbers.......',
    value: '',
    type: 'text',
    disabled: true,
    readonly: false,
    customClass: ''
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Flight Numbers.......',
    value: 'ET123',
    type: 'text',
    disabled: false,
    readonly: true,
    customClass: ''
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    placeholder: 'Flight Numbers.......',
    value: '',
    type: 'text',
    disabled: false,
    readonly: false,
    customClass: 'custom-text-box'
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates how developers can customize the component using customClass and CSS custom properties.'
      }
    }
  }
}`,...d.parameters?.docs?.source}}},f=[`Default`,`WithValue`,`Password`,`Email`,`Number`,`Disabled`,`Readonly`,`CustomStyle`]})))()}init_text_box_stories();export{d as CustomStyle,i as Default,l as Disabled,s as Email,c as Number,o as Password,u as Readonly,a as WithValue,f as __namedExportsOrder,r as default};