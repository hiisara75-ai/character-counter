   const toggleButton = document.getElementById('toggle-dark');
    const texte = document.getElementById('texte');
    const excludeSpaces = document.getElementById('spaces');
    const limitInput = document.getElementById('limit');

    const charCountSpan = document.getElementById('charCount');
    const wordCountSpan = document.getElementById('wordCount');
    const sentenceCountSpan = document.getElementById('sentenceCount');
    const readingTimeP = document.getElementById('readingTime');
    const warningP = document.getElementById('warning');

    const letterDensityContainer = document.getElementById('letterDensityContainer');


    toggleButton.addEventListener('click', () => {
      document.body.classList.toggle('dark');

      if (document.body.classList.contains('dark')) {
        toggleButton.src = 'dark_img.png';
      } else {
        toggleButton.src = 'white_img.png';
      }
    });


    texte.addEventListener('input', analyzeText);
    excludeSpaces.addEventListener('change', analyzeText);
    limitInput.addEventListener('input', analyzeText);

    function analyzeText() {
      let text = texte.value;

    
      const cleanText = excludeSpaces.checked ? text.replace(/\s/g, '') : text;

    
      const charLength = cleanText.length;
      const words = text.trim().split(/\s+/).filter(w => w.length > 0);
      const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);

      charCountSpan.textContent = charLength.toString().padStart(2, '0');
      wordCountSpan.textContent = words.length.toString().padStart(2, '0');
      sentenceCountSpan.textContent = sentences.length.toString().padStart(2, '0');

      
      const minutes = Math.ceil(words.length / 200);
      readingTimeP.textContent = `Approx. reading time: ${minutes} minute${minutes > 1 ? 's' : ''}`;

     
      if (limitInput.value && limitInput.value > 0) {
        const limit = parseInt(limitInput.value);
        if (charLength > limit) {
          warningP.textContent = ' Character limit exceeded!';
        } else {
          warningP.textContent = '';
        }
      } else {
        warningP.textContent = '';
      }

      
      renderLetterDensity(cleanText);
    }

    function renderLetterDensity(text) {
     
      letterDensityContainer.innerHTML = '<h3>Letter Density</h3>';

      if (!text || text.trim() === '') {
        letterDensityContainer.innerHTML += '<p>Start typing to display analysis.</p>';
        return;
      }

      const freq = {};
      for (let char of text.toLowerCase()) {
        if (/[a-z]/.test(char)) {
          freq[char] = (freq[char] || 0) + 1;
        }
      }

      const total = Object.values(freq).reduce((a, b) => a + b, 0);
      if (total === 0) {
        letterDensityContainer.innerHTML += '<p>No English letters to analyze.</p>';
        return;
      }

      Object.entries(freq).forEach(([letter, count]) => {
        const percent = ((count / total) * 100).toFixed(1);

        const row = document.createElement('div');
        row.className = 'letter-row';

        const label = document.createElement('div');
        label.className = 'letter-label';
        label.textContent = `${letter} (${percent}%)`;

        const bar = document.createElement('div');
        bar.className = 'letter-bar';

        const fill = document.createElement('div');
        fill.className = 'letter-fill';
        fill.style.width = `${percent}%`;

        bar.append(fill);
        row.append(label);
        row.append(bar);

        letterDensityContainer.append(row);
      });
    }


    analyzeText();