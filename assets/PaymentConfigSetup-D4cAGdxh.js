import { _ as _sfc_main$1 } from "./BeneficiaryProfile-N9DKjzOQ.js";
import { _ as _sfc_main$2 } from "./SponsorProfile-DVl6CMMc.js";
import { _ as _sfc_main$3 } from "./PaymentConfigForm-ELEaDvRl.js";
import { B as createElementBlock, s as openBlock, N as createBaseVNode, v as createVNode } from "./index-KsuDq0b9.js";
import "./QImg-CdwT-xMm.js";
import "./QExpansionItem-DZZg8sQW.js";
import "./QItem-BfjefA0B.js";
import "./candidate-store-DIAcsUZ2.js";
import "./notify-Bh7KoFk2.js";
import "./QSelect-DYR4A-c8.js";
import "./QChip-dgMy1yr_.js";
import "./QMenu-Bm8iV1Z4.js";
import "./position-engine-CEI8Uwkv.js";
import "./selection-DAeox4ay.js";
import "./format-CnAOSoyw.js";
import "./QForm-CilWkXFY.js";
import "./QFile-CHvE-IcT.js";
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
