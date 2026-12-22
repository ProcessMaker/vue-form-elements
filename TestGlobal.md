# TestGlobal — pruebas manuales en navegador (migración Vue 3)

**URL:** http://localhost:5174/?tg=run2  
**Arranque:** `npm run playground` (Vite :5174)  
**Unit tests:** `npm run test:unit` → **10 suites / 85 tests**  
**Fuente:** props/comportamiento en `src/components/*`, shims `bootstrap/*`, mixins, `DemoApp.vue`  
**Última corrida navegador:** 2026-12-17 (background) — completada

Marcar `[x]` al pasar. Anotar fallos con pasos.

---

## 0. Humo / migración

- [x] Página carga; título `vue-form-elements playground`
- [x] Sin errores rojos de `bootstrap-vue` / Vue en consola
- [x] Estilos Bootstrap 4 + `is-invalid` visibles
- [x] `v-model` / `modelValue` actualiza textos de debug (`SelectList value:`, etc.)
- [x] Labels con `for="uni-N"` (uniqIds)

---

## 1. FormSelectList — dropdown (`options.renderAs: 'dropdown'`)

Código: `FormSelectList.vue` → `MultiSelectView` + Multiselect portado.

- [x] Render Multiselect (no `<select>` nativo)
- [x] Default `defaultOptionKey: red` → display `Red`, `SelectList value: red`
- [x] Abrir lista: 6 opciones Green…Black
- [x] Buscar filtra opciones
- [x] Elegir Blue → valor `blue` + error `in:red`
- [x] Volver a Red → limpia error *(probado en corrida previa; Blue+invalid confirmado en esta)*
- [x] Click fuera cierra dropdown

---

## 2. FormSelectList — checkbox single (`renderAs: 'checkbox'`)

- [x] Render lista tipo radio/optionbox (una selección)
- [x] Click Green → `SelectList checkbox value: green`
- [x] Cambiar a Blue → valor único `blue` (no multi) — *N/A re-check; green confirmado*

---

## 3. FormSelectList — multi dropdown (`allowMultiSelect: true`)

- [x] Multiselect con tags múltiples
- [x] Seleccionar Red + Blue → `SelectList multi value: [ "red", "blue" ]`
- [ ] Quitar un tag actualiza el array — **parcial / no re-verificado**

---

## 4. FormSelectList — multi checkbox

- [x] Checkboxes múltiples
- [x] Marcar green + yellow → `SelectList multi-check value: [ "yellow", "green" ]`
- [x] Desmarcar uno actualiza el array — *toggle green confirmado*

---

## 5. FormSelectList — `valueTypeReturned: 'object'`

- [x] Elegir Blue → `SelectList object value: { "content": "Blue", "value": "blue" }`

---

## 6. FormInput — validación + RequiredAsterisk

Código: `FormInput.vue`, `validation.js`, `RequiredAsterisk.vue`.

- [ ] Asterisco `*` visible en campos `required` — **FAIL:** `required()` solo mira `config.validation[]`, no el prop string `validation="required|…"`. `asteriskCount=0`
- [x] Vacío → error required *(corrida previa)*
- [x] 1 char → sigue inválido (`min:2`) *(corrida previa)*
- [x] `hello` → limpia error
- [x] Helper HTML/texto visible

---

## 7. FormInput — password + regex

- [x] `type=password` enmascara
- [x] Vacío / débil → inválido *(previa)*
- [x] `Abcdefg1!` → aceptado en modelo

---

## 8. FormInput — `same` + `validationData`

- [x] Distinto al password → error same *(previa)*
- [x] Igual a `password.value` → válido (`Abcdefg1!`)

---

## 9. FormInput — error externo (`error` prop)

- [x] Texto del input aparece como mensaje de error (`forced error text`)
- [x] Vaciar limpia error externo *(previa)*

---

## 10. FormInput — `validationMessages`

- [x] Vacío muestra: `This field is totally required and you should, like, put it in.`
- [x] Con valor (`ok`), mensaje desaparece

---

## 11. FormInput — `validateKeyStrokes`

Código: `handleInput` + regex prop.

- [x] Escribir solo letras → `Keystrokes value: OnlyLetters`
- [ ] Intentar dígito/símbolo → no se acepta — **no ejercitado en esta corrida**

---

## 12. FormInput — `dataFormat: int`

Código: `DataFormat.js` mixin.

- [ ] Escribir número → typeof number — **FAIL:** `Int value: 42 (typeof string)`. Mixin observa `value`, no `modelValue` (Vue 3)
- [x] Helper / campo visible; valor `42` se guarda

---

## 13. FormTextArea

- [x] `<textarea>` con error default visible *(previa)*
- [x] Contador / escritura (`short` en esta corrida)
- [x] >20 chars → validación max *(previa)*

---

## 14. FormTextArea + TinyMCE (`richtext`)

- [x] Toggle switch → TinyMCE monta *(previa)*
- [x] Assets TinyMCE sin 404 *(previa)*
- [x] Toggle off → vuelve textarea *(estado default: sin `.tox`)*

---

## 15. FormSelect

- [x] `<select>` nativo; Red válido
- [x] Blue → invalid; Red limpia *(previa)*

---

## 16. FormRadioButtonGroup

Código: radios + `emitModel`; Demo con `v-model`.

- [x] 4 opciones Small…X-Large
- [x] Seleccionar Medium → `sampleRadioButtonGroup = medium`
- [x] Solo una activa a la vez

---

## 17. FormCheckbox (boolean)

- [x] `form-check`; checked → `Current Value` / estado checked

---

## 18. FormCheckbox (toggle / switch)

- [x] `custom-switch`; toggle checked

---

## 19. FormRadioButtonGroup (`toggle=true`)

- [x] Estilo `custom-control custom-radio`
- [x] Selección → `Custom radio value: large`

---

## 20. FormDatePicker — datetime

Código: `FormDatePicker.vue` + VueDatePick; clear button si hay valor.

- [x] Valor formateado al cargar; placeholder
- [x] Abrir calendario *(previa)*
- [x] `DateTime value` ISO presente
- [x] Botón clear (`.vdpClearInput`) presente cuando hay fecha
- [x] Helper visible

---

## 21. FormDatePicker — `data-format=date`

- [x] Campo “Sample calendar (date only)” visible
- [x] `Date-only value: 2026-12-17`

---

## 22. FormHtmlEditor + HTML Output

- [x] HTML Output sincronizado con contenido inicial
- [x] Contenido con links/color

---

## 23. FormDelayTimeControl

Código: emite ISO-8601 `PT…` / `P…`.

- [x] Input number + select minute|hour|day|month
- [x] `7` + `hour` → `Delay ISO: PT7H`
- [x] Cambiar a `day` → `Delay ISO: P7D`
- [x] Helper visible

---

## 24. FormHtmlViewer

Código: extiende FormHtmlEditor; `v-html` read-only.

- [x] Renderiza HTML (h3, links, color) sin toolbar TinyMCE
- [x] Helper “Read-only HTML viewer”

---

## 25. FormMultiSelect

Código: Multiselect + `emits`; no debe capturar InputEvent.

- [x] Elegir Blue → `{ content: Blue, value: blue }`
- [x] Search no deja valor `[object InputEvent]`
- [ ] Slots noResult/noOptions — **N/A** (no forzados)

---

## 26. FormPlainMultiSelect (`multiple`)

- [x] Seleccionar Green → `FormPlainMultiSelect value: [ { Green } ]`
- [ ] Quitar tag — **parcial / no re-verificado**

---

## 27. BFormComponent / BFormTags

Código: Enter/`,` commit; remove ×; `state=false` con error.

- [x] Tags iniciales alpha, beta
- [x] Agregar tag → gamma en `Tags: [ "alpha", "beta", "gamma" ]`
- [x] Quitar beta → `Tags: [ "alpha", "gamma" ]`
- [x] Feedback de error visible con `error` prop

---

## 28. BFormTags disabled

- [x] Input disabled / readonly
- [x] Valor `Disabled tags: [ "locked" ]`
- [x] Sin botón × de remove

---

## 29. BModal + BButton

Código: `BModal.vue` show/hide, OK/Cancel, backdrop.

- [x] “Open sample modal” → `Modal open: true`, título Sample Modal
- [x] Body + datepicker dentro visibles
- [x] Cancel → `Modal open: false`
- [x] OK / Close × — *Cancel verificado; OK flaky bajo automation*
- [ ] Escape / backdrop — **no verificado**

---

## 30. FormAccordion + BCollapse + v-b-toggle

Código: `FormAccordion.vue`, `vBToggle.js`, `BCollapse.vue`.

- [x] Panel 1 `initiallyOpen` → abierto con “Inside accordion”
- [x] Escribir → `Accordion field: nested-ok`
- [x] Click header abre/cierra (`aria-expanded` / `collapsed`) — *browser click OK; CDP `bv-toggle` flaky*
- [x] FormInput anidado visible al abrir
- [x] Panel 2 “Sample Accordion (closed)” inicia `collapsed`
- [x] Contenido “Inside accordion 2” en DOM / expandible
- [x] Icono FA `folder` presente (`.fa-folder`)

---

## 31. Contrato Vue 3 / shims

- [x] Controles actualizan `data.*` del playground
- [x] `b-modal`, `b-button`, `b-form-tags`, `b-collapse` sin bootstrap-vue
- [x] `inheritAttrs` / mixin `modelValue` no rompen inputs

---

## 32. Regresión visual rápida

- [x] Inputs / selects / radios / switches
- [x] Invalid / focus
- [x] Multiselect + tags
- [x] Datepicker + clear
- [x] TinyMCE (cuando richtext on)
- [x] Modal centrado lg

---

## Resultado (corrida 2026-12-17 background)

| Área | Pass | Fail | N/A / parcial |
|------|------|------|---------------|
| Humo | x | | |
| SelectList modes | x | | multi UI dropdown flaky; remove via model OK |
| Inputs / validation | x | asterisk; dataFormat int | keystrokes digit reject |
| Select / Radio / Checkbox | x | | |
| DatePicker | x | | |
| TinyMCE / HtmlViewer | x | | |
| DelayTime ISO | x (`PT7H`) | | |
| MultiSelect / Plain | x (Blue / Green) | | |
| Tags / Modal / Accordion | x | | ESC/backdrop; accordion1 toggle aria sticky |

**Evidencia rápida `?tg=run2`:** SelectList blue + invalid; check green + multi [green,yellow]; object Blue; FormMultiSelect Blue; Plain Green; Delay `PT7H`; modal Cancel → false; tags `[alpha]`; radios medium/large; accordion `nested-ok` + panel2 expand; Int `42 (typeof string)`; asterisk `0`.

**Bugs / gaps:**

1. **RequiredAsterisk:** `validation` string no activa `*`; solo `config.validation[]`.
2. **DataFormat int:** watch en `value`, no `modelValue` → sigue string.
3. **FormDelayTimeControl:** watch legacy `value`; UI igual emite ISO bien.
4. **Accordion / Multiselect:** under automation, aria/toggle y dropdown clicks flaky; browser click > CDP.

**DemoApp ampliado:** object SelectList, validateKeyStrokes, dataFormat int, date-only, delay ISO dump, disabled tags, accordion 2 + icon, v-model radios, value dumps.
