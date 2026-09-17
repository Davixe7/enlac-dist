import { Q as QPage } from "./QPage-EWCamFsu.js";
import { _ as _sfc_main$1 } from "./BeneficiaryProfile-D6eqFCe7.js";
import { q as createBlock, s as openBlock, t as withCtx, v as createVNode, M as resolveComponent } from "./index-Ch7ahFXu.js";
import "./QImg-iGH72Ydm.js";
import "./QExpansionItem-DGS0Mcx9.js";
import "./QItem-t26KGvWX.js";
import "./candidate-store-8BDJ8HDQ.js";
import "./notify-D97HyxJ1.js";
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
