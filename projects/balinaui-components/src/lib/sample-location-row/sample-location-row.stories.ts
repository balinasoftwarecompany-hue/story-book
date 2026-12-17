import { JsonPipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { Button } from '../button/button';
import { FieldContainer } from '../field-container/field-container';
import {
  SampleLocationRow,
  SampleLocationValue
} from './sample-location-row';

const subframeOptions = [
  { label: '1', value: '1' },
  { label: '2', value: '2' },
  { label: '3', value: '3' },
  { label: '4', value: '4' },
  { label: 'All', value: 'All' }
];

const bitOptions = Array.from({ length: 12 }, (_, i) => ({
  label: String(i + 1),
  value: String(i + 1)
}));

const meta: Meta<SampleLocationRow> = {
  title: 'Components/Sample Location Row',
  component: SampleLocationRow,
  decorators: [
    moduleMetadata({
      imports: [
        SampleLocationRow,
        FieldContainer,
        ReactiveFormsModule,
        JsonPipe,
        Button
      ]
    })
  ],
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
A reusable sample frame-location row built with Balina UI components
(\`brb-field-container\`, \`brb-text-box\`, and \`brb-dropdown\`).

Supports optional validation, required fields, customizable error messages,
\`disabled\` and \`readonly\` states, public \`validate()\` / \`reset()\` methods,
and Angular Reactive Forms (\`ControlValueAccessor\` + \`NG_VALIDATORS\`).
        `
      }
    }
  },
  argTypes: {
    title: { control: 'text' },
    showContainer: {
      control: 'boolean',
      description:
        'Wraps the row in brb-field-container when true; set false to embed inside a custom container.'
    },
    sample: { control: 'text' },
    location: { control: 'text' },
    word: { control: 'text' },
    subframe: { control: 'text' },
    startBit: { control: 'text' },
    endBit: { control: 'text' },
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

type Story = StoryObj<SampleLocationRow>;

export const Default: Story = {
  args: {
    title: 'Aged 1',
    showContainer: true,
    sample: '1',
    location: 'LSD',
    word: '',
    subframe: '',
    startBit: '',
    endBit: '',
    subframeOptions,
    startBitOptions: bitOptions,
    endBitOptions: bitOptions,
    sampleLabel: 'Sample',
    locationLabel: 'Location',
    wordLabel: 'Word',
    subframeLabel: 'Subframe',
    startBitLabel: 'Start Bit',
    endBitLabel: 'End Bit',
    wordPlaceholder: 'e.g. 12',
    subframePlaceholder: 'Subframe',
    startBitPlaceholder: 'Start Bit',
    endBitPlaceholder: 'End Bit',
    sampleReadonly: true,
    locationReadonly: true,
    disabled: false,
    readonly: false,
    required: false,
    wordRequiredMessage: 'Word is required.',
    subframeRequiredMessage: 'Subframe is required.',
    startBitRequiredMessage: 'Start bit is required.',
    endBitRequiredMessage: 'End bit is required.'
  }
};

export const WithoutTitle: Story = {
  args: {
    ...Default.args,
    title: '',
    ariaLabel: 'Sample location row'
  }
};

export const WithoutContainer: Story = {
  args: {
    ...Default.args,
    showContainer: false,
    title: '',
    subframePlaceholder: 'Select subframe',
    startBitPlaceholder: 'Select start bit',
    endBitPlaceholder: 'Select end bit'
  }
};

export const MultipleRowsInContainer: Story = {
  args: {
    ...WithoutContainer.args
  },
  render: (args) => ({
    props: args,
    template: `
      <brb-field-container title="Aged 1">
        <div style="display: flex; flex-direction: column; gap: 16px; width: 100%;">
          <brb-sample-location-row
            [showContainer]="false"
            sample="1"
            location="LSD"
            [subframeOptions]="subframeOptions"
            [startBitOptions]="startBitOptions"
            [endBitOptions]="endBitOptions"
            [sampleLabel]="sampleLabel"
            [locationLabel]="locationLabel"
            [wordLabel]="wordLabel"
            [subframeLabel]="subframeLabel"
            [startBitLabel]="startBitLabel"
            [endBitLabel]="endBitLabel"
            [wordPlaceholder]="wordPlaceholder"
            [subframePlaceholder]="subframePlaceholder"
            [startBitPlaceholder]="startBitPlaceholder"
            [endBitPlaceholder]="endBitPlaceholder"
          ></brb-sample-location-row>

          <brb-sample-location-row
            [showContainer]="false"
            sample="2"
            location="MSD"
            [subframeOptions]="subframeOptions"
            [startBitOptions]="startBitOptions"
            [endBitOptions]="endBitOptions"
            [sampleLabel]="sampleLabel"
            [locationLabel]="locationLabel"
            [wordLabel]="wordLabel"
            [subframeLabel]="subframeLabel"
            [startBitLabel]="startBitLabel"
            [endBitLabel]="endBitLabel"
            [wordPlaceholder]="wordPlaceholder"
            [subframePlaceholder]="subframePlaceholder"
            [startBitPlaceholder]="startBitPlaceholder"
            [endBitPlaceholder]="endBitPlaceholder"
          ></brb-sample-location-row>
        </div>
      </brb-field-container>
    `
  })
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
        <brb-sample-location-row
          #rowRef
          [title]="title"
          [sample]="sample"
          [location]="location"
          [word]="word"
          [subframe]="subframe"
          [startBit]="startBit"
          [endBit]="endBit"
          [subframeOptions]="subframeOptions"
          [startBitOptions]="startBitOptions"
          [endBitOptions]="endBitOptions"
          [sampleLabel]="sampleLabel"
          [locationLabel]="locationLabel"
          [wordLabel]="wordLabel"
          [subframeLabel]="subframeLabel"
          [startBitLabel]="startBitLabel"
          [endBitLabel]="endBitLabel"
          [wordPlaceholder]="wordPlaceholder"
          [subframePlaceholder]="subframePlaceholder"
          [startBitPlaceholder]="startBitPlaceholder"
          [endBitPlaceholder]="endBitPlaceholder"
          [required]="required"
          [wordRequiredMessage]="wordRequiredMessage"
          [subframeRequiredMessage]="subframeRequiredMessage"
          [startBitRequiredMessage]="startBitRequiredMessage"
          [endBitRequiredMessage]="endBitRequiredMessage"
          (valueChange)="valueChange($event)"
          (validationChange)="validationChange($event)"
        ></brb-sample-location-row>

        <div style="display: flex; gap: 10px;">
          <brb-button label="Validate" (clicked)="rowRef.validate()"></brb-button>
          <brb-button label="Reset" (clicked)="rowRef.reset()"></brb-button>
        </div>
      </div>
    `
  })
};

export const Readonly: Story = {
  args: {
    ...Default.args,
    word: '12',
    subframe: '1',
    startBit: '1',
    endBit: '12',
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
      row: new FormControl<SampleLocationValue>({
        sample: '1',
        location: 'LSD',
        word: '12',
        subframe: '1',
        startBit: '1',
        endBit: '12'
      })
    });

    return {
      props: { ...args, form },
      template: `
        <form [formGroup]="form" style="display: flex; flex-direction: column; gap: 12px;">
          <brb-sample-location-row
            #rowForm
            formControlName="row"
            [title]="title"
            [subframeOptions]="subframeOptions"
            [startBitOptions]="startBitOptions"
            [endBitOptions]="endBitOptions"
            [sampleLabel]="sampleLabel"
            [locationLabel]="locationLabel"
            [wordLabel]="wordLabel"
            [subframeLabel]="subframeLabel"
            [startBitLabel]="startBitLabel"
            [endBitLabel]="endBitLabel"
            [wordPlaceholder]="wordPlaceholder"
            [subframePlaceholder]="subframePlaceholder"
            [startBitPlaceholder]="startBitPlaceholder"
            [endBitPlaceholder]="endBitPlaceholder"
            [required]="required"
            [wordRequiredMessage]="wordRequiredMessage"
            [subframeRequiredMessage]="subframeRequiredMessage"
            [startBitRequiredMessage]="startBitRequiredMessage"
            [endBitRequiredMessage]="endBitRequiredMessage"
          ></brb-sample-location-row>

          <div style="display: flex; gap: 10px;">
            <brb-button label="Validate" (clicked)="rowForm.validate()"></brb-button>
            <brb-button label="Reset" (clicked)="rowForm.reset()"></brb-button>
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
