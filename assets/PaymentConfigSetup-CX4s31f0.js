import { _ as _sfc_main$1 } from "./BeneficiaryProfile-D6eqFCe7.js";
import { _ as _sfc_main$2 } from "./SponsorProfile-DdLaymDF.js";
import { _ as _sfc_main$3 } from "./PaymentConfigForm-DIVc-NLe.js";
import { B as createElementBlock, s as openBlock, N as createBaseVNode, v as createVNode } from "./index-Ch7ahFXu.js";
import "./QImg-iGH72Ydm.js";
import "./QExpansionItem-DGS0Mcx9.js";
import "./QItem-t26KGvWX.js";
import "./candidate-store-8BDJ8HDQ.js";
import "./notify-D97HyxJ1.js";
import "./QSelect-K03BpA4O.js";
import "./QChip-uJbGjit3.js";
import "./QMenu-DBYpjlQB.js";
import "./position-engine-D3v-Wgp0.js";
import "./selection-D-Ip2avX.js";
import "./format-CnAOSoyw.js";
import "./QForm-mBwFJFlB.js";
import "./QFile-DTu4ArpB.js";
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
