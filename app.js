// 1. Cache DOM Elements
const adviceIdEl = document.getElementById('advice-id');
const adviceTextEl = document.getElementById('advice-text');
const spinnerEl = document.getElementById('spinner');
const fetchBtn = document.getElementById('fetch-btn');

// 2. Fetch & Combine Advice Function
async function getLongerAdvice() {
  try {
    // Show Loader & Disable Button
    fetchBtn.disabled = true;
    adviceTextEl.classList.add('hide');
    spinnerEl.classList.remove('hide');

    // Fetch 3 random advice slips in parallel with cache-busting timestamps
    const requests = Array.from({ length: 3 }, (_, index) =>
      fetch(`https://api.adviceslip.com/advice?t=${Date.now() + index}`).then(res => {
        if (!res.ok) throw new Error('Network error');
        return res.json();
      })
    );

    const results = await Promise.all(requests);

    // Combine individual advice strings into a rich paragraph
    const combinedAdvice = results.map(item => item.slip.advice).join(' ');
    const primaryId = results[0].slip.id;

    // Update UI
    adviceIdEl.textContent = `ADVICE COLLECTION #${primaryId}`;
    adviceTextEl.textContent = `"${combinedAdvice}"`;
  } catch (error) {
    adviceTextEl.textContent = 'Oops! Failed to stitch advice together. Please try again.';
  } finally {
    // Hide Loader & Re-enable Button
    spinnerEl.classList.add('hide');
    adviceTextEl.classList.remove('hide');
    fetchBtn.disabled = false;
  }
}

// 3. Attach Event Listeners
fetchBtn.addEventListener('click', getLongerAdvice);

// Initial Load
getLongerAdvice();