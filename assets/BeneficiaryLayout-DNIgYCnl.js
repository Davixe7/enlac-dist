import { Q as QPage } from "./QPage-BzBNqXpP.js";
import { _ as _sfc_main$1 } from "./BeneficiaryProfile-N9DKjzOQ.js";
import { q as createBlock, s as openBlock, t as withCtx, v as createVNode, M as resolveComponent } from "./index-KsuDq0b9.js";
import "./QImg-CdwT-xMm.js";
import "./QExpansionItem-DZZg8sQW.js";
import "./QItem-BfjefA0B.js";
import "./candidate-store-DIAcsUZ2.js";
import "./notify-Bh7KoFk2.js";
const _sfc_main = {
  __name: "BeneficiaryLayout",
  props: {
    candidateId: { required: true }
  },
  setup(__props) {
    return (_ctx, _cache) => {
      const _component_router_view = resolveComponent("router-view");
      return openBlock(), createBlock(QPage, null, {
        default: withCtx(() => [
          createVNode(_sfc_main$1, {
            candidateId: __props.candidateId,
            class: "q-mb-lg"
          }, null, 8, ["candidateId"]),
          createVNode(_component_router_view)
        ]),
        _: 1
      });
    };
  }
};
export {
  _sfc_main as default
};
