import { JsonPipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { Button } from '../button/button';
import {
  FrameLocationMask,
  FrameLocationMaskRow
} from './frame-location-mask';

const bitOptions = Array.from({ length: 12 }, (_, i) => ({
  label: String(i + 1),
  value: String(i + 1)
}));

const defaultRows: FrameLocationMaskRow[] = [
  { location: 'LSD', startBit: '', endBit: '' },
  { location: 'MSD', startBit: '', endBit: '' }
];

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
(\`brb-field-container\` and \`brb-dropdown\`).

Displays configurable location rows (e.g. \`LSD\`, \`MSD\`, or any developer-supplied rows)
with **Start Bit** and **End Bit** dropdowns, customizable labels/placeholders/helper text,
optional container wrapper, validation, \`disabled\` / \`readonly\` states,
public \`validate()\` / \`reset()\` methods, Angular Reactive Forms
(\`ControlValueAccessor\` + \`NG_VALIDATORS\`), and \`<ng-content>\` projection.
        `
      }
    }
  },
  argTypes: {
    title: { control: 'text' },
    helperText: { control: 'text' },
    showHelperText: { control: 'boolean' },
    showContainer: { control: 'boolean' },
    rows: { control: 'object' },
    locationColumnLabel: { control: 'text' },
    startBitColumnLabel: { control: 'text' },
    endBitColumnLabel: { control: 'text' },
    startBitPlaceholder: { control: 'text' },
    endBitPlaceholder: { control: 'text' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    required: { control: 'boolean' },
    showErrors: { control: 'boolean' },
    customClass: { control: 'text' },
    rowsChange: { action: 'rowsChange' },
    valueChange: { action: 'valueChange' },
    validationChange: { action: 'validationChange' }
  }
};

export default meta;

type Story = StoryObj<FrameLocationMask>;

export const Default: Story = {
  args: {
    title: 'Frame location mask',
    helperText: 'Set a mask start and end bit for each location.',
    showHelperText: true,
    showContainer: true,
    rows: defaultRows,
    startBitOptions: bitOptions,
    endBitOptions: bitOptions,
    locationColumnLabel: 'Location',
    startBitColumnLabel: 'Start Bit',
    endBitColumnLabel: 'End Bit',
    startBitPlaceholder: 'Start Bit',
    endBitPlaceholder: 'End Bit',
    disabled: false,
    readonly: false,
    required: false,
    startBitRequiredMessage: 'Start bit is required.',
    endBitRequiredMessage: 'End bit is required.'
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
          [rows]="rows"
          [startBitOptions]="startBitOptions"
          [endBitOptions]="endBitOptions"
          [locationColumnLabel]="locationColumnLabel"
          [startBitColumnLabel]="startBitColumnLabel"
          [endBitColumnLabel]="endBitColumnLabel"
          [startBitPlaceholder]="startBitPlaceholder"
          [endBitPlaceholder]="endBitPlaceholder"
          [required]="required"
          [startBitRequiredMessage]="startBitRequiredMessage"
          [endBitRequiredMessage]="endBitRequiredMessage"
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
    rows: [
      { location: 'LSD', startBit: '1', endBit: '12' },
      { location: 'MSD', startBit: '1', endBit: '8' }
    ],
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
      mask: new FormControl<FrameLocationMaskRow[]>([
        { location: 'LSD', startBit: '1', endBit: '12' },
        { location: 'MSD', startBit: '1', endBit: '8' }
      ])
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
            [startBitOptions]="startBitOptions"
            [endBitOptions]="endBitOptions"
            [locationColumnLabel]="locationColumnLabel"
            [startBitColumnLabel]="startBitColumnLabel"
            [endBitColumnLabel]="endBitColumnLabel"
            [startBitPlaceholder]="startBitPlaceholder"
            [endBitPlaceholder]="endBitPlaceholder"
            [required]="required"
            [startBitRequiredMessage]="startBitRequiredMessage"
            [endBitRequiredMessage]="endBitRequiredMessage"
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
