<template>
  <div class="form-group">
    <required-asterisk />
    <label v-uni-for="label">{{ label }} </label>
    <div v-if="richtext" :class="classList" v-uni-id="label">
      <div v-if="readonly" v-html="currentValue"></div>
      <div v-else>
        <editor
          v-if="!readonly && editorActive"
          class="editor"
          v-bind="objectOfAttrs"
          :model-value="currentValue"
          :init="editorSettings"
          :name="name"
          @update:model-value="emitModel($event)"
        />
      </div>
    </div>
    <textarea
      v-else
      v-uni-id="label"
      v-bind="objectOfAttrs"
      class="form-control"
      :rows="rows"
      :readonly="readonly"
      :class="classList"
      :name="name"
      :value="currentValue"
      @input="emitModel($event.target.value)"
    />
    <display-errors
      v-if="error || (validator && validator.errorCount)"
      :name="name"
      :error="error"
      :validator="validator"
    />
    <small v-if="helper" class="form-text text-muted">{{ helper }}</small>
  </div>
</template>

<script>
import { createUniqIdsMixin } from "../uniqIds";
import ModelValueMixin from "./mixins/modelValue";
import throttle from "lodash/throttle";
import ValidationMixin from "./mixins/validation";
import DisplayErrors from "./common/DisplayErrors";
import Editor from "./Editor";
import RequiredAsterisk from './common/RequiredAsterisk';
import { onApp } from "../eventBus";

const uniqIdsMixin = createUniqIdsMixin();

export default {
  components: {
    DisplayErrors,
    Editor,
    RequiredAsterisk,
  },
  mixins: [ModelValueMixin, uniqIdsMixin, ValidationMixin],
  inheritAttrs: false,
  props: [
    "label",
    "error",
    "name",
    "value",
    "helper",
    "controlClass",
    "richtext",
    "readonly",
    "rows",
    "transientData"
  ],
  data() {
    return {
      objectOfAttrs: {
        placeholder: this.$attrs.placeholder,
        "aria-label": this.$attrs["aria-label"],
        "data-cy": this.$attrs["data-cy"],
        tabindex: this.$attrs.tabindex
      },
      editorSettings: {
        inline: false,
        statusbar: false,
        content_style:
          "body { font-family: Arial; } .pagebreak { border: 1px solid #ccc; }",
        menubar: false,
        plugins: ["link", "lists", "image"],
        toolbar: `undo redo | link image pagebreak | styleselect | bold italic forecolor |
           alignleft aligncenter alignright alignjustify | bullist numlist outdent indent`,
        skin: false,
        content_css: false,
        relative_urls: false,
        remove_script_host: false,
        init_instance_callback: (editor) => {
          this.editorInstance = editor;
          this.setHeight();
        },
        setup: (editor) => {
          editor.on("blur", () => {
            this.$emit("blur");
          });
          editor.ui.registry.addButton("pagebreak", {
            tooltip: this.$t("Insert Page Break For PDF"),
            icon: "page-break",
            onAction: function (_) {
              editor.insertContent(
                "<hr class='pagebreak' style='page-break-after: always;' />"
              );
            }
          });
        }
      },
      editorInstance: null,
      editorActive: true
    };
  },
  computed: {
    classList() {
      return {
        "is-invalid":
          (this.validator && this.validator.errorCount) || this.error,
        [this.controlClass]: !!this.controlClass,
        richtext: this.richtext && !this.readonly
      };
    },
    height() {
      if (!this.rows) {
        return false;
      }
      return String(parseInt(this.rows) * 55) + "px";
    }
  },
  watch: {
    rows: {
      handler() {
        this.setHeight();
      },
      immediate: true
    },
    name() {
      this.rebootEditor();
    }
  },
  created() {
    this.rebootEditor = throttle(() => {
      this.editorActive = false;
      this.$nextTick(() => {
        this.editorActive = true;
      });
    }, 500);
  },
  mounted() {
    this.removeModalListener = onApp("modal-shown", () => {
      this.rebootEditor();
    });
  },
  beforeUnmount() {
    if (this.removeModalListener) {
      this.removeModalListener();
    }
  },
  methods: {
    setHeight() {
      if (!this.editorInstance) {
        return;
      }
      if (!this.rows) {
        return;
      }
      if (
        this.editorInstance.getContainer() &&
        this.editorInstance.getContainer().style
      ) {
        this.editorInstance.getContainer().style.height = this.height;
      }
    }
  }
};
</script>

<style lang="scss">
.form-group .richtext {
  height: auto;
  :focus {
    outline: 0 !important;
  }

  .editor {
    border: 1px solid #ccc;
    border-top: 0;
  }
}
</style>

