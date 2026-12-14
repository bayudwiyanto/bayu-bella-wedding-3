
import { createClient } from
  'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL =
  'https://wzydlhnqzbkcfkqwlkys.supabase.co';

const SUPABASE_KEY =
  'sb_publishable_mx0XNyBJ3r7KD7MK3GNQFA_8bqacEK_';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const dialog = document.getElementById('rsvpDialog');
const form = document.getElementById('rsvpForm');
const status = document.getElementById('rsvpStatus');
const submitButton = document.getElementById('rsvpSubmit');

document.getElementById('rsvpButton')
  ?.addEventListener('click', () => dialog.showModal());

document.getElementById('closeRsvp')
  ?.addEventListener('click', () => dialog.close());

form?.addEventListener('submit', async (event) => {
  event.preventDefault();

  const guestName = document.getElementById('rsvpName').value.trim();
  const attendance = document.getElementById('rsvpAttendance').value;
  const guestCount = Number(document.getElementById('rsvpCount').value);
  const message = document.getElementById('rsvpMessage').value.trim();

  if (guestName.length < 2) {
    status.textContent = 'Nama minimal 2 karakter.';
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = 'Mengirim...';
  status.textContent = '';

  try {
    const { error } = await supabase
      .from('wedding_rsvp')
      .insert({
        guest_name: guestName,
        attendance,
        guest_count: attendance === 'Hadir' ? guestCount : 1,
        message: message || null
      });

    if (error) throw error;

    status.textContent = 'Terima kasih! Konfirmasi berhasil dikirim.';
    form.reset();

    setTimeout(() => {
      dialog.close();
      status.textContent = '';
    }, 2000);

  } catch (error) {
    console.error('RSVP error:', error);
    status.textContent = 'Gagal mengirim. Silakan coba kembali.';
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Kirim Konfirmasi <span>↗</span>';
  }
});
