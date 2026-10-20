import { _ as _sfc_main$1 } from "./BeneficiaryProfile-BCdfwAZJ.js";
import { _ as _sfc_main$2 } from "./SponsorProfile-mZqHaMjT.js";
import { _ as _sfc_main$3 } from "./PaymentConfigForm-DmA4GMvZ.js";
import { B as createElementBlock, s as openBlock, N as createBaseVNode, v as createVNode } from "./index-C6VFACjh.js";
import "./QImg-DuLKwaSm.js";
import "./QExpansionItem-BL5LYklf.js";
import "./QItem-D3v94gYj.js";
import "./candidate-store-Ys9YfT_9.js";
import "./notify-Bj6mr7LZ.js";
import "./QSelect-CGBQBfd_.js";
import "./QChip-Fq3cOEJg.js";
import "./QMenu-D9LXutVb.js";
import "./position-engine-Bw7XoXh4.js";
import "./selection-CK0W0T0R.js";
import "./format-CnAOSoyw.js";
import "./QForm-_L0sWBUa.js";
import "./QFile-BAWmJB1Y.js";
const _hoisted_1 = { class: "row q-col-gutter-x-md" };
const _hoisted_2 = { class: "col-12 col-sm-6 col-md-3" };
const _hoisted_3 = { class: "col-12 col-sm-6 col-md-3" };
const _hoisted_4 = { class: "col-12 col-md-6" };
const _sfc_main = {
  __name: "PaymentConfigSetup",
  props: ["candidateId", "sponsorId"],
  setup(__props) {
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("div", _hoisted_1, [
        createBaseVNode("div", _hoisted_2, [
          createVNode(_sfc_main$1, { candidateId: __props.candidateId }, null, 8, ["candidateId"])
        ]),
        createBaseVNode("div", _hoisted_3, [
          createVNode(_sfc_main$2, { sponsorId: __props.sponsorId }, null, 8, ["sponsorId"])
        ]),
        createBaseVNode("div", _hoisted_4, [
          createVNode(_sfc_main$3, {
            candidateId: __props.candidateId,
            sponsorId: __props.sponsorId,
            onSave: _cache[0] || (_cache[0] = ($event) => _ctx.$router.push(`/beneficiarios/${__props.candidateId}/cuotas`))
          }, null, 8, ["candidateId", "sponsorId"])
        ])
      ]);
    };
  }
};
export {
  _sfc_main as default
};
