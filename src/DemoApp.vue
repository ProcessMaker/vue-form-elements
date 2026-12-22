<template>
  <div class="container">
    <h1>vue-form-elements playground</h1>
    <form-select-list
      v-model="data.sampleSelectList"
      name="sampleSelectList"
      label="Sample Select List"
      :options="selectOptions"
      helper="This is a sample select list field with a validation rule that it must match red"
      validation="in:red"
    >
    </form-select-list>
    <p>SelectList value: {{ data.sampleSelectList }}</p>
    <form-select-list
      v-model="data.sampleSelectListCheckbox"
      name="sampleSelectListCheckbox"
      label="Sample Select List (checkbox)"
      :options="selectOptionsCheckbox"
      helper="renderAs checkbox single"
    />
    <p>SelectList checkbox value: {{ data.sampleSelectListCheckbox }}</p>
    <form-select-list
      v-model="data.sampleSelectListMulti"
      name="sampleSelectListMulti"
      label="Sample Select List (multi dropdown)"
      :options="selectOptionsMulti"
      helper="renderAs dropdown allowMultiSelect"
    />
    <p>SelectList multi value: {{ data.sampleSelectListMulti }}</p>
    <form-select-list
      v-model="data.sampleSelectListMultiCheck"
      name="sampleSelectListMultiCheck"
      label="Sample Select List (multi checkbox)"
      :options="selectOptionsMultiCheckbox"
      helper="renderAs checkbox allowMultiSelect"
    />
    <p>SelectList multi-check value: {{ data.sampleSelectListMultiCheck }}</p>
    <form-select-list
      v-model="data.sampleSelectListObject"
      name="sampleSelectListObject"
      label="Sample Select List (object return)"
      :options="selectOptionsObject"
      helper="valueTypeReturned object"
    />
    <p>SelectList object value: {{ data.sampleSelectListObject }}</p>
    <form-input
      v-model="data.sampleInput"
      name="sampleInput"
      label="Sample Input with Validation"
      helper="This is sample help text for the sample input field. This field is required and has a minimum length of 2 characters."
      :validation="inputValidationRules"
    >
    </form-input>
    <form-input
      v-model="data.password.value"
      name="password.value"
      label="Sample Input to support Password masking"
      type="password"
      helper="This password style implementation has complex validation rules. The field must be 9 characters long with at least one alphabetic, lower and upper case, numeric and symbol"
      :validation="passwordValidationRules"
    >
    </form-input>
    <form-input
      v-model="data.password.confirm"
      name="password.confirm"
      label="Sample Input with validation rule to match another property"
      type="password"
      helper="This password style has validation rules to match another field"
      :validation-data="data"
      :validation="confirmPasswordValidationRules"
    >
    </form-input>
    <form-input
      v-model="data.sampleError"
      name="sampleError"
      label="Sample Field With External Forced Error"
      helper="This field will show an error by using the error prop. This example field is controlling the data that will be passed in to the error prop"
      :error="data.sampleError"
    >
    </form-input>
    <form-input
      v-model="data.sampleCustomValidationError"
      name="sampleCustomValidationError"
      label="Sample Custom Validation Message"
      helper="This field has a required field that has a custom validation error message by using the validationMessages property."
      validation="required"
      :validation-messages="customValidationMessages"
    >
    </form-input>
    <form-input
      v-model="data.sampleKeystrokes"
      name="sampleKeystrokes"
      label="Sample Input validateKeyStrokes"
      helper="Only letters a-z / A-Z allowed via validateKeyStrokes prop"
      validate-key-strokes="^[A-Za-z]*$"
    />
    <p>Keystrokes value: {{ data.sampleKeystrokes }}</p>
    <form-input
      v-model="data.sampleInt"
      name="sampleInt"
      label="Sample Input dataFormat int"
      helper="dataFormat=int coerces numeric value on blur/format"
      data-format="int"
    />
    <p>Int value: {{ data.sampleInt }} (typeof {{ typeof data.sampleInt }})</p>
    <form-text-area
      v-model="data.sampleText"
      name="sampleText"
      label="Sample Text Area"
      rows="4"
      helper="This text area has a maximum character limit of 20 validation rule."
      error="This error is shown by default"
      validation="max:20"
      :richtext="richtext"
    >
    </form-text-area>
    Current Character Count: {{ data.sampleText.length }}
    <form-checkbox
      v-model="richtext"
      name="useRichtext"
      label="Use richtext editor for above textarea"
      toggle="true"
      helper=""
    >
    </form-checkbox>

    <form-select
      v-model="data.sampleSelect"
      name="sampleSelect"
      label="Sample Select"
      :options="selectOptions"
      helper="This is a sample select field with a validation rule that it must match red"
      validation="in:red"
    >
    </form-select>
    <form-radio-button-group
      v-model="data.sampleRadioButtonGroup"
      name="sampleRadioButtonGroup"
      label="Sample Radio Button Group"
      :options="radioButtonOptions"
      helper="This shows rendering a radio button group with a required validation rule"
      validation="required"
    >
    </form-radio-button-group>
    <p>Radio value: {{ data.sampleRadioButtonGroup }}</p>
    <form-checkbox
      v-model="data.sampleCheckbox"
      name="sampleCheckbox"
      label="Sample Checkbox"
      helper="This checkbox represents a boolean in the data model."
    >
    </form-checkbox>
    Current Value: {{ data.sampleCheckbox }}

    <form-checkbox
      v-model="data.sampleCustomCheckbox"
      name="sampleCustomCheckbox"
      label="Sample Custom Checkbox"
      toggle="true"
      helper="This checkbox represents a boolean in the data model. Need parameter 'toggle=true' for enable custom switches"
    >
    </form-checkbox>

    Current Value: {{ data.sampleCustomCheckbox }}
    <form-radio-button-group
      v-model="data.sampleCustomRadioButtonGroup"
      name="sampleCustomRadioButtonGroup"
      toggle="true"
      label="Sample Custom Radio Button Group"
      :options="radioButtonOptions"
      helper="This shows rendering a radio button group with a required validation rule. Need parameter 'toggle=true' for enable custom radio"
      validation="required"
    >
    </form-radio-button-group>
    <p>Custom radio value: {{ data.sampleCustomRadioButtonGroup }}</p>
    <form-date-picker
      v-model="data.sampleDatePicker"
      label="Sample calendar"
      placeholder="Placeholder Sample Calendar"
      helper="Helper Sample Calendar, Theming is supported by overwriting CSS classes."
      data-format="datetime"
    />
    <p>DateTime value: {{ data.sampleDatePicker }}</p>
    <form-date-picker
      v-model="data.sampleDateOnly"
      name="sampleDateOnly"
      label="Sample calendar (date only)"
      placeholder="Date only"
      helper="data-format=date"
      data-format="date"
    />
    <p>Date-only value: {{ data.sampleDateOnly }}</p>
    <form-html-editor
      label="Sample Html Editor"
      :content="data.sampleHtmlText"
      @input="data.sampleHtmlText = $event"
    />
    <form-text-area
      v-model="data.sampleHtmlText"
      label="HTML Output"
    ></form-text-area>
    <form-delay-time-control
      v-model="data.sampleDelayTimeControl"
      name="sampleDelayTimeControl"
      label="Sample delay time control"
      helper="Example 7 minutes (PT7M)"
      validation="required"
    />
    <p>Delay ISO: {{ data.sampleDelayTimeControl }}</p>

    <hr />
    <h2>Extended migration coverage</h2>

    <form-html-viewer
      label="Sample Html Viewer"
      :content="data.sampleHtmlText"
      helper="Read-only HTML viewer"
    />

    <form-multi-select
      v-model="data.sampleMultiSelect"
      name="sampleMultiSelect"
      label="Sample FormMultiSelect"
      :options="colorOptions"
      option-value="value"
      option-content="content"
      helper="Standalone multiselect"
    />
    <p>FormMultiSelect value: {{ data.sampleMultiSelect }}</p>

    <form-plain-multi-select
      v-model="data.samplePlainMulti"
      name="samplePlainMulti"
      label="Sample FormPlainMultiSelect"
      :options="colorOptions"
      option-value="value"
      option-content="content"
      :multiple="true"
      helper="Plain multiselect multiple"
    />
    <p>FormPlainMultiSelect value: {{ data.samplePlainMulti }}</p>

    <b-form-component
      v-model="data.sampleTags"
      name="sampleTags"
      label="Sample BForm tags"
      error="tag error when empty array forced"
    />
    <p>Tags: {{ data.sampleTags }}</p>
    <b-form-component
      v-model="data.sampleTagsDisabled"
      name="sampleTagsDisabled"
      label="Sample BForm tags (disabled)"
      :bootstrap-config="JSON.stringify({ disabled: true, placeholder: 'disabled tags' })"
    />
    <p>Disabled tags: {{ data.sampleTagsDisabled }}</p>

    <b-button variant="primary" @click="modalOpen = true">Open sample modal</b-button>
    <b-modal
      v-model="modalOpen"
      title="Sample Modal"
      size="lg"
      centered
    >
      <p>Modal body content for migration test.</p>
      <form-date-picker
        v-model="data.sampleDateInModal"
        label="Date inside modal"
        data-format="datetime"
      />
    </b-modal>
    <p>Modal open: {{ modalOpen }}</p>

    <form-accordion
      v-model="accordionItems"
      name="sampleAccordion"
      :config="accordionConfig"
      :transient-data="data"
    />
    <p>Accordion field: {{ data.accordionField }}</p>

    <form-accordion
      v-model="accordionItems2"
      name="sampleAccordion2"
      :config="accordionConfig2"
      :transient-data="data"
    />
  </div>
