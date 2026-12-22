import {shallowMount} from '@vue/test-utils'
import FormTextArea from '../../src/components/FormTextArea.vue';
import DisplayErrors from '../../src/components/common/DisplayErrors.vue';

describe('FormTextArea', () => {
  const factory = (propsData = {}) => {
    return shallowMount(FormTextArea, {
      props: {
        ...propsData
      },
      global: {
        stubs: { Editor: true, DisplayErrors: true },
      },
    });
  };

  it('renders the component', () => {
    const wrapper = factory();
    expect(wrapper.html()).toContain('textarea');
  });

  it('renders a WYSIWYG editor when richtext is enabled', () => {
    const wrapper = factory({
      richtext: true
    });
    const div = wrapper.findAll('div');
    expect(div.at(1).classes('richtext')).toBe(true);
  });

  it('should have an empty value on mount', () => {
    const wrapper = factory();
    expect(wrapper.html()).toContain('textarea');
    expect(wrapper.emitted()).toMatchObject({});
    expect(wrapper.props().value).toBeUndefined();
    expect(wrapper.find('textarea').element.value).toBe('');
  });

  it('should emit a value on mount', () => {
    const wrapper = factory();
    expect(wrapper.emitted()).toBeTruthy();
  });

  it('should emit the value when input changes', () => {
    const wrapper = factory();
    const value = 'Hello World';

    wrapper.find('textarea').setValue(value);
    expect(wrapper.emitted().input[0]).toEqual([value]);
  });

  it('sets the value on input', async () => {
    const wrapper = factory();
    const value = 'Hello World';

    await wrapper.setProps({value: value});
    expect(wrapper.find('textarea').element.value).toBe(value);
  });

  it('should update the value when a initial value is set and the input changes', async () => {
    const value = 'Hello World';
    const newVal = 'Goodbye World';
    const wrapper = factory({
      value: value
    });
    expect(wrapper.find('textarea').element.value).toBe(value);

    await wrapper.setProps({
      value: newVal
    });
    expect(wrapper.find('textarea').element.value).toBe(newVal);
  });

  it('renders all configured properties', async () => {
    const labelText = 'Form Textarea Label';
    const helperText = 'This is some text';
    const nameText = 'FormTextAreaField';
    const errorText = 'This field has an error';
    const placeholderText = 'This is a sample placeholder.';
    const wrapper = factory({
      label: labelText,
      helper: helperText,
      name: nameText,
      richtext: false,
      error: errorText,
      placeholder: placeholderText
    });

    expect(wrapper.html()).toContain(labelText);
    expect(wrapper.html()).toContain(helperText);
    expect(wrapper.find('textarea').element.name).toBe(nameText);
    expect(wrapper.find('textarea').element.placeholder).toBe(placeholderText);

    expect(wrapper.findComponent(DisplayErrors).exists()).toBe(true);
    expect(wrapper.find('textarea').classes('is-invalid')).toBe(true);

    await wrapper.setProps({value: null, error: "", validation: 'required'});
    expect(wrapper.html()).toContain(helperText);
    expect(wrapper.find('textarea').element.name).toBe(nameText);
    expect(wrapper.find('textarea').element.placeholder).toBe(placeholderText);

    expect(wrapper.findComponent(DisplayErrors).exists()).toBe(true);
    expect(wrapper.find('textarea').classes('is-invalid')).toBe(true);
  });

  it('displays validation error messages when the field is invalid', async () => {
    const errorText = 'This field has an error';
    const wrapper = factory({
      name: 'FormTextAreaField',
    });

    await wrapper.setProps({value: "", validation: 'required'});
    expect(wrapper.find('.is-invalid').exists()).toBe(true);
    expect(wrapper.find('textarea').classes('is-invalid')).toBe(true);
    expect(wrapper.findComponent(DisplayErrors).exists()).toBe(true);

    await wrapper.setProps({value: "text", error: errorText});
    expect(wrapper.find('.is-invalid').exists()).toBe(true);
    expect(wrapper.find('textarea').classes('is-invalid')).toBe(true);
    expect(wrapper.findComponent(DisplayErrors).exists()).toBe(true);
  });

  it('removes the validation error messages when the field is valid.', async () => {
    const wrapper = factory({
      name: 'FormTextAreaField',
    });

    await wrapper.setProps({value: '', validation: 'required'});
    expect(wrapper.find('textarea').classes('is-invalid')).toBe(true);
    expect(wrapper.findComponent(DisplayErrors).exists()).toBe(true);

    await wrapper.setProps({value: 'Hello World', error: '', validation: 'required'});
    expect(wrapper.find('textarea').classes('is-invalid')).toBe(false);
    expect(wrapper.findComponent(DisplayErrors).exists()).toBe(false);
  });
});
