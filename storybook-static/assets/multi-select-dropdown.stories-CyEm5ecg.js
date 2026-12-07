import{n as e}from"./rolldown-runtime-D_-wTCJc.js";import{n as t,t as n}from"./multi-select-dropdown-Dz843AbO.js";var r,i,a,o,s,c,l,u,d,f;function init_multi_select_dropdown_stories(){return(init_multi_select_dropdown_stories=e((()=>{t(),r={title:`Components/Multi Select Dropdown`,component:n,tags:[`autodocs`],parameters:{layout:`centered`},argTypes:{label:{control:`text`},placeholder:{control:`text`},options:{control:`object`},selectedValues:{control:`object`},useCheckbox:{control:`boolean`,description:`Show checkboxes and allow multiple selections`},disabled:{control:`boolean`},customClass:{control:`text`},selectionChange:{action:`selectionChange`},opened:{action:`opened`},closed:{action:`closed`},clicked:{action:`clicked`}}},i=[{label:`Price`,value:`price`},{label:`Volume`,value:`volume`},{label:`RSI`,value:`rsi`},{label:`MACD`,value:`macd`},{label:`Moving Average`,value:`moving-average`},{label:`Bollinger Bands`,value:`bollinger`},{label:`Stochastic`,value:`stochastic`},{label:`Average True Range`,value:`atr`}],a={args:{label:`Add Parameters`,placeholder:`Select options`,options:i,selectedValues:[],useCheckbox:!1,disabled:!1,customClass:``}},o={args:{label:`Add Parameters`,placeholder:`Select options`,options:i,selectedValues:[],useCheckbox:!0,disabled:!1,customClass:``}},s={args:{label:`Add Parameters`,placeholder:`Select options`,options:i,selectedValues:[`price`,`volume`,`rsi`],useCheckbox:!0,disabled:!1,customClass:``}},c={args:{label:`Add Parameters`,placeholder:`Select options`,options:i,selectedValues:[],useCheckbox:!1,disabled:!0,customClass:``}},l={args:{label:`Add Parameters`,placeholder:`Select options`,options:[{label:`Price`,value:`price`},{label:`Volume`,value:`volume`},{label:`RSI`,value:`rsi`,disabled:!0},{label:`MACD`,value:`macd`},{label:`Moving Average`,value:`moving-average`}],selectedValues:[],useCheckbox:!0,disabled:!1,customClass:``}},u={args:{label:`Add Parameters`,placeholder:`Select options`,options:[{label:`Price`,value:`price`},{label:`Volume`,value:`volume`},{label:`RSI`,value:`rsi`},{label:`MACD`,value:`macd`},{label:`Moving Average`,value:`moving-average`},{label:`Bollinger Bands`,value:`bollinger`},{label:`Stochastic`,value:`stochastic`},{label:`Average True Range`,value:`atr`},{label:`Momentum`,value:`momentum`},{label:`CCI`,value:`cci`},{label:`Williams %R`,value:`williams`},{label:`ADX`,value:`adx`},{label:`OBV`,value:`obv`},{label:`Parabolic SAR`,value:`sar`}],selectedValues:[],useCheckbox:!0,disabled:!1,customClass:``}},d={args:{label:`Add Parameters`,placeholder:`Select options`,options:i,selectedValues:[],useCheckbox:!0,disabled:!1,customClass:`custom-dropdown`},decorators:[e=>({...e(),styles:[`
        .custom-dropdown {

          --dropdown-width: 400px;

          --dropdown-header-height: 50px;

          --dropdown-radius: 14px;

          --dropdown-option-height: 44px;

          --dropdown-label-size: 16px;

          --dropdown-option-size: 15px;

          --dropdown-max-height: 220px;

        }
        `]})]},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Add Parameters',
    placeholder: 'Select options',
    options,
    selectedValues: [],
    useCheckbox: false,
    disabled: false,
    customClass: ''
  }
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Add Parameters',
    placeholder: 'Select options',
    options,
    selectedValues: [],
    useCheckbox: true,
    disabled: false,
    customClass: ''
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Add Parameters',
    placeholder: 'Select options',
    options,
    selectedValues: ['price', 'volume', 'rsi'],
    useCheckbox: true,
    disabled: false,
    customClass: ''
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Add Parameters',
    placeholder: 'Select options',
    options,
    selectedValues: [],
    useCheckbox: false,
    disabled: true,
    customClass: ''
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Add Parameters',
    placeholder: 'Select options',
    options: [{
      label: 'Price',
      value: 'price'
    }, {
      label: 'Volume',
      value: 'volume'
    }, {
      label: 'RSI',
      value: 'rsi',
      disabled: true
    }, {
      label: 'MACD',
      value: 'macd'
    }, {
      label: 'Moving Average',
      value: 'moving-average'
    }],
    selectedValues: [],
    useCheckbox: true,
    disabled: false,
    customClass: ''
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Add Parameters',
    placeholder: 'Select options',
    options: [{
      label: 'Price',
      value: 'price'
    }, {
      label: 'Volume',
      value: 'volume'
    }, {
      label: 'RSI',
      value: 'rsi'
    }, {
      label: 'MACD',
      value: 'macd'
    }, {
      label: 'Moving Average',
      value: 'moving-average'
    }, {
      label: 'Bollinger Bands',
      value: 'bollinger'
    }, {
      label: 'Stochastic',
      value: 'stochastic'
    }, {
      label: 'Average True Range',
      value: 'atr'
    }, {
      label: 'Momentum',
      value: 'momentum'
    }, {
      label: 'CCI',
      value: 'cci'
    }, {
      label: 'Williams %R',
      value: 'williams'
    }, {
      label: 'ADX',
      value: 'adx'
    }, {
      label: 'OBV',
      value: 'obv'
    }, {
      label: 'Parabolic SAR',
      value: 'sar'
    }],
    selectedValues: [],
    useCheckbox: true,
    disabled: false,
    customClass: ''
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Add Parameters',
    placeholder: 'Select options',
    options,
    selectedValues: [],
    useCheckbox: true,
    disabled: false,
    customClass: 'custom-dropdown'
  },
  decorators: [story => ({
    ...story(),
    styles: [\`
        .custom-dropdown {

          --dropdown-width: 400px;

          --dropdown-header-height: 50px;

          --dropdown-radius: 14px;

          --dropdown-option-height: 44px;

          --dropdown-label-size: 16px;

          --dropdown-option-size: 15px;

          --dropdown-max-height: 220px;

        }
        \`]
  })]
}`,...d.parameters?.docs?.source}}},f=[`NormalDropdown`,`CheckboxDropdown`,`Preselected`,`Disabled`,`WithDisabledOption`,`Scrollable`,`CustomStyle`]})))()}init_multi_select_dropdown_stories();export{o as CheckboxDropdown,d as CustomStyle,c as Disabled,a as NormalDropdown,s as Preselected,u as Scrollable,l as WithDisabledOption,f as __namedExportsOrder,r as default};