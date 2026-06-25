/* ============ Reservation Validation ============ */
function attachResForm(formId, msgId) {
  const f = document.getElementById(formId);
  if (!f) return;
  const msg = document.getElementById(msgId);
  f.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(f).entries());
    const errs = [];
    if (!data.name || data.name.trim().length < 2) errs.push('Enter your name.');
    if (!/^\+?[\d\s()-]{7,}$/.test(data.phone || '')) errs.push('Enter a valid phone.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email || '')) errs.push('Enter a valid email.');
    if (!data.guests) errs.push('Select guests.');
    if (!data.date) errs.push('Pick a date.');
    if (!data.time) errs.push('Pick a time.');
    if (errs.length) {
      msg.className = 'form-msg error';
      msg.textContent = errs[0];
      return;
    }
    msg.className = 'form-msg success';
    msg.textContent = `Thank you, ${data.name}! Your table for ${data.guests} on ${data.date} at ${data.time} is being confirmed.`;
    f.reset();
  });
}
attachResForm('reservationForm', 'formMsg');
attachResForm('reservationFormFull', 'formMsgFull');
attachResForm('contactForm', 'contactMsg');
