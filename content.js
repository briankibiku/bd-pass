function extractArticle() {
  let nodes = document.querySelectorAll("div.paragraph-wrapper");
  let text = [...nodes].map(n => n.innerText.trim()).join("\n\n");

  return text.length > 30 ? text : "No article text found.";
}

chrome.runtime.onMessage.addListener((msg, _, sendResponse) => {
  if (msg.action === "extract_article") {
    sendResponse({ text: extractArticle() });
  }
});
