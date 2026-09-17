import { r as ref, K as onMounted, B as createElementBlock, s as openBlock, N as createBaseVNode, v as createVNode, G as QBtn, t as withCtx, Q as QIcon, F as Fragment, V as api } from "./index-Ch7ahFXu.js";
import { Q as QTd } from "./QTd-Dif8OvOK.js";
import { Q as QTable } from "./QTable-BMYNCiL8.js";
import "./QVirtualScroll-C1phm_4X.js";
import "./QList-CLKglWHW.js";
import "./QMarkupTable-DrON-fqq.js";
import "./QSelect-K03BpA4O.js";
import "./QChip-uJbGjit3.js";
import "./QItem-t26KGvWX.js";
import "./QMenu-DBYpjlQB.js";
import "./position-engine-D3v-Wgp0.js";
import "./selection-D-Ip2avX.js";
import "./format-CnAOSoyw.js";
import "./use-fullscreen-bEqGeOIo.js";
const _hoisted_1 = { class: "flex justify-between items-center q-mb-md" };
const _hoisted_2 = { class: "q-table__actions" };
const _hoisted_3 = { class: "full-width row flex-center q-py-lg" };
const _sfc_main = {
  __name: "GroupsPage",
  setup(__props) {
    const loading = ref(false);
    const data = ref([]);
    async function fetchData() {
      try {
        loading.value = true;
        data.value = (await api.get("groups")).data.data;
      } catch (error) {
        console.log(error);
      } finally {
        loading.value = false;
      }
    }
    const columns = ref([
      { name: "name", label: "Nombre", field: "name", sortable: false, align: "left" },
      {
        name: "program.name",
        label: "Programa",
        field: (row) => row.program?.name,
        sortable: false,
        align: "left"
      },
      {
        name: "candidates_count",
        label: "Número de Beneficiarios",
        field: "candidates_count",
        sortable: false,
        align: "left"
      },
      {
        name: "leader",
        label: "Titular",
        field: (row) => row.titular,
        sortable: false,
        align: "left"
      },
      {
        name: "assistant",
        label: "Asistente",
        field: (row) => row.asistente,
        sortable: false,
        align: "left"
      },
      {
        name: "actions",
        label: "Acciones",
        sortable: false,
        align: "right"
      }
    ]);
    onMounted(() => fetchData());
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(Fragment, null, [
        createBaseVNode("div", _hoisted_1, [
          _cache[0] || (_cache[0] = createBaseVNode("h1", { class: "page-title q-my-none" }, "Catálogo de Grupos", -1)),
          createVNode(QBtn, {
            icon: "sym_o_add",
            color: "primary",
            to: "/grupos/crear",
            label: "Nuevo grupo"
          })
        ]),
        createVNode(QTable, {
          rows: data.value,
          columns: columns.value,
          flat: "",
          bordered: ""
        }, {
          "body-cell-actions": withCtx((props) => [
            createVNode(QTd, null, {
              default: withCtx(() => [
                createBaseVNode("div", _hoisted_2, [
                  createVNode(QBtn, {
                    flat: "",
                    dense: "",
                    round: "",
                    icon: "visibility",
                    to: `/grupos/${props.row.id}`
                  }, null, 8, ["to"]),
                  createVNode(QBtn, {
                    flat: "",
                    dense: "",
                    round: "",
                    icon: "edit",
                    to: `/grupos/${props.row.id}/editar`
                  }, null, 8, ["to"])
                ])
              ]),
              _: 2
            }, 1024)
          ]),
          "no-data": withCtx(() => [
            createBaseVNode("div", _hoisted_3, [
              createVNode(QIcon, {
                size: "3em",
                name: "sym_o_info",
                class: "q-pr-md"
              }),
              _cache[1] || (_cache[1] = createBaseVNode("div", null, [
                createBaseVNode("h6", { class: "q-my-none" }, "Sin grupos"),
                createBaseVNode("div", null, [
                  createBaseVNode("span", null, " No hay resultados para mostrar. ")
                ])
              ], -1))
            ])
          ]),
          _: 1
        }, 8, ["rows", "columns"])
      ], 64);
    };
  }
};
export {
  _sfc_main as default
};
