import type { Meta, StoryObj } from '@storybook/angular-vite';

import { FieldContainer } from './field-container';

const meta: Meta<FieldContainer> = {
  title: 'Components/Field Container',

  component: FieldContainer,

  tags: ['autodocs'],

  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
A reusable bordered content container with an optional title.

Developers can insert any HTML or Angular components
using content projection.

The title is optional. The container can also be used
without a title.
        `
      }
    }
  },

  argTypes: {
    title: {
      control: 'text',
      description: 'Optional title displayed on the container border.'
    },

    customClass: {
      control: 'text',
      description: 'Developer-defined CSS class.'
    },

    ariaLabel: {
      control: 'text',
      description: 'Accessible label when no title is provided.'
    }
  }
};

export default meta;

type Story = StoryObj<FieldContainer>;

// DEFAULT CONTAINER
export const Default: Story = {
  args: {
    title: 'Aged 1',
    customClass: '',
    ariaLabel: ''
  },

  render: (args) => ({
    props: args,

    template: `
      <brb-field-container
        [title]="title"
        [customClass]="customClass"
        [ariaLabel]="ariaLabel"
      >
        <div style="
          display: flex;
          flex: 1 1 140px;
          flex-direction: column;
          gap: 8px;
        ">
          <label>Sample</label>
          <input value="1" />
        </div>

        <div style="
          display: flex;
          flex: 1 1 140px;
          flex-direction: column;
          gap: 8px;
        ">
          <label>Location</label>
          <input value="LSD" />
        </div>

        <div style="
          display: flex;
          flex: 1 1 140px;
          flex-direction: column;
          gap: 8px;
        ">
          <label>Word</label>
          <input placeholder="e.g. 12" />
        </div>

        <div style="
          display: flex;
          flex: 1 1 140px;
          flex-direction: column;
          gap: 8px;
        ">
          <label>Subframe</label>
          <input placeholder="Select subframe" />
        </div>

        <div style="
          display: flex;
          flex: 1 1 140px;
          flex-direction: column;
          gap: 8px;
        ">
          <label>Start Bit</label>
          <input placeholder="Select start bit" />
        </div>

      </brb-field-container>
    `
  })
};

// WITHOUT TITLE
export const WithoutTitle: Story = {
  args: {
    title: '',
    customClass: '',
    ariaLabel: 'Parameter information'
  },

  render: (args) => ({
    props: args,

    template: `
      <brb-field-container
        [title]="title"
        [customClass]="customClass"
        [ariaLabel]="ariaLabel"
      >
        <p>
          Developers can use the container without a title.
        </p>
      </brb-field-container>
    `
  })
};

// CUSTOM STYLING
export const CustomStyling: Story = {
  args: {
    title: 'Custom Container',
    customClass: 'my-custom-container',
    ariaLabel: ''
  },

  render: (args) => ({
    props: args,

    template: `
      <brb-field-container
        [title]="title"
        [customClass]="customClass"
        [ariaLabel]="ariaLabel"
        style="
          --field-container-background: #f0f4ff;
          --field-container-border: 2px solid #6366f1;
          --field-container-radius: 16px;
          --field-container-padding: 24px;
          --field-container-title-color: #4338ca;
        "
      >
        <p>
          This container uses customized CSS variables.
        </p>
      </brb-field-container>
    `
  })
};

// LONG CONTENT
export const FlexibleContent: Story = {
  args: {
    title: 'Flexible Container',
    customClass: '',
    ariaLabel: ''
  },

  render: (args) => ({
    props: args,

    template: `
      <brb-field-container
        [title]="title"
        [customClass]="customClass"
        [ariaLabel]="ariaLabel"
      >
        <div style="
          flex: 1 1 200px;
          min-width: 0;
          overflow-wrap: anywhere;
        ">
          This is a flexible content section that can
          wrap and resize according to the available
          container space.
        </div>

        <div style="
          flex: 1 1 200px;
          min-width: 0;
        ">
          Another developer-provided content section.
        </div>
      </brb-field-container>
    `
  })
};
