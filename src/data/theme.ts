/** Runs before the first paint, so a saved dark choice never flashes light. */
export const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}`;
