// PWA + Prompt builder

// Service worker registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js')
      .catch(console.error);
  });
}

// Install prompt
let deferredPrompt;
const installBtn = document.getElementById('installBtn');
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  if (installBtn) installBtn.hidden = false;
});
if (installBtn) {
  installBtn.addEventListener('click', async () => {
    installBtn.disabled = true;
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      deferredPrompt = null;
      installBtn.hidden = true;
    }
  });
}

// Form → JSON
const $ = (id) => document.getElementById(id);
const preview = $('preview');

function buildJson(){
  const obj = {
    id: $('id').value || 'prompt_001',
    role: $('role').value || 'user',
    instruction: $('instruction').value || '',
    context: $('context').value || '',
    expected_output: {
      format: $('out_format').value || '',
      style: $('out_style').value || '',
      length: $('out_length').value || '',
      include_sources: $('out_sources').value === 'true'
    },
    constraints: {
      avoid: ($('avoid').value || '').split(',').map(s=>s.trim()).filter(Boolean),
      must_include: ($('must_include').value || '').split(',').map(s=>s.trim()).filter(Boolean)
    },
    metadata: {
      language: $('meta_language').value || 'pl',
      domain: $('meta_domain').value || '',
      version: $('meta_version').value || '1.0'
    }
  };
  return obj;
}

function updatePreview(){
  const obj = buildJson();
  preview.textContent = JSON.stringify(obj, null, 2);
}

$('previewBtn').addEventListener('click', updatePreview);

$('downloadBtn').addEventListener('click', () => {
  const obj = buildJson();
  const blob = new Blob([JSON.stringify(obj, null, 2)], {type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = (obj.id || 'prompt') + '.json';
  a.click();
  URL.revokeObjectURL(a.href);
});

// Live preview as you type (throttled)
let t=null;
document.getElementById('promptForm').addEventListener('input', () => {
  clearTimeout(t);
  t = setTimeout(updatePreview, 250);
});
