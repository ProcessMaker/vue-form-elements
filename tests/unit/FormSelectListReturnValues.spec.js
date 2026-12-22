import { mount } from '@vue/test-utils'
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


  it('returns single key ', async () => {
    const label = 'Form Select Label';
    const helper = 'This is some text';
    const name = 'FormSelect';
    const value = 'a';
    const wrapper = await factory({
      label: label,
      helper: helper,
      name: name,
      options: {
        showRenderAs: true,
        dataSource: 'provideData',
        jsonData: '',
        dataName: '',
        renderAs: 'checkbox',
        allowMultiSelect: true,
        selectedOptions: [],
        optionsList: [{"content":"aaa","value":"a"},{"content":"bbb","value":"b"},{"content":"ccc","value":"c"}],
        key:'value',
        value:'content',
        valueTypeReturned: 'single'
      }
    });

    expect(wrapper.html()).toContain(label);
    expect(wrapper.html()).toContain(helper);

    await wrapper.find('input[type="checkbox"]').setChecked(true);
    const emitted = wrapper.emitted().input.map((args) => args[0]);
    expect(emitted).toContainEqual([value]);
  });

  it('returns object', async () => {
    const label = 'Form Select Label';
    const helper = 'This is some text';
    const name = 'FormSelect';
    const testOptions = [{"content":"aaa","value":"a"},{"content":"bbb","value":"b"},{"content":"ccc","value":"c"}];

    const wrapper = await factory({
      label: label,
      helper: helper,
      name: name,
      options: {
        showRenderAs: true,
        dataSource: 'provideData',
        jsonData: '',
        dataName: '',
        renderAs: 'checkbox',
        allowMultiSelect: true,
        selectedOptions: [],
        optionsList: testOptions,
        key:'value',
        value:'content',
        valueTypeReturned: 'object'
      }
    });

    expect(wrapper.html()).toContain(label);
    expect(wrapper.html()).toContain(helper);

    await wrapper.find('input[type="checkbox"]').setChecked(true);
    const emitted = wrapper.emitted().input.map((args) => args[0]);
    expect(emitted).toContainEqual([testOptions[0]]);
  });


});
