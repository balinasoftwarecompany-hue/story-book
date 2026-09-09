import { Meta, StoryObj } from '@storybook/angular-vite';
import { Footer } from './footer';

const meta: Meta<Footer> = {
  title: 'Components/Footer',
  component: Footer,

  tags: ['autodocs'],

  parameters: {
    docs: {
      description: {
        component:
          'A responsive footer component with brand, copyright, last updated information, optional icon, dividers, and custom styling.'
      }
    }
  },

  argTypes: {

    brand: {
      control: 'text',
      description: 'Footer brand or application name.'
    },

    copyright: {
      control: 'text',
      description: 'Copyright or footer message.'
    },

    lastUpdated: {
      control: 'text',
      description: 'Last updated date displayed on the right.'
    },

    icon: {
      control: 'text',
      description: 'Icon displayed beside the brand.'
    },

    showIcon: {
      control: 'boolean',
      description: 'Shows or hides the footer icon.'
    },

    showDividers: {
      control: 'boolean',
      description: 'Shows or hides the section dividers.'
    },

    customClass: {
      control: 'text',
      description: 'Custom CSS class applied to the footer host.'
    }
  },

  args: {
    brand: 'Flight Data Monitoring System',
    copyright: 'All Rights Are Reserved',
    lastUpdated: 'June 14, 2026'
  }
};

export default meta;

type Story = StoryObj<Footer>;


// Default

export const Default: Story = {
  args: {
    icon: 'assets/airplane-logo.png',
    showIcon: true,
    showDividers: true
  }
};


// Without Icon

export const WithoutIcon: Story = {
  args: {
    showIcon: false,
    showDividers: true
  }
};


// Without Dividers

export const WithoutDividers: Story = {
  args: {
    icon: '✈',
    showIcon: true,
    showDividers: false
  }
};


// Custom Content

export const CustomContent: Story = {
  args: {
    brand: 'My Application',
    copyright: '© 2026 My Application',
    lastUpdated: 'August 17, 2026',
    icon: '✈',
    showIcon: true,
    showDividers: true
  }
};


// Custom CSS

export const CustomStyle: Story = {
  args: {
    icon: '✈',
    showIcon: true,
    showDividers: true,
    customClass: 'my-custom-footer'
  }
};