document.getElementById('fill-form').addEventListener('click', () => {
  chrome.runtime.sendMessage({ action: "fillForms" });
  window.close();
});
