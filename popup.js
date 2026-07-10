document.addEventListener('DOMContentLoaded', () => {
  const btnReplace = document.getElementById('btn-replace');
  const btnRestore = document.getElementById('btn-restore');
  const loading = document.getElementById('loading');
  const statusMsg = document.getElementById('status-message');

  function updateStatus(message, isLoading = false) {
    statusMsg.textContent = message;
    if (isLoading) {
      loading.classList.remove('hidden');
    } else {
      loading.classList.add('hidden');
    }
  }

  btnReplace.addEventListener('click', async () => {
    updateStatus('Initializing...', true);
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (!tab) {
        updateStatus('Error: No active tab found.');
        return;
    }

    try {
        const results = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            files: ['content.js']
        });
        
        await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: () => window.catifyReplaceImages()
        });
        
        updateStatus('Replaced images with cats!', false);
    } catch (e) {
        updateStatus('Error: Cannot access this page.', false);
        console.error(e);
    }
  });

  btnRestore.addEventListener('click', async () => {
    updateStatus('Restoring...', true);
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (!tab) {
        updateStatus('Error: No active tab found.');
        return;
    }

    try {
        await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: () => {
                if (window.catifyRestoreImages) {
                    window.catifyRestoreImages();
                }
            }
        });
        updateStatus('Restored original images.', false);
    } catch (e) {
        updateStatus('Error: Cannot access this page.', false);
        console.error(e);
    }
  });
});
