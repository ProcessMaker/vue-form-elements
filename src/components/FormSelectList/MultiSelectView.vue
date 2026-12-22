<template>
  <div class="form-group">
    <multiselect
        v-uni-id="name"
        :options="options"
        :multiple="emitArray"
        v-model="valueProxy"
        :name="name"
        :track-by="emitObjects ? optionContent : optionValue"
        :label="optionContent"
        :class="classList"
        :placeholder="placeholder ? placeholder : $t('type here to search')"
        v-bind="nativeAttrs"
        :disabled="isReadOnly"
        @search-change="$emit('search-change', $event)"
        :loading="loading"
    >
      <template #noResult>
        {{ $t('No elements found. Consider changing the search query.') }}
      </template>
      <template #noOptions>
        {{ $t('No Data Available') }}
      </template>
    </multiselect>
  </div>
</template>

<script>
import {createUniqIdsMixin} from '../../uniqIds'
import ModelValueMixin from "../mixins/modelValue";
import ValidationMixin from '../mixins/validation'
import Multiselect from '../Multiselect.vue';

const uniqIdsMixin = createUniqIdsMixin();

export default {
  mounted() {
    if (this.currentValue === null && this.emitArray) {
      this.emitModel([]);
    }
  },
  components: { Multiselect },
  inheritAttrs: false,
  mixins: [ModelValueMixin, uniqIdsMixin, ValidationMixin],
  props: [
    'value',
    'optionValue',
    'optionContent',
    'options',
    'label',
    'error',
    'helper',
    'name',
    'controlClass',
    'placeholder',
    'emitObjects',
    'emitArray',
    'loading',
  ],
  computed: {
    valueProxy: {
      get() {
        return this.toMultiSelectFormat(this.currentValue, this.optionValue, this.options, this.emitArray, this.emitObjects);
      },
      set(val) {
          const valueToEmit = this.convertForEmit(val, this.optionValue, this.emitArray, this.emitObjects);
          this.emitModel(valueToEmit);
       }
    },

    classList() {
      return {
        'is-invalid border border-danger': (this.validator && this.validator.errorCount) || this.error,
        [this.controlClass]: !!this.controlClass
      }
    },
  },
  methods: {
    convertForEmit(value, keyField, asArray, asObject) {
      // MultiSelect always uses objects so no conversion is needed,
      if (asArray && asObject) { return value ? value : []; }
      if (asArray && !asObject) {
        return value
          ? value.map((x) => (x && typeof x === "object" ? x[keyField] : x))
          : [];
      }
      if (!asArray && asObject) { return value ? value : null;}
      if (!asArray && !asObject) {
        if (!value) {
          return null;
        }
        return typeof value === "object" ? value[keyField] : value;
      }
    },

    toMultiSelectFormat(value, keyField, options, asArray, asObject) {
      asArray = !!asArray;
      asObject = !!asObject;
      const isEmpty = value === null || typeof value === "undefined";
      const isArray = Array.isArray(value);
      const isObject = isArray && value.length > 0 ? typeof value[0] === 'object' : typeof value === 'object';

      if (isEmpty) {return null;}
      if (isArray && value.length === 0) {return asArray ? []: null;}
      if (isArray !== asArray) {return null;}
      if (isObject !== asObject) {return null;}

      if (isArray && isObject) {return value;}
      if (isArray && !isObject) {
        return options.filter(option => {
          const normalizedOption = option[keyField] ? option[keyField] : null;
          return value.findIndex(inputVal => inputVal === normalizedOption) >= 0 && normalizedOption !== null;
        });
      }

      if (!isArray && isObject) {return value;}
      if (!isArray && !isObject) {
        const founds = options.filter(option => {
          const normalizedOption = keyField in option ? option[keyField] : null;
          return value == normalizedOption && normalizedOption !== null;
        });
        return founds.length > 0 ? founds[0] : [];
      }
    },
  }
}
</script>

<style>
.form-group .multiselect__tag {
  min-height: 22px;
}
</style>