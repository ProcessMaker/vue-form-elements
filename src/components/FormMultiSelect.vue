<template>
  <div class="form-group">
    <label v-uni-for="name">{{label}}</label>

    <multiselect
      v-bind="$attrs"
      v-uni-id="name"
      :model-value="currentValue"
      :name="name"
      :track-by="optionValue"
      :label="optionContent"
      :class="classList"
      :placeholder="placeholder ? placeholder : $t('type here to search')"
      @update:model-value="emitModel"
      @input="onCompatInput"
    >
      <template #noResult>
        {{ $t('No elements found. Consider changing the search query.') }}
      </template>
      <template #noOptions>
        {{ $t('No Data Available') }}
      </template>
    </multiselect>

    <div v-if="(validator && validator.errorCount) || error" class="invalid-feedback">
      <div v-for="(error, index) in validator.errors.get(this.name)" :key="index">{{error}}</div>
      <div v-if="error">{{error}}</div>
    </div>

    <small v-if="helper" class="form-text text-muted">{{helper}}</small>
  </div>
</template>

<script>
  import {createUniqIdsMixin} from '../uniqIds'
  import Multiselect from './Multiselect.vue';
import ModelValueMixin from "./mixins/modelValue";
  import ValidationMixin from './mixins/validation'

  const uniqIdsMixin = createUniqIdsMixin();

  export default {
    components: { Multiselect },
    inheritAttrs: false,
    mixins: [ModelValueMixin, uniqIdsMixin, ValidationMixin],
    props: [
      'value',
      'optionValue',
      'optionContent',
      'label',
      'error',
      'helper',
      'name',
      'controlClass',
      'placeholder',
    ],
    computed: {
      classList() {
        return {
          'is-invalid border border-danger': (this.validator && this.validator.errorCount) || this.error,
          [this.controlClass]: !!this.controlClass
        }
      },
    },
    methods: {
      // Ignore native InputEvents; only forward component emit values.
      onCompatInput(value) {
        if (value && typeof value === "object" && "isTrusted" in value) {
          return;
        }
        this.emitModel(value);
      }
    }
  }
</script>
