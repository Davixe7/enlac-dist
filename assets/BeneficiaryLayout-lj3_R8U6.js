import { Q as QPage } from "./QPage-C5D22T0x.js";
import { _ as _sfc_main$1 } from "./BeneficiaryProfile-BCdfwAZJ.js";
import { q as createBlock, s as openBlock, t as withCtx, v as createVNode, M as resolveComponent } from "./index-C6VFACjh.js";
import "./QImg-DuLKwaSm.js";
import "./QExpansionItem-BL5LYklf.js";
import "./QItem-D3v94gYj.js";
import "./candidate-store-Ys9YfT_9.js";
import "./notify-Bj6mr7LZ.js";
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
