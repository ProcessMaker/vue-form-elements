// Import our components
import FormInput from "./FormInput.vue";
import FormCheckbox from "./FormCheckbox.vue";
import FormRadioButtonGroup from "./FormRadioButtonGroup.vue";
import FormSelect from "./FormSelect.vue";
import FormSelectList from "./FormSelectList.vue";
import FormTextArea from "./FormTextArea.vue";
import FormDatePicker from "./FormDatePicker.vue";
import FormAccordion from "./FormAccordion.vue";
import FormHtmlEditor from "./FormHtmlEditor.vue";
import FormHtmlViewer from "./FormHtmlViewer.vue";
import FormDelayTimeControl from "./FormDelayTimeControl.vue";
import FormMultiSelect from "./FormMultiSelect.vue";
import FormPlainMultiSelect from "./FormPlainMultiSelect.vue";
import RequiredAsterisk from "./common/RequiredAsterisk.vue";
import * as dateUtils from "../dateUtils";

import BFormComponent from "./FormBootstrapVueComponents/BFormComponent.vue";
import BWrapperComponent from "./FormBootstrapVueComponents/BWrapperComponent.vue";
import BCollapse from "./bootstrap/BCollapse.vue";
import BButton from "./bootstrap/BButton.vue";
import BModal from "./bootstrap/BModal.vue";
import BFormTags from "./bootstrap/BFormTags.vue";
import BFormInvalidFeedback from "./bootstrap/BFormInvalidFeedback.vue";
import Multiselect from "./Multiselect.vue";
import vBToggle from "./bootstrap/vBToggle";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/index.scss";

// Export our components
let components = {
  FormInput,
  FormCheckbox,
  FormRadioButtonGroup,
  FormSelect,
  FormSelectList,
  FormTextArea,
  FormDatePicker,
  FormAccordion,
  FormHtmlEditor,
  FormHtmlViewer,
  FormDelayTimeControl,
  FormMultiSelect,
  FormPlainMultiSelect,
  RequiredAsterisk,
  BFormComponent,
  BWrapperComponent
};

// Export our named exports
export {
  FormInput,
  FormCheckbox,
  FormRadioButtonGroup,
  FormSelect,
  FormSelectList,
  FormTextArea,
  FormDatePicker,
  FormAccordion,
  FormHtmlEditor,
  FormHtmlViewer,
  FormDelayTimeControl,
  FormMultiSelect,
  FormPlainMultiSelect,
  dateUtils,
  RequiredAsterisk,
  BFormComponent,
  BWrapperComponent
};

// Export our Vue plugin as our default
const bootstrapComponents = {
  "b-collapse": BCollapse,
  "b-button": BButton,
  "b-modal": BModal,
  "b-form-tags": BFormTags,
  "b-form-invalid-feedback": BFormInvalidFeedback,
  Multiselect
};

export default {
  install(app) {
    if (app._processMakerVueFormElementsInstalled) {
      return;
    }
    app._processMakerVueFormElementsInstalled = true;
    Object.keys(components).forEach((name) => {
      app.component(name, components[name]);
    });
    Object.keys(bootstrapComponents).forEach((name) => {
      app.component(name, bootstrapComponents[name]);
    });
    app.directive("b-toggle", vBToggle);
  }
};
