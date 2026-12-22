<template>
  <div class="multiselect" :class="{ 'multiselect--disabled': disabled, 'multiselect--active': open }">
    <div class="multiselect__tags" @click="open = !disabled && !open">
      <span v-if="multiple && selectedList.length" class="multiselect__tags-wrap">
        <span v-for="(item, index) in selectedList" :key="track(item) + index" class="multiselect__tag">
          {{ textOf(item) }}
          <button
            type="button"
            class="multiselect__tag-icon"
            :aria-label="`Remove ${textOf(item)}`"
            @click.stop="remove(item)"
          >×</button>
        </span>
      </span>
      <span v-else-if="!multiple && selectedList.length" class="multiselect__single">{{ textOf(selectedList[0]) }}</span>
      <input
        v-model="query"
        class="multiselect__input"
        :placeholder="selectedList.length ? '' : placeholder"
        :disabled="disabled"
        :name="name"
        @focus="open = true"
        @input="onSearch"
      >
    </div>
    <div v-if="open" class="multiselect__content-wrapper">
      <ul class="multiselect__content">
        <li v-if="loading" class="multiselect__option">Loading...</li>
        <li
          v-for="(option, index) in filtered"
          :key="track(option) + index"
          class="multiselect__option"
          :class="{ 'multiselect__option--selected': isSelected(option) }"
          @click="choose(option)"
        >
          {{ textOf(option) }}
        </li>
        <li v-if="!loading && query && !filtered.length" class="multiselect__option">
          <slot name="noResult">No elements found.</slot>
        </li>
        <li v-if="!loading && !query && !filtered.length" class="multiselect__option">
          <slot name="noOptions">No data available.</slot>
        </li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: "Multiselect",
  emits: ["input", "update:modelValue", "search-change"],
  props: {
    modelValue: { default: undefined },
    value: { default: undefined },
    options: { type: Array, default: () => [] },
    multiple: { type: Boolean, default: false },
    trackBy: { type: String, default: "value" },
    label: { type: String, default: "content" },
    placeholder: { type: String, default: "" },
    disabled: { type: Boolean, default: false },
    loading: { type: Boolean, default: false },
    name: { type: String, default: null },
    searchable: { type: Boolean, default: true }
  },
  data() {
    return { open: false, query: "" };
  },
  computed: {
    bound() {
      return this.modelValue !== undefined ? this.modelValue : this.value;
    },
    selectedList() {
      if (this.bound === null || typeof this.bound === "undefined" || this.bound === "") {
        return [];
      }
      return Array.isArray(this.bound) ? this.bound : [this.bound];
    },
    filtered() {
      const query = this.query.toLowerCase();
      if (!query) {
        return this.options;
      }
      return this.options.filter((option) => this.textOf(option).toLowerCase().includes(query));
    }
  },
  methods: {
    textOf(option) {
      if (option && typeof option === "object") {
        return String(option[this.label] ?? option.content ?? option[this.trackBy] ?? "");
      }
      return String(option ?? "");
    },
    track(option) {
      if (option && typeof option === "object") {
        return String(option[this.trackBy] ?? this.textOf(option));
      }
      return String(option ?? "");
    },
    isSelected(option) {
      return this.selectedList.some((item) => this.track(item) === this.track(option));
    },
    emit(next) {
      this.$emit("input", next);
      this.$emit("update:modelValue", next);
    },
    choose(option) {
      if (this.multiple) {
        const next = this.isSelected(option)
          ? this.selectedList.filter((item) => this.track(item) !== this.track(option))
          : this.selectedList.concat(option);
        this.emit(next);
        return;
      }
      this.emit(option);
      this.open = false;
      this.query = "";
    },
    remove(option) {
      this.emit(this.selectedList.filter((item) => this.track(item) !== this.track(option)));
    },
    onSearch() {
      this.$emit("search-change", this.query);
    }
  }
};
</script>
