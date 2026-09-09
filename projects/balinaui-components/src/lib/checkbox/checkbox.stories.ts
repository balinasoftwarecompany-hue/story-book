import { Meta, StoryObj } from '@storybook/angular-vite';
import { Checkbox } from './checkbox';

const meta: Meta<Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,

  tags: ['autodocs'],

  parameters: {
    docs: {
      description: {
        component:
          'A reusable checkbox component that supports an optional label and description.'
      }
    }
  },

  argTypes: {
    label: {
      control: 'text',
      description: 'Checkbox label.'
    },

    description: {
      control: 'text',
      description: 'Optional description displayed below the label.'
    },

    checked: {
      control: 'boolean',
      description: 'Controls whether the checkbox is checked.'
    },

    disabled: {
      control: 'boolean',
      description: 'Disables the checkbox.'
    },

    clickable: {
      control: 'boolean',
      description: 'Controls whether the checkbox can be clicked.'
    },

    customClass: {
      control: 'text',
      description: 'Custom CSS class applied to the component host.'
    },

    changed: {
      action: 'changed'
    },

    clicked: {
      action: 'clicked'
    }
  }
};

export default meta;

type Story = StoryObj<Checkbox>;


// Label only

export const Default: Story = {
  args: {
    label: 'Admin',
    description: '',
    checked: false,
    disabled: false,
    clickable: true
  }
};


// Label + Description

export const WithDescription: Story = {
  args: {
    label: 'VERTACC',
    description: 'This name will help you identify this profile.',
    checked: false,
    disabled: false,
    clickable: true
  }
};


// Checked

export const Checked: Story = {
  args: {
    label: 'Admin',
    description: 'Administrator profile',
    checked: true,
    disabled: false,
    clickable: true
  }
};


// Disabled

export const Disabled: Story = {
  args: {
    label: 'Admin',
    description: 'This option is currently unavailable.',
    checked: false,
    disabled: true,
    clickable: true
  }
};


// Custom CSS

export const CustomStyle: Story = {
  args: {
    label: 'VERTACC',
    description: 'This name will help you identify this profile.',
    checked: false,
    disabled: false,
    clickable: true,
    customClass: 'my-profile-checkbox'
  }
};