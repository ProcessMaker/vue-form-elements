export default {
  name: 'hasDefaultOptionKeyMixin',
  computed: {
    valueOrDefault() {
      const current = this.currentValue !== undefined ? this.currentValue : this.value;
      return current || this.options.defaultOptionKey;
    },
  },
  watch: {
    'options.defaultOptionKey': {
      immediate: true,
      handler(value) {
        !this.value ? this.emitModel(value) : null;
      }
    },
    value: {
      immediate: true,
      handler() {
        !this.value && this.options.defaultOptionKey ? this.emitModel(this.options.defaultOptionKey) : null;
      }
    },
  },
}
