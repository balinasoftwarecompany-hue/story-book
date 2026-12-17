import { JsonPipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { Button } from '../button/button';
import {
  FrameLocationMask,
  FrameLocationMaskValue
} from './frame-location-mask';

const meta: Meta<FrameLocationMask> = {
  title: 'Components/Frame Location Mask',
  component: FrameLocationMask,
  decorators: [
    moduleMetadata({
      imports: [FrameLocationMask, ReactiveFormsModule, JsonPipe, Button]
    })
  ],
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
A reusable frame location bit-mask panel built with Balina UI components
(\`brb-field-container\` and \`brb-text-box\`).

Features a dashed container border, optional helper text, two responsive mask inputs
(Mask LSB & Mask MSB), optional validation, required-field support, customizable error
states, \`disabled\` / \`readonly\` modes, public \`validate()\` / \`reset()\` methods,
and Angular Reactive Forms (\`ControlValueAccessor\` + \`NG_VALIDATORS\`).
        `
      }
    }
  },
  argTypes: {
    title: { control: 'text' },
    helperText: { control: 'text' },
    showHelperText: { control: 'boolean' },
    maskLsb: { control: 'text' },
    maskMsb: { control: 'text' },
    maskLsbLabel: { control: 'text' },
    maskMsbLabel: { control: 'text' },
    maskLsbPlaceholder: { control: 'text' },
    maskMsbPlaceholder: { control: 'text' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    required: { control: 'boolean' },
    showErrors: { control: 'boolean' },
    customClass: { control: 'text' },
    valueChange: { action: 'valueChange' },
    validationChange: { action: 'validationChange' }
  }
};

export default meta;

type Story = StoryObj<FrameLocationMask>;

export const Default: Story = {
  args: {
    title: 'Frame location mask',
    helperText: 'Required while overlap is on',
    showHelperText: true,
    maskLsb: '',
    maskMsb: '',
    maskLsbLabel: 'Mask LSB',
    maskMsbLabel: 'Mask MSB',
    maskLsbPlaceholder: 'Lowest masked bit',
    maskMsbPlaceholder: 'Highest masked bit',
    disabled: false,
    readonly: false,
    required: false,
    maskLsbRequiredMessage: 'Mask LSB is required.',
    maskMsbRequiredMessage: 'Mask MSB is required.'
  }
};

export const RequiredAndValidation: Story = {
  args: {
    ...Default.args,
    required: true
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <brb-frame-location-mask
          #maskRef
          [title]="title"
          [helperText]="helperText"
          [showHelperText]="showHelperText"
          [maskLsb]="maskLsb"
          [maskMsb]="maskMsb"
          [maskLsbLabel]="maskLsbLabel"
          [maskMsbLabel]="maskMsbLabel"
          [maskLsbPlaceholder]="maskLsbPlaceholder"
          [maskMsbPlaceholder]="maskMsbPlaceholder"
          [required]="required"
          [maskLsbRequiredMessage]="maskLsbRequiredMessage"
          [maskMsbRequiredMessage]="maskMsbRequiredMessage"
          (valueChange)="valueChange($event)"
          (validationChange)="validationChange($event)"
        ></brb-frame-location-mask>

        <div style="display: flex; gap: 10px;">
          <brb-button label="Validate" (clicked)="maskRef.validate()"></brb-button>
          <brb-button label="Reset" (clicked)="maskRef.reset()"></brb-button>
        </div>
      </div>
    `
  })
};

export const Readonly: Story = {
  args: {
    ...Default.args,
    maskLsb: '1',
    maskMsb: '12',
    readonly: true
  }
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    disabled: true
  }
};

export const ReactiveFormIntegration: Story = {
  args: {
    ...Default.args,
    required: true
  },
  render: (args) => {
    const form = new FormGroup({
      mask: new FormControl<FrameLocationMaskValue>({
        maskLsb: '1',
        maskMsb: '12'
      })
    });

    return {
      props: { ...args, form },
      template: `
        <form [formGroup]="form" style="display: flex; flex-direction: column; gap: 12px;">
          <brb-frame-location-mask
            #maskForm
            formControlName="mask"
            [title]="title"
            [helperText]="helperText"
            [showHelperText]="showHelperText"
            [maskLsbLabel]="maskLsbLabel"
            [maskMsbLabel]="maskMsbLabel"
            [maskLsbPlaceholder]="maskLsbPlaceholder"
            [maskMsbPlaceholder]="maskMsbPlaceholder"
            [required]="required"
            [maskLsbRequiredMessage]="maskLsbRequiredMessage"
            [maskMsbRequiredMessage]="maskMsbRequiredMessage"
          ></brb-frame-location-mask>

          <div style="display: flex; gap: 10px;">
            <brb-button label="Validate" (clicked)="maskForm.validate()"></brb-button>
            <brb-button label="Reset" (clicked)="maskForm.reset()"></brb-button>
          </div>

          <div style="font-family: monospace; font-size: 13px; color: #444;">
            <div><strong>Form Valid:</strong> {{ form.valid }}</div>
            <div><strong>Form Value:</strong> {{ form.value | json }}</div>
          </div>
        </form>
      `
    };
  }
};
