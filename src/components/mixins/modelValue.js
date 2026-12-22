export default {
  props: {
    modelValue: { default: undefined }
  },
  computed: {
    currentValue() {
      return this.modelValue !== undefined ? this.modelValue : this.value;
    },
    nativeAttrs() {
      // Only primitive attrs belong on native elements. Object/array attrs
      // (e.g. builder, formConfig from Screen Builder inspector) must not
      // reach setAttribute — Vue 3 throws and the inspector fails to render.
      // Also skip class/style: parents often style the component root, not the
      // inner <input> (e.g. inspector padding breaking form-check layout).
      const skip = new Set([
        "class",
        "style",
        "field-name",
        "fieldName",
        "field-accordion",
        "fieldAccordion",
        "screen-type",
        "screenType",
        "current-page",
        "currentPage",
        "builder",
        "form-config",
        "formConfig",
        "selected-control",
        "selectedControl"
      ]);
      return Object.fromEntries(
        Object.entries(this.$attrs).filter(([key, value]) => {
          if (key.slice(0, 2) === "on" || skip.has(key)) {
            return false;
          }
          const type = typeof value;
          return (
            type === "string" ||
            type === "number" ||
            type === "boolean" ||
            value == null
          );
        })
      );
    }
  },
  methods: {
    emitModel(value) {
      this.$emit("input", value);
      this.$emit("update:modelValue", value);
    }
  }
};
