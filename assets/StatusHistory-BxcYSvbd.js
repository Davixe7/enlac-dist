import { Q as QTable } from "./QTable-DeA1c-o8.js";
import { Q as QPage } from "./QPage-DQNlwtCW.js";
import { r as ref, K as onMounted, w as watch, q as createBlock, t as withCtx, V as api, s as openBlock, N as createBaseVNode, v as createVNode } from "./index-CqYgjjqW.js";
import { d as date } from "./date-baK94mIP.js";
import { _ as _sfc_main$1 } from "./EnlacDate-BwRs7E0l.js";
import { _ as _sfc_main$2 } from "./BeneficiarySelect-B23AIwL0.js";
import "./QVirtualScroll-D3-B6jtI.js";
import "./QList-cjalnc9o.js";
import "./QMarkupTable-BKTwTbW6.js";
import "./QSelect-CkGtmqR5.js";
import "./QChip-CGSrXHIZ.js";
import "./QItem-ByMHojh5.js";
import "./QMenu-d611Vjo5.js";
import "./position-engine-NPx6N-iT.js";
import "./selection-BreJ-8Ir.js";
import "./format-CnAOSoyw.js";
import "./use-fullscreen-CdanexGa.js";
import "./QDate-BcnifgWA.js";
import "./use-render-cache-DRJWLz-b.js";
import "./use-datetime-CWx8efsG.js";
import "./QPopupProxy-DFjWjzzj.js";
import "./ClosePopup-U6iJ2j8s.js";
import "./datetime-Dvln09A7.js";
const _hoisted_1 = { class: "row q-mb-lg" };
const _hoisted_2 = { class: "col-12 col-md-6 flex items-end q-gutter-x-md" };
const _sfc_main = {
  __name: "StatusHistory",
  setup(__props) {
    const today = /* @__PURE__ */ new Date();
    const startDate = ref(date.formatDate(date.subtractFromDate(today, { months: 1 })));
    const endDate = ref(date.formatDate(today, "YYYY-MM-DD"));
    const candidateId = ref(null);
    const statuses = ref({});
    const loading = ref(false);
    const rows = ref([]);
    const columns = [
      { name: "date", label: "Fecha", field: "created_at", align: "left" },
      { name: "name", label: "Beneficiario", field: (row) => row.candidate?.full_name, align: "left" },
      { name: "name", label: "Autor", field: (row) => row.author?.full_name ?? "No disponible", align: "left" },
      { name: "status", label: "Estatus", field: (row) => statuses.value.get(row.status), align: "left" }
    ];
    async function fetchRows() {
      try {
        loading.value = true;
        let params = {
          start_date: startDate.value,
          end_date: endDate.value,
          candidate_id: candidateId.value
        };
        let response = (await api.get("candidate_statuses")).data.data;
        statuses.value = new Map(response.map((s) => [s.value, s.label]));
        rows.value = (await api.get("candidate_status_logs", { params })).data.data;
      } catch (error) {
        console.log(error);
      } finally {
        loading.value = false;
      }
    }
    onMounted(() => {
      fetchRows();
    });
    watch(startDate, () => fetchRows());
    watch(endDate, () => fetchRows());
    watch(candidateId, () => fetchRows());
    return (_ctx, _cache) => {
      return openBlock(), createBlock(QPage, null, {
        default: withCtx(() => [
          _cache[3] || (_cache[3] = createBaseVNode("h1", { class: "page-title" }, "Historico de Cambios de Estado del Beneficiario", -1)),
          createBaseVNode("div", _hoisted_1, [
            createBaseVNode("div", _hoisted_2, [
              createVNode(_sfc_main$1, {
                modelValue: startDate.value,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => startDate.value = $event)
              }, null, 8, ["modelValue"]),
              createVNode(_sfc_main$1, {
                modelValue: endDate.value,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => endDate.value = $event)
              }, null, 8, ["modelValue"]),
              createVNode(_sfc_main$2, {
                modelValue: candidateId.value,
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => candidateId.value = $event)
              }, null, 8, ["modelValue"])
            ])
          ]),
          createVNode(QTable, {
            pagination: { rowsPerPage: 0 },
            rows: rows.value,
            columns,
            flat: "",
            bordered: ""
          }, null, 8, ["rows"])
        ]),
        _: 1
      });
    };
  }
};
export {
  _sfc_main as default
};
