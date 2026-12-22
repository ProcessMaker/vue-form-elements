import { shallowMount } from '@vue/test-utils'
import FormRadioButton from '../../src/components/FormRadioButtonGroup.vue';

describe('FormRadioButton', () => {
  const factory = (propsData = {}) => {
    return shallowMount(FormRadioButton, {
      props: {
        ...propsData
      },
      global: {
        mocks: { $t: (key) => key }
      }
    });
  };
  const options =  [
    {
        'value': 'foo',
        'content': 'Foo'
    },
    {
        'value': 'bar',
        'content': 'Bar'
    }
  ];
  const json = JSON.stringify(options);

  it('renders the component', async () => {
    const wrapper = factory({ options });

    expect(wrapper.html()).toContain('input');
    expect(wrapper.find('input').attributes().type).toBe('radio');
    expect(wrapper.findAll('input').length).toBe(options.length);
  });

  it('renders the component as a data source', async () => {
    const wrapper = factory({
      options: {
        dataSource: 'provideData',
        jsonData: json
      }
    });

    expect(wrapper.html()).toContain('input');
    expect(wrapper.find('input').attributes().type).toBe('radio');
    expect(wrapper.findAll('input').length).toBe(options.length);
  });

  it('should have an empty value on mount', async () => {
    const wrapper = factory({ options });
    expect(wrapper.vm.value).toBe(undefined);
  });

  it('should emit a value on mount', async () => {
    const wrapper = factory({ options });
    expect(wrapper.emitted().input).toBeTruthy();
  });

  it('should emit the value when input changes', async () => {
    const wrapper = factory({ options });
    const radioOptions = wrapper.findAll('input');
    const value = radioOptions.at(1);

    const selected = value.element.getAttribute("value");
    await value.setChecked();
    expect(wrapper.emitted().input.map((args) => args[0])).toContain(selected);
  });

  it('sets the value on input', async () => {
    const wrapper = factory({ options });
    const value = 'foo';

    await wrapper.setProps({ value });
    const radioOptions = wrapper.findAll('input');
    expect(radioOptions.at(0).element.checked).toBe(true);
  });

  it('should update the value when a initial value is set and the input changes', async () => {
    const value = 'foo';
    const newVal = 'bar';
    const wrapper = factory({
      options: options,
      value: value
     });
    const radioOptions = wrapper.findAll('input');
    expect(radioOptions.at(0).element.checked).toBe(true);

    await wrapper.setProps({
      value: newVal
    });
    expect(radioOptions.at(1).element.checked).toBe(true);
    expect(radioOptions.at(0).element.checked).toBe(false);
  });

  it('renders all configured properties', async () => {
    const label = "Form Radio Label";
    const helper = "This is some text";
    const name = "FormRadioButton";
    options.defaultOptionKey = 'foo';
    const wrapper = factory({
      label: label,
      helper: helper,
      name: name,
      toggle: true,
      disabled: true,
      options: options
    });

    expect(wrapper.html()).toContain(label);
    expect(wrapper.html()).toContain(helper);
    expect(wrapper.find('input').element.disabled).toBe(true);
    expect(wrapper.find('input').classes('custom-control-input')).toBe(true);

    const radioInputs = wrapper.findAll('input');
    expect(radioInputs.at(0).element.checked).toBe(true);
  });

  it('renders all configured properties for a data source', async () => {
    const dataSource = 'provideData';
    const defaultOptionKey = 'bar';
    const name = "FormRadioButton";
    const wrapper = factory({
      name: name,
      options: []
    });

    await wrapper.setProps({
      options: {
        dataSource: dataSource,
        defaultOptionKey: defaultOptionKey,
        jsonData: json
      }
    });

    const radioInputs = wrapper.findAll('input');
    expect(radioInputs.at(1).element.checked).toBe(true);

    expect(wrapper.props().options.dataSource).toBe(dataSource);
    expect(wrapper.props().options.jsonData).toBe(json);
  });

  it('displays validation error messages when the field is invalid', async () => {
    const errorText = 'This field has an error';
    const wrapper = factory({
      name: 'FormRadioButton',
      error: errorText,
      options: options
    });

    expect(wrapper.find('input').classes('is-invalid')).toBe(true);
  });

  it('removes the validation error messages when the field is valid.', async () => {
    const errorText = 'This field has an error';
    const value = 'bar';
    const wrapper = factory({
      name: 'FormRadioButton',
      options: options
    });

    await wrapper.setProps({ value , error: errorText});
    expect(wrapper.find('input').classes('is-invalid')).toBe(true);

    await wrapper.setProps({ value , error: ''});
    expect(wrapper.find('input').classes('is-invalid')).toBe(false);
  });
});
