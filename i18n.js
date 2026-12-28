/* Language preference belongs to this browser. Skill and note IDs stay language-independent. */
const roadmapLanguageKey = 'csharp-roadmap-language';
let roadmapLanguage = 'en';
try {
  if (localStorage.getItem(roadmapLanguageKey) === 'ru') roadmapLanguage = 'ru';
} catch {}
function roadmapText(text) {
  return roadmapLanguage === 'en' ? (window.ROADMAP_EN[text] ?? text) : text;
}
document.documentElement.lang = roadmapLanguage;
if (roadmapLanguage === 'en') {
  const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.parentElement.closest('script,style')) node.nodeValue = roadmapText(node.nodeValue);
  }
  for (const element of document.querySelectorAll('[title],[placeholder],[aria-label]')) {
    for (const attribute of ['title','placeholder','aria-label']) {
      if (element.hasAttribute(attribute)) element.setAttribute(attribute, roadmapText(element.getAttribute(attribute)));
    }
  }
}
const languageSelect = document.getElementById('languageSelect');
languageSelect.value = roadmapLanguage;
languageSelect.addEventListener('change', async () => {
  const nextLanguage = languageSelect.value;
  languageSelect.disabled = true;
  try {
    await window.roadmapCloud?.waitFiles?.();
    localStorage.setItem(roadmapLanguageKey, nextLanguage);
    location.reload();
  } catch {
    languageSelect.value = roadmapLanguage;
    languageSelect.disabled = false;
    alert(roadmapLanguage === 'en' ? 'Could not switch language. Please try again.' : 'Не удалось переключить язык. Попробуй ещё раз.');
  }
});
