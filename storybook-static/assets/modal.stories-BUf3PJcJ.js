import{n as e}from"./rolldown-runtime-D_-wTCJc.js";import{$ as t,J as n,Jn as r,Qn as i,Rt as a,U as o,j as s,nt as c,q as l}from"./angular-platform-C2xhbe0Q.js";import{n as u,t as d}from"./button-BSUMm2RH.js";import{i as f,t as p}from"./dist-BbsroKez.js";import{n as m,t as h}from"./text-box-QJVMLaAU.js";import{n as g,t as _}from"./multi-select-dropdown-Dz843AbO.js";var v;function init_vite_plugin_angular_raw_L2hvbWUvYXRvbWljL1ZpZGVvcy9CYWxpbmEgUHJvamVjdC9zdG9yeS1ib29rLW1haW4vcHJvamVjdHMvYmFsaW5hdWktY29tcG9uZW50cy9zcmMvbGliL21vZGFsL21vZGFsLmh0bWw(){return(init_vite_plugin_angular_raw_L2hvbWUvYXRvbWljL1ZpZGVvcy9CYWxpbmEgUHJvamVjdC9zdG9yeS1ib29rLW1haW4vcHJvamVjdHMvYmFsaW5hdWktY29tcG9uZW50cy9zcmMvbGliL21vZGFsL21vZGFsLmh0bWw=e((()=>{v=`@if (isOpen) {

  <div
    class="modal-backdrop"
    (click)="onBackdropClick($event)"
  >

    <div
      class="balina-modal"
      role="dialog"
      aria-modal="true"
      [attr.aria-label]="title || 'Modal'"
    >

      <!-- HEADER -->

      <div class="modal-header">

        <div class="modal-heading">

          @if (title) {

            <h2 class="modal-title">
              {{ title }}
            </h2>

          }

          @if (description) {

            <p class="modal-description">
              {{ description }}
            </p>

          }

        </div>


        <!-- CLOSE -->

        @if (showCloseButton) {

          <button
            type="button"
            class="modal-close"
            aria-label="Close modal"
            [disabled]="disabled"
            (click)="close()"
          >

            <span>
              ×
            </span>

          </button>

        }

      </div>


      <!-- DEVELOPER CONTENT -->

      <div class="modal-body">

        <ng-content></ng-content>

      </div>

    </div>

  </div>

}`})))()}var y;function init_modal(){return(init_modal=e((()=>{y=`:host{--modal-width:620px;--modal-max-width:calc(100vw - 32px);--modal-max-height:calc(100vh - 40px);--modal-padding:24px;--modal-header-gap:8px;--modal-body-gap:20px;--modal-footer-gap:12px;--modal-background:#fff;--modal-text-color:#111;--modal-description-color:#333;--modal-border:1.5px solid #777;--modal-backdrop:#00000059;--modal-radius:10px;--modal-title-size:26px;--modal-title-weight:700;--modal-description-size:16px;--modal-description-weight:400;--modal-close-size:32px;--modal-close-font-size:32px;--modal-close-color:#333;--modal-close-hover:#f1f1f1;--modal-button-height:40px;--modal-button-padding:0 26px;--modal-button-radius:6px;--modal-button-font-size:16px;--modal-button-font-weight:600;--modal-save-background:#fff;--modal-save-border:1px solid #c8c8c8;--modal-save-color:#111;--modal-close-background:#fff;--modal-close-border:1px solid #c8c8c8;--modal-close-color-button:#111;--modal-font-family:Arial, Helvetica, sans-serif;width:100%;font-family:var(--modal-font-family);box-sizing:border-box;display:block}:host(.modal-closed){display:none}:host(.modal-disabled){opacity:.7}.modal-backdrop{z-index:1000;box-sizing:border-box;background:var(--modal-backdrop);justify-content:center;align-items:center;padding:20px;display:flex;position:fixed;inset:0;overflow-y:auto}.balina-modal{width:var(--modal-width);max-width:var(--modal-max-width);max-height:var(--modal-max-height);box-sizing:border-box;background:var(--modal-background);border:var(--modal-border);border-radius:var(--modal-radius);color:var(--modal-text-color);font-family:var(--modal-font-family);flex-direction:column;animation:.18s modal-enter;display:flex;overflow:hidden;box-shadow:0 12px 35px #0000002e}.modal-header{padding:var(--modal-padding);box-sizing:border-box;flex:none;justify-content:space-between;align-items:flex-start;gap:20px;display:flex}.modal-heading{gap:var(--modal-header-gap);flex-direction:column;flex:auto;min-width:0;display:flex}.modal-title{color:var(--modal-text-color);font-size:var(--modal-title-size);font-weight:var(--modal-title-weight);word-break:break-word;margin:0;padding:0;line-height:1.2}.modal-description{color:var(--modal-description-color);font-size:var(--modal-description-size);font-weight:var(--modal-description-weight);word-break:break-word;overflow-wrap:anywhere;margin:0;padding:0;line-height:1.45}.modal-close{width:var(--modal-close-size);height:var(--modal-close-size);min-width:var(--modal-close-size);flex:0 0 var(--modal-close-size);color:var(--modal-close-color);cursor:pointer;background:0 0;border:none;border-radius:6px;justify-content:center;align-items:center;padding:0;font-family:inherit;transition:background-color .15s,transform .15s;display:flex}.modal-close span{font-size:var(--modal-close-font-size);line-height:1;display:block}.modal-close:hover{background:var(--modal-close-hover)}.modal-close:active{transform:scale(.94)}.modal-close:disabled{cursor:not-allowed;opacity:.5}.modal-body{gap:var(--modal-body-gap);min-height:0;padding:0 var(--modal-padding) var(--modal-padding);box-sizing:border-box;flex-direction:column;flex:auto;display:flex;overflow:hidden auto}.modal-body img{object-fit:contain;width:auto;max-width:100%;height:auto;display:block}.modal-body canvas{width:100%;max-width:100%;height:auto;display:block}.modal-body svg{max-width:100%;height:auto;display:block}.modal-body p{overflow-wrap:anywhere;margin:0;line-height:1.5}.modal-body ::ng-deep .storybook-modal-content{flex-direction:column;gap:8px;display:flex}.modal-body ::ng-deep .storybook-modal-content label{font-size:16px;font-weight:700;line-height:1.2}.modal-body ::ng-deep .storybook-modal-content input{box-sizing:border-box;width:100%;height:39px;color:var(--modal-text-color);font:inherit;border:1px solid #333;border-radius:3px;padding:0 18px;font-size:16px}.modal-body ::ng-deep .storybook-modal-content p{font-size:16px;line-height:1.2}.modal-body ::ng-deep .storybook-content-area{box-sizing:border-box;border:4px solid #f3f3f3;border-radius:12px;width:100%;min-height:350px}.modal-footer{justify-content:space-between;align-items:center;gap:var(--modal-footer-gap);padding:0 var(--modal-padding) var(--modal-padding);box-sizing:border-box;flex:none;display:flex}.modal-button{min-width:110px;height:var(--modal-button-height);padding:var(--modal-button-padding);box-sizing:border-box;border-radius:var(--modal-button-radius);font-family:inherit;font-size:var(--modal-button-font-size);font-weight:var(--modal-button-font-weight);cursor:pointer;white-space:nowrap;justify-content:center;align-items:center;line-height:1;transition:background-color .15s,border-color .15s,transform .1s;display:inline-flex}.modal-close-button{background:var(--modal-close-background);border:var(--modal-close-border);color:var(--modal-close-color-button)}.modal-close-button:hover{background:#f5f5f5}.modal-save-button{background:var(--modal-save-background);border:var(--modal-save-border);color:var(--modal-save-color)}.modal-save-button:hover{background:#f5f5f5}.modal-button:active{transform:translateY(1px)}.modal-button:disabled{cursor:not-allowed;opacity:.5;transform:none}.modal-body::-webkit-scrollbar{width:6px}.modal-body::-webkit-scrollbar-track{background:0 0}.modal-body::-webkit-scrollbar-thumb{background:#b8b8b8;border-radius:10px}@keyframes modal-enter{0%{opacity:0;transform:translateY(10px)scale(.98)}to{opacity:1;transform:translateY(0)scale(1)}}:host(.profile-modal){--modal-width:620px;--modal-radius:10px;--modal-padding:28px;--modal-title-size:28px}:host(.large-modal){--modal-width:900px;--modal-max-height:calc(100vh - 30px)}:host(.small-modal){--modal-width:420px;--modal-title-size:22px;--modal-padding:20px}@media (width<=768px){:host{--modal-width:100%;--modal-max-width:calc(100vw - 24px);--modal-title-size:24px;--modal-padding:22px}.modal-backdrop{padding:12px}.modal-footer{gap:10px}}@media (width<=480px){:host{--modal-max-width:calc(100vw - 16px);--modal-title-size:21px;--modal-description-size:14px;--modal-padding:18px;--modal-button-height:42px;--modal-button-font-size:15px}.modal-backdrop{align-items:center;padding:8px}.modal-header{gap:10px}.modal-footer{flex-direction:column-reverse;align-items:stretch}.modal-button{width:100%}}`})))()}var b;function init_modal$1(){return(init_modal$1=e((()=>{i(),init_vite_plugin_angular_raw_L2hvbWUvYXRvbWljL1ZpZGVvcy9CYWxpbmEgUHJvamVjdC9zdG9yeS1ib29rLW1haW4vcHJvamVjdHMvYmFsaW5hdWktY29tcG9uZW50cy9zcmMvbGliL21vZGFsL21vZGFsLmh0bWw(),init_modal(),s(),b=class Modal{title=``;description=``;isOpen=!1;customClass=``;showCloseButton=!0;closeOnBackdropClick=!0;closeOnEscape=!0;disabled=!1;get hostClasses(){return[this.customClass,this.isOpen?`modal-open`:`modal-closed`,this.disabled?`modal-disabled`:``].filter(Boolean).join(` `)}opened=new a;closed=new a;backdropClick=new a;open(){this.disabled||this.isOpen||(this.isOpen=!0,this.opened.emit())}close(){this.disabled||!this.isOpen||(this.isOpen=!1,this.closed.emit())}onBackdropClick(e){this.disabled||!this.closeOnBackdropClick||e.target===e.currentTarget&&(this.backdropClick.emit(e),this.close())}onEscape(){this.isOpen&&this.closeOnEscape&&!this.disabled&&this.close()}static propDecorators={title:[{type:t}],description:[{type:t}],isOpen:[{type:t}],customClass:[{type:t}],showCloseButton:[{type:t}],closeOnBackdropClick:[{type:t}],closeOnEscape:[{type:t}],disabled:[{type:t}],hostClasses:[{type:l,args:[`class`]}],opened:[{type:c}],closed:[{type:c}],backdropClick:[{type:c}],onEscape:[{type:n,args:[`document:keydown.escape`]}]}},b=r([o({selector:`brb-modal`,standalone:!0,imports:[],template:v,styles:[y]})],b)})))()}var x,S,C,w,T,E,D,O;function init_modal_stories(){return(init_modal_stories=e((()=>{p(),init_modal$1(),u(),m(),g(),x={title:`Components/Modal`,component:b,tags:[`autodocs`],decorators:[f({imports:[b,d,h,_]})],parameters:{layout:`centered`,docs:{description:{component:`
A flexible and reusable Modal component.

The Modal provides the modal container,
header, title, description, close button,
backdrop and modal behavior.

The developer controls the content inside
the modal using content projection.

Developers can add TextBox, Dropdown,
Checkbox, Button, Graph, Image, Table,
Forms or any other Angular component.
        `}}},argTypes:{title:{control:`text`,description:`Modal title.`},description:{control:`text`,description:`Optional modal description.`},isOpen:{control:`boolean`,description:`Controls whether the modal is visible.`},customClass:{control:`text`,description:`Custom CSS class applied to the modal host.`},showCloseButton:{control:`boolean`,description:`Shows or hides the modal header close button.`},closeOnBackdropClick:{control:`boolean`,description:`Closes the modal when the backdrop is clicked.`},closeOnEscape:{control:`boolean`,description:`Closes the modal when Escape is pressed.`},disabled:{control:`boolean`,description:`Disables modal interaction.`},opened:{action:`opened`,description:`Emitted when the modal opens.`},closed:{action:`closed`,description:`Emitted when the modal closes.`},backdropClick:{action:`backdropClick`,description:`Emitted when the backdrop is clicked.`}}},S={args:{title:`Create Profile`,description:`Select the roles or profiles you want to create and give them a name.`,isOpen:!0,customClass:``,showCloseButton:!0,closeOnBackdropClick:!0,closeOnEscape:!0,disabled:!1},render:e=>({props:{...e,closeModal:()=>{e.isOpen=!1},saveProfile:()=>{console.log(`Profile saved`)}},template:`

      <brb-modal

        [title]="title"

        [description]="description"

        [isOpen]="isOpen"

        [customClass]="customClass"

        [showCloseButton]="showCloseButton"

        [closeOnBackdropClick]="closeOnBackdropClick"

        [closeOnEscape]="closeOnEscape"

        [disabled]="disabled"

        (opened)="opened($event)"

        (closed)="closed($event)"

        (backdropClick)="backdropClick($event)"
      >


        <!-- BODY -->

        <div class="storybook-modal-content">


          <brb-text-box

            label="Profile Name"

            placeholder="Enter a name for the selected profile(s)"
          >

          </brb-text-box>


          <p>

            This name will help you identify this profile.

          </p>


          <brb-multi-select-dropdown

            label="Select Roles"
          >

          </brb-multi-select-dropdown>


        </div>


        <!-- DEVELOPER FOOTER -->

        <div class="storybook-modal-actions">


          <brb-button

            label="Close"

            [clickable]="true"

            (clicked)="closeModal()"
          >

          </brb-button>


          <brb-button

            label="Save"

            [clickable]="true"

            (clicked)="saveProfile()"
          >

          </brb-button>


        </div>


      </brb-modal>

    `})},C={args:{title:`Export`,description:`Save or download data in a different file format for sharing or further use.`,isOpen:!0,customClass:`export-modal`,showCloseButton:!0,closeOnBackdropClick:!0,closeOnEscape:!0,disabled:!1},render:e=>({props:{...e,closeExport:()=>{e.isOpen=!1},exportData:()=>{console.log(`Export data`)}},template:`

      <brb-modal

        [title]="title"

        [description]="description"

        [isOpen]="isOpen"

        [customClass]="customClass"

        [showCloseButton]="showCloseButton"

        [closeOnBackdropClick]="closeOnBackdropClick"

        [closeOnEscape]="closeOnEscape"

        [disabled]="disabled"

        (closed)="closed($event)"

        (backdropClick)="backdropClick($event)"
      >


        <!-- EXPORT OPTIONS -->

        <div class="export-options">


          <div class="export-option">

            <input type="checkbox">

            <div>

              <strong>Excel</strong>

              <span>
                Spreadsheet for organizing and analyzing data.
              </span>

            </div>

          </div>


          <div class="export-option">

            <input type="checkbox">

            <div>

              <strong>Json</strong>

              <span>
                Lightweight format for storing and exchanging data.
              </span>

            </div>

          </div>


          <div class="export-option">

            <input type="checkbox">

            <div>

              <strong>XML</strong>

              <span>
                Markup language for structured data storage and transfer.
              </span>

            </div>

          </div>


          <div class="export-option">

            <input type="checkbox">

            <div>

              <strong>Email</strong>

              <brb-text-box

                placeholder="Link:"
              >

              </brb-text-box>

            </div>

          </div>


          <div class="export-option">

            <input type="checkbox">

            <div>

              <strong>Other</strong>

              <span>
                Choose another export format.
              </span>

            </div>

          </div>


        </div>


        <!-- DEVELOPER FOOTER -->

        <div class="storybook-modal-actions">


          <brb-button

            label="Close"

            [clickable]="true"

            (clicked)="closeExport()"
          >

          </brb-button>


          <brb-button

            label="Export"

            [clickable]="true"

            (clicked)="exportData()"
          >

          </brb-button>


        </div>


      </brb-modal>

    `})},w={args:{title:`Profile Name`,description:``,isOpen:!0,customClass:`small-modal`,showCloseButton:!0,closeOnBackdropClick:!0,closeOnEscape:!0},render:e=>({props:{...e},template:`

      <brb-modal

        [title]="title"

        [description]="description"

        [isOpen]="isOpen"

        [customClass]="customClass"

        [showCloseButton]="showCloseButton"

        [closeOnBackdropClick]="closeOnBackdropClick"

        [closeOnEscape]="closeOnEscape"
      >

        <brb-text-box

          label="Name"

          placeholder="Enter your name"
        >

        </brb-text-box>


      </brb-modal>

    `})},T={args:{title:`User Settings`,description:`The developer can put any components inside the modal.`,isOpen:!0,customClass:`profile-modal`},render:e=>({props:{...e,cancel:()=>{e.isOpen=!1},save:()=>{console.log(`Settings saved`)}},template:`

      <brb-modal

        [title]="title"

        [description]="description"

        [isOpen]="isOpen"

        [customClass]="customClass"

        [showCloseButton]="true"

        [closeOnBackdropClick]="true"

        [closeOnEscape]="true"
      >


        <brb-text-box

          label="Username"

          placeholder="Enter username"
        >

        </brb-text-box>


        <brb-text-box

          label="Email"

          placeholder="Enter email"
        >

        </brb-text-box>


        <brb-multi-select-dropdown

          label="Select Roles"
        >

        </brb-multi-select-dropdown>


        <!-- DEVELOPER BUTTONS -->

        <div class="storybook-modal-actions">


          <brb-button

            label="Cancel"

            [clickable]="true"

            (clicked)="cancel()"
          >

          </brb-button>


          <brb-button

            label="Save"

            [clickable]="true"

            (clicked)="save()"
          >

          </brb-button>


        </div>


      </brb-modal>

    `})},E={args:{title:`Empty Modal`,description:``,isOpen:!0,customClass:`small-modal`},render:e=>({props:{...e},template:`

      <brb-modal

        [title]="title"

        [description]="description"

        [isOpen]="isOpen"

        [customClass]="customClass"

        [showCloseButton]="true"
      >

      </brb-modal>

    `})},D={args:{title:`Large Modal`,description:`Useful for graphs, tables, dashboards and large forms.`,isOpen:!0,customClass:`large-modal`},render:e=>({props:{...e},template:`

      <brb-modal

        [title]="title"

        [description]="description"

        [isOpen]="isOpen"

        [customClass]="customClass"

        [showCloseButton]="true"
      >

        <div class="large-content">

          <h3>
            Developer Content
          </h3>

          <p>
            Add graphs, tables, images, forms or any
            other component here.
          </p>

        </div>


      </brb-modal>

    `})},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Create Profile',
    description: 'Select the roles or profiles you want to create and give them a name.',
    isOpen: true,
    customClass: '',
    showCloseButton: true,
    closeOnBackdropClick: true,
    closeOnEscape: true,
    disabled: false
  },
  render: args => ({
    props: {
      ...args,
      closeModal: () => {
        args.isOpen = false;
      },
      saveProfile: () => {
        console.log('Profile saved');
      }
    },
    template: \`

      <brb-modal

        [title]="title"

        [description]="description"

        [isOpen]="isOpen"

        [customClass]="customClass"

        [showCloseButton]="showCloseButton"

        [closeOnBackdropClick]="closeOnBackdropClick"

        [closeOnEscape]="closeOnEscape"

        [disabled]="disabled"

        (opened)="opened($event)"

        (closed)="closed($event)"

        (backdropClick)="backdropClick($event)"
      >


        <!-- BODY -->

        <div class="storybook-modal-content">


          <brb-text-box

            label="Profile Name"

            placeholder="Enter a name for the selected profile(s)"
          >

          </brb-text-box>


          <p>

            This name will help you identify this profile.

          </p>


          <brb-multi-select-dropdown

            label="Select Roles"
          >

          </brb-multi-select-dropdown>


        </div>


        <!-- DEVELOPER FOOTER -->

        <div class="storybook-modal-actions">


          <brb-button

            label="Close"

            [clickable]="true"

            (clicked)="closeModal()"
          >

          </brb-button>


          <brb-button

            label="Save"

            [clickable]="true"

            (clicked)="saveProfile()"
          >

          </brb-button>


        </div>


      </brb-modal>

    \`
  })
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Export',
    description: 'Save or download data in a different file format for sharing or further use.',
    isOpen: true,
    customClass: 'export-modal',
    showCloseButton: true,
    closeOnBackdropClick: true,
    closeOnEscape: true,
    disabled: false
  },
  render: args => ({
    props: {
      ...args,
      closeExport: () => {
        args.isOpen = false;
      },
      exportData: () => {
        console.log('Export data');
      }
    },
    template: \`

      <brb-modal

        [title]="title"

        [description]="description"

        [isOpen]="isOpen"

        [customClass]="customClass"

        [showCloseButton]="showCloseButton"

        [closeOnBackdropClick]="closeOnBackdropClick"

        [closeOnEscape]="closeOnEscape"

        [disabled]="disabled"

        (closed)="closed($event)"

        (backdropClick)="backdropClick($event)"
      >


        <!-- EXPORT OPTIONS -->

        <div class="export-options">


          <div class="export-option">

            <input type="checkbox">

            <div>

              <strong>Excel</strong>

              <span>
                Spreadsheet for organizing and analyzing data.
              </span>

            </div>

          </div>


          <div class="export-option">

            <input type="checkbox">

            <div>

              <strong>Json</strong>

              <span>
                Lightweight format for storing and exchanging data.
              </span>

            </div>

          </div>


          <div class="export-option">

            <input type="checkbox">

            <div>

              <strong>XML</strong>

              <span>
                Markup language for structured data storage and transfer.
              </span>

            </div>

          </div>


          <div class="export-option">

            <input type="checkbox">

            <div>

              <strong>Email</strong>

              <brb-text-box

                placeholder="Link:"
              >

              </brb-text-box>

            </div>

          </div>


          <div class="export-option">

            <input type="checkbox">

            <div>

              <strong>Other</strong>

              <span>
                Choose another export format.
              </span>

            </div>

          </div>


        </div>


        <!-- DEVELOPER FOOTER -->

        <div class="storybook-modal-actions">


          <brb-button

            label="Close"

            [clickable]="true"

            (clicked)="closeExport()"
          >

          </brb-button>


          <brb-button

            label="Export"

            [clickable]="true"

            (clicked)="exportData()"
          >

          </brb-button>


        </div>


      </brb-modal>

    \`
  })
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Profile Name',
    description: '',
    isOpen: true,
    customClass: 'small-modal',
    showCloseButton: true,
    closeOnBackdropClick: true,
    closeOnEscape: true
  },
  render: args => ({
    props: {
      ...args
    },
    template: \`

      <brb-modal

        [title]="title"

        [description]="description"

        [isOpen]="isOpen"

        [customClass]="customClass"

        [showCloseButton]="showCloseButton"

        [closeOnBackdropClick]="closeOnBackdropClick"

        [closeOnEscape]="closeOnEscape"
      >

        <brb-text-box

          label="Name"

          placeholder="Enter your name"
        >

        </brb-text-box>


      </brb-modal>

    \`
  })
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'User Settings',
    description: 'The developer can put any components inside the modal.',
    isOpen: true,
    customClass: 'profile-modal'
  },
  render: args => ({
    props: {
      ...args,
      cancel: () => {
        args.isOpen = false;
      },
      save: () => {
        console.log('Settings saved');
      }
    },
    template: \`

      <brb-modal

        [title]="title"

        [description]="description"

        [isOpen]="isOpen"

        [customClass]="customClass"

        [showCloseButton]="true"

        [closeOnBackdropClick]="true"

        [closeOnEscape]="true"
      >


        <brb-text-box

          label="Username"

          placeholder="Enter username"
        >

        </brb-text-box>


        <brb-text-box

          label="Email"

          placeholder="Enter email"
        >

        </brb-text-box>


        <brb-multi-select-dropdown

          label="Select Roles"
        >

        </brb-multi-select-dropdown>


        <!-- DEVELOPER BUTTONS -->

        <div class="storybook-modal-actions">


          <brb-button

            label="Cancel"

            [clickable]="true"

            (clicked)="cancel()"
          >

          </brb-button>


          <brb-button

            label="Save"

            [clickable]="true"

            (clicked)="save()"
          >

          </brb-button>


        </div>


      </brb-modal>

    \`
  })
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Empty Modal',
    description: '',
    isOpen: true,
    customClass: 'small-modal'
  },
  render: args => ({
    props: {
      ...args
    },
    template: \`

      <brb-modal

        [title]="title"

        [description]="description"

        [isOpen]="isOpen"

        [customClass]="customClass"

        [showCloseButton]="true"
      >

      </brb-modal>

    \`
  })
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Large Modal',
    description: 'Useful for graphs, tables, dashboards and large forms.',
    isOpen: true,
    customClass: 'large-modal'
  },
  render: args => ({
    props: {
      ...args
    },
    template: \`

      <brb-modal

        [title]="title"

        [description]="description"

        [isOpen]="isOpen"

        [customClass]="customClass"

        [showCloseButton]="true"
      >

        <div class="large-content">

          <h3>
            Developer Content
          </h3>

          <p>
            Add graphs, tables, images, forms or any
            other component here.
          </p>

        </div>


      </brb-modal>

    \`
  })
}`,...D.parameters?.docs?.source}}},O=[`Default`,`Export`,`TextBoxOnly`,`CustomForm`,`Empty`,`Large`]})))()}init_modal_stories();export{T as CustomForm,S as Default,E as Empty,C as Export,D as Large,w as TextBoxOnly,O as __namedExportsOrder,x as default};