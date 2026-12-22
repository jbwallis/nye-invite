const SUPABASE_URL = 'https://gyuntrakvzqbxwovwodl.supabase.co';
// Publishable key: safe to be public. Row level security allows inserts only.
const SUPABASE_KEY = 'sb_publishable_6g9ULRWMJZanSGVv6mlr4Q_zYBY1rg4';

const form = document.getElementById('rsvp');
const statusEl = document.getElementById('status');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const phone = data.get('phone').trim();
  const consent = data.has('sms_consent');
  if (consent && !phone) {
    statusEl.textContent = 'Add a mobile number to get texts.';
    return;
  }
  const button = form.querySelector('button');
  button.disabled = true;
  statusEl.textContent = 'Sending...';
  try {
    const response = await fetch(SUPABASE_URL + '/rest/v1/rsvps', {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({
        name: data.get('name').trim(),
        attending: data.get('attending'),
        plus_ones: Number(data.get('plus_ones')) || 0,
        note: data.get('note').trim() || null,
        phone: phone || null,
        sms_consent: consent
      })
    });
    if (!response.ok) throw new Error(response.status);
    form.reset();
    statusEl.textContent = 'Got it. See you soon!';
  } catch (error) {
    statusEl.textContent = 'That did not go through. Please try again.';
  }
  button.disabled = false;
});
