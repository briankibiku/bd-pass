document.getElementById("extract").addEventListener("click", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, { action: "extract_article" }, (res) => {
      if (!res || !res.text) return alert("⚠ Failed to extract article!");
      document.getElementById("output").value = res.text;
      navigator.clipboard.writeText(res.text);
    });
  });
});
