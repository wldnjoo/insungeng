function showLocalFormStatus(form) {
  if (form.id === 'fboardlist') return;
  let status = form.querySelector('[data-local-status]');
  if (!status) {
    status = document.createElement('p');
    status.dataset.localStatus = '';
    status.setAttribute('role', 'status');
    form.appendChild(status);
  }
  status.textContent = document.documentElement.lang === 'ko'
    ? '정적 사본에서는 이 양식을 전송할 수 없습니다.'
    : 'This form is unavailable in the static copy.';
}

document.addEventListener('submit', function (event) {
  event.preventDefault();
  event.stopImmediatePropagation();
  showLocalFormStatus(event.target);
}, true);

// The original shop and CAPTCHA scripts can call submit() directly.
HTMLFormElement.prototype.submit = function () {
  showLocalFormStatus(this);
};
