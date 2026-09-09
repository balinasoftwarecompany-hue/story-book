import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { Modal } from './modal';
import { Button } from '../button/button';
import { TextBox } from '../text-box/text-box';
import { MultiSelectDropdown } from '../multi-select-dropdown/multi-select-dropdown';
// import { Checkbox } from '../checkbox/checkbox';


const meta: Meta<Modal> = {

  title: 'Components/Modal',

  component: Modal,

  tags: ['autodocs'],

  decorators: [

    moduleMetadata({

      imports: [
        Modal,
        Button,
        TextBox,
        MultiSelectDropdown,
        // Checkbox,
      ],

    }),

  ],


  parameters: {

    layout: 'centered',

    docs: {

      description: {

        component: `
A flexible and reusable Modal component.

The Modal provides the modal container,
header, title, description, close button,
backdrop and modal behavior.

The developer controls the content inside
the modal using content projection.

Developers can add TextBox, Dropdown,
Checkbox, Button, Graph, Image, Table,
Forms or any other Angular component.
        `,

      },

    },

  },


  argTypes: {

    title: {

      control: 'text',

      description: 'Modal title.',

    },

    description: {

      control: 'text',

      description: 'Optional modal description.',

    },

    isOpen: {

      control: 'boolean',

      description:
        'Controls whether the modal is visible.',

    },

    customClass: {

      control: 'text',

      description:
        'Custom CSS class applied to the modal host.',

    },

    showCloseButton: {

      control: 'boolean',

      description:
        'Shows or hides the modal header close button.',

    },

    closeOnBackdropClick: {

      control: 'boolean',

      description:
        'Closes the modal when the backdrop is clicked.',

    },

    closeOnEscape: {

      control: 'boolean',

      description:
        'Closes the modal when Escape is pressed.',

    },

    disabled: {

      control: 'boolean',

      description:
        'Disables modal interaction.',

    },

    opened: {

      action: 'opened',

      description:
        'Emitted when the modal opens.',

    },

    closed: {

      action: 'closed',

      description:
        'Emitted when the modal closes.',

    },

    backdropClick: {

      action: 'backdropClick',

      description:
        'Emitted when the backdrop is clicked.',

    },

  },

};


export default meta;


type Story = StoryObj<Modal>;

// DEFAULT

export const Default: Story = {

  args: {

    title: 'Create Profile',

    description:
      'Select the roles or profiles you want to create and give them a name.',

    isOpen: true,

    customClass: '',

    showCloseButton: true,

    closeOnBackdropClick: true,

    closeOnEscape: true,

    disabled: false,

  },


  render: (args) => ({

    props: {

      ...args,

      closeModal: () => {
        args.isOpen = false;
      },

      saveProfile: () => {
        console.log('Profile saved');
      },

    },


    template: `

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

    `,

  }),

};


// EXPORT

export const Export: Story = {

  args: {

    title: 'Export',

    description:
      'Save or download data in a different file format for sharing or further use.',

    isOpen: true,

    customClass: 'export-modal',

    showCloseButton: true,

    closeOnBackdropClick: true,

    closeOnEscape: true,

    disabled: false,

  },


  render: (args) => ({

    props: {

      ...args,

      closeExport: () => {
        args.isOpen = false;
      },

      exportData: () => {
        console.log('Export data');
      },

    },


    template: `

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

    `,

  }),

};

// TEXT BOX ONLY

export const TextBoxOnly: Story = {

  args: {

    title: 'Profile Name',

    description: '',

    isOpen: true,

    customClass: 'small-modal',

    showCloseButton: true,

    closeOnBackdropClick: true,

    closeOnEscape: true,

  },


  render: (args) => ({

    props: {

      ...args,

    },


    template: `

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

    `,

  }),

};


// CUSTOM FORM

export const CustomForm: Story = {

  args: {

    title: 'User Settings',

    description:
      'The developer can put any components inside the modal.',

    isOpen: true,

    customClass: 'profile-modal',

  },


  render: (args) => ({

    props: {

      ...args,

      cancel: () => {
        args.isOpen = false;
      },

      save: () => {
        console.log('Settings saved');
      },

    },


    template: `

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

    `,

  }),

};


// EMPTY MODAL

export const Empty: Story = {

  args: {

    title: 'Empty Modal',

    description: '',

    isOpen: true,

    customClass: 'small-modal',

  },


  render: (args) => ({

    props: {

      ...args,

    },


    template: `

      <brb-modal

        [title]="title"

        [description]="description"

        [isOpen]="isOpen"

        [customClass]="customClass"

        [showCloseButton]="true"
      >

      </brb-modal>

    `,

  }),

};


// LARGE MODAL

export const Large: Story = {

  args: {

    title: 'Large Modal',

    description:
      'Useful for graphs, tables, dashboards and large forms.',

    isOpen: true,

    customClass: 'large-modal',

  },


  render: (args) => ({

    props: {

      ...args,

    },


    template: `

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

    `,

  }),

};