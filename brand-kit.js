/* Shared Brand Kit & SVG Font Embedding Helper for Presskit Studio */
(() => {
  'use strict';

  const BRAND_KIT_KEY = 'sss_brand_kit_v1';

  const SVG_FONT_STYLE = `<style>@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&amp;family=Cormorant+Garamond:wght@500;600;700&amp;family=DM+Sans:wght@400;500;600;700&amp;family=Great+Vibes&amp;family=Lora:wght@500;600&amp;family=Playfair+Display:wght@600;700&amp;family=Poppins:wght@400;500;600;700;800&amp;display=swap');</style>`;

  function load() {
    try {
      const raw = localStorage.getItem(BRAND_KIT_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function save(partial) {
    const prev = load() || {};
    const next = { ...prev, ...partial, updatedAt: Date.now() };
    try {
      localStorage.setItem(BRAND_KIT_KEY, JSON.stringify(next));
    } catch (_) {
      /* ignore quota errors */
    }
    return next;
  }

  window.SSSBrandKit = { load, save, SVG_FONT_STYLE };
})();
