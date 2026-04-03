import Input from './Input';

export default {
  title: 'Components/Input',
  component: Input,
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['text', 'password', 'email', 'number'],
    },
    placeholder: { control: 'text' },
    value: { control: 'text' },
    onChange: { action: 'changed' },
  },
};

const Template = (args) => <Input {...args} />;

export const Default = Template.bind({});
Default.args = {
  type: 'text',
  placeholder: 'Enter text here...',
};

export const Password = Template.bind({});
Password.args = {
  type: 'password',
  placeholder: 'Enter password...',
};

export const WithValue = Template.bind({});
WithValue.args = {
  type: 'text',
  value: 'Sample value',
};
