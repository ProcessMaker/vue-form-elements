export default {
  computed: {
    divClass() {
      return this.toggle ? "custom-control custom-radio" : "form-check";
    },
    labelClass() {
      return this.toggle ? "custom-control-label" : "form-check-label";
    },
    inputClass() {
      return [
        { [this.controlClass]: !!this.controlClass },
        { "is-invalid": (this.validator && this.validator.errorCount) || this.error },
        this.toggle ? "custom-control-input" : "form-check-input"
      ];
    }
  },
  methods: {
    getOptionValue(option) {
      if (!option || typeof option !== "object") {
        return option;
      }
      const key = this.optionValue || "value";
      return option[key] ?? option.value;
    },
    getOptionContent(option) {
      // Multiselect falls back to `content` when `__content__` is missing
      // (jsonData without transformOptions). Checkbox/radio must do the same.
      if (!option || typeof option !== "object") {
        return "";
      }
      const key = this.optionContent || "content";
      return option[key] ?? option.content ?? option.__content__ ?? "";
    },
    getOptionAriaLabel(option) {
      let ariaLabel = "";
      if (this.optionsExtra?.length) {
        const optionExtra = this.optionsExtra.find(
          (extra) => extra.hasOwnProperty(this.optionValue) && extra[this.optionValue] === option[this.optionValue]
        );
        if (optionExtra) {
          ariaLabel = optionExtra[this.optionAriaLabel || "ariaLabel"] ?? "";
        }
      } else if (option && typeof option === "object") {
        const key = this.optionAriaLabel || "ariaLabel";
        ariaLabel = option[key] ?? option.ariaLabel ?? option.__ariaLabel__ ?? "";
      }
      return !ariaLabel || ariaLabel === "" ? this.getOptionContent(option) : ariaLabel;
    },
    getOptionId(option, index) {
      return `${this.name}-${this.getOptionValue(option)}-${index}`;
    }
  }
};
