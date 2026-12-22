<template>
  <div class="form-group position-relative">
    <required-asterisk /><label v-uni-for="name" class="mr-2">{{ label }}</label>
    <date-pick
      :value="date"
      v-bind="datePickerConfig"
      :format="format"
      :input-attributes="inputAttributes"
      class="datePicker"
      @input="onPickerInput"
    >
      <template v-slot:default="{ open, inputValue }">
        <input
          type="text"
          v-bind="inputAttributes"
          :value="date || inputValue"
          :data-test="dataTest"
          :class="[classList, 'form-control']"
          @focus="onOpen(open)"
          @click="onOpen(open)"
          @change="onChangeHandler($event.target.value)"
        />
        <button
          v-if="date && !isReadOnly"
          type="button"
          @click="clear"
          class="vdpClearInput"
        ></button>
      </template>
    </date-pick>
    <div v-if="errors.length > 0" class="invalid-feedback d-block">
      <div v-for="(err, index) in errors" :key="index">{{ err }}</div>
    </div>
    <small v-if="helper" class="form-text text-muted">{{
      helper
    }}</small>
  </div>
</template>

<script>
import { createUniqIdsMixin } from "../uniqIds";
import ModelValueMixin from "./mixins/modelValue";
import moment from "moment-timezone";
import Mustache from "mustache";
import DatePicker from "./DatePicker.vue";
import ValidationMixin from "./mixins/validation";
import DataFormatMixin from "./mixins/DataFormat";
import { getUserDateFormat, getUserDateTimeFormat, getTimezone } from "../dateUtils";
import RequiredAsterisk from './common/RequiredAsterisk';

import Validator from "@chantouchsek/validatorjs";

const uniqIdsMixin = createUniqIdsMixin();
const checkFormats = ["YYYY-MM-DD", "MM/DD/YYYY", moment.ISO_8601];

Validator.register(
  "date_or_mustache",
  function (value, requirement, attribute) {
    let rendered = null;
    try {
      // Clear out any mustache statements
      rendered = Mustache.render(value, {});
    } catch (e) {
      rendered = value;
    }

    if (value !== rendered) {
      // contains mustache, so just give them the benefit of the doubt here
      return true;
    }

    if (value === "") {
      // Empty is ok, it just disables min/max
      return true;
    }

    return moment(value, checkFormats, true).isValid();
  },
  "Must be YYYY-MM-DD, ISO8601, or mustache syntax"
);

