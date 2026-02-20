/**
 * Loads HTML partials and replaces <load src="..."> tags with their content.
 * Dispatches 'partialsLoaded' when done so other scripts can initialize.
 * At build time, partials are inlined by Vite plugin - no load tags exist.
 */
async function loadPartials() {
  const loadTags = document.querySelectorAll('load[src]');
  await Promise.all(
    Array.from(loadTags).map(async (tag) => {
      const src = tag.getAttribute('src');
      try {
        const response = await fetch(src);
        if (response.ok) {
          const html = await response.text();
          const temp = document.createElement('div');
          temp.innerHTML = html;
          tag.replaceWith(...temp.childNodes);
        } else {
          tag.replaceWith(document.createComment('Failed to load ' + src));
        }
      } catch (e) {
        tag.replaceWith(document.createComment('Error loading ' + src));
      }
    })
  );
  document.dispatchEvent(new CustomEvent('partialsLoaded'));
}

function init() {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => loadPartials());
  } else {
    loadPartials();
  }
}

init();
