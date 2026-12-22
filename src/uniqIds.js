let counter = 0;

function idFor(vm, key) {
  if (!vm._uniIds) {
    vm._uniIds = {};
  }
  const name = String(key);
  if (!vm._uniIds[name]) {
    counter += 1;
    vm._uniIds[name] = `uni-${counter}`;
  }
  return vm._uniIds[name];
}

function applyId(el, binding) {
  el.id = idFor(binding.instance, binding.value);
}

function applyFor(el, binding) {
  el.setAttribute("for", idFor(binding.instance, binding.value));
}

export function createUniqIdsMixin() {
  return {
    directives: {
      uniId: {
        mounted: applyId,
        updated: applyId
      },
      uniFor: {
        mounted: applyFor,
        updated: applyFor
      }
    }
  };
}
