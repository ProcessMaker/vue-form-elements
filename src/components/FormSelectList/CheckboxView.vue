<template>
  <div :aria-label="$attrs['aria-label']">
    <div v-for="(option, index) in options" :key="getOptionValue(option)" :class="divClass" role="checkbox">
      <input
        v-model="selected"
        v-uni-id="getOptionId(option, index)"
        :class="inputClass"
        type="checkbox"
        :name="`${name}`"
        :value="emitObjects ? option : getOptionValue(option)"
        v-bind="nativeAttrs"
        :disabled="isReadOnly"
        :aria-label="getOptionAriaLabel(option)"
        @change="onCheckboxChange"
      />
      <label v-uni-for="getOptionId(option, index)" :class="labelClass">
        {{ getOptionContent(option) }}
      </label>
    </div>
  </div>
</template>

<script>
import { createUniqIdsMixin } from "../../uniqIds";
import ModelValueMixin from "../mixins/modelValue";
import ValidationMixin from "../mixins/validation";
import checkbox from "../mixins/checkbox";

const uniqIdsMixin = createUniqIdsMixin();
export default {
  mixins: [ModelValueMixin, uniqIdsMixin, ValidationMixin, checkbox],
  inheritAttrs: false,
  props: [
    "value",
    "optionValue",
    "optionContent",
    "optionAriaLabel",
    "options",
    "optionsExtra",
    "error",
    "helper",
    "name",
    "controlClass",
    "emitObjects",
    "emitArray",
    "toggle"
  ],
  data() {
    return {
      selected: [],
      // Ignore checkbox change events until after mount sync (legacy string values).
      readyToEmit: false
    };
  },
  watch: {
    currentValue(value) {
      // Preserve non-array legacy values (e.g. string) in vdata; only mirror arrays into checkboxes.
      this.selected = value instanceof Array ? value : [];
    }
  },
  mounted() {
    this.selected = this.currentValue instanceof Array ? this.currentValue : [];
    this.$nextTick(() => {
      this.readyToEmit = true;
    });
  },
  methods: {
    onCheckboxChange() {
      if (!this.readyToEmit) return;
      this.emitModel(this.selected);
    }
  }
};
</script>
