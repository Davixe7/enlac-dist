import { Q as QPage } from "./QPage-DQNlwtCW.js";
import { _ as _sfc_main$1 } from "./BeneficiaryProfile-DOgAvQHu.js";
import { q as createBlock, s as openBlock, t as withCtx, v as createVNode, M as resolveComponent } from "./index-CqYgjjqW.js";
import "./QImg-BpXYn-Ny.js";
import "./QExpansionItem-gZ6J9L2K.js";
import "./QItem-ByMHojh5.js";
import "./candidate-store-DFBCSm-C.js";
import "./notify-DinPyLi_.js";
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