</template>

<script>
import FormDatePicker from "./components/FormDatePicker";
import FormInput from "./components/FormInput.vue";

const colorOptionsJson = [
  { content: "Green", value: "green" },
  { content: "Red", value: "red" },
  { content: "Blue", value: "blue" },
  { content: "Yellow", value: "yellow" },
  { content: "White", value: "white" },
  { content: "Black", value: "black" }
];

export default {
  components: { FormDatePicker, FormInput },
  data() {
    return {
      modalOpen: false,
      // The data model to bind our elements to
      data: {
        sampleInput: "",
        sampleText: "",
        sampleHtmlText:
          "<h3>Edit this text inline</h3> <ul> <li>Add some <a href=\"https://github.com/ProcessMaker/vue-form-elements/branches\">links</a></li> <li><span style=\"color: #8e44ad;\">Color</span> some text</li> </ul>",
        // Shows off ability to nest and refer to items deep in data model
        password: {
          value: "",
          confirm: ""
        },
        sampleCheckbox: false,
        sampleCustomCheckbox: false,
        sampleRadioButtonGroup: "",
        sampleSelect: "red",
        sampleSelectList: "red",
        sampleSelectListCheckbox: "",
        sampleSelectListMulti: [],
        sampleSelectListMultiCheck: [],
        sampleSelectListObject: null,
        sampleCustomValidationError: "",
        sampleKeystrokes: "",
        sampleInt: "",
        sampleCustomRadioButtonGroup: "",
        sampleDatePicker: new Date().toISOString(),
        sampleDateOnly: new Date().toISOString().slice(0, 10),
        sampleDateInModal: new Date().toISOString(),
        sampleDelayTimeControl: "",
        sampleMultiSelect: null,
        samplePlainMulti: [],
        sampleTags: ["alpha", "beta"],
        sampleTagsDisabled: ["locked"],
        accordionField: "",
        accordionField2: ""
      },
      richtext: false,
      inputValidationRules: "required|min:2",
      textValidationRules: "max:255",
      passwordValidationRules:
        "required|regex:/(?=.{9,})(?=.*?[^\\w\\s])(?=.*?[0-9])(?=.*?[A-Z]).*?[a-z].*/",
      confirmPasswordValidationRules: "required|same:password.value",
      colorOptions: colorOptionsJson,
      selectOptions: {
        renderAs: "dropdown",
        defaultOptionKey: "red",
        key: "value",
        value: "content",
        jsonData: JSON.stringify(colorOptionsJson)
      },
      selectOptionsCheckbox: {
        renderAs: "checkbox",
        allowMultiSelect: false,
        key: "value",
        value: "content",
        jsonData: JSON.stringify(colorOptionsJson)
      },
      selectOptionsMulti: {
        renderAs: "dropdown",
        allowMultiSelect: true,
        key: "value",
        value: "content",
        jsonData: JSON.stringify(colorOptionsJson)
      },
      selectOptionsMultiCheckbox: {
        renderAs: "checkbox",
        allowMultiSelect: true,
        key: "value",
        value: "content",
        jsonData: JSON.stringify(colorOptionsJson)
      },
      selectOptionsObject: {
        renderAs: "dropdown",
        allowMultiSelect: false,
        valueTypeReturned: "object",
        key: "value",
        value: "content",
        jsonData: JSON.stringify(colorOptionsJson)
      },
      radioButtonOptions: [
        {
          content: "Small",
          value: "small"
        },
        {
          content: "Medium",
          value: "medium"
        },
        {
          content: "Large",
          value: "large"
        },
        {
          content: "X-Large",
          value: "xlarge"
        }
      ],
      customValidationMessages: {
        required:
          "This field is totally required and you should, like, put it in."
      },
      accordionConfig: {
        name: "panel1",
        label: "Sample Accordion",
        initiallyOpen: true,
        icon: ""
      },
      accordionItems: [
        {
          component: "FormInput",
          config: {
            name: "accordionField",
            label: "Inside accordion",
            helper: "Nested FormInput"
          }
        }
      ],
      accordionConfig2: {
        name: "panel2",
        label: "Sample Accordion (closed)",
        initiallyOpen: false,
        icon: "folder"
      },
      accordionItems2: [
        {
          component: "FormInput",
          config: {
            name: "accordionField2",
            label: "Inside accordion 2",
            helper: "Starts collapsed"
          }
        }
      ]
    };
  }
};
</script>

<style lang="scss" scoped>
.container {
  margin-bottom: 32px;
}
</style>
