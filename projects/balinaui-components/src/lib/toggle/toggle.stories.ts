
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { Toggle } from './toggle';

const meta: Meta<Toggle> = {
  title: 'Components/Toggle',

  component: Toggle,

  decorators: [
    moduleMetadata({
      imports: [Toggle]
    })
  ],

  tags: ['autodocs'],

  parameters: {
    docs: {
      description: {
        component: `
A reusable two-option toggle component.

Developers can customize labels, selected value,
disabled state, CSS classes and CSS variables.
        `
      }
    }
  },

  argTypes: {
    value: {
      control: 'boolean',
      description: 'True selects Yes; false selects No.'
    },

    yesLabel: {
      control: 'text',
      description: 'Label for the Yes option.'
    },

    noLabel: {
      control: 'text',
      description: 'Label for the No option.'
    },

    disabled: {
      control: 'boolean',
      description: 'Disables both options.'
    },

    customClass: {
      control: 'text',
      description: 'Developer custom CSS class.'
    },

    ariaLabel: {
      control: 'text',
      description: 'Accessible group label.'
    },

    valueChange: {
      action: 'valueChange',
      description: 'Emits the newly selected boolean value.'
    }
  }
};

export default meta;

type Story = StoryObj<Toggle>;

// DEFAULT
export const Default: Story = {
  args: {
    value: false,
    yesLabel: 'Yes',
    noLabel: 'No',
    disabled: false,
    customClass: '',
    ariaLabel: 'Toggle selection'
  },

  render: (args) => ({
    props: args,

    template: `
      <brb-toggle
        [value]="value"
        [yesLabel]="yesLabel"
        [noLabel]="noLabel"
        [disabled]="disabled"
        [customClass]="customClass"
        [ariaLabel]="ariaLabel"
        (valueChange)="valueChange($event)"
      ></brb-toggle>
    `
  })
};

// YES SELECTED
export const YesSelected: Story = {
  args: {
    ...Default.args,
    value: true
  }
};

// NO SELECTED
export const NoSelected: Story = {
  args: {
    ...Default.args,
    value: false
  }
};

// DISABLED
export const Disabled: Story = {
  args: {
    ...Default.args,
    disabled: true
  }
};

// CUSTOM LABELS
export const CustomLabels: Story = {
  args: {
    ...Default.args,
    yesLabel: 'Active',
    noLabel: 'Inactive',
    value: true
  }
};

// CUSTOM STYLING
export const CustomStyling: Story = {
  args: {
    ...Default.args,
    customClass: 'custom-toggle'
  },

  render: (args) => ({
    props: args,

    template: `
      <brb-toggle
        [value]="value"
        [yesLabel]="yesLabel"
        [noLabel]="noLabel"
        [disabled]="disabled"
        [customClass]="customClass"
        [ariaLabel]="ariaLabel"
        [style.--toggle-width]="'180px'"
        [style.--toggle-height]="'50px'"
        [style.--toggle-active-background]="'#2563eb'"
        [style.--toggle-radius]="'12px'"
        [style.--toggle-font-size]="'16px'"
        (valueChange)="valueChange($event)"
      ></brb-toggle>
    `
  })
};
