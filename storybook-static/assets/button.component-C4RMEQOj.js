import{n as e}from"./rolldown-runtime-D_-wTCJc.js";import{$ as t,Jn as n,Qn as r,Rt as i,U as a,g as o,h as s,j as c,nt as l}from"./angular-platform-C2xhbe0Q.js";var u;function init_button(){return(init_button=e((()=>{u=`.storybook-button{cursor:pointer;border:0;border-radius:3em;font-family:Nunito Sans,Helvetica Neue,Helvetica,Arial,sans-serif;font-weight:700;line-height:1;display:inline-block}.storybook-button--primary{color:#fff;background-color:#555ab9}.storybook-button--secondary{color:#333;background-color:#0000;box-shadow:inset 0 0 0 1px #00000026}.storybook-button--small{padding:10px 16px;font-size:12px}.storybook-button--medium{padding:11px 20px;font-size:14px}.storybook-button--large{padding:12px 24px;font-size:16px}`})))()}var d;function init_button_component(){return(init_button_component=e((()=>{r(),init_button(),s(),c(),d=class ButtonComponent{primary=!1;backgroundColor;size=`medium`;label=`Button`;onClick=new i;get classes(){let e=this.primary?`storybook-button--primary`:`storybook-button--secondary`;return[`storybook-button`,`storybook-button--${this.size}`,e]}static propDecorators={primary:[{type:t}],backgroundColor:[{type:t}],size:[{type:t}],label:[{type:t}],onClick:[{type:l}]}},d=n([a({selector:`storybook-button`,standalone:!0,imports:[o],template:`
    <button
      type="button"
      (click)="onClick.emit($event)"
      [ngClass]="classes"
      [ngStyle]="{ 'background-color': backgroundColor }"
    >
      {{ label }}
    </button>
  `,styles:[u]})],d)})))()}export{init_button_component as n,d as t};