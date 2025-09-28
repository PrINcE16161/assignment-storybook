import type { Meta, StoryObj } from '@storybook/react';
import { InputField } from './InputField';

const meta = {
  title: 'Components/InputField',
  component: InputField,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['filled', 'outlined', 'ghost'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'tel', 'url'],
    },
    theme: {
      control: 'select',
      options: ['light', 'dark'],
    },
  },
} satisfies Meta<typeof InputField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Name',
    placeholder: 'Enter your name',
    helperText: 'This field is required',
  },
};

export const WithError: Story = {
  args: {
    label: 'Email',
    value: 'invalid-email',
    placeholder: 'Enter your email',
    invalid: true,
    errorMessage: 'Please enter a valid email address',
  },
};

export const Password: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
    showPasswordToggle: true,
  },
};

export const Loading: Story = {
  args: {
    label: 'Username',
    placeholder: 'Checking availability...',
    loading: true,
    value: 'johndoe',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Field',
    value: 'Cannot edit this',
    disabled: true,
  },
};

export const Filled: Story = {
  args: {
    label: 'Filled Variant',
    placeholder: 'Type something...',
    variant: 'filled',
  },
};

export const Ghost: Story = {
  args: {
    label: 'Ghost Variant',
    placeholder: 'Minimal style...',
    variant: 'ghost',
  },
};

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4">
      <InputField size="sm" label="Small" placeholder="Small input" />
      <InputField size="md" label="Medium" placeholder="Medium input" />
      <InputField size="lg" label="Large" placeholder="Large input" />
    </div>
  ),
};

export const DarkTheme: Story = {
  args: {
    label: 'Dark Theme',
    placeholder: 'Dark mode input',
    theme: 'dark',
    helperText: 'This is how it looks in dark mode',
  },
  parameters: {
    backgrounds: { default: 'dark' },
  },
};