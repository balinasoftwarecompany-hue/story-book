import { JsonPipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { Button } from '../button/button';
import {
  ParameterSanityLimits,
  ParameterSanityLimitsValue
} from './parameter-sanity-limits';

const subTypeOptions = [
  { label: 'Aged', value: 'Aged' },
  { label: 'Superframe', value: 'Superframe' },
  { label: 'Standard', value: 'Standard' }
];

const bufferOptions = Array.from({ length: 12 }, (_, i) => ({
  label: String(i + 1),
  value: String(i + 1)
}));

const meta: Meta<ParameterSanityLimits> = {
  title: 'Components/Parameter Sanity Limits',
  component: ParameterSanityLimits,
  decorators: [
    moduleMetadata({
      imports: [ParameterSanityLimits, ReactiveFormsModule, JsonPipe, Button]
    })
  ],
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
A reusable parameter sub-type, buffer, and sanity-limits card built with Balina UI
(\`brb-field-container\`, \`brb-dropdown\`, and \`brb-text-box\`).

Provides a 2-column layout for **Sub Type**, **Sanity Floor**, **Buffer**, and **Sanity Ceiling**,
with full developer customization, optional validation, required fields, customizable errors,
\`disabled\` / \`readonly\` states, optional container wrapper, public \`validate()\` / \`reset()\`,
Angular Reactive Forms (\`ControlValueAccessor\` + \`NG_VALIDATORS\`), and \`<ng-content>\`.
        `
      }
    }
  },
  argTypes: {
    title: { control: 'text' },
    showContainer: { control: 'boolean' },
    subType: { control: 'text' },
    sanityFloor: { control: 'text' },
    buffer: { control: 'text' },
    sanityCeiling: { control: 'text' },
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

type Story = StoryObj<ParameterSanityLimits>;

export const Default: Story = {
  args: {
    title: '',
    showContainer: true,
    subType: '',
    sanityFloor: '',
    buffer: '',
    sanityCeiling: '',
    subTypeOptions,
    bufferOptions,
    subTypeLabel: 'Sub Type',
    sanityFloorLabel: 'Sanity Floor',
    bufferLabel: 'Buffer',
    sanityCeilingLabel: 'Sanity Ceiling',
    subTypePlaceholder: 'Sub Type',
    sanityFloorPlaceholder: 'Lowest valid value',
    bufferPlaceholder: 'Buffer',
    sanityCeilingPlaceholder: 'Highest valid value',
    disabled: false,
    readonly: false,
    required: false,
    subTypeRequiredMessage: 'Sub Type is required.',
    sanityFloorRequiredMessage: 'Sanity Floor is required.',
    bufferRequiredMessage: 'Buffer is required.',
    sanityCeilingRequiredMessage: 'Sanity Ceiling is required.'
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
        <brb-parameter-sanity-limits
          #sanityRef
          [subType]="subType"
          [sanityFloor]="sanityFloor"
          [buffer]="buffer"
          [sanityCeiling]="sanityCeiling"
          [subTypeOptions]="subTypeOptions"
          [bufferOptions]="bufferOptions"
          [subTypeLabel]="subTypeLabel"
          [sanityFloorLabel]="sanityFloorLabel"
          [bufferLabel]="bufferLabel"
          [sanityCeilingLabel]="sanityCeilingLabel"
          [subTypePlaceholder]="subTypePlaceholder"
          [sanityFloorPlaceholder]="sanityFloorPlaceholder"
          [bufferPlaceholder]="bufferPlaceholder"
          [sanityCeilingPlaceholder]="sanityCeilingPlaceholder"
          [required]="required"
          [subTypeRequiredMessage]="subTypeRequiredMessage"
          [sanityFloorRequiredMessage]="sanityFloorRequiredMessage"
          [bufferRequiredMessage]="bufferRequiredMessage"
          [sanityCeilingRequiredMessage]="sanityCeilingRequiredMessage"
          (valueChange)="valueChange($event)"
          (validationChange)="validationChange($event)"
        ></brb-parameter-sanity-limits>

        <div style="display: flex; gap: 10px;">
          <brb-button label="Validate" (clicked)="sanityRef.validate()"></brb-button>
          <brb-button label="Reset" (clicked)="sanityRef.reset()"></brb-button>
        </div>
      </div>
    `
  })
};

export const Readonly: Story = {
  args: {
    ...Default.args,
    subType: 'Standard',
    sanityFloor: '0',
    buffer: '1',
    sanityCeiling: '360',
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
      sanity: new FormControl<ParameterSanityLimitsValue>({
        subType: 'Standard',
        sanityFloor: '0',
        buffer: '1',
        sanityCeiling: '360'
      })
    });

    return {
      props: { ...args, form },
      template: `
        <form [formGroup]="form" style="display: flex; flex-direction: column; gap: 12px;">
          <brb-parameter-sanity-limits
            #sanityForm
            formControlName="sanity"
            [subTypeOptions]="subTypeOptions"
            [bufferOptions]="bufferOptions"
            [subTypeLabel]="subTypeLabel"
            [sanityFloorLabel]="sanityFloorLabel"
            [bufferLabel]="bufferLabel"
            [sanityCeilingLabel]="sanityCeilingLabel"
            [subTypePlaceholder]="subTypePlaceholder"
            [sanityFloorPlaceholder]="sanityFloorPlaceholder"
            [bufferPlaceholder]="bufferPlaceholder"
            [sanityCeilingPlaceholder]="sanityCeilingPlaceholder"
            [required]="required"
            [subTypeRequiredMessage]="subTypeRequiredMessage"
            [sanityFloorRequiredMessage]="sanityFloorRequiredMessage"
            [bufferRequiredMessage]="bufferRequiredMessage"
            [sanityCeilingRequiredMessage]="sanityCeilingRequiredMessage"
          ></brb-parameter-sanity-limits>

          <div style="display: flex; gap: 10px;">
            <brb-button label="Validate" (clicked)="sanityForm.validate()"></brb-button>
            <brb-button label="Reset" (clicked)="sanityForm.reset()"></brb-button>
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
