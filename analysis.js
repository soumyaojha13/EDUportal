document.getElementById('uploadForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const fileInput = document.getElementById('marksheet');
    const file = fileInput.files[0];

    if (file) {
        // Simulate analysis of the marksheet
        const resultText = `You have uploaded: ${file.name}. 
        Analysis: Your performance is satisfactory with an average score of 82.5%. Keep up the good work! 
        click to view detailed analysis
        `;
        
        document.getElementById('resultText').innerText = resultText;
        document.getElementById('analysisResult').classList.remove('hidden');
    } else {
        alert('Please upload a valid marksheet.');
    }
});