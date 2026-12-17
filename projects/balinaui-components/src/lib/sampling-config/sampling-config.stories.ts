import { JsonPipe } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { moduleMetadata } from '@storybook/angular-vite';

import { Button } from '../button/button';
import { SamplingConfig, SamplingConfigValue } from './sampling-config';

const meta: Meta<SamplingConfig> = {
  title: 'Components/Sampling Config',

  component: SamplingConfig,

  decorators: [
    moduleMetadata({
      imports: [SamplingConfig, ReactiveFormsModule, JsonPipe, Button]
    })
  ],

  tags: ['autodocs'],

  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
A reusable, developer-controlled sampling configuration component built with Balina UI
(\`brb-field-container\`, \`brb-dropdown\`, and \`brb-toggle\`).

Supports numeric selectors for **Sample Per Second** (default \`1..64\`) and
**Word Per Sample** (default \`1..3\`), conditional **overlap bits?** toggle,
optional validation, required fields, customizable error states, \`disabled\` and
\`readonly\` modes, public \`validate()\` / \`reset()\` methods, and Angular Reactive Forms
(\`ControlValueAccessor\` + \`NG_VALIDATORS\`).
        `
      }
    }
  },

  argTypes: {
    title: { control: 'text', description: 'Optional container title.' },
    samplePerSecond: {
      control: { type: 'number', min: 1, max: 64 },
      description: 'Selected Sample Per Second numeric value.'
    },
    wordPerSample: {
      control: { type: 'number', min: 1, max: 3 },
      description: 'Selected Word Per Sample numeric value.'
    },
    overlapBits: {
      control: 'boolean',
      description: 'Whether overlap bits are enabled.'
    },
    maxSamplePerSecond: {
      control: { type: 'number', min: 1 },
      description: 'Max generated number for Sample Per Second (default 64).'
    },
    maxWordPerSample: {
      control: { type: 'number', min: 1 },
      description: 'Max generated number for Word Per Sample (default 3).'
    },
    overlapEnabledWordPerSample: {
      control: { type: 'number', min: 1 },
      description: 'Word Per Sample value that unlocks overlap bits.'
    },
    samplePerSecondLabel: { control: 'text' },
    wordPerSampleLabel: { control: 'text' },
    samplePerSecondPlaceholder: { control: 'text' },
    wordPerSamplePlaceholder: { control: 'text' },
    overlapLabel: { control: 'text' },
    yesLabel: { control: 'text' },
    noLabel: { control: 'text' },
    overlapHelperText: { control: 'text' },
    showHelperText: { control: 'boolean' },
    showSamplePerSecond: {
      control: 'boolean',
      description: 'Shows or hides the Sample Per Second dropdown.'
    },
    searchableSamplePerSecond: { control: 'boolean' },
    searchableWordPerSample: { control: 'boolean' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    required: { control: 'boolean' },
    samplePerSecondRequired: { control: 'boolean' },
    wordPerSampleRequired: { control: 'boolean' },
    validationEnabled: { control: 'boolean' },
    validateOnChange: { control: 'boolean' },
    showErrors: { control: 'boolean' },
    samplePerSecondError: { control: 'text' },
    wordPerSampleError: { control: 'text' },
    overlapBitsError: { control: 'text' },
    errorMessage: { control: 'text' },
    samplePerSecondRequiredMessage: { control: 'text' },
    wordPerSampleRequiredMessage: { control: 'text' },
    invalidOptionMessage: { control: 'text' },
    customClass: { control: 'text' },
    ariaLabel: { control: 'text' },
    samplePerSecondChange: { action: 'samplePerSecondChange' },
    wordPerSampleChange: { action: 'wordPerSampleChange' },
    overlapBitsChange: { action: 'overlapBitsChange' },
    valueChange: { action: 'valueChange' },
    settingsChange: { action: 'settingsChange' },
    validationChange: { action: 'validationChange' }
  }
};

export default meta;

type Story = StoryObj<SamplingConfig>;

// DEFAULT
export const Default: Story = {
  args: {
    title: '',
    samplePerSecond: 2,
    wordPerSample: 1,
    overlapBits: false,
    maxSamplePerSecond: 64,
    maxWordPerSample: 3,
    overlapEnabledWordPerSample: 2,
    samplePerSecondLabel: 'Sample Per Second',
    wordPerSampleLabel: 'Word Per Sample',
    samplePerSecondPlaceholder: 'Select rate',
    wordPerSamplePlaceholder: 'Select words',
    overlapLabel: 'overlap bits?',
    yesLabel: 'Yes',
    noLabel: 'No',
    overlapHelperText: 'Overlap is only available when Word Per Sample is 2.',
    showHelperText: true,
    showSamplePerSecond: true,
    searchableSamplePerSecond: true,
    searchableWordPerSample: false,
    disabled: false,
    readonly: false,
    required: false,
    samplePerSecondRequired: false,
    wordPerSampleRequired: false,
    validationEnabled: true,
    validateOnChange: true,
    showErrors: true,
    samplePerSecondError: '',
    wordPerSampleError: '',
    overlapBitsError: '',
    errorMessage: '',
    samplePerSecondRequiredMessage: 'Sample Per Second is required.',
    wordPerSampleRequiredMessage: 'Word Per Sample is required.',
    invalidOptionMessage: 'Please select a valid option.',
    customClass: '',
    ariaLabel: 'Sampling configuration'
  }
};

// WITHOUT SAMPLE PER SECOND DROPDOWN
export const WithoutSamplePerSecond: Story = {
  args: {
    ...Default.args,
    showSamplePerSecond: false,
    wordPerSample: 1,
    overlapBits: false
  }
};

// OVERLAP ENABLED (Word Per Sample = 2)
export const OverlapEnabled: Story = {
  args: {
    ...Default.args,
    samplePerSecond: 16,
    wordPerSample: 2,
    overlapBits: true
  }
};

// MAX VALUES (Sample Per Second = 64, Word Per Sample = 3)
export const MaxValues: Story = {
  args: {
    ...Default.args,
    samplePerSecond: 64,
    wordPerSample: 3,
    overlapBits: false
  }
};

// REQUIRED FIELDS WITH VALIDATE() AND RESET()
export const RequiredAndValidation: Story = {
  args: {
    ...Default.args,
    samplePerSecond: null,
    wordPerSample: null,
    required: true
  },

  render: (args) => ({
    props: args,
    template: `
      <div style="display: flex; flex-direction: column; gap: 12px;">
        <brb-sampling-config
          #samplingRef
          [samplePerSecond]="samplePerSecond"
          [wordPerSample]="wordPerSample"
          [overlapBits]="overlapBits"
          [samplePerSecondLabel]="samplePerSecondLabel"
          [wordPerSampleLabel]="wordPerSampleLabel"
          [samplePerSecondPlaceholder]="samplePerSecondPlaceholder"
          [wordPerSamplePlaceholder]="wordPerSamplePlaceholder"
          [overlapLabel]="overlapLabel"
          [yesLabel]="yesLabel"
          [noLabel]="noLabel"
          [overlapHelperText]="overlapHelperText"
          [required]="required"
          [samplePerSecondRequiredMessage]="samplePerSecondRequiredMessage"
          [wordPerSampleRequiredMessage]="wordPerSampleRequiredMessage"
          (valueChange)="valueChange($event)"
          (validationChange)="validationChange($event)"
        ></brb-sampling-config>

        <div style="display: flex; gap: 10px;">
          <brb-button
            label="Validate"
            (clicked)="samplingRef.validate()"
          ></brb-button>
          <brb-button
            label="Reset"
            (clicked)="samplingRef.reset()"
          ></brb-button>
        </div>
      </div>
    `
  })
};

