const field = document.getElementById('field');
const checkBtn = document.getElementById('checkBtn');
const patches = [];

// Initialize 12 patches
for(let i=0; i<12; i++){
  const patch = document.createElement('div');
  patch.classList.add('patch');
  patch.dataset.moisture = Math.random() < 0.3 ? 'dry' : 'healthy';

  // Click to water a dry patch
  patch.addEventListener('click', () => {
    if(patch.dataset.moisture === 'dry'){
      patch.dataset.moisture = 'healthy';
      patch.style.background = 'green';
      patch.classList.add('watered');
      setTimeout(() => patch.classList.remove('watered'), 600);
    }
  });

  patches.push(patch);
  field.appendChild(patch);
}

// Button to check moisture
checkBtn.addEventListener('click', () => {
  patches.forEach(patch => {
    if(patch.dataset.moisture === 'dry'){
      patch.style.background = 'orange';
    } else {
      patch.style.background = 'green';
    }
  });
});