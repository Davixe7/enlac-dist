import { r as ref, K as onMounted, q as createBlock, s as openBlock, t as withCtx, N as createBaseVNode, B as createElementBlock, y as createCommentVNode, v as createVNode, Y as QInput, G as QBtn, V as api, a3 as QDialog, F as Fragment, z as createTextVNode, a1 as QCard, X as QCardSection, x as withDirectives, D as toDisplayString, Z as withModifiers, a2 as QCheckbox } from "./index-CqYgjjqW.js";
import { Q as QTooltip } from "./QTooltip-LYd1hbMV.js";
import { Q as QTd } from "./QTd-BVtP0xzt.js";
import { Q as QTable } from "./QTable-DeA1c-o8.js";
import { Q as QSelect } from "./QSelect-CkGtmqR5.js";
import { Q as QMarkupTable } from "./QMarkupTable-BKTwTbW6.js";
import { Q as QForm } from "./QForm-DH59F_UC.js";
import { C as ClosePopup } from "./ClosePopup-U6iJ2j8s.js";
import { n as notify } from "./notify-DinPyLi_.js";
import { P as PROCURATION_ACTIVITY_TYPES } from "./procurationActivityTypes-Bcf3BSSY.js";
import "./position-engine-NPx6N-iT.js";
import "./selection-BreJ-8Ir.js";
import "./QVirtualScroll-D3-B6jtI.js";
import "./QList-cjalnc9o.js";
import "./use-fullscreen-CdanexGa.js";
import "./QChip-CGSrXHIZ.js";
import "./QItem-ByMHojh5.js";
import "./QMenu-d611Vjo5.js";
import "./format-CnAOSoyw.js";
const _hoisted_1$1 = { key: 0 };
const _hoisted_2$1 = { class: "flex justify-end" };
const _sfc_main$1 = {
  __name: "RaffleForm",
  props: ["procurationActivityId"],
  setup(__props) {
    const props = __props;
    const loading = ref(false);
    const initialTicketsCount = ref(0);
    const ticketsToAdd = ref(null);
    const configForm = ref({
      id: null,
      procuration_activity_id: props.procurationActivityId,
      tickets_count: 0,
      ticket_price: 0,
      created_date: null,
      event_date: null,
      place: "",
      winning_ticket: null,
      winner_name: "",
      seller_winner_name: ""
    });
    async function fetchRaffle() {
      if (!props.procurationActivityId) return;
      try {
        loading.value = true;
        let route = `raffles/?procuration_activity_id=${props.procurationActivityId}`;
        let response = (await api.get(route)).data.data;
        if (response && response.id) {
          configForm.value = { ...response };
          initialTicketsCount.value = response.tickets_count || 0;
        }
      } catch (error) {
        console.log(error);
        notify.negative("Error al cargar los datos de la rifa");
      } finally {
        loading.value = false;
      }
    }
    function calculateTotalTickets(val) {
      const toAdd = Number(val) || 0;
      if (configForm.value.id) {
        configForm.value.tickets_count = initialTicketsCount.value + toAdd;
      } else {
        configForm.value.tickets_count = toAdd;
      }
    }
    async function saveRaffle() {
      if (!props.procurationActivityId) return;
      try {
        loading.value = true;
        const payload = {
          ...configForm.value,
          procuration_activity_id: props.procurationActivityId,
          tickets_to_add: ticketsToAdd.value || 0
        };
        let response = (await api.post("raffles", payload)).data.data;
        if (response && response.id) {
          configForm.value = { ...response };
          initialTicketsCount.value = response.tickets_count || 0;
          ticketsToAdd.value = null;
          notify.positive("Información actualizada correctamente");
        }
      } catch (error) {
        console.log(error);
        notify.negative("Error al guardar los datos de la rifa");
      } finally {
        loading.value = false;
      }
    }
    onMounted(() => fetchRaffle());
    return (_ctx, _cache) => {
      return openBlock(), createBlock(QMarkupTable, null, {
        default: withCtx(() => [
          createBaseVNode("tr", null, [
            _cache[10] || (_cache[10] = createBaseVNode("td", null, "Número de Boletos", -1)),
            createBaseVNode("td", null, [
              createVNode(QInput, {
                outlined: "",
                dense: "",
                type: "number",
                modelValue: configForm.value.tickets_count,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => configForm.value.tickets_count = $event),
                modelModifiers: { number: true },
                placeholder: "Numérico",
                "hide-bottom-space": "",
                disable: !!configForm.value.id
              }, null, 8, ["modelValue", "disable"])
            ])
          ]),
          createBaseVNode("tr", null, [
            _cache[11] || (_cache[11] = createBaseVNode("td", null, "Precio del Boleto", -1)),
            createBaseVNode("td", null, [
              createVNode(QInput, {
                outlined: "",
                dense: "",
                type: "number",
                step: "0.01",
                prefix: "$",
                modelValue: configForm.value.ticket_price,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => configForm.value.ticket_price = $event),
                modelModifiers: { number: true },
                placeholder: "Monetario",
                "hide-bottom-space": ""
              }, null, 8, ["modelValue"])
            ])
          ]),
          createBaseVNode("tr", null, [
            _cache[12] || (_cache[12] = createBaseVNode("td", null, "Fecha de Creación", -1)),
            createBaseVNode("td", null, [
              createVNode(QInput, {
                outlined: "",
                dense: "",
                type: "date",
                modelValue: configForm.value.created_date,
                "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => configForm.value.created_date = $event),
                "hide-bottom-space": ""
              }, null, 8, ["modelValue"])
            ])
          ]),
          createBaseVNode("tr", null, [
            _cache[13] || (_cache[13] = createBaseVNode("td", null, "Fecha del Evento", -1)),
            createBaseVNode("td", null, [
              createVNode(QInput, {
                outlined: "",
                dense: "",
                type: "date",
                modelValue: configForm.value.event_date,
                "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => configForm.value.event_date = $event),
                "hide-bottom-space": ""
              }, null, 8, ["modelValue"])
            ])
          ]),
          createBaseVNode("tr", null, [
            _cache[14] || (_cache[14] = createBaseVNode("td", null, "Lugar", -1)),
            createBaseVNode("td", null, [
              createVNode(QInput, {
                outlined: "",
                dense: "",
                modelValue: configForm.value.place,
                "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => configForm.value.place = $event),
                placeholder: "Campo de texto",
                "hide-bottom-space": ""
              }, null, 8, ["modelValue"])
            ])
          ]),
          createBaseVNode("tr", null, [
            _cache[15] || (_cache[15] = createBaseVNode("td", null, "Boleto Ganador", -1)),
            createBaseVNode("td", null, [
              createVNode(QInput, {
                outlined: "",
                dense: "",
                modelValue: configForm.value.winning_ticket,
                "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => configForm.value.winning_ticket = $event),
                placeholder: "Campo de texto",
                "hide-bottom-space": ""
              }, null, 8, ["modelValue"])
            ])
          ]),
          createBaseVNode("tr", null, [
            _cache[16] || (_cache[16] = createBaseVNode("td", null, "Nombre del Ganador", -1)),
            createBaseVNode("td", null, [
              createVNode(QInput, {
                outlined: "",
                dense: "",
                modelValue: configForm.value.winner_name,
                "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => configForm.value.winner_name = $event),
                placeholder: "Campo de texto",
                "hide-bottom-space": ""
              }, null, 8, ["modelValue"])
            ])
          ]),
          createBaseVNode("tr", null, [
            _cache[17] || (_cache[17] = createBaseVNode("td", null, "Nombre del Vendedor Ganador", -1)),
            createBaseVNode("td", null, [
              createVNode(QInput, {
                outlined: "",
                dense: "",
                modelValue: configForm.value.seller_winner_name,
                "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => configForm.value.seller_winner_name = $event),
                placeholder: "Campo de texto",
                "hide-bottom-space": ""
              }, null, 8, ["modelValue"])
            ])
          ]),
          configForm.value.id ? (openBlock(), createElementBlock("tr", _hoisted_1$1, [
            _cache[18] || (_cache[18] = createBaseVNode("td", null, "Sumar Boletos", -1)),
            createBaseVNode("td", null, [
              createVNode(QInput, {
                outlined: "",
                dense: "",
                type: "number",
                min: "0",
                modelValue: ticketsToAdd.value,
                "onUpdate:modelValue": [
                  _cache[8] || (_cache[8] = ($event) => ticketsToAdd.value = $event),
                  calculateTotalTickets
                ],
                modelModifiers: { number: true },
                placeholder: "Cantidad a sumar",
                "hide-bottom-space": ""
              }, null, 8, ["modelValue"])
            ])
          ])) : createCommentVNode("", true),
          createBaseVNode("tr", null, [
            _cache[19] || (_cache[19] = createBaseVNode("td", null, null, -1)),
            createBaseVNode("td", _hoisted_2$1, [
              createVNode(QBtn, {
                class: "q-my-md",
                color: "primary",
                label: "Guardar información",
                loading: loading.value,
                onClick: _cache[9] || (_cache[9] = ($event) => saveRaffle())
              }, null, 8, ["loading"])
            ])
          ])
        ]),
        _: 1
      });
    };
  }
};
const _hoisted_1 = { class: "flex items-center q-mb-lg" };
const _hoisted_2 = { class: "text-subtitle1 text-weight-bold" };
const _hoisted_3 = { class: "flex justify-end q-mt-md" };
const _hoisted_4 = { class: "text-caption text-secondary text-weight-bold" };
const _hoisted_5 = { class: "flex justify-end q-mt-md" };
const _sfc_main = {
  __name: "ProcurationActivitiesCatalog",
  setup(__props) {
    const loading = ref(false);
    const configLoading = ref(false);
    const errors = ref({});
    const row = ref(null);
    const rows = ref([]);
    const columns = ref([
      { align: "left", name: "name", label: "Nombre de la Actividad", field: "name", sortable: true },
      { align: "left", name: "type", label: "Tipo de Actividad", field: "type" },
      {
        align: "right",
        name: "status",
        label: "Estatus",
        field: (row2) => row2.is_active ? "Activo" : "Inactivo"
      },
      { align: "right", name: "actions", label: "Acciones" }
    ]);
    const dialog = ref(false);
    const configDialog = ref(false);
    const selectedActivity = ref(null);
    const configForm = ref({
      created_date: "",
      event_date: "",
      place: "",
      goal_amount: 0,
      exchange_rate: 0,
      tickets_count: 0,
      ticket_price: 0,
      winning_ticket: "",
      winner_name: "",
      seller_winner_name: ""
    });
    const activityTypes = ref(PROCURATION_ACTIVITY_TYPES);
    function editActivity(newRow) {
      row.value = { ...newRow, is_active: newRow.is_active ? 1 : 0 };
      errors.value = {};
      dialog.value = true;
    }
    function addActivity() {
      row.value = {
        name: "",
        type: "",
        is_active: 1
      };
      errors.value = {};
      dialog.value = true;
    }
    async function saveActivity() {
      try {
        loading.value = true;
        errors.value = {};
        let route = row.value.id ? `/procuration-activities/${row.value.id}` : "/procuration-activities";
        let data = row.value.id ? { ...row.value, _method: "PUT" } : { ...row.value };
        const response = await api.post(route, data);
        const savedData = response.data.data || response.data;
        if (row.value.id) {
          const index = rows.value.findIndex((item) => item.id === row.value.id);
          if (index !== -1) rows.value[index] = savedData;
        } else {
          rows.value.unshift(savedData);
        }
        rows.value.sort((a, b) => a.name.localeCompare(b.name));
        notify.positive("Guardado con éxito");
        dialog.value = false;
      } catch (error) {
        console.log(error);
        if (error.response?.status === 422) {
          const serverErrors = error.response.data.errors;
          Object.keys(serverErrors).forEach((key) => {
            errors.value[key] = serverErrors[key][0];
          });
        } else {
          notify.negative("No se pudo guardar la actividad");
        }
      } finally {
        loading.value = false;
      }
    }
    function openConfiguration(activity) {
      selectedActivity.value = activity;
      errors.value = {};
      const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
      configForm.value = {
        created_date: activity.created_date ? activity.created_date.split("T")[0] : today,
        event_date: activity.event_date ? activity.event_date.split("T")[0] : "",
        place: activity.place || "",
        goal_amount: activity.goal_amount ? parseFloat(activity.goal_amount) : 0,
        exchange_rate: activity.exchange_rate ? parseFloat(activity.exchange_rate) : 0,
        tickets_count: activity.tickets_count || 0,
        ticket_price: activity.ticket_price || 0,
        winning_ticket: activity.winning_ticket || "",
        winner_name: activity.winner_name || "",
        seller_winner_name: activity.seller_winner_name || ""
      };
      configDialog.value = true;
    }
    async function saveConfiguration() {
      try {
        configLoading.value = true;
        errors.value = {};
        const route = `/procuration-activities/${selectedActivity.value.id}`;
        const data = {
          ...configForm.value,
          goal_amount: parseFloat(configForm.value.goal_amount) || 0,
          exchange_rate: parseFloat(configForm.value.exchange_rate) || 0,
          _method: "PUT"
        };
        const response = await api.post(route, data);
        const savedData = response.data.data || response.data;
        const index = rows.value.findIndex((item) => item.id === selectedActivity.value.id);
        if (index !== -1) {
          rows.value[index] = savedData;
        }
        notify.positive("Configuración avanzada guardada correctamente");
        configDialog.value = false;
      } catch (error) {
        console.log(error);
        if (error.response?.status === 422) {
          const serverErrors = error.response.data.errors;
          Object.keys(serverErrors).forEach((key) => {
            errors.value[key] = serverErrors[key][0];
          });
        } else {
          notify.negative("Error al guardar la configuración");
        }
      } finally {
        configLoading.value = false;
      }
    }
    function isOperable(activity) {
      if (activity.type === "Obsequio entre Amigos") {
        return true;
      }
      if (activity.type === "Radiomaratón") {
        const hasRate = activity.exchange_rate && parseFloat(activity.exchange_rate) > 0;
        const hasGoal = activity.goal_amount && parseFloat(activity.goal_amount) > 0;
        return hasRate && hasGoal;
      }
      return false;
    }
    async function fetchActivities() {
      try {
        const [actRes, typesRes] = await Promise.all([
          api.get("/procuration-activities"),
          api.get("/procuration-activities/types")
        ]);
        let data = actRes.data.data || actRes.data;
        rows.value = data.sort((a, b) => a.name.localeCompare(b.name));
        if (typesRes.data && Array.isArray(typesRes.data)) {
          activityTypes.value = typesRes.data.map((item) => item.label);
        }
      } catch (error) {
        console.log("Error al cargar datos:", error);
      }
    }
    onMounted(() => {
      fetchActivities();
    });
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock(Fragment, null, [
        createBaseVNode("div", _hoisted_1, [
          _cache[12] || (_cache[12] = createBaseVNode("h1", { class: "page-title q-mb-none" }, "Catálogo de Procuración de Fondos", -1)),
          createVNode(QBtn, {
            class: "q-ml-auto",
            icon: "sym_o_add",
            onClick: addActivity,
            color: "primary",
            label: "Nueva Actividad"
          })
        ]),
        createVNode(QTable, {
          columns: columns.value,
          rows: rows.value,
          pagination: { rowsPerPage: 0 },
          flat: "",
          bordered: ""
        }, {
          "body-cell-actions": withCtx((props) => [
            createVNode(QTd, { class: "text-right q-gutter-x-sm" }, {
              default: withCtx(() => [
                ["Obsequio entre Amigos", "Radiomaratón"].includes(props.row.type) ? (openBlock(), createBlock(QBtn, {
                  key: 0,
                  icon: "sym_o_play_arrow",
                  label: "Operar",
                  flat: "",
                  dense: "",
                  color: "secondary",
                  disable: !isOperable(props.row),
                  to: props.row.type === "Radiomaratón" ? { name: "radiomaraton.operar", params: { radiomarathonId: props.row.id } } : { name: "raffles", query: { procuration_activity_id: props.row.id } }
                }, {
                  default: withCtx(() => [
                    !isOperable(props.row) && props.row.type === "Radiomaratón" ? (openBlock(), createBlock(QTooltip, { key: 0 }, {
                      default: withCtx(() => _cache[13] || (_cache[13] = [
                        createTextVNode(" Debes configurar la meta y el tipo de cambio antes de operar ")
                      ])),
                      _: 1
                    })) : createCommentVNode("", true)
                  ]),
                  _: 2
                }, 1032, ["disable", "to"])) : createCommentVNode("", true),
                ["Obsequio entre Amigos", "Radiomaratón"].includes(props.row.type) ? (openBlock(), createBlock(QBtn, {
                  key: 1,
                  icon: "sym_o_settings",
                  label: "Configurar",
                  flat: "",
                  dense: "",
                  color: "secondary",
                  onClick: ($event) => openConfiguration(props.row)
                }, null, 8, ["onClick"])) : createCommentVNode("", true),
                createVNode(QBtn, {
                  icon: "sym_o_edit",
                  round: "",
                  flat: "",
                  color: "primary",
                  dense: "",
                  onClick: ($event) => editActivity(props.row)
                }, null, 8, ["onClick"])
              ]),
              _: 2
            }, 1024)
          ]),
          _: 1
        }, 8, ["columns", "rows"]),
        createVNode(QDialog, {
          modelValue: dialog.value,
          "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => dialog.value = $event)
        }, {
          default: withCtx(() => [
            createVNode(QCard, { style: { "width": "480px" } }, {
              default: withCtx(() => [
                createVNode(QCardSection, { class: "flex items-center q-pb-none" }, {
                  default: withCtx(() => [
                    createBaseVNode("div", _hoisted_2, toDisplayString(`${row.value.id ? "Actualizar" : "Nueva"}`) + " Actividad ", 1),
                    withDirectives(createVNode(QBtn, {
                      flat: "",
                      round: "",
                      icon: "sym_o_close",
                      onClick: _cache[0] || (_cache[0] = ($event) => dialog.value = false),
                      class: "q-ml-auto"
                    }, null, 512), [
                      [ClosePopup]
                    ])
                  ]),
                  _: 1
                }),
                createVNode(QCardSection, null, {
                  default: withCtx(() => [
                    createVNode(QForm, {
                      class: "q-gutter-y-md",
                      onSubmit: withModifiers(saveActivity, ["prevent"])
                    }, {
                      default: withCtx(() => [
                        createVNode(QMarkupTable, {
                          flat: "",
                          class: "activity-form"
                        }, {
                          default: withCtx(() => [
                            createBaseVNode("tbody", null, [
                              createBaseVNode("tr", null, [
                                _cache[14] || (_cache[14] = createBaseVNode("td", null, "Tipo de Actividad", -1)),
                                createBaseVNode("td", null, [
                                  createVNode(QSelect, {
                                    outlined: "",
                                    dense: "",
                                    modelValue: row.value.type,
                                    "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => row.value.type = $event),
                                    options: activityTypes.value,
                                    placeholder: "Seleccione un tipo",
                                    "hide-bottom-space": "",
                                    error: !!errors.value["type"],
                                    "error-message": errors.value["type"]
                                  }, null, 8, ["modelValue", "options", "error", "error-message"])
                                ])
                              ]),
                              createBaseVNode("tr", null, [
                                _cache[15] || (_cache[15] = createBaseVNode("td", null, "Nombre de la Actividad", -1)),
                                createBaseVNode("td", null, [
                                  createVNode(QInput, {
                                    outlined: "",
                                    dense: "",
                                    modelValue: row.value.name,
                                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => row.value.name = $event),
                                    placeholder: "Ej. Sorteo Anual 2026",
                                    "hide-bottom-space": "",
                                    error: !!errors.value["name"],
                                    "error-message": errors.value["name"]
                                  }, null, 8, ["modelValue", "error", "error-message"])
                                ])
                              ]),
                              createBaseVNode("tr", null, [
                                _cache[16] || (_cache[16] = createBaseVNode("td", null, "Activo", -1)),
                                createBaseVNode("td", null, [
                                  createVNode(QCheckbox, {
                                    modelValue: row.value.is_active,
                                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => row.value.is_active = $event),
                                    "true-value": 1,
                                    "false-value": 0
                                  }, null, 8, ["modelValue"])
                                ])
                              ])
                            ])
                          ]),
                          _: 1
                        }),
                        createBaseVNode("div", _hoisted_3, [
                          createVNode(QBtn, {
                            loading: loading.value,
                            type: "submit",
                            label: `${row.value.id ? "Actualizar" : "Agregar"}`,
                            color: "primary"
                          }, null, 8, ["loading", "label"])
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(QDialog, {
          modelValue: configDialog.value,
          "onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => configDialog.value = $event)
        }, {
          default: withCtx(() => [
            createVNode(QCard, { style: { "width": "550px", "max-width": "90vw" } }, {
              default: withCtx(() => [
                createVNode(QCardSection, { class: "flex items-center q-pb-none" }, {
                  default: withCtx(() => [
                    createBaseVNode("div", null, [
                      _cache[17] || (_cache[17] = createBaseVNode("div", { class: "text-subtitle1 text-weight-bold" }, "Configurar Detalles Adicionales", -1)),
                      createBaseVNode("div", _hoisted_4, toDisplayString(selectedActivity.value?.name) + " — " + toDisplayString(selectedActivity.value?.type), 1)
                    ]),
                    withDirectives(createVNode(QBtn, {
                      flat: "",
                      round: "",
                      icon: "sym_o_close",
                      onClick: _cache[5] || (_cache[5] = ($event) => configDialog.value = false),
                      class: "q-ml-auto"
                    }, null, 512), [
                      [ClosePopup]
                    ])
                  ]),
                  _: 1
                }),
                selectedActivity.value?.type === "Radiomaratón" ? (openBlock(), createBlock(QCardSection, { key: 0 }, {
                  default: withCtx(() => [
                    createVNode(QForm, {
                      class: "q-gutter-y-sm",
                      onSubmit: withModifiers(saveConfiguration, ["prevent"])
                    }, {
                      default: withCtx(() => [
                        createVNode(QMarkupTable, {
                          flat: "",
                          class: "activity-form"
                        }, {
                          default: withCtx(() => [
                            createBaseVNode("tbody", null, [
                              createBaseVNode("tr", null, [
                                _cache[18] || (_cache[18] = createBaseVNode("td", null, "Meta", -1)),
                                createBaseVNode("td", null, [
                                  createVNode(QInput, {
                                    outlined: "",
                                    dense: "",
                                    type: "number",
                                    step: "0.01",
                                    prefix: "$",
                                    modelValue: configForm.value.goal_amount,
                                    "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => configForm.value.goal_amount = $event),
                                    modelModifiers: { number: true },
                                    placeholder: "0.00",
                                    "hide-bottom-space": "",
                                    error: !!errors.value["goal_amount"],
                                    "error-message": errors.value["goal_amount"]
                                  }, null, 8, ["modelValue", "error", "error-message"])
                                ])
                              ]),
                              createBaseVNode("tr", null, [
                                _cache[19] || (_cache[19] = createBaseVNode("td", null, "Tipo de cambio", -1)),
                                createBaseVNode("td", null, [
                                  createVNode(QInput, {
                                    outlined: "",
                                    dense: "",
                                    type: "number",
                                    step: "0.0001",
                                    prefix: "$",
                                    modelValue: configForm.value.exchange_rate,
                                    "onUpdate:modelValue": _cache[7] || (_cache[7] = ($event) => configForm.value.exchange_rate = $event),
                                    modelModifiers: { number: true },
                                    placeholder: "0.00",
                                    "hide-bottom-space": "",
                                    error: !!errors.value["exchange_rate"],
                                    "error-message": errors.value["exchange_rate"]
                                  }, null, 8, ["modelValue", "error", "error-message"])
                                ])
                              ]),
                              createBaseVNode("tr", null, [
                                _cache[20] || (_cache[20] = createBaseVNode("td", null, "Fecha de Creación", -1)),
                                createBaseVNode("td", null, [
                                  createVNode(QInput, {
                                    outlined: "",
                                    dense: "",
                                    type: "date",
                                    modelValue: configForm.value.created_date,
                                    "onUpdate:modelValue": _cache[8] || (_cache[8] = ($event) => configForm.value.created_date = $event),
                                    "hide-bottom-space": ""
                                  }, null, 8, ["modelValue"])
                                ])
                              ]),
                              createBaseVNode("tr", null, [
                                _cache[21] || (_cache[21] = createBaseVNode("td", null, "Fecha del Evento", -1)),
                                createBaseVNode("td", null, [
                                  createVNode(QInput, {
                                    outlined: "",
                                    dense: "",
                                    type: "date",
                                    modelValue: configForm.value.event_date,
                                    "onUpdate:modelValue": _cache[9] || (_cache[9] = ($event) => configForm.value.event_date = $event),
                                    "hide-bottom-space": ""
                                  }, null, 8, ["modelValue"])
                                ])
                              ])
                            ])
                          ]),
                          _: 1
                        }),
                        createBaseVNode("div", _hoisted_5, [
                          createVNode(QBtn, {
                            loading: configLoading.value,
                            type: "submit",
                            label: "Guardar Configuración",
                            color: "primary"
                          }, null, 8, ["loading"])
                        ])
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })) : createCommentVNode("", true),
                selectedActivity.value?.id && selectedActivity.value?.type === "Obsequio entre Amigos" ? (openBlock(), createBlock(QCardSection, { key: 1 }, {
                  default: withCtx(() => [
                    createVNode(_sfc_main$1, {
                      "procuration-activity-id": selectedActivity.value.id,
                      onSaved: _cache[10] || (_cache[10] = () => {
                        fetchActivities();
                        configDialog.value = false;
                      })
                    }, null, 8, ["procuration-activity-id"])
                  ]),
                  _: 1
                })) : createCommentVNode("", true)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["modelValue"])
      ], 64);
    };
  }
};
export {
  _sfc_main as default
};
