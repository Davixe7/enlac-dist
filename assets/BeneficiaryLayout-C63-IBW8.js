import { Q as QPage } from "./QPage-CnD1RTQd.js";
import { _ as _sfc_main$1 } from "./BeneficiaryProfile-DwlPt_VL.js";
import { q as createBlock, s as openBlock, t as withCtx, v as createVNode, M as resolveComponent } from "./index-CWFERgze.js";
import "./QImg-rNC6TNQu.js";
import "./QExpansionItem-nP4HDKiA.js";
import "./QItem-BznMsuGZ.js";
import "./candidate-store-BYiJqW4M.js";
import "./notify-C0vV80MO.js";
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
