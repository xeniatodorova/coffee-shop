const gallery = document.querySelectorAll('.gallery-item img');
const preview = document.querySelector('.preview img');
const prev = document.querySelectorAll('.preview button');
const close = document.querySelector('.close');


gallery.forEach((items) => {
  items.addEventListener('click', () => {
      preview.src = items.src;
      preview.alt = items.alt;
      preview.style.display = 'block';
      close.style.display = 'block';
      body.style.overflow = 'hidden';
    });
});
close.addEventListener('click', function() {
    preview.style.display = 'none';
    close.style.display = 'none';
  });
