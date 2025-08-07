chrome.runtime.onInstalled.addListener(() => {
  console.log("Fake Filler extension installed.");
});

chrome.commands.onCommand.addListener((command) => {
  if (command === "fill_forms") {
    triggerFillForms();
  }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "fillForms") {
    triggerFillForms();
  }
});

function triggerFillForms() {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      files: ['content_script.js']
    });
  });
}
