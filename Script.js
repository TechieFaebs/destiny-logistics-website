(function(){
  var OWNER_WHATSAPP = '14033545338';      // +1 403-354-5338
  var OWNER_EMAIL = 'Zacchaeusfasinu1975@gmail.com';
 
  var form = document.getElementById('bookingForm');
  var status = document.getElementById('formStatus');
 
  form.addEventListener('submit', function(e){
    e.preventDefault();
 
    var data = new FormData(form);
    var name    = (data.get('name') || '').trim();
    var phone   = (data.get('phone') || '').trim();
    var service = (data.get('service') || '').trim();
    var pickup  = (data.get('pickup') || '').trim();
    var dropoff = (data.get('dropoff') || '').trim();
    var date    = (data.get('date') || '').trim();
    var time    = (data.get('time') || '').trim();
    var notes   = (data.get('notes') || '').trim();
 
    if(!name || !phone || !service || !pickup){
      status.textContent = 'Please fill in your name, phone, service, and pickup location.';
      status.style.color = '#d98a5a';
      return;
    }
 
    status.textContent = 'Sending your request…';
    status.style.color = 'var(--muted)';
 
    // Build the live WhatsApp message
    var lines = [
      'New Booking Request — Destiny Road Logistics',
      '',
      'Name: ' + name,
      'Phone: ' + phone,
      'Service: ' + service,
      'Pickup: ' + pickup,
      'Drop-off: ' + (dropoff || '—'),
      'Date: ' + (date || '—'),
      'Time: ' + (time || '—'),
      'Notes: ' + (notes || '—')
    ];
    var waMessage = encodeURIComponent(lines.join('\n'));
    var waUrl = 'https://wa.me/' + OWNER_WHATSAPP + '?text=' + waMessage;
 
    // Open WhatsApp with everything pre-filled — the rider just taps send
    window.open(waUrl, '_blank');
 
    // Send a backup copy by email in the background, so nothing is missed
    // even if the rider closes WhatsApp before sending.
    fetch('https://formsubmit.co/ajax/' + OWNER_EMAIL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        _subject: 'New Booking Request — Destiny Road Logistics',
        Name: name,
        Phone: phone,
        Service: service,
        Pickup: pickup,
        'Drop-off': dropoff || '—',
        Date: date || '—',
        Time: time || '—',
        Notes: notes || '—'
      })
    }).catch(function(){ /* WhatsApp already opened; email is just a backup */ });
 
    status.innerHTML = 'WhatsApp is opening with your trip details filled in — <strong>tap Send there</strong> to finish your booking. A backup copy is on its way by email too.';
    status.style.color = 'var(--green-ok)';
    form.reset();
  });
})();
 