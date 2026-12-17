import { JsonPipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { Button } from '../button/button';
import { Analog, AnalogValue } from './analog';

const analogTypeOptions = [
  { label: 'Linear', value: 'Linear' },
  { label: 'Polynomial', value: 'Polynomial' },
  { label: 'Piecewise Linear', value: 'Piecewise Linear' },
  { label: 'Lookup Table', value: 'Lookup Table' }
];

const breakPointOptions = Array.from({ length: 10 }, (_, i) => ({
  label: String(i + 1),
  value: String(i + 1)
}));

const meta: Meta<Analog> = {
  title: 'Components/Analog',
  component: Analog,
  decorators: [
    moduleMetadata({
      imports: [Analog, ReactiveFormsModule, JsonPipe, Button]
    })
  ],
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
A reusable analog parameter configuration component built with Balina UI
(\`brb-field-container\`, \`brb-dropdown\`, and \`brb-text-box\`).

Supports optional validation, required fields, customizable error messages,
\`disabled\` and \`readonly\` states, public \`validate()\` / \`reset()\` methods,
and Angular Reactive Forms (\`ControlValueAccessor\` + \`NG_VALIDATORS\`).
        `
      }
    }
  },
  argTypes: {
    title: { control: 'text' },
    helperText: { control: 'text' },
    showHelperText: { control: 'boolean' },
    analogType: { control: 'text' },
    minCnt: { control: 'text' },
    breakPoint: { control: 'text' },
    arg1: { control: 'text' },
    maxCnt: { control: 'text' },
    arg3: { control: 'text' },
    arg2: { control: 'text' },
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

type Story = StoryObj<Analog>;

export const Default: Story = {
  args: {
    title: '',
    helperText:
      'Arg 1, Arg 2 and Arg 3 are the a, b and c values of break point 1. Filled break points: .',
    showHelperText: true,
    analogType: 'Linear',
    minCnt: '',
    breakPoint: '1',
    arg1: '',
    maxCnt: '',
    arg3: '',
    arg2: '',
    analogTypeOptions,
    breakPointOptions,
    analogTypeLabel: 'Analog type',
    minCntLabel: 'MinCnt',
    breakPointLabel: 'Break Point',
    arg1Label: 'Arg 1',
    maxCntLabel: 'MaxCnt',
    arg3Label: 'Arg 3',
    arg2Label: 'Arg 2',
    minCntPlaceholder: 'e.g. 0',
    arg1Placeholder: 'e.g. 1.0',
    maxCntPlaceholder: 'e.g. 4095',
    arg3Placeholder: 'e.g. 0',
    arg2Placeholder: 'e.g. 0',
    disabled: false,
    readonly: false,
    required: false,
    analogTypeRequiredMessage: 'Analog type is required.',
    minCntRequiredMessage: 'MinCnt is required.',
    breakPointRequiredMessage: 'Break Point is required.',
    arg1RequiredMessage: 'Arg 1 is required.',
    maxCntRequiredMessage: 'MaxCnt is required.',
    arg3RequiredMessage: 'Arg 3 is required.',
    arg2RequiredMessage: 'Arg 2 is required.'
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
        <brb-analog
          #analogRef
          [helperText]="helperText"
          [analogType]="analogType"
          [minCnt]="minCnt"
          [breakPoint]="breakPoint"
          [arg1]="arg1"
          [maxCnt]="maxCnt"
          [arg3]="arg3"
          [arg2]="arg2"
          [analogTypeOptions]="analogTypeOptions"
          [breakPointOptions]="breakPointOptions"
          [analogTypeLabel]="analogTypeLabel"
          [minCntLabel]="minCntLabel"
          [breakPointLabel]="breakPointLabel"
          [arg1Label]="arg1Label"
          [maxCntLabel]="maxCntLabel"
          [arg3Label]="arg3Label"
          [arg2Label]="arg2Label"
          [minCntPlaceholder]="minCntPlaceholder"
          [arg1Placeholder]="arg1Placeholder"
          [maxCntPlaceholder]="maxCntPlaceholder"
          [arg3Placeholder]="arg3Placeholder"
          [arg2Placeholder]="arg2Placeholder"
          [required]="required"
          [analogTypeRequiredMessage]="analogTypeRequiredMessage"
          [minCntRequiredMessage]="minCntRequiredMessage"
          [breakPointRequiredMessage]="breakPointRequiredMessage"
          [arg1RequiredMessage]="arg1RequiredMessage"
          [maxCntRequiredMessage]="maxCntRequiredMessage"
          [arg3RequiredMessage]="arg3RequiredMessage"
          [arg2RequiredMessage]="arg2RequiredMessage"
          (valueChange)="valueChange($event)"
          (validationChange)="validationChange($event)"
        ></brb-analog>

        <div style="display: flex; gap: 10px;">
          <brb-button label="Validate" (clicked)="analogRef.validate()"></brb-button>
          <brb-button label="Reset" (clicked)="analogRef.reset()"></brb-button>
        </div>
      </div>
    `
  })
};

export const Readonly: Story = {
  args: {
    ...Default.args,
    minCnt: '0',
    arg1: '1.0',
    maxCnt: '4095',
    arg3: '0',
    arg2: '0',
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
      analog: new FormControl<AnalogValue>({
        analogType: 'Linear',
        minCnt: '0',
        breakPoint: '1',
        arg1: '1.0',
        maxCnt: '4095',
        arg3: '0',
        arg2: '0'
      })
    });

    return {
      props: { ...args, form },
      template: `
        <form [formGroup]="form" style="display: flex; flex-direction: column; gap: 12px;">
          <brb-analog
            #analogForm
            formControlName="analog"
            [helperText]="helperText"
            [analogTypeOptions]="analogTypeOptions"
            [breakPointOptions]="breakPointOptions"
            [analogTypeLabel]="analogTypeLabel"
            [minCntLabel]="minCntLabel"
            [breakPointLabel]="breakPointLabel"
            [arg1Label]="arg1Label"
            [maxCntLabel]="maxCntLabel"
            [arg3Label]="arg3Label"
            [arg2Label]="arg2Label"
            [minCntPlaceholder]="minCntPlaceholder"
            [arg1Placeholder]="arg1Placeholder"
            [maxCntPlaceholder]="maxCntPlaceholder"
            [arg3Placeholder]="arg3Placeholder"
            [arg2Placeholder]="arg2Placeholder"
            [required]="required"
            [analogTypeRequiredMessage]="analogTypeRequiredMessage"
            [minCntRequiredMessage]="minCntRequiredMessage"
            [breakPointRequiredMessage]="breakPointRequiredMessage"
            [arg1RequiredMessage]="arg1RequiredMessage"
            [maxCntRequiredMessage]="maxCntRequiredMessage"
            [arg3RequiredMessage]="arg3RequiredMessage"
            [arg2RequiredMessage]="arg2RequiredMessage"
          ></brb-analog>

          <div style="display: flex; gap: 10px;">
            <brb-button label="Validate" (clicked)="analogForm.validate()"></brb-button>
            <brb-button label="Reset" (clicked)="analogForm.reset()"></brb-button>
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