// DEVELOPER-CONTROLLED CUSTOM ERROR STATES
export const CustomErrors: Story = {
  args: {
    ...Default.args,
    samplePerSecond: 64,
    wordPerSample: 3,
    samplePerSecondError: 'Rate exceeds hardware limit for this channel.',
    wordPerSampleError: 'Must be 1 or 2 for legacy frames.',
    errorMessage: 'Please resolve the highlighted sampling errors.'
  }
};

// READONLY STATE
export const Readonly: Story = {
  args: {
    ...Default.args,
    samplePerSecond: 32,
    wordPerSample: 2,
    overlapBits: true,
    readonly: true
  }
};

// DISABLED STATE
export const Disabled: Story = {
  args: {
    ...Default.args,
    disabled: true
  }
};

// ANGULAR REACTIVE FORMS INTEGRATION
export const ReactiveFormIntegration: Story = {
  args: {
    ...Default.args,
    required: true
  },

  render: (args) => {
    const form = new FormGroup({
      sampling: new FormControl<SamplingConfigValue>({
        samplePerSecond: 16,
        wordPerSample: 2,
        overlapBits: true
      })
    });

    return {
      props: {
        ...args,
        form
      },
      template: `
        <form [formGroup]="form" style="display: flex; flex-direction: column; gap: 14px;">
          <brb-sampling-config
            #formSampling
            formControlName="sampling"
            [samplePerSecondLabel]="samplePerSecondLabel"
            [wordPerSampleLabel]="wordPerSampleLabel"
            [samplePerSecondPlaceholder]="samplePerSecondPlaceholder"
            [wordPerSamplePlaceholder]="wordPerSamplePlaceholder"
            [overlapLabel]="overlapLabel"
            [yesLabel]="yesLabel"
            [noLabel]="noLabel"
            [overlapHelperText]="overlapHelperText"
            [required]="required"
            [samplePerSecondRequiredMessage]="samplePerSecondRequiredMessage"
            [wordPerSampleRequiredMessage]="wordPerSampleRequiredMessage"
          ></brb-sampling-config>

          <div style="display: flex; gap: 10px; flex-wrap: wrap;">
            <brb-button
              label="Validate"
              (clicked)="formSampling.validate()"
            ></brb-button>
            <brb-button
              label="Reset Form"
              (clicked)="formSampling.reset({ samplePerSecond: 2, wordPerSample: 1, overlapBits: false })"
            ></brb-button>
            <brb-button
              label="Clear Values"
              (clicked)="formSampling.reset()"
            ></brb-button>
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

// CUSTOM STYLING
export const CustomStyling: Story = {
  args: {
    ...Default.args,
    title: 'Sampling Configuration',
    samplePerSecond: 32,
    wordPerSample: 2,
    overlapBits: true,
    customClass: 'custom-sampling-config'
  },

  render: (args) => ({
    props: args,
    template: `
      <brb-sampling-config
        [title]="title"
        [samplePerSecond]="samplePerSecond"
        [wordPerSample]="wordPerSample"
        [overlapBits]="overlapBits"
        [maxSamplePerSecond]="maxSamplePerSecond"
        [maxWordPerSample]="maxWordPerSample"
        [samplePerSecondLabel]="samplePerSecondLabel"
        [wordPerSampleLabel]="wordPerSampleLabel"
        [overlapLabel]="overlapLabel"
        [yesLabel]="yesLabel"
        [noLabel]="noLabel"
        [overlapHelperText]="overlapHelperText"
        [customClass]="customClass"
        style="
          --sampling-config-background: #f5f3ff;
          --sampling-config-border: 1px solid #c4b5fd;
          --sampling-config-radius: 16px;
          --sampling-config-dropdown-width: 190px;
        "
        (samplePerSecondChange)="samplePerSecondChange($event)"
        (wordPerSampleChange)="wordPerSampleChange($event)"
        (overlapBitsChange)="overlapBitsChange($event)"
        (valueChange)="valueChange($event)"
        (validationChange)="validationChange($event)"
      ></brb-sampling-config>
    `
  })
};
