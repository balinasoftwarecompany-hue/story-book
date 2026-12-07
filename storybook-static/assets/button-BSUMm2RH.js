import{n as e}from"./rolldown-runtime-D_-wTCJc.js";import{$ as t,Jn as n,Qn as r,Rt as i,U as a,j as o,nt as s,q as c}from"./angular-platform-C2xhbe0Q.js";var l;function init_vite_plugin_angular_raw_L2hvbWUvYXRvbWljL1ZpZGVvcy9CYWxpbmEgUHJvamVjdC9zdG9yeS1ib29rLW1haW4vcHJvamVjdHMvYmFsaW5hdWktY29tcG9uZW50cy9zcmMvbGliL2J1dHRvbi9idXR0b24uaHRtbA(){return(init_vite_plugin_angular_raw_L2hvbWUvYXRvbWljL1ZpZGVvcy9CYWxpbmEgUHJvamVjdC9zdG9yeS1ib29rLW1haW4vcHJvamVjdHMvYmFsaW5hdWktY29tcG9uZW50cy9zcmMvbGliL2J1dHRvbi9idXR0b24uaHRtbA=e((()=>{l=`<button class="balina-button" [type]="type" [disabled]="
    disabled ||
    loading ||
    !clickable
  " [attr.aria-disabled]="
    disabled ||
    loading ||
    !clickable
  " [attr.aria-busy]="loading" (click)="onClick($event)">


  @if (loading) {

  <span class="button-spinner" aria-hidden="true"></span>

  <span class="button-loading-text">
    Loading...
  </span>

  }
  @else {

  <span class="button-label">
    {{ label }}
  </span>

  }

</button>`})))()}var u;function init_button(){return(init_button=e((()=>{u=`:host{--button-width:auto;--button-min-width:0;--button-height:44px;--button-min-height:44px;--button-padding:0 22px;--button-background:#68479b;--button-background-hover:#593b84;--button-background-active:#4b326f;--button-text-color:#fff;--button-border:1px solid #68479b;--button-radius:6px;--button-font-family:Arial, Helvetica, sans-serif;--button-font-size:14px;--button-font-weight:600;--button-gap:8px;--button-justify-content:center;--button-align-items:center;--button-shadow:0 2px 5px #00000014;--button-focus-ring:#68479b33;--button-disabled-background:#ddd;--button-disabled-text:#999;--button-disabled-border:#ddd;--button-spinner-size:16px;--button-spinner-border:2px;width:var(--button-width);min-width:var(--button-min-width);box-sizing:border-box;max-width:100%;font-family:var(--button-font-family);flex:0 auto;display:inline-flex}.balina-button{width:100%;min-width:0;min-height:var(--button-min-height);height:var(--button-height);padding:var(--button-padding);align-items:var(--button-align-items);justify-content:var(--button-justify-content);gap:var(--button-gap);box-sizing:border-box;border:var(--button-border);border-radius:var(--button-radius);background:var(--button-background);color:var(--button-text-color);font-family:var(--button-font-family);font-size:var(--button-font-size);font-weight:var(--button-font-weight);box-shadow:var(--button-shadow);cursor:pointer;-webkit-user-select:none;user-select:none;outline:none;flex-direction:row;line-height:1.2;transition:background-color .2s,border-color .2s,box-shadow .2s,transform .1s,color .2s;display:flex;overflow:hidden}:host(.button-clickable) .balina-button{cursor:pointer}:host(:not(.button-clickable)) .balina-button{cursor:default}:host(.button-clickable) .balina-button:hover{background:var(--button-background-hover)}:host(.button-clickable) .balina-button:active{background:var(--button-background-active);transform:translateY(1px)}.balina-button:focus-visible{box-shadow:0 0 0 3px var(--button-focus-ring)}:host(.button-disabled) .balina-button{background:var(--button-disabled-background);color:var(--button-disabled-text);border-color:var(--button-disabled-border);cursor:not-allowed;pointer-events:none;box-shadow:none;transform:none}.balina-button[aria-busy=true]{cursor:wait}.button-label,.button-loading-text{text-overflow:ellipsis;white-space:nowrap;flex:auto;justify-content:center;align-items:center;min-width:0;display:flex;overflow:hidden}.button-spinner{width:var(--button-spinner-size);height:var(--button-spinner-size);min-width:var(--button-spinner-size);min-height:var(--button-spinner-size);flex:0 0 var(--button-spinner-size);box-sizing:border-box;border:var(--button-spinner-border) solid #fff6;border-top-color:var(--button-text-color);border-radius:50%;animation:.7s linear infinite button-spin}@keyframes button-spin{to{transform:rotate(360deg)}}@media (width<=768px){:host{--button-font-size:14px;--button-height:44px;--button-min-height:44px}}@media (width<=480px){:host{--button-height:42px;--button-min-height:42px;--button-padding:0 16px;--button-font-size:13px;--button-gap:6px}}`})))()}var d;function init_button$1(){return(init_button$1=e((()=>{r(),init_vite_plugin_angular_raw_L2hvbWUvYXRvbWljL1ZpZGVvcy9CYWxpbmEgUHJvamVjdC9zdG9yeS1ib29rLW1haW4vcHJvamVjdHMvYmFsaW5hdWktY29tcG9uZW50cy9zcmMvbGliL2J1dHRvbi9idXR0b24uaHRtbA(),init_button(),o(),d=class Button{label=``;type=`button`;disabled=!1;loading=!1;clickable=!0;customClass=``;get buttonClickable(){return this.clickable&&!this.disabled&&!this.loading}get buttonDisabled(){return this.disabled||this.loading}clicked=new i;onClick(e){if(this.disabled||this.loading||!this.clickable){e.preventDefault(),e.stopPropagation();return}this.clicked.emit(e)}static propDecorators={label:[{type:t}],type:[{type:t}],disabled:[{type:t}],loading:[{type:t}],clickable:[{type:t}],customClass:[{type:t},{type:c,args:[`class`]}],buttonClickable:[{type:c,args:[`class.button-clickable`]}],buttonDisabled:[{type:c,args:[`class.button-disabled`]}],clicked:[{type:s}]}},d=n([a({selector:`brb-button`,standalone:!0,imports:[],template:l,styles:[u]})],d)})))()}export{init_button$1 as n,d as t};