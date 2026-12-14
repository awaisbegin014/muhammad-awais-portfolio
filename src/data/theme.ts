/** The colors a visitor can choose from. The first is the default. Values are in globals.css as --accent-<name>. */
export const accents = [
  { name: "brick", label: "Brick" },
  { name: "ochre", label: "Ochre" },
  { name: "green", label: "Green" },
  { name: "blue", label: "Blue" },
  { name: "plum", label: "Plum" },
];

/** Runs before the first paint, so saved choices never flash the default look. */
export const themeScript = `try{const d=document.documentElement.dataset,a=localStorage.getItem("accent");if(localStorage.getItem("theme")==="dark")d.theme="dark";if(a)d.accent=a}catch{}`;
