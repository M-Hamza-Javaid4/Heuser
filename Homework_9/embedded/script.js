// Wokwi Embed and Fallback Controller
const wokwiFrame = document.getElementById('wokwi-frame');
const wokwiFallback = document.getElementById('wokwi-fallback');
const toggleFallbackBtn = document.getElementById('toggle-fallback-btn');

let showingFallback = false;

// Manual View Toggle
if (toggleFallbackBtn) {
  toggleFallbackBtn.addEventListener('click', () => {
    showingFallback = !showingFallback;
    if (showingFallback) {
      wokwiFallback.classList.remove('hidden');
      toggleFallbackBtn.textContent = 'View Iframe';
    } else {
      wokwiFallback.classList.add('hidden');
      toggleFallbackBtn.textContent = 'View Snapshot';
    }
  });
}

// Automatic Fallback Detection (if iframe fails to load or security headers reject embed)
let frameLoaded = false;

if (wokwiFrame) {
  wokwiFrame.addEventListener('load', () => {
    frameLoaded = true;
  });

  // If frame doesn't fire load event or is blocked after 4.5 seconds, show fallback automatically
  setTimeout(() => {
    try {
      // Check if iframe location/content is restricted or blank
      if (!frameLoaded) {
        wokwiFallback.classList.remove('hidden');
        if (toggleFallbackBtn) toggleFallbackBtn.textContent = 'View Iframe';
      }
    } catch (e) {
      // Cross-origin restriction triggered, graceful handling
    }
  }, 4500);
}
