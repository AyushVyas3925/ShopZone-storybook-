import Select from './Select';

export default {
  title: 'Components/Select',
  component: Select,
  argTypes: {
    onChange: { action: 'changed' },
  },
};

const Template = (args) => <Select {...args} />;

export const Default = Template.bind({});
Default.args = {
  value: 'option1',
  options: [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ],
};

export const WithNumbers = Template.bind({});
WithNumbers.args = {
  value: 1,
  options: [
    { value: 1, label: 'One' },
    { value: 2, label: 'Two' },
    { value: 3, label: 'Three' },
  ],
};
