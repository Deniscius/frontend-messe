export const TYPE_DEMANDE_OPTIONS = [
  { value: "EUCHARISTIE", label: "Eucharistie" },
  { value: "sacrement", label: "Sacrement" },
  { value: "sacramentaux", label: "sacramentaux" },

];

export const TYPE_DEMANDE_ALLOWED_VALUES = TYPE_DEMANDE_OPTIONS.map(
  (item) => item.value
);