export const INTRO_STORAGE_KEY = "talulah-intro";

/** Inline <head> script: marks the intro as seen before first paint, so returning visitors never see a flash. */
export const INTRO_HEAD_SCRIPT = `try{if(sessionStorage.getItem('${INTRO_STORAGE_KEY}')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.setAttribute('data-intro-seen','')}catch(e){}`;
