(function () {
  const book = window.BOOK;
  const chapterList = document.getElementById("chapterList");
  const titlePanel = document.getElementById("titlePanel");
  const chapterView = document.getElementById("chapterView");
  const description = document.getElementById("bookDescription");
  const startReading = document.getElementById("startReading");
  const prevChapter = document.getElementById("prevChapter");
  const nextChapter = document.getElementById("nextChapter");
  const chapterStatus = document.getElementById("chapterStatus");
  const progressBar = document.getElementById("progressBar");
  const themeToggle = document.getElementById("themeToggle");
  let current = -1;

  function escapeHtml(value) {
    return value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function renderMarkdown(markdown) {
    return markdown
      .split(/\n{2,}/)
      .map((block) => {
        const trimmed = block.trim();
        if (!trimmed) return "";
        if (/^---+$/.test(trimmed)) return "<hr>";
        return `<p>${escapeHtml(trimmed).replace(/\n/g, "<br>")}</p>`;
      })
      .join("");
  }

  function setChapter(index) {
    current = Math.max(0, Math.min(index, book.chapters.length - 1));
    const chapter = book.chapters[current];
    titlePanel.style.display = "none";
    chapterView.classList.add("active");
    chapterView.innerHTML = `<h2>${escapeHtml(chapter.title)}</h2>${renderMarkdown(chapter.content)}`;
    chapterView.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
    updateControls();
  }

  function updateControls() {
    const buttons = chapterList.querySelectorAll("button");
    buttons.forEach((button, index) => button.classList.toggle("active", index === current));
    const active = current >= 0;
    prevChapter.disabled = !active || current === 0;
    nextChapter.disabled = !active || current === book.chapters.length - 1;
    chapterStatus.textContent = active ? `${current + 1} / ${book.chapters.length}` : "";
    progressBar.style.width = active ? `${((current + 1) / book.chapters.length) * 100}%` : "0";
  }

  function init() {
    document.title = book.title;
    description.textContent = book.description;
    chapterList.innerHTML = book.chapters
      .map((chapter, index) => `<button type="button" data-index="${index}">${chapter.number}. ${escapeHtml(chapter.title)}</button>`)
      .join("");
    chapterList.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-index]");
      if (button) setChapter(Number(button.dataset.index));
    });
    startReading.addEventListener("click", () => setChapter(0));
    prevChapter.addEventListener("click", () => setChapter(current - 1));
    nextChapter.addEventListener("click", () => setChapter(current + 1));
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      localStorage.setItem("successor-theme", document.body.classList.contains("dark") ? "dark" : "light");
    });
    if (localStorage.getItem("successor-theme") === "dark") {
      document.body.classList.add("dark");
    }
    updateControls();
  }

  init();
})();
