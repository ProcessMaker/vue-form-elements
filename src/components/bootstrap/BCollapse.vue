<template>
  <div
    :id="id"
    class="collapse"
    :class="{ show: open }"
  >
    <slot />
  </div>
</template>

<script>
const groups = {};

export default {
  name: "BCollapse",
  props: {
    id: { type: String, default: null },
    visible: { type: Boolean, default: false },
    accordion: { type: String, default: null }
  },
  data() {
    return { open: this.visible };
  },
  watch: {
    visible(value) {
      this.open = value;
    },
    open(value) {
      this.$emit("update:visible", value);
      if (value) {
        this.closeSiblings();
      }
      document.dispatchEvent(new CustomEvent("bv-toggled"));
    }
  },
  mounted() {
    this.onToggle = () => this.toggle();
    this.$el.addEventListener("bv-toggle", this.onToggle);
    if (this.accordion) {
      groups[this.accordion] = groups[this.accordion] || [];
      groups[this.accordion].push(this);
    }
    if (this.open) {
      document.dispatchEvent(new CustomEvent("bv-toggled"));
    }
  },
  beforeUnmount() {
    this.$el.removeEventListener("bv-toggle", this.onToggle);
    if (!this.accordion || !groups[this.accordion]) {
      return;
    }
    groups[this.accordion] = groups[this.accordion].filter((item) => item !== this);
  },
  methods: {
    toggle() {
      this.open = !this.open;
    },
    closeSiblings() {
      (groups[this.accordion] || []).forEach((item) => {
        if (item !== this) {
          item.open = false;
        }
      });
    }
  }
};
</script>
