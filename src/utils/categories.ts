export const categories = [
    "Grrocery",
    "Suscription",
    "Rent",
    "Travel",
    "Amazon",
    "Service",
    "Alcohol",
    "Home Decor"
]


const arrayCategories: any[] = [
  { code: "Grrocery", css: 'bg-blue-50 px-2 py-1 text-blue-600' },
  { code: "Suscription", css: 'bg-indigo-50 text-indigo-600' },
  { code:"Rent", css: 'bg-violet-50 text-violet-600' },
  { code:  "Travel", css: 'bg-blue-50 px-2 py-1 text-blue-600' },
  { code:  "Amazon", css: 'bg-indigo-50 text-indigo-600' },
  { code: "Service", css: 'bg-violet-50 text-violet-600' },
  { code: "Alcohol", css: 'bg-blue-50 px-2 py-1 text-blue-600' },
  { code:  "HomeDecor", css: 'bg-indigo-50 text-indigo-600' },
];

export const mapReasons = new Map<string, string>();


arrayCategories.forEach((obj) => {
  mapReasons.set(obj.code, obj.css);
});