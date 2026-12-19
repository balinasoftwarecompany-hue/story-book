import { JsonPipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { Button } from '../button/button';
import {
  ParameterBasicInfo,
  ParameterBasicInfoValue
} from './parameter-basic-info';

const unitOptions = [
  'deg',
  'deg/s',
  'deg/s2',
  'rad',
  'knots',
  'kt/s',
  'mach',
  'ft',
  'ft/min',
  'ft/s',
  'm',
  'm/s',
  'km',
  'nm',
  'psi',
  'kPa',
  'bar',
  'inHg',
  'mbar',
  'hPa',
  'lbs',
  'kg',
  'lbs/hr',
  'kg/hr',
  'g',
  'G',
  '%',
  'rpm',
  'N1 %',
  'N2 %',
  'degC',
  'degF',
  'K',
  'V',
  'A',
  'W',
  'Hz',
  'ms',
  's',
  'min',
  'hr',
  'bool',
  'state',
  'discrete',
  'count',
  'none'
].map((unit) => ({ label: unit, value: unit }));

const parameterTypeOptions = [
  { label: 'Analog', value: 'Analog' },
  { label: 'DITS', value: 'DITS' },
  { label: 'Discrete', value: 'Discrete' },
  { label: 'Multi State', value: 'Multi State' }
];

const meta: Meta<ParameterBasicInfo> = {
  title: 'Components/Parameter Basic Info',
  component: ParameterBasicInfo,
  decorators: [
    moduleMetadata({
      imports: [ParameterBasicInfo, ReactiveFormsModule, JsonPipe, Button]
    })
  ],
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
A reusable basic parameter information card built with Balina UI
(\`brb-field-container\`, \`brb-text-box\`, and \`brb-dropdown\`).

Provides a 2-column layout for **Mnemonic**, **Unit**, **Description**, and **Parameter Type**,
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
    mnemonic: { control: 'text' },
    unit: { control: 'text' },
    description: { control: 'text' },
    parameterType: { control: 'text' },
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

type Story = StoryObj<ParameterBasicInfo>;

export const Default: Story = {
  args: {
    title: '',
    showContainer: true,
    mnemonic: 'hgd',
    unit: 'deg',
    description: 'sdf',
    parameterType: '',
    unitOptions,
    parameterTypeOptions,
    mnemonicLabel: 'Mnemonic',
    unitLabel: 'Unit',
    descriptionLabel: 'Description',
    parameterTypeLabel: 'Parameter Type',
    mnemonicPlaceholder: 'Enter mnemonic',
    unitPlaceholder: 'Select unit',
    descriptionPlaceholder: 'Enter description',
    parameterTypePlaceholder: 'Parameter Type',
    disabled: false,
    readonly: false,
    required: false,
    mnemonicRequiredMessage: 'Mnemonic is required.',
    unitRequiredMessage: 'Unit is required.',
    descriptionRequiredMessage: 'Description is required.',
    parameterTypeRequiredMessage: 'Parameter Type is required.'
  }
};

export const RequiredAndValidation: Story = {
  args: {
    ...Default.args,
    mnemonic: '',
    unit: '',
    description: '',
    parameterType: '',
    required: true
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <brb-parameter-basic-info
          #infoRef
          [mnemonic]="mnemonic"
          [unit]="unit"
          [description]="description"
          [parameterType]="parameterType"
          [unitOptions]="unitOptions"
          [parameterTypeOptions]="parameterTypeOptions"
          [mnemonicLabel]="mnemonicLabel"
          [unitLabel]="unitLabel"
          [descriptionLabel]="descriptionLabel"
          [parameterTypeLabel]="parameterTypeLabel"
          [mnemonicPlaceholder]="mnemonicPlaceholder"
          [unitPlaceholder]="unitPlaceholder"
          [descriptionPlaceholder]="descriptionPlaceholder"
          [parameterTypePlaceholder]="parameterTypePlaceholder"
          [required]="required"
          [mnemonicRequiredMessage]="mnemonicRequiredMessage"
          [unitRequiredMessage]="unitRequiredMessage"
          [descriptionRequiredMessage]="descriptionRequiredMessage"
          [parameterTypeRequiredMessage]="parameterTypeRequiredMessage"
          (valueChange)="valueChange($event)"
          (validationChange)="validationChange($event)"
        ></brb-parameter-basic-info>

        <div style="display: flex; gap: 10px;">
          <brb-button label="Validate" (clicked)="infoRef.validate()"></brb-button>
          <brb-button label="Reset" (clicked)="infoRef.reset()"></brb-button>
        </div>
      </div>
    `
  })
};

export const Readonly: Story = {
  args: {
    ...Default.args,
    parameterType: 'Analog',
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
      basicInfo: new FormControl<ParameterBasicInfoValue>({
        mnemonic: 'hgd',
        unit: 'deg',
        description: 'sdf',
        parameterType: 'Analog'
      })
    });

    return {
      props: { ...args, form },
      template: `
        <form [formGroup]="form" style="display: flex; flex-direction: column; gap: 12px;">
          <brb-parameter-basic-info
            #infoForm
            formControlName="basicInfo"
            [unitOptions]="unitOptions"
            [parameterTypeOptions]="parameterTypeOptions"
            [mnemonicLabel]="mnemonicLabel"
            [unitLabel]="unitLabel"
            [descriptionLabel]="descriptionLabel"
            [parameterTypeLabel]="parameterTypeLabel"
            [mnemonicPlaceholder]="mnemonicPlaceholder"
            [unitPlaceholder]="unitPlaceholder"
            [descriptionPlaceholder]="descriptionPlaceholder"
            [parameterTypePlaceholder]="parameterTypePlaceholder"
            [required]="required"
            [mnemonicRequiredMessage]="mnemonicRequiredMessage"
            [unitRequiredMessage]="unitRequiredMessage"
            [descriptionRequiredMessage]="descriptionRequiredMessage"
            [parameterTypeRequiredMessage]="parameterTypeRequiredMessage"
          ></brb-parameter-basic-info>

          <div style="display: flex; gap: 10px;">
            <brb-button label="Validate" (clicked)="infoForm.validate()"></brb-button>
            <brb-button label="Reset" (clicked)="infoForm.reset()"></brb-button>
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
