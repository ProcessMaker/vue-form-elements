<script>
import VueDatePick from "./date-pick/VueDatePick.vue";
import "./date-pick/vueDatePick.scss";

/*
 * Port of vue-date-pick (MIT, Damir Brekalo) with the existing focus fix for modals.
 */
export default {
  name: "DatePick",
  extends: VueDatePick,
  methods: {
    addCloseEvents() {
      if (!this.closeEventListener) {
        this.closeEventListener = (e) => this.inspectCloseEvent(e);
        ["click", "keyup"].forEach((eventName) =>
          document.addEventListener(eventName, this.closeEventListener)
        );
      }
    },
    removeCloseEvents() {
      if (this.closeEventListener) {
        ["click", "keyup"].forEach((eventName) =>
          document.removeEventListener(eventName, this.closeEventListener)
        );
        this.closeEventListener = null;
      }
    }
  }
};
</script>
