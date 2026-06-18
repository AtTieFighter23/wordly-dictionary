// index.js - Wordly Dictionary
document.addEventListener('DOMContentLoaded', () => {
  console.log("✅ Wordly Dictionary loaded");

  const form = document.getElementById('search-form');
  const input = document.getElementById('word-input');
  const resultDiv = document.getElementById('result');
  const errorDiv = document.getElementById('error-message');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const word = input.value.trim();
    if (!word) return;

    // Clear previous results
    resultDiv.classList.add('hidden');
    errorDiv.classList.add('hidden');

    try {
      const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
      
      if (!response.ok) throw new Error("Sorry, word not found.");

      const data = await response.json();
      displayWord(data[0]);

    } catch (err) {
      errorDiv.textContent = err.message;
      errorDiv.classList.remove('hidden');
    }
  });
});

function displayWord(data) {
  const resultDiv = document.getElementById('result');
  resultDiv.classList.remove('hidden');

  let html = `<h2>${data.word}</h2>`;

  if (data.phonetic) html += `<p class="phonetic">${data.phonetic}</p>`;

  data.meanings.forEach(meaning => {
    html += `
      <div class="definition">
        <h3>${meaning.partOfSpeech}</h3>
    `;

    meaning.definitions.forEach(def => {
      html += `<p>${def.definition}</p>`;
      if (def.example) {
        html += `<p><em>Example: "${def.example}"</em></p>`;
      }
    });

    html += `</div>`;
  });

  resultDiv.innerHTML = html;
}