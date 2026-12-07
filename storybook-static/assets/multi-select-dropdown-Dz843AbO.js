import{n as e}from"./rolldown-runtime-D_-wTCJc.js";import{$ as t,J as n,Jn as r,K as i,Qn as a,Rt as o,U as s,j as c,nt as l,q as u}from"./angular-platform-C2xhbe0Q.js";var d;function init_vite_plugin_angular_raw_L2hvbWUvYXRvbWljL1ZpZGVvcy9CYWxpbmEgUHJvamVjdC9zdG9yeS1ib29rLW1haW4vcHJvamVjdHMvYmFsaW5hdWktY29tcG9uZW50cy9zcmMvbGliL211bHRpLXNlbGVjdC1kcm9wZG93bi9tdWx0aS1zZWxlY3QtZHJvcGRvd24uaHRtbA(){return(init_vite_plugin_angular_raw_L2hvbWUvYXRvbWljL1ZpZGVvcy9CYWxpbmEgUHJvamVjdC9zdG9yeS1ib29rLW1haW4vcHJvamVjdHMvYmFsaW5hdWktY29tcG9uZW50cy9zcmMvbGliL211bHRpLXNlbGVjdC1kcm9wZG93bi9tdWx0aS1zZWxlY3QtZHJvcGRvd24uaHRtbA=e((()=>{d=`<div class="multi-dropdown">

  <!-- HEADER -->

  <button
    type="button"
    class="dropdown-header"
    [disabled]="disabled || !clickable"
    (click)="toggle($event)"
  >

    <span class="dropdown-label">
      {{ displayText }}
    </span>


    <span
      class="dropdown-arrow"
      [class.arrow-open]="isOpen"
    ></span>

  </button>


  <!-- OPTIONS -->

  @if (isOpen) {

    <div class="dropdown-options">

      @for (
        option of options;
        track option.value
      ) {

        <button
          type="button"

          class="dropdown-option"

          [class.option-selected]="
            isSelected(option)
          "

          [class.option-disabled]="
            option.disabled
          "

          [disabled]="
            disabled ||
            option.disabled ||
            !clickable
          "

          (click)="
            onOptionClick(
              option,
              $event
            )
          "
        >

          <!-- CHECKBOX -->

          @if (useCheckbox) {

            <span
              class="checkbox"
              [class.checkbox-selected]="
                isSelected(option)
              "
            >

              @if (
                isSelected(option)
              ) {

                <span class="checkmark">
                  ✓
                </span>

              }

            </span>

          }


          <!-- OPTION LABEL -->

          <span class="option-label">
            {{ option.label }}
          </span>

        </button>

      }

    </div>

  }

</div>`})))()}var f;function init_multi_select_dropdown(){return(init_multi_select_dropdown=e((()=>{f=`:host{--dropdown-width:300px;--dropdown-max-width:100%;--dropdown-max-height:190px;--dropdown-background:#fff;--dropdown-text:#344054;--dropdown-option-text:#344054;--dropdown-border:#b8c1d1;--dropdown-focus-border:#2962ff;--dropdown-hover:#f5f7fb;--dropdown-selected:#e9efff;--dropdown-arrow:#344054;--dropdown-scrollbar:#7050c8;--dropdown-header-height:42px;--dropdown-header-padding:0 12px;--dropdown-border-width:1.5px;--dropdown-radius:10px;--dropdown-label-size:14px;--dropdown-label-weight:400;--dropdown-option-size:14px;--dropdown-option-weight:400;--dropdown-option-height:38px;--dropdown-option-padding:0 13px;--dropdown-checkbox-size:16px;--dropdown-checkbox-radius:4px;--dropdown-checkbox-gap:10px;--dropdown-arrow-size:15px;--dropdown-font-family:Arial, Helvetica, sans-serif;width:var(--dropdown-width);max-width:var(--dropdown-max-width);box-sizing:border-box;min-width:0;font-family:var(--dropdown-font-family);flex:0 auto;display:flex;position:relative}:host .multi-dropdown{box-sizing:border-box;flex-direction:column;width:100%;min-width:0;display:flex}:host .dropdown-header{width:100%;min-width:0;height:var(--dropdown-header-height);min-height:var(--dropdown-header-height);padding:var(--dropdown-header-padding);box-sizing:border-box;background:var(--dropdown-background);border:var(--dropdown-border-width) solid var(--dropdown-border);border-radius:var(--dropdown-radius);color:var(--dropdown-text);font-family:inherit;font-size:var(--dropdown-label-size);font-weight:var(--dropdown-label-weight);text-align:left;cursor:pointer;z-index:2;outline:none;flex-direction:row;justify-content:space-between;align-items:center;gap:10px;transition:border-color .15s,box-shadow .15s;display:flex;position:relative}:host(.dropdown-clickable) .dropdown-header:hover{border-color:#8e99aa}:host .dropdown-header:focus,:host .dropdown-header:focus-visible{border-color:var(--dropdown-focus-border);box-shadow:0 0 0 2px #2962ff2e}:host .dropdown-label{white-space:nowrap;text-overflow:ellipsis;min-width:0;color:var(--dropdown-text);font-size:var(--dropdown-label-size);font-weight:var(--dropdown-label-weight);flex:auto;line-height:1.2;overflow:hidden}:host .dropdown-arrow{width:8px;min-width:8px;height:8px;color:var(--dropdown-arrow);border-bottom:1.5px solid;border-right:1.5px solid;flex:0 0 8px;transition:transform .15s;display:flex;transform:translateY(-2px)rotate(45deg)}:host .dropdown-arrow.arrow-open{transform:translateY(2px)rotate(225deg)}:host .dropdown-options{width:100%;max-height:var(--dropdown-max-height);box-sizing:border-box;background:var(--dropdown-background);border:var(--dropdown-border-width) solid var(--dropdown-border);border-radius:var(--dropdown-radius);z-index:1;flex-direction:column;min-width:0;margin-top:7px;padding:4px;display:flex;position:relative;overflow:hidden auto;box-shadow:0 3px 8px #10182814}:host .dropdown-option{width:100%;min-width:0;height:var(--dropdown-option-height);min-height:var(--dropdown-option-height);padding:var(--dropdown-option-padding);box-sizing:border-box;color:var(--dropdown-option-text);font-family:inherit;font-size:var(--dropdown-option-size);font-weight:var(--dropdown-option-weight);text-align:left;cursor:pointer;background:0 0;border:none;border-radius:6px;outline:none;flex-direction:row;flex:none;align-items:center;transition:background .12s,color .12s;display:flex}:host .dropdown-option:hover{background:var(--dropdown-hover)}:host .dropdown-option.option-selected{background:var(--dropdown-selected);color:#2457d6}:host .dropdown-option.option-selected:hover{background:#e2e9ff}:host .checkbox{width:var(--dropdown-checkbox-size);height:var(--dropdown-checkbox-size);min-width:var(--dropdown-checkbox-size);min-height:var(--dropdown-checkbox-size);flex:0 0 var(--dropdown-checkbox-size);margin-right:var(--dropdown-checkbox-gap);box-sizing:border-box;background:var(--dropdown-background);border:1.5px solid var(--dropdown-border);border-radius:var(--dropdown-checkbox-radius);justify-content:center;align-items:center;transition:background .12s,border-color .12s;display:flex}:host .checkbox.checkbox-selected{background:var(--dropdown-focus-border);border-color:var(--dropdown-focus-border)}:host .checkmark{color:#fff;font-size:12px;font-weight:700;line-height:1}:host .option-label{white-space:nowrap;text-overflow:ellipsis;flex:auto;min-width:0;overflow:hidden}:host .dropdown-option.option-disabled{opacity:.45;cursor:not-allowed}:host .dropdown-option.option-disabled:hover{background:0 0}:host .dropdown-options::-webkit-scrollbar{width:5px}:host .dropdown-options::-webkit-scrollbar-track{background:0 0;margin:5px 0}:host .dropdown-options::-webkit-scrollbar-thumb{background:var(--dropdown-scrollbar);border-radius:10px;min-height:35px}:host .dropdown-options::-webkit-scrollbar-thumb:hover{background:#5c3bb0}:host .dropdown-options{scrollbar-width:thin;scrollbar-color:var(--dropdown-scrollbar) transparent}:host(.dropdown-disabled){opacity:.55;pointer-events:none}@media (width<=768px){:host{--dropdown-width:280px;--dropdown-header-height:42px;--dropdown-option-height:38px}}@media (width<=480px){:host{--dropdown-width:100%;--dropdown-header-height:42px;--dropdown-header-padding:0 11px;--dropdown-label-size:14px;--dropdown-option-size:14px;--dropdown-option-height:38px;--dropdown-option-padding:0 11px;--dropdown-max-height:180px;--dropdown-radius:9px}}@media (width<=360px){:host{--dropdown-header-height:40px;--dropdown-option-height:36px;--dropdown-checkbox-size:15px;--dropdown-label-size:13px;--dropdown-option-size:13px}}`})))()}var p;function init_multi_select_dropdown$1(){return(init_multi_select_dropdown$1=e((()=>{a(),init_vite_plugin_angular_raw_L2hvbWUvYXRvbWljL1ZpZGVvcy9CYWxpbmEgUHJvamVjdC9zdG9yeS1ib29rLW1haW4vcHJvamVjdHMvYmFsaW5hdWktY29tcG9uZW50cy9zcmMvbGliL211bHRpLXNlbGVjdC1kcm9wZG93bi9tdWx0aS1zZWxlY3QtZHJvcGRvd24uaHRtbA(),init_multi_select_dropdown(),c(),p=class MultiSelectDropdown{elementRef;label=`Add Parameters`;options=[];selectedValues=[];placeholder=`Select options`;useCheckbox=!0;customClass=``;clickable=!0;disabled=!1;isOpen=!1;get hostClasses(){return[this.customClass,this.clickable?`dropdown-clickable`:``,this.disabled?`dropdown-disabled`:``,this.isOpen?`dropdown-open`:``].filter(Boolean).join(` `)}selectionChange=new o;opened=new o;closed=new o;clicked=new o;constructor(e){this.elementRef=e}toggle(e){this.disabled||!this.clickable||(e.stopPropagation(),this.clicked.emit(e),this.isOpen=!this.isOpen,this.isOpen?this.opened.emit():this.closed.emit())}onOptionClick(e,t){if(this.disabled||e.disabled||!this.clickable)return;t.stopPropagation();let n=[...this.selectedValues],r=n.indexOf(e.value);r===-1?n.push(e.value):n.splice(r,1),this.selectedValues=n,this.selectionChange.emit([...n])}isSelected(e){return this.selectedValues.includes(e.value)}get displayText(){return this.label}onDocumentClick(e){if(!this.isOpen)return;let t=e.target;this.elementRef.nativeElement.contains(t)||this.close()}close(){this.isOpen&&(this.isOpen=!1,this.closed.emit())}static ctorParameters=()=>[{type:i}];static propDecorators={label:[{type:t}],options:[{type:t}],selectedValues:[{type:t}],placeholder:[{type:t}],useCheckbox:[{type:t}],customClass:[{type:t}],clickable:[{type:t}],disabled:[{type:t}],hostClasses:[{type:u,args:[`class`]}],selectionChange:[{type:l}],opened:[{type:l}],closed:[{type:l}],clicked:[{type:l}],onDocumentClick:[{type:n,args:[`document:click`,[`$event`]]}]}},p=r([s({selector:`brb-multi-select-dropdown`,standalone:!0,imports:[],template:d,styles:[f]})],p)})))()}export{init_multi_select_dropdown$1 as n,p as t};