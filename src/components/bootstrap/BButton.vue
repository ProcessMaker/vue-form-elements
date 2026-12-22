<template>
  <button
    :type="type"
    class="btn"
    :class="classes"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>

<script>
export default {
  name: "BButton",
  props: {
    variant: { type: String, default: "secondary" },
    size: { type: String, default: null },
    disabled: { type: Boolean, default: false },
    type: { type: String, default: "button" }
  },
  computed: {
    classes() {
      return [
        `btn-${this.variant}`,
        this.size ? `btn-${this.size}` : null
      ];
    }
  }
};
</script>
