import { c as createComponent, h } from "./index-Ch7ahFXu.js";
const QSpace = createComponent({
  name: "QSpace",
  setup() {
    const space = h("div", { class: "q-space" });
    return () => space;
  }
});
export {
  QSpace as Q
};
