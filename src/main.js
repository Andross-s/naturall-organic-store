// Додаємо функцію для підвантаження partials
function loadPartials() {
  const loadTags = document.querySelectorAll('load[src]');
  loadTags.forEach(async tag => {
    const src = tag.getAttribute('src');
    try {
      const response = await fetch(src);
      if (response.ok) {
        const html = await response.text();
        // Створюємо тимчасовий контейнер для парсингу HTML
        const temp = document.createElement('div');
        temp.innerHTML = html;
        // Замінюємо <load> на вміст partial
        tag.replaceWith(...temp.childNodes);
      } else {
        tag.replaceWith(document.createComment('Failed to load ' + src));
      }
    } catch (e) {
      tag.replaceWith(document.createComment('Error loading ' + src));
    }
  });
}

// Викликаємо після завантаження DOM
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadPartials);
} else {
  loadPartials();
}
