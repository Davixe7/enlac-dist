import { _ as _sfc_main$1 } from "./BeneficiaryProfile-DwlPt_VL.js";
import { _ as _sfc_main$2 } from "./SponsorProfile-I-Zfkzrk.js";
import { _ as _sfc_main$3 } from "./PaymentConfigForm-bgV1kHMm.js";
import { B as createElementBlock, s as openBlock, N as createBaseVNode, v as createVNode } from "./index-CWFERgze.js";
import "./QImg-rNC6TNQu.js";
import "./QExpansionItem-nP4HDKiA.js";
import "./QItem-BznMsuGZ.js";
import "./candidate-store-BYiJqW4M.js";
import "./notify-C0vV80MO.js";
import "./QSelect-CdO7rmQp.js";
import "./QChip-Dg2XW8Hm.js";
import "./QMenu-TV7Dy755.js";
import "./position-engine-Bx-oY5RX.js";
import "./selection-0ZMIfoen.js";
import "./format-CnAOSoyw.js";
import "./QForm-BqjL-33W.js";
import "./QFile-RhSV2uLU.js";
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
