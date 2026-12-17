import { JsonPipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { Button } from '../button/button';
import { Discrete, DiscreteValue } from './discrete';

const discreteTypeOptions = [
  { label: 'Single Bit', value: 'Single Bit' },
  { label: 'Multi Bit', value: 'Multi Bit' },
  { label: 'Coded', value: 'Coded' }
];

const meta: Meta<Discrete> = {
  title: 'Components/Discrete',
  component: Discrete,
  decorators: [
    moduleMetadata({
      imports: [Discrete, ReactiveFormsModule, JsonPipe, Button]
    })
  ],
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
A reusable Discrete parameter configuration component built with Balina UI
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
    discreteType: { control: 'text' },
    inverted: { control: 'boolean' },
    latch: { control: 'boolean' },
    oneValue: { control: 'text' },
    zeroValue: { control: 'text' },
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

type Story = StoryObj<Discrete>;

export const Default: Story = {
  args: {
    title: '',
    discreteType: 'Single Bit',
    inverted: false,
    latch: false,
    oneValue: '',
    zeroValue: '',
    discreteTypeOptions,
    discreteTypeLabel: 'Discrete type',
    invertedLabel: 'Inverted (Inv)',
    latchLabel: 'Latch',
    oneValueLabel: 'One Value (OneVal)',
    zeroValueLabel: 'Zero Value (ZeroVal)',
    yesLabel: 'Yes',
    noLabel: 'No',
    oneValuePlaceholder: 'e.g. Active',
    zeroValuePlaceholder: 'e.g. Inactive',
    disabled: false,
    readonly: false,
    required: false,
    discreteTypeRequiredMessage: 'Discrete type is required.',
    oneValueRequiredMessage: 'One Value is required.',
    zeroValueRequiredMessage: 'Zero Value is required.'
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
        <brb-discrete
          #discreteRef
          [discreteType]="discreteType"
          [inverted]="inverted"
          [latch]="latch"
          [oneValue]="oneValue"
          [zeroValue]="zeroValue"
          [discreteTypeOptions]="discreteTypeOptions"
          [discreteTypeLabel]="discreteTypeLabel"
          [invertedLabel]="invertedLabel"
          [latchLabel]="latchLabel"
          [oneValueLabel]="oneValueLabel"
          [zeroValueLabel]="zeroValueLabel"
          [yesLabel]="yesLabel"
          [noLabel]="noLabel"
          [oneValuePlaceholder]="oneValuePlaceholder"
          [zeroValuePlaceholder]="zeroValuePlaceholder"
          [required]="required"
          [discreteTypeRequiredMessage]="discreteTypeRequiredMessage"
          [oneValueRequiredMessage]="oneValueRequiredMessage"
          [zeroValueRequiredMessage]="zeroValueRequiredMessage"
          (valueChange)="valueChange($event)"
          (validationChange)="validationChange($event)"
        ></brb-discrete>

        <div style="display: flex; gap: 10px;">
          <brb-button label="Validate" (clicked)="discreteRef.validate()"></brb-button>
          <brb-button label="Reset" (clicked)="discreteRef.reset()"></brb-button>
        </div>
      </div>
    `
  })
};

export const Readonly: Story = {
  args: {
    ...Default.args,
    oneValue: 'Active',
    zeroValue: 'Inactive',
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
      discrete: new FormControl<DiscreteValue>({
        discreteType: 'Single Bit',
        inverted: false,
        latch: false,
        oneValue: 'Active',
        zeroValue: 'Inactive'
      })
    });

    return {
      props: { ...args, form },
      template: `
        <form [formGroup]="form" style="display: flex; flex-direction: column; gap: 12px;">
          <brb-discrete
            #discreteForm
            formControlName="discrete"
            [discreteTypeOptions]="discreteTypeOptions"
            [discreteTypeLabel]="discreteTypeLabel"
            [invertedLabel]="invertedLabel"
            [latchLabel]="latchLabel"
            [oneValueLabel]="oneValueLabel"
            [zeroValueLabel]="zeroValueLabel"
            [yesLabel]="yesLabel"
            [noLabel]="noLabel"
            [oneValuePlaceholder]="oneValuePlaceholder"
            [zeroValuePlaceholder]="zeroValuePlaceholder"
            [required]="required"
            [discreteTypeRequiredMessage]="discreteTypeRequiredMessage"
            [oneValueRequiredMessage]="oneValueRequiredMessage"
            [zeroValueRequiredMessage]="zeroValueRequiredMessage"
          ></brb-discrete>

          <div style="display: flex; gap: 10px;">
            <brb-button label="Validate" (clicked)="discreteForm.validate()"></brb-button>
            <brb-button label="Reset" (clicked)="discreteForm.reset()"></brb-button>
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
