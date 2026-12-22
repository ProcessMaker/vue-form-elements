<template>
  <div class="form-group">
    <div :class="divClass">
      <input
        v-bind="nativeAttrs"
        v-uni-id="name"
        type="checkbox"
        :class="classList"
        :name="name"
        :checked="isChecked"
        @change="onChecked($event.target.checked)"
      >
      <required-asterisk :toggle-enabled="toggle"/>
      <label :class="labelClass" v-uni-for="name">{{label}}</label>
      <div v-if="(validator && validator.errorCount) || error" class="invalid-feedback">
        <div v-for="(error, index) in validatorErrors" :key="index">{{error}}</div>
        <div v-if="error">{{error}}</div>
      </div>

      <small v-if="helper" class="form-text text-muted">{{helper}}</small>
    </div>
  </div>
</template>

<script>
import ValidationMixin from './mixins/validation'
import {createUniqIdsMixin} from '../uniqIds'
import ModelValueMixin from "./mixins/modelValue";
import DataFormatMixin from './mixins/DataFormat';
import RequiredAsterisk from './common/RequiredAsterisk';

const uniqIdsMixin = createUniqIdsMixin();

export default {
  components: {
    RequiredAsterisk,
  },
  inheritAttrs: false,
  mixins: [ModelValueMixin, uniqIdsMixin, ValidationMixin, DataFormatMixin],
  props: [
    'error',
    'label',
    'name',
    'helper',
    'controlClass',
    'toggle',
    'checked',
    'initiallyChecked',
    'transientData'
  ],
  computed: {
    validatorErrors() {
      return this.validator && this.validator.errors.get(this.name) || [];
    },
    isChecked() {
      // if control's value is not set, use the initiallyChecked configuration
      let initCheck = (new Boolean(this.initiallyChecked)) == true;
      const checked = this.modelValue !== undefined ? this.modelValue : this.checked;
      if (typeof checked == 'undefined' || checked == null) {
        this.onChecked(initCheck);
        return initCheck;
      }
      return checked;
    },
    divClass() {
      return !this.toggle ? 'form-check' : 'custom-control custom-switch';
    },
    labelClass() {
      return !this.toggle ? 'form-check-label' : 'custom-control-label';
    },
    classList() {
      return [
        this.toggle ? 'custom-control-input' : 'form-check-input',
        {
          'is-invalid': (this.validator && this.validator.errorCount) || this.error,
          [this.controlClass]: !!this.controlClass,
        }
      ]
    }
  },
  methods: {
    onChecked(value) {
      this.$emit('change', value);
      this.$emit('update:modelValue', value);
    }
  }
}
</script>
