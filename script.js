document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('prediction-form');
    const resultContainer = document.getElementById('result-container');
    const priceDisplay = document.getElementById('predicted-price');
    const predictBtn = document.getElementById('predict-btn');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Show loading state
        const originalBtnText = predictBtn.innerHTML;
        predictBtn.disabled = true;
        predictBtn.innerHTML = '<span>Processing Model...</span>';

        const formData = new FormData(form);

        try {
            const response = await fetch('/predict', {
                method: 'POST',
                body: formData
            });

            if (!response.ok) {
                throw new Error('Prediction failed');
            }

            const data = await response.json();

            // Success UI
            resultContainer.classList.remove('hidden');
            
            // Animate the number counter
            animateValue(priceDisplay, 0, data.prediction, 1500);

            // Scroll to result
            resultContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });

        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred during prediction. Please check your inputs.');
        } finally {
            predictBtn.disabled = false;
            predictBtn.innerHTML = originalBtnText;
        }
    });
});

function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        obj.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(value);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}
