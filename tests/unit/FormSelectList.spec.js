import { mount, shallowMount } from '@vue/test-utils'
import Mustache from 'mustache';
import FormSelectList from '../../src/components/FormSelectList.vue';

describe('FormSelectList', () => {
  const $t = () => {};
  const factory = async (propsData) => {
    const wrapper = mount(FormSelectList, {
      global: { mocks: { $t } },
      props: {
        ...propsData
      }
    });
    await wrapper.vm.$nextTick();
    return wrapper;
  }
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

  const dropdownOptions = {
    renderAs: 'dropdown',
    jsonData: json
  };

  const openDropdown = async (wrapper) => {
    await wrapper.find('.multiselect__tags').trigger('click');
  };

  it('renders the component', async () => {
    const wrapper = await factory({ options: dropdownOptions });
    await openDropdown(wrapper);
    expect(wrapper.find('.multiselect').exists()).toBe(true);
    expect(wrapper.findAll('.multiselect__content .multiselect__option').length).toBe(options.length);
  });

  it('renders the component as a data source dropdown', async () => {
    const wrapper = await factory({ options: dropdownOptions });
    await openDropdown(wrapper);
    expect(wrapper.find('.multiselect').exists()).toBe(true);
    expect(wrapper.findAll('.multiselect__content .multiselect__option').length).toBe(options.length);
  });

  it('can render the component as a data source multiselect dropdown', async () => {
    const wrapper = await factory({
      options: {
        renderAs: 'dropdown',
        jsonData: json,
        allowMultiSelect: true,
      }
    });

    expect(wrapper.find('select').exists()).toBe(false);
    expect(wrapper.find('.multiselect').exists()).toBe(true);
    await openDropdown(wrapper);
    expect(wrapper.findAll('.multiselect__content .multiselect__option').length).toBe(2);
  });

  it('can render the component as a data source checkbox', async () => {
    const wrapper = await factory({
      options: {
        renderAs: 'checkbox',
        jsonData: json
      }
    });
    // eslint-disable-next-line no-console
    expect(wrapper.findAll('input[type="radio"]').length).toBe(options.length);
    const labels = wrapper.findAll('.form-check-label').map((n) => n.text());
    expect(labels).toEqual(options.map((o) => o.content));
  });

  it('can render the component as a data source multiselect checkbox', async () => {
    const wrapper = await factory({
      options: {
        renderAs: 'checkbox',
        jsonData: json,
        allowMultiSelect: true,
      }
    });
    expect(wrapper.find('input').attributes().type).toBe('checkbox');
    expect(wrapper.findAll('input[type="checkbox"]').length).toBe(options.length);
    const labels = wrapper.findAll('.form-check-label').map((n) => n.text());
    expect(labels).toEqual(options.map((o) => o.content));
  });

  it('should have an empty value on mount', async () => {
    const wrapper = await factory({ options: dropdownOptions });
    expect(wrapper.find('.multiselect__single').exists()).toBe(false);
  });

  it('should emit a value on mount', async () => {
    const wrapper = await factory({ options: dropdownOptions });
    expect(wrapper.emitted().input).toBeFalsy();
  });

  it('should emit the value when input changes', async () => {
    const wrapper = await factory({ options: dropdownOptions });
    await openDropdown(wrapper);
    const choice = wrapper.findAll('.multiselect__content .multiselect__option')
      .find((option) => option.text() === 'Foo');
    await choice.trigger('click');
    const emitted = wrapper.emitted().input.map((args) => args[0]);
    expect(emitted).toContain('foo');
  });

  it('sets the value on input', async () => {
    const wrapper = await factory({ options: dropdownOptions });
    await wrapper.setProps({ value: 'foo' });
    expect(wrapper.find('.multiselect__single').text()).toBe('Foo');
  });

  it('should update the value when a initial value is set and the input changes', async () => {
    const wrapper = await factory({
      value: 'foo',
      options: dropdownOptions
    });
    expect(wrapper.find('.multiselect__single').text()).toBe('Foo');

    await wrapper.setProps({ value: 'bar' });
    expect(wrapper.find('.multiselect__single').text()).toBe('Bar');
  });

  it('should allow mulitple values to be selected when multiselect is enabled', async () => {
    const wrapper = await factory({
      options: {
        renderAs: 'checkbox',
        jsonData: json,
        allowMultiSelect: true
      }
    });

    await wrapper.setProps({ value: ['foo', 'bar'] });
    const checkBoxInputs = wrapper.findAll('input[type="checkbox"]');
    expect(checkBoxInputs.at(0).element.checked).toBe(true);
    expect(checkBoxInputs.at(1).element.checked).toBe(true);
  });

  it('should render all configured props', async () => {
    const label = 'Form Select Label';
    const helper = 'This is some text';
    const name = 'FormSelect';
    const dataName = 'dataSelectList';
    const dataSource = 'provideData';
    const pmql = "";
    const wrapper = await factory({
      label: label,
      helper: helper,
      name: name,
      options: {
          allowMultiSelect: true,
          dataName: dataName,
          dataSource: dataSource,
          defaultOptionKey: 'foo',
          jsonData: json,
          pmqlQuery: pmql,
          renderAs: 'checkbox',
          optionsList: options,
      }
    });

    expect(wrapper.html()).toContain(label);
    expect(wrapper.html()).toContain(helper);

    expect(wrapper.find('input').attributes().type).toBe('checkbox');
    expect(wrapper.props().options.dataName).toBe(dataName);
    expect(wrapper.props().options.dataSource).toBe(dataSource);
    expect(wrapper.props().options.jsonData).toBe(json);
    expect(wrapper.props().options.pmqlQuery).toBe(pmql);
  });

  it('should set the default value', async () => {
    const wrapper = await factory({
      options: {
        defaultOptionKey: 'foo',
        jsonData: json,
        renderAs: 'checkbox'
      }
    });
    await wrapper.vm.$nextTick();
    const radioInputs = wrapper.findAll('input[type="radio"]');
    expect(radioInputs.at(0).element.checked).toBe(true);
  });

  it('displays validation error messages when the field is invalid', async () => {
    const requiredText = 'The FormSelectList field is required.';
    const errorText = 'This field has an error';
    const wrapper = await factory({
      name: 'FormSelectList',
      error: errorText,
      validation: 'required',
      options: dropdownOptions
    });

    expect(wrapper.find('.multiselect').classes()).toEqual(expect.arrayContaining(['has-errors']));
    expect(wrapper.find('.invalid-feedback').isVisible()).toBe(true);
    expect(wrapper.find('.invalid-feedback').text()).toContain(requiredText);
    expect(wrapper.find('.invalid-feedback').text()).toContain(errorText);
  });

  it('removes the validation error messages when the field is valid.', async () => {
    const wrapper = await factory({
      name: 'FormSelectList',
      error: 'This field has an error',
      validation: 'required',
      options: dropdownOptions
    });

    await wrapper.setProps({ value: 'bar' });
    expect(wrapper.find('.invalid-feedback').exists()).toBe(false);
    expect(wrapper.find('.multiselect').classes()).not.toContain('has-errors');
  });

  describe('Mustache label escaping for object values', () => {
    const specialLabel = 'Hello & World <tag>';
    const dataConnectorOptions = {
      renderAs: 'dropdown',
      allowMultiSelect: true,
      dataSource: 'dataConnector',
      valueTypeReturned: 'object',
      key: 'id',
      value: 'name',
      optionAriaLabel: 'name'
    };

    beforeEach(() => {
      window.ProcessMaker = { user: {} };
      window.validatorLanguageSet = true;
    });

    const mountDataConnector = () =>
      shallowMount(FormSelectList, {
        global: { mocks: { $t } },
        props: {
          options: dataConnectorOptions
        }
      });

    it('does not HTML-escape special characters in transformOptions', async () => {
      const wrapper = mountDataConnector();
      const list = [{ id: 1, name: specialLabel }];

      const transformed = wrapper.vm.transformOptions(list);

      expect(transformed[0].__content__).toBe(specialLabel);
      expect(transformed[0].__ariaLabel__).toBe(specialLabel);
      expect(transformed[0].__content__).not.toContain('&amp;');
      expect(transformed[0].__content__).not.toContain('&lt;');
    });

    it('does not HTML-escape special characters in addObjectContentProp (reload path)', async () => {
      const wrapper = mountDataConnector();
      const selectedObject = { id: 1, name: specialLabel };

      const withContent = wrapper.vm.addObjectContentProp(selectedObject);

      expect(withContent.__content__).toBe(specialLabel);
      expect(withContent.__ariaLabel__).toBe(specialLabel);
      expect(withContent.__content__).not.toContain('&amp;');
      expect(withContent.__content__).not.toContain('&lt;');
    });

    it('converts double-brace variables to triple-brace without touching Mustache.escape', async () => {
      const wrapper = mountDataConnector();
      const originalEscape = Mustache.escape;

      expect(wrapper.vm.toUnescapedMustache('{{name}}')).toBe('{{{name}}}');
      expect(wrapper.vm.toUnescapedMustache('{{name}} - {{code}}')).toBe('{{{name}}} - {{{code}}}');
      expect(wrapper.vm.toUnescapedMustache('{{#items}}{{name}}{{/items}}')).toBe('{{#items}}{{{name}}}{{/items}}');
      expect(wrapper.vm.toUnescapedMustache('{{{name}}}')).toBe('{{{name}}}');

      const rendered = Mustache.render(wrapper.vm.toUnescapedMustache('{{name}}'), { name: specialLabel });
      expect(rendered).toBe(specialLabel);
      expect(Mustache.escape).toBe(originalEscape);
      expect(Mustache.escape('&')).toBe('&amp;');
    });

    it('does not HTML-escape special characters for mustache templates on reload', async () => {
      const wrapper = shallowMount(FormSelectList, {
        global: { mocks: { $t } },
        props: {
          options: {
            ...dataConnectorOptions,
            value: '{{name}}'
          }
        }
      });
      const selectedObject = { id: 1, name: specialLabel };

      const withContent = wrapper.vm.addObjectContentProp(selectedObject);

      expect(withContent.__content__).toBe(specialLabel);
      expect(withContent.__ariaLabel__).toBe(specialLabel);
    });
  });
});
