<template>
  <div :aria-label="$attrs['aria-label']">
    <div v-for="(option, index) in options" :key="getOptionValue(option)" :class="divClass" role="radio">
      <input
        v-model="selected"
        v-uni-id="getOptionId(option, index)"
        :class="inputClass"
        type="radio"
        :name="inputName"
        :value="emitObjects ? option : getOptionValue(option)"
        v-bind="nativeAttrs"
        :disabled="isReadOnly"
        :aria-label="getOptionAriaLabel(option)"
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
    "allowMultiselect",
    "toggle"
  ],
  data() {
    return {
      selected: [],
      uid: Math.random().toString(36).slice(2)
    };
  },
  computed: {
    inputName() {
      return `${this.name}-${this.uid}`;
    }
  },
  watch: {
    currentValue(val) {
      this.selected = val;
    },
    selected() {
      this.emitModel(this.selected);
    }
  },
  mounted() {
    this.selected = this.currentValue;
  }
};
</script>
