/* Скрипт лайков. Не переименовывайте используемые классы. */
const likeHeartArray = document.querySelectorAll('.like-icon');
const likeButtonArray = document.querySelectorAll('.card__like-button');
const iconButtonArray = document.querySelectorAll('.card__icon-button');

iconButtonArray.forEach((iconButton, index) => {
  iconButton.addEventListener('click', () => {
    toggleIsLiked(likeHeartArray[index], likeButtonArray[index]);
  });
});

likeButtonArray.forEach((button, index) => {
  button.addEventListener('click', () => {
    toggleIsLiked(likeHeartArray[index], button);
  });
});

function toggleIsLiked(heart, button) {
  if (!heart || !button) return;
  const isLiked = heart.classList.toggle('is-liked');
  button.setAttribute('aria-pressed', String(isLiked));
  setButtonText(heart, button);
}

function setButtonText(heart, button) {
  const text = button.querySelector('.button__text');
  if (text) text.textContent = heart.classList.contains('is-liked') ? 'Unlike' : 'Like';
}
