import { JsonPipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { Button } from '../button/button';
import { Dits, DitsValue } from './dits';

const ditsTypeOptions = [
  { label: 'BNR', value: 'BNR' },
  { label: 'BCD', value: 'BCD' },
  { label: 'ISO5', value: 'ISO5' },
  { label: 'Discrete', value: 'Discrete' }
];

const meta: Meta<Dits> = {
  title: 'Components/DITS',
  component: Dits,
  decorators: [
    moduleMetadata({
      imports: [Dits, ReactiveFormsModule, JsonPipe, Button]
    })
  ],
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
A reusable DITS parameter configuration component built with Balina UI
(\`brb-field-container\`, \`brb-dropdown\`, \`brb-toggle\`, and \`brb-text-box\`).

Supports optional validation, required fields, customizable error messages,
\`disabled\` and \`readonly\` states, public \`validate()\` / \`reset()\` methods,
and Angular Reactive Forms (\`ControlValueAccessor\` + \`NG_VALIDATORS\`).
        `
      }
    }
  },
  argTypes: {
    title: { control: 'text' },
    ditsType: { control: 'text' },
    sign: { control: 'boolean' },
    resolution: { control: 'text' },
    length: { control: 'text' },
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

type Story = StoryObj<Dits>;

export const Default: Story = {
  args: {
    title: '',
    ditsType: 'BNR',
    sign: true,
    resolution: '',
    length: '',
    ditsTypeOptions,
    ditsTypeLabel: 'DITS type',
    signLabel: 'Sign',
    resolutionLabel: 'Resolution',
    lengthLabel: 'Length',
    yesLabel: 'Yes',
    noLabel: 'No',
    resolutionPlaceholder: 'e.g. 0.05',
    lengthPlaceholder: 'e.g. 14',
    disabled: false,
    readonly: false,
    required: false,
    ditsTypeRequiredMessage: 'DITS type is required.',
    resolutionRequiredMessage: 'Resolution is required.',
    lengthRequiredMessage: 'Length is required.'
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
        <brb-dits
          #ditsRef
          [ditsType]="ditsType"
          [sign]="sign"
          [resolution]="resolution"
          [length]="length"
          [ditsTypeOptions]="ditsTypeOptions"
          [ditsTypeLabel]="ditsTypeLabel"
          [signLabel]="signLabel"
          [resolutionLabel]="resolutionLabel"
          [lengthLabel]="lengthLabel"
          [yesLabel]="yesLabel"
          [noLabel]="noLabel"
          [resolutionPlaceholder]="resolutionPlaceholder"
          [lengthPlaceholder]="lengthPlaceholder"
          [required]="required"
          [ditsTypeRequiredMessage]="ditsTypeRequiredMessage"
          [resolutionRequiredMessage]="resolutionRequiredMessage"
          [lengthRequiredMessage]="lengthRequiredMessage"
          (valueChange)="valueChange($event)"
          (validationChange)="validationChange($event)"
        ></brb-dits>

        <div style="display: flex; gap: 10px;">
          <brb-button label="Validate" (clicked)="ditsRef.validate()"></brb-button>
          <brb-button label="Reset" (clicked)="ditsRef.reset()"></brb-button>
        </div>
      </div>
    `
  })
};

export const Readonly: Story = {
  args: {
    ...Default.args,
    resolution: '0.05',
    length: '14',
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
      dits: new FormControl<DitsValue>({
        ditsType: 'BNR',
        sign: true,
        resolution: '0.05',
        length: '14'
      })
    });

    return {
      props: { ...args, form },
      template: `
        <form [formGroup]="form" style="display: flex; flex-direction: column; gap: 12px;">
          <brb-dits
            #ditsForm
            formControlName="dits"
            [ditsTypeOptions]="ditsTypeOptions"
            [ditsTypeLabel]="ditsTypeLabel"
            [signLabel]="signLabel"
            [resolutionLabel]="resolutionLabel"
            [lengthLabel]="lengthLabel"
            [yesLabel]="yesLabel"
            [noLabel]="noLabel"
            [resolutionPlaceholder]="resolutionPlaceholder"
            [lengthPlaceholder]="lengthPlaceholder"
            [required]="required"
            [ditsTypeRequiredMessage]="ditsTypeRequiredMessage"
            [resolutionRequiredMessage]="resolutionRequiredMessage"
            [lengthRequiredMessage]="lengthRequiredMessage"
          ></brb-dits>

          <div style="display: flex; gap: 10px;">
            <brb-button label="Validate" (clicked)="ditsForm.validate()"></brb-button>
            <brb-button label="Reset" (clicked)="ditsForm.reset()"></brb-button>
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
