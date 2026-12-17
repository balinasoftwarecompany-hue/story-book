import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { Interpreted } from './interpreted';

const meta: Meta<Interpreted> = {
  title: 'Components/Interpreted',
  component: Interpreted,
  decorators: [
    moduleMetadata({
      imports: [Interpreted]
    })
  ],
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
A reusable interpreted summary card component built on \`brb-field-container\`.

Supports both default and highlighted **matched** states (with optional badge),
dynamic key-value detail rows, optional click/keyboard interactivity,
custom classes, CSS custom properties, and content projection.
        `
      }
    }
  },
  argTypes: {
    code: { control: 'text', description: 'Primary bold identifier (e.g. C1).' },
    subtitle: { control: 'text', description: 'Secondary title text.' },
    items: { control: 'object', description: 'List of label/value detail rows.' },
    matched: {
      control: 'boolean',
      description: 'Highlights the card in matched state and shows the badge.'
    },
    matchBadgeLabel: {
      control: 'text',
      description: 'Text displayed inside the matched pill badge.'
    },
    clickable: {
      control: 'boolean',
      description: 'Makes the card interactive via click and keyboard.'
    },
    disabled: { control: 'boolean' },
    customClass: { control: 'text' },
    ariaLabel: { control: 'text' },
    matchedChange: { action: 'matchedChange' },
    selected: { action: 'selected' }
  }
};

export default meta;

type Story = StoryObj<Interpreted>;

// DEFAULT (Image 1)
export const Default: Story = {
  args: {
    code: 'C1',
    subtitle: 'One location',
    items: [
      { label: 'Sample sequence', value: '1' },
      { label: 'Location order', value: '1' },
      { label: 'Superframe cycle', value: 'N' },
      { label: 'Overlap', value: 'no' },
      { label: 'Mask', value: 'not required' }
    ],
    matched: false,
    matchBadgeLabel: 'MATCH',
    clickable: false,
    disabled: false,
    customClass: '',
    ariaLabel: 'Interpreted configuration C1'
  }
};

// MATCHED (Image 2)
export const Matched: Story = {
  args: {
    code: 'C1',
    subtitle: 'One location',
    items: [
      { label: 'Sample sequence', value: '1' },
      { label: 'Location order', value: '1' },
      { label: 'Overlap', value: 'no' },
      { label: 'Mask', value: 'not required' }
    ],
    matched: true,
    matchBadgeLabel: 'MATCH',
    clickable: false,
    disabled: false,
    customClass: '',
    ariaLabel: 'Matched interpreted configuration C1'
  }
};

// CLICKABLE / INTERACTIVE
export const Clickable: Story = {
  args: {
    ...Default.args,
    clickable: true
  }
};

// DISABLED
export const Disabled: Story = {
  args: {
    ...Matched.args,
    disabled: true
  }
};
