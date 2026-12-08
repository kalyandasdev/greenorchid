/** Id of Demo 1's wrapper element; its data-theme attribute ("dark" | "light") holds the current theme. */
export const D1_ROOT_ID = "d1";
/** localStorage key that remembers the visitor's choice. */
export const D1_THEME_KEY = "green-orchid-d1-theme";

/** Runs before the page paints, so a saved dark choice doesn't flash bright first (bright is the default). */
export const D1_THEME_SCRIPT = `try{var t=localStorage.getItem(${JSON.stringify(D1_THEME_KEY)});if(t==="dark")document.getElementById(${JSON.stringify(D1_ROOT_ID)}).dataset.theme=t}catch(e){}`;