export default {
  components: {
    "date-pick": DatePicker,
    RequiredAsterisk,
  },
  name: "FormDatePicker",
  mixins: [ModelValueMixin, uniqIdsMixin, ValidationMixin, DataFormatMixin],
  props: {
    name: String,
    placeholder: String,
    label: String,
    error: [String, Boolean],
    helper: String,
    dataFormat: String,
    value: [String, Boolean, Date],
    ariaLabel: String,
    tabIndex: Number,
    inputClass: { type: [String, Array, Object], default: "form-control" },
    dataTest: {
      type: String,
      default: "date-picker"
    },
    disabled: {
      type: Boolean,
      default: false
    },
    minDate: { type: [String, Boolean], default: false },
    maxDate: { type: [String, Boolean], default: false },
    transientData: { type: Object, default: () => ({}) }
  },
  data() {
    // set to the browser's timezone because the vue-date-pick always works
    // with the browser's timezone
    moment.tz.setDefault(getTimezone());
    return {
      validatorErrors: [],
      date: "",
      onChangeDate: ""
    };
  },
  computed: {
    datePickerConfig() {
      return {
        format: this.format,
        displayFormat: this.format,
        pickTime: this.datepicker,
        parseDate: this.parsingInputDate,
        editable: !this.disabled,
        use12HourClock: this.datepicker,
        isDateDisabled: this.checkMinMaxDateDisabled
      };
    },
    inputAttributes() {
      return {
        class: `${this.inputClass}`,
        placeholder: this.placeholder,
        name: this.name,
        "aria-label": this.ariaLabel,
        "tab-index": this.tabIndex,
        disabled: this.disabled,
        readonly: this.isReadOnly
      };
    },
    datepicker() {
      return this.dataFormat === "datetime";
    },
    format() {
      if (this.datepicker) {
        const format = getUserDateTimeFormat();
        const unescaped = format.replace(/\[[^\]]*]/g, "");
        const hasTimePattern = /[Hh]{1,2}/.test(unescaped);
        if (!hasTimePattern) {
          return `${format} hh:mm A`;
        }
        return format;
      }
      return getUserDateFormat();
    },
    classList() {
      return {
        "is-invalid":
          (this.validator && this.validator.errorCount) || this.error
      };
    },
    errors() {
      if (this.error) {
        return [...this.validatorErrors, this.error];
      }
      return this.validatorErrors;
    }
  },
  watch: {
    validator: {
      deep: true,
      handler() {
        this.validatorErrors =
          this.validator && this.validator.errors.get(this.name)
            ? this.validator.errors.get(this.name)
            : [];
      }
    },
    currentValue(newValue) {
      this.updateValue(newValue);
    }
  },
  created() {
    Validator.register(
      "after_min_date",
      (value, requirement, attribute) => {
        return (
          this.parseDate(value) >=
          this.parseDate(this.minDate)
        );
      },
      "Must be after or equal Minimum Date"
    );
    this.updateValue(this.currentValue);
  },
  methods: {
    updateValue(newValue) {
      // allow to send empty value or null to Date and Datetime fields
      if (newValue === null || newValue === undefined) {
        this.date = '';
        return;
      }

      if (!!newValue && newValue.length > 0) {
        const date = moment.tz(newValue, checkFormats, true, getTimezone());
        if (!date.isValid()) {
          this.date = moment().format(this.format);
          return;
        }
        this.date = date.format(this.format);
      }
    },
    parseDate(val) {
      let date = false;

      if (typeof val === "string" && val !== "") {
        try {
          date = Mustache.render(val, this.validationData);
        } catch (error) {
          date = val;
        }

        date = moment(date, checkFormats, true);
        if (!date.isValid()) {
          date = false;
        }
      }

      return date;
    },
    parseDateToDate(val) {
      let date = "";

      if (typeof val === "string" && val !== "") {
        try {
          date = Mustache.render(val, this.validationData);
        } catch (error) {
          date = val;
        }

        date = moment(date, checkFormats, true);
        if (!date.isValid()) {
          date = "";
        } else {
          date = date.toDate();
        }
      }

      return date;
    },
    parsingInputDate(val) {
      const date = moment(val, this.format).local(true);
      // Check if user is typing, if the date is not valid, let the user continue
      if (!date.isValid()) return "";
      return date.toDate();
    },
    /*
    Function to be used for the DatePicker, to see if minDate and maxDate are
    1. Valid
    2. Within the range
    In the datepicker itself, this goes through a for loop to check if the dates that the user is seeing, are valid and
    acceptable
    @param {string, Date} date
    @returns {boolean}
     */
    checkMinMaxDateDisabled(date) {
      const minDate = !!this.minDate ? this.parseDateToDate(this.minDate) : "";
      const maxDate = !!this.maxDate ? this.parseDateToDate(this.maxDate) : "";
      // If minDate and maxDate are not defined, return. This would be the default case
      if (minDate.length === 0 && maxDate.length === 0) return;
      if (!!minDate && !!maxDate) {
        return !(date >= minDate && date <= maxDate);
      }
      // If minDate is defined but maxDate not defined, block the dates before minDate is defined
      if (!!minDate && maxDate.length === 0) return date < minDate;
      // If maxDate is defined but minDate not defined, block the dates after maxDate is defined
      if (minDate.length === 0 && !!maxDate) return date > maxDate;
    },
    isDateAndValueTheSame() {
      if (!this.date && !this.currentValue) {
        return true;
      }

      const currentDate = moment(this.date, this.datePickerConfig.format);
      const currentValue = this.currentValue ? moment(this.currentValue) : null;
      const comparatorString = this.dataFormat !== "datetime" ? "day" : null;

      return currentDate.isSame(currentValue, comparatorString);
    },
    submitDate() {
      if (this.onChangeDate !== "") {
        this.date = this.onChangeDate;
      }
      if (this.currentValue && !this.date) {
        this.emitModel("");
      }

      if (this.isDateAndValueTheSame()) return;
      const newDate =
        this.dataFormat === "date"
          ? moment.utc(this.date, this.datePickerConfig.format)
          : moment(this.date, this.datePickerConfig.format);
      // Check if the date that the user inputted, is valid against the minDate set
      if (newDate.isBefore(this.parseDateToDate(this.minDate))) return null;
      // Check if the date that the user inputted, is valid against the maxDate set
      if (newDate.isAfter(moment(this.parseDateToDate(this.maxDate)))) return null;
      if (this.dataFormat === "datetime") {
        // we must change the date timezone to the user timezone, then convert it to ISOString
        // e.g. browser at UTC-4, newDate is 2023-03-17 12:16:00, we must convert it to 2023-03-17 12:16:00 UTC-7
        // then convert it to ISOString
        const fixedDate = moment.tz(newDate, getTimezone()); // user tz
        this.emitModel(fixedDate.toISOString());
      } else {
        this.emitModel(newDate.toISOString());
      }
    },
    onPickerInput(value) {
      this.date = value;
      this.submitDate();
    },
    onOpen(open) {
      this.onChangeDate = "";
      if (typeof open === "function") {
        open();
      }
    },
    clear() {
      this.date = "";
      this.emitModel("");
    },
    onChangeHandler(userText) {
      if (userText) {
        const userDate = moment(userText, [...checkFormats, this.format], true);
        if (userDate.isValid()) {
          this.onChangeDate = userDate.format(this.format);
          this.submitDate();
        }
      }
    }
  }
};
</script>

<style>
.vdpHeadCell {
  padding: 0.3em 0.4em 1.8em;
}
.datePicker {
  display: block !important;
}
.vdpOuterWrap.vdpFloating {
  z-index: 5;
}
</style>
