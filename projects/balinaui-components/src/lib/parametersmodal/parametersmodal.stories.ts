
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { ParametersModal } from './parametersmodal';

const meta: Meta<ParametersModal> = {
  title: 'Components/Parameters Modal',

  component: ParametersModal,

  decorators: [
    moduleMetadata({
      imports: [ParametersModal]
    })
  ],

  tags: ['autodocs'],

  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
A reusable and customizable modal container.

The modal provides three content projection areas:
- Header
- Body
- Footer

Developers can insert any Angular components or HTML content
without modifying the original modal implementation.
        `
      }
    }
  },

  argTypes: {
    open: {
      control: 'boolean',
      description: 'Controls modal visibility.'
    },

    customClass: {
      control: 'text',
      description: 'Custom CSS class applied to the modal host.'
    },

    closeOnBackdrop: {
      control: 'boolean',
      description: 'Allows closing by clicking outside the modal.'
    },

    closeOnEscape: {
      control: 'boolean',
      description: 'Allows closing using the Escape key.'
    },

    showCloseButton: {
      control: 'boolean',
      description: 'Shows or hides the modal close button.'
    },

    ariaLabel: {
      control: 'text',
      description: 'Accessible name for the dialog.'
    },

    openedChange: {
      action: 'openedChange',
      description: 'Emits false when a close is requested.'
    }
  }
};

export default meta;

type Story = StoryObj<ParametersModal>;

// DEFAULT MODAL
export const Default: Story = {
  args: {
    open: true,
    customClass: '',
    closeOnBackdrop: true,
    closeOnEscape: true,
    showCloseButton: true,
    ariaLabel: 'Default modal'
  },

  render: (args) => ({
    props: args,

    template: `
      <brb-parameters-modal
        [open]="open"
        [customClass]="customClass"
        [closeOnBackdrop]="closeOnBackdrop"
        [closeOnEscape]="closeOnEscape"
        [showCloseButton]="showCloseButton"
        [ariaLabel]="ariaLabel"
        (openedChange)="openedChange($event)"
      >

        <div brb-modal-header>
          <div>
            <h2>Modal Header</h2>
            <p>Header description goes here.</p>
          </div>
        </div>

        <div brb-modal-body>
          <h3>Modal Body</h3>
          <p>
            Developers can add any content inside this section.
          </p>
        </div>

        <div brb-modal-footer>
          <button type="button">Cancel</button>
          <button type="button">Continue</button>
        </div>

      </brb-parameters-modal>
    `
  })
};

// CUSTOM STYLING
export const CustomStyling: Story = {
  args: {
    ...Default.args,
    customClass: 'custom-parameters-modal',
    ariaLabel: 'Custom styled modal'
  },

  render: (args) => ({
    props: {
      ...args,
      background: '#f8f5ff'
    },

    template: `
      <brb-parameters-modal
        [open]="open"
        [customClass]="customClass"
        [closeOnBackdrop]="closeOnBackdrop"
        [closeOnEscape]="closeOnEscape"
        [showCloseButton]="showCloseButton"
        [ariaLabel]="ariaLabel"
        [style.--parameters-modal-background]="background"
        [style.--parameters-modal-radius]="'20px'"
        [style.--parameters-modal-width]="'750px'"
        (openedChange)="openedChange($event)"
      >

        <div brb-modal-header>
          <h2>Custom Styled Modal</h2>
        </div>

        <div brb-modal-body>
          <p>
            This modal demonstrates CSS variable customization.
          </p>
        </div>

        <div brb-modal-footer>
          <button type="button">Cancel</button>
          <button type="button">Save</button>
        </div>

      </brb-parameters-modal>
    `
  })
};

// SCROLLABLE BODY
export const ScrollableBody: Story = {
  args: {
    ...Default.args,
    ariaLabel: 'Scrollable modal'
  },

  render: (args) => ({
    props: args,

    template: `
      <brb-parameters-modal
        [open]="open"
        [customClass]="customClass"
        [closeOnBackdrop]="closeOnBackdrop"
        [closeOnEscape]="closeOnEscape"
        [showCloseButton]="showCloseButton"
        [ariaLabel]="ariaLabel"
        [style.--parameters-modal-max-height]="'450px'"
        (openedChange)="openedChange($event)"
      >

        <div brb-modal-header>
          <h2>Scrollable Modal</h2>
        </div>

        <div brb-modal-body>
          @for (item of [1,2,3,4,5,6,7,8,9,10,11,12]; track item) {
            <p>
              Section {{ item }} - This is example content
              used to demonstrate modal body scrolling.
            </p>
          }
        </div>

        <div brb-modal-footer>
          <button type="button">Cancel</button>
          <button type="button">Continue</button>
        </div>

      </brb-parameters-modal>
    `
  })
};

// WITHOUT CLOSE BUTTON
export const WithoutCloseButton: Story = {
  args: {
    ...Default.args,
    showCloseButton: false,
    ariaLabel: 'Modal without close button'
  }
};

// BACKDROP CLOSING DISABLED
export const WithoutBackdropClose: Story = {
  args: {
    ...Default.args,
    closeOnBackdrop: false,
    ariaLabel: 'Modal with backdrop closing disabled'
  }
};
