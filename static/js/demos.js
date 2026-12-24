/**
 * Interactive Portfolio Preview Modals (Oak & Form, Luxe Nails Studio, PixelHub Cafe)
 * 100% CSP-compliant (event delegation via data-* attributes, zero inline event handlers).
 */
import { getLang, onLangChange } from './i18n.js';

const TOAST_MESSAGES = {
  en: {
    quote: 'Demo preview: Quote request triggered for Oak & Form Carpentry!',
    booked: 'Demo preview: Appointment flow triggered for Luxe Nails Studio!',
    reserved: 'Seat reserved in live demo! Click again to release.'
  },
  sr: {
    quote: 'Demo prikaz: Pokrenut zahtev za ponudu u Hrast & Forma!',
    booked: 'Demo prikaz: Pokrenuto zakazivanje termina u Luxe Nails Studio!',
    reserved: 'Računar rezervisan u demo prikazu! Kliknite ponovo za otkazivanje.'
  }
};

const DEMO_PROJECT_TYPE_MAP = {
  wood: 'custom',
  nails: 'landing',
  cafe: 'app'
};

const cafeStations = [
  { id: 'PC-01', tier: 'VIP', spec: 'RTX 4080 • 240Hz OLED • 10 Gbps', status: 'available' },
  { id: 'PC-02', tier: 'PRO', spec: 'RTX 4070 Ti • 240Hz IPS • 10 Gbps', status: 'occupied' },
  { id: 'PC-03', tier: 'VIP', spec: 'RTX 4080 • 240Hz OLED • 10 Gbps', status: 'available' },
  { id: 'PC-04', tier: 'PRO', spec: 'RTX 4070 Ti • 240Hz IPS • 10 Gbps', status: 'available' },
  { id: 'PC-05', tier: 'ARENA', spec: 'RTX 4090 • 360Hz BenQ • 10 Gbps', status: 'occupied' },
  { id: 'PC-06', tier: 'ARENA', spec: 'RTX 4090 • 360Hz BenQ • 10 Gbps', status: 'available' }
];

let activeDemo = null;
let lastTriggerEl = null;
let toastTimer = null;

export function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 4200);
}

export function initPortfolioDemos() {
  const demoModal = document.getElementById('demo-modal');
  const demoBody = document.getElementById('demo-body');
  const demoUrl = document.getElementById('demo-url');
  const backBtn = document.getElementById('demo-back-btn');
  const closeBtn = document.getElementById('demo-close-x');
  const orderBtn = document.getElementById('demo-order-btn');

  if (!demoModal || !demoBody || !demoUrl) return;

  function renderDemo(type) {
    const sr = getLang() === 'sr';

    if (type === 'wood') {
      demoUrl.textContent = 'oak-and-form.angel-solutions.dev';
      demoBody.innerHTML = `
        <div class="demo-wood-wrap">
          <div class="demo-wood-hero">
            <div class="demo-wood-hero-inner">
              <div>
                <div style="font-size:0.74rem;letter-spacing:0.22em;text-transform:uppercase;color:#f3e5ab;margin-bottom:10px;">
                  ${sr ? 'Ručno rađeni nameštaj po meri' : 'Handcrafted Solid Wood Furniture'}
                </div>
                <h2>${sr ? 'Hrast &amp; Forma' : 'Oak &amp; Form'}</h2>
                <p style="margin:0 0 22px;color:#eadfcd;font-size:0.96rem;line-height:1.6;">
                  ${sr ? 'Spoj tradicionalnog stolarskog zanata i modernog dizajna od najkvalitetnijeg hrasta i oraha.' : 'Blending timeless joinery with modern architectural design crafted from sustainably sourced oak and walnut.'}
                </p>
                <button type="button" class="demo-wood-cta" data-demo-action="quote">
                  ${sr ? 'Zatražite ponudu' : 'Request a Custom Quote'}
                </button>
              </div>
              <div>
                <svg viewBox="0 0 360 220" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Handcrafted oak dining table">
                  <rect width="360" height="220" rx="16" fill="#23160f" stroke="#d4af37" stroke-opacity="0.35"/>
                  <ellipse cx="180" cy="186" rx="125" ry="12" fill="#000" fill-opacity="0.35"/>
                  <polygon points="88,118 104,118 82,182 68,182" fill="#1b2620"/>
                  <polygon points="272,118 256,118 278,182 292,182" fill="#1b2620"/>
                  <rect x="108" y="138" width="144" height="8" rx="3" fill="#151f1a"/>
                  <polygon points="48,108 312,108 326,120 34,120" fill="#a66f3f"/>
                  <rect x="34" y="118" width="292" height="12" rx="3" fill="#7c4e29"/>
                  <line x1="65" y1="112" x2="295" y2="112" stroke="#c8915c" stroke-width="1.5" stroke-opacity="0.5"/>
                  <line x1="180" y1="0" x2="180" y2="42" stroke="#d4af37" stroke-width="2"/>
                  <path d="M150 56 Q180 34 210 56 Z" fill="#d4af37" fill-opacity="0.9"/>
                  <ellipse cx="180" cy="56" rx="30" ry="6" fill="#f3e5ab"/>
                  <path d="M168 108 L172 86 Q180 80 188 86 L192 108 Z" fill="#efe5cf"/>
                  <path d="M180 84 Q190 68 198 62" stroke="#3b6e4c" stroke-width="2.2" fill="none" stroke-linecap="round"/>
                </svg>
              </div>
            </div>
          </div>
          <div class="demo-wood-story">
            <strong style="font-size:0.76rem;letter-spacing:0.18em;text-transform:uppercase;color:#784722;">
              ${sr ? 'Naša radionica' : 'Our Craftsmanship'}
            </strong>
            <p>${sr ? 'Svaki komad drveta pažljivo biramo, sušimo i obrađujemo prirodnim uljima kako bi vaš nameštaj trajao generacijama.' : 'Every slab is carefully selected, kiln-dried, and hand-finished with organic matte oils so your furniture endures for generations.'}</p>
          </div>
          <div class="demo-wood-grid">
            <div class="demo-wood-card">
              <div class="demo-wood-thumb">
                <svg viewBox="0 0 280 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <rect width="280" height="140" fill="#efe5cf"/>
                  <rect x="44" y="72" width="192" height="12" rx="3" fill="#8d5930"/>
                  <rect x="64" y="84" width="10" height="38" fill="#2b211a"/>
                  <rect x="206" y="84" width="10" height="38" fill="#2b211a"/>
                </svg>
              </div>
              <div class="demo-wood-card-body">
                <h3 style="font-family:var(--font-display);font-size:1.12rem;margin-bottom:6px;">${sr ? 'Hrastov trpezarijski sto' : 'Oak Dining Table'}</h3>
                <p style="font-size:0.88rem;color:#543e30;">${sr ? 'Masivni sto po meri sa prirodnim uljem i čeličnim nogarama.' : 'Custom-sized solid oak table finished with organic matte oil.'}</p>
                <div style="margin-top:10px;font-weight:700;color:#6e4220;font-size:0.9rem;">${sr ? 'Od €890' : 'From €890'}</div>
              </div>
            </div>
            <div class="demo-wood-card">
              <div class="demo-wood-thumb">
                <svg viewBox="0 0 280 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <rect width="280" height="140" fill="#e6dcc6"/>
                  <rect x="46" y="54" width="188" height="52" rx="4" fill="#5b3a22"/>
                  <rect x="56" y="62" width="52" height="36" rx="2" fill="#7a4f30"/>
                  <rect x="114" y="62" width="52" height="36" rx="2" fill="#7a4f30"/>
                  <rect x="172" y="62" width="52" height="36" rx="2" fill="#7a4f30"/>
                </svg>
              </div>
              <div class="demo-wood-card-body">
                <h3 style="font-family:var(--font-display);font-size:1.12rem;margin-bottom:6px;">${sr ? 'Orahova komoda' : 'Walnut Sideboard'}</h3>
                <p style="font-size:0.88rem;color:#543e30;">${sr ? 'Ručno izrađena komoda sa tihim mehanizmima zatvaranja.' : 'Handcrafted walnut credenza with soft-close brass hardware.'}</p>
                <div style="margin-top:10px;font-weight:700;color:#6e4220;font-size:0.9rem;">${sr ? 'Od €740' : 'From €740'}</div>
              </div>
            </div>
            <div class="demo-wood-card">
              <div class="demo-wood-thumb">
                <svg viewBox="0 0 280 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <rect width="280" height="140" fill="#ede4d2"/>
                  <rect x="62" y="20" width="156" height="104" rx="3" fill="#5b3a22"/>
                  <rect x="70" y="28" width="140" height="24" fill="#e6dcc6"/>
                  <rect x="70" y="58" width="140" height="26" fill="#e6dcc6"/>
                  <rect x="70" y="90" width="140" height="26" fill="#e6dcc6"/>
                </svg>
              </div>
              <div class="demo-wood-card-body">
                <h3 style="font-family:var(--font-display);font-size:1.12rem;margin-bottom:6px;">${sr ? 'Biblioteka po meri' : 'Custom Library'}</h3>
                <p style="font-size:0.88rem;color:#543e30;">${sr ? 'Police od poda do plafona prilagođene vašem prostoru.' : 'Floor-to-ceiling shelving tailored to your exact wall dimensions.'}</p>
                <div style="margin-top:10px;font-weight:700;color:#6e4220;font-size:0.9rem;">${sr ? 'Po upitu' : 'Custom Quote'}</div>
              </div>
            </div>
          </div>
          <div class="demo-wood-contact">
            <div class="demo-wood-contact-box">
              <div><small style="color:#f3e5ab;text-transform:uppercase;letter-spacing:0.1em;font-size:0.7rem;">${sr ? 'Demo Telefon' : 'Demo Phone'}</small><div style="font-weight:700;margin-top:4px;">+381 64 123 4567</div></div>
              <div><small style="color:#f3e5ab;text-transform:uppercase;letter-spacing:0.1em;font-size:0.7rem;">Demo Email</small><div style="font-weight:700;margin-top:4px;">hello@oakandform.example</div></div>
              <div><small style="color:#f3e5ab;text-transform:uppercase;letter-spacing:0.1em;font-size:0.7rem;">${sr ? 'Radno vreme' : 'Workshop Hours'}</small><div style="font-weight:700;margin-top:4px;">${sr ? 'Pon–Pet 08:00 – 17:00' : 'Mon–Fri 08:00 – 17:00'}</div></div>
            </div>
          </div>
        </div>
      `;
    } else if (type === 'nails') {
      demoUrl.textContent = 'luxe-nails.angel-solutions.dev';
      demoBody.innerHTML = `
        <div class="demo-nails-wrap">
          <div class="demo-nails-hero">
            <div class="demo-nails-hero-inner">
              <div>
                <div style="font-size:0.74rem;letter-spacing:0.22em;text-transform:uppercase;color:#7D3C47;font-weight:700;margin-bottom:8px;">
                  ${sr ? 'Salon za nokte i lepotu' : 'Luxury Nail &amp; Beauty Studio'}
                </div>
                <h2>Luxe Nails Studio</h2>
                <p style="margin:0 0 22px;color:#4a2f35;font-size:0.96rem;line-height:1.6;">
                  ${sr ? 'Glamurozan manikir, gel-lak, nail art i nežna nega ruku u elegantnom ambijentu.' : 'Elevated manicures, gel artistry, and spa hand treatments in a calm champagne setting.'}
                </p>
                <button type="button" class="btn-shimmer" data-demo-action="booked">
                  ${sr ? 'Zakažite termin' : 'Book Appointment'}
                </button>
              </div>
              <div>
                <svg viewBox="0 0 340 210" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Luxury nail studio visual">
                  <rect width="340" height="210" rx="18" fill="#fff7f9" stroke="#e4b7c1" stroke-width="1.5"/>
                  <circle cx="265" cy="58" r="36" fill="#f6d5dd" fill-opacity="0.7"/>
                  <rect x="134" y="42" width="32" height="54" rx="4" fill="#2b1d20"/>
                  <rect x="116" y="96" width="68" height="72" rx="12" fill="#c9828e"/>
                  <rect x="128" y="112" width="44" height="36" rx="6" fill="#fff5f7"/>
                  <text x="150" y="135" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="11" fill="#7D3C47">Luxe</text>
                </svg>
              </div>
            </div>
          </div>
          <div class="demo-nails-hygiene">
            <div class="hygiene-pill"><strong>✦ ${sr ? 'Sterilizacija' : 'Hospital-Grade'}</strong><br/>${sr ? 'Autoklav oprema posle svakog klijenta' : 'Autoclave-sterilized tools every visit'}</div>
            <div class="hygiene-pill"><strong>✦ ${sr ? 'HEMA-Free Gel' : 'HEMA-Free Gels'}</strong><br/>${sr ? 'Nežni sastojci bez štetnih hemikalija' : 'Gentle formulas for natural nail health'}</div>
            <div class="hygiene-pill"><strong>✦ ${sr ? 'Individualni set' : 'Fresh Files'}</strong><br/>${sr ? 'Jednokratne turpije za svakog gosta' : 'Single-use buffers for every appointment'}</div>
          </div>
          <div class="demo-nails-gallery">
            <div class="demo-nail-card">
              <svg viewBox="0 0 240 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="240" height="120" fill="#fcf1f4"/><rect x="92" y="20" width="56" height="82" rx="28" fill="#f2cdd6"/><path d="M92 48 Q120 26 148 48 L148 36 A28 28 0 0 0 92 36 Z" fill="#d4af37"/></svg>
              <div style="padding:12px 14px 16px;"><strong>French Gold</strong><div style="font-size:0.8rem;color:#66474e;margin-top:2px;">${sr ? 'Minimalistički zlatni vrh' : 'Minimalist gold chrome tip'}</div></div>
            </div>
            <div class="demo-nail-card">
              <svg viewBox="0 0 240 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="240" height="120" fill="#f9ecef"/><rect x="92" y="20" width="56" height="82" rx="28" fill="#dfb3b9"/></svg>
              <div style="padding:12px 14px 16px;"><strong>Velvet Nude</strong><div style="font-size:0.8rem;color:#66474e;margin-top:2px;">${sr ? 'Baršunasti nude gel sjaj' : 'Soft velvet rose-nude glaze'}</div></div>
            </div>
            <div class="demo-nail-card">
              <svg viewBox="0 0 240 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="240" height="120" fill="#eef4f1"/><rect x="92" y="20" width="56" height="82" rx="28" fill="#0d5c41"/></svg>
              <div style="padding:12px 14px 16px;"><strong>Emerald Chrome</strong><div style="font-size:0.8rem;color:#66474e;margin-top:2px;">${sr ? 'Smaragdni ogledalo efekat' : 'Deep emerald mirror finish'}</div></div>
            </div>
          </div>
          <div class="demo-nails-list">
            <table class="demo-price-table">
              <thead><tr><th>${sr ? 'Tretman' : 'Treatment'}</th><th>${sr ? 'Trajanje' : 'Duration'}</th><th style="text-align:right;">${sr ? 'Cena' : 'Price'}</th></tr></thead>
              <tbody>
                <tr><td><strong>${sr ? 'Klasičan gel-lak manikir' : 'Signature Gel Manicure'}</strong></td><td>60 min</td><td style="text-align:right;font-weight:800;color:#7D3C47;">€25</td></tr>
                <tr><td><strong>${sr ? 'Izlivanje i korekcija gelom' : 'Sculpted Gel Extensions'}</strong></td><td>90 min</td><td style="text-align:right;font-weight:800;color:#7D3C47;">€40</td></tr>
                <tr><td><strong>${sr ? 'Luxury Spa pedikir' : 'Rose Gold Spa Pedicure'}</strong></td><td>70 min</td><td style="text-align:right;font-weight:800;color:#7D3C47;">€35</td></tr>
              </tbody>
            </table>
          </div>
          <div class="demo-nails-contact">
            <div class="demo-nails-contact-box">
              <div><small style="color:#7D3C47;text-transform:uppercase;font-size:0.7rem;font-weight:700;">${sr ? 'Demo Adresa' : 'Demo Address'}</small><div style="font-weight:700;font-size:0.88rem;margin-top:3px;">Kralja Petra 18</div></div>
              <div><small style="color:#7D3C47;text-transform:uppercase;font-size:0.7rem;font-weight:700;">Instagram</small><div style="font-weight:700;font-size:0.88rem;margin-top:3px;">@luxenails.studio</div></div>
              <div><small style="color:#7D3C47;text-transform:uppercase;font-size:0.7rem;font-weight:700;">${sr ? 'Demo Telefon' : 'Demo Phone'}</small><div style="font-weight:700;font-size:0.88rem;margin-top:3px;">+381 69 555 019</div></div>
              <div><small style="color:#7D3C47;text-transform:uppercase;font-size:0.7rem;font-weight:700;">${sr ? 'Radno vreme' : 'Hours'}</small><div style="font-weight:700;font-size:0.88rem;margin-top:3px;">${sr ? 'Uto–Ned 09–20h' : 'Tue–Sun 09–20h'}</div></div>
            </div>
          </div>
        </div>
      `;
    } else if (type === 'cafe') {
      demoUrl.textContent = 'pixelhub-cafe.angel-solutions.dev';
      const availCount = cafeStations.filter((s) => s.status === 'available').length;
      const resCount = cafeStations.filter((s) => s.status === 'reserved').length;

      const stationsHtml = cafeStations.map((s) => {
        const isBusy = s.status === 'occupied';
        const isRes = s.status === 'reserved';
        const statusClass = isBusy ? 'busy' : (isRes ? 'reserved' : '');
        const statusText = isBusy
          ? (sr ? 'ZAUZETO' : 'OCCUPIED')
          : (isRes ? (sr ? 'REZERVISANO' : 'RESERVED') : (sr ? 'SLOBODNO' : 'AVAILABLE'));
        const btnText = isBusy
          ? (sr ? 'Trenutno zauzeto' : 'In Session')
          : (isRes ? (sr ? 'Otkaži rezervaciju' : 'Release Seat') : (sr ? 'Rezerviši mesto' : 'Reserve Seat'));

        return `
          <div class="pc-station ${isRes ? 'is-reserved' : ''}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-family:var(--font-mono);">${s.id} • ${s.tier}</strong>
              <span class="pc-status ${statusClass}"><span class="pc-dot"></span>${statusText}</span>
            </div>
            <div style="font-size:0.8rem;color:#cbd5e1;">${s.spec}</div>
            <button type="button" class="btn-neon ${isRes ? 'is-reserved' : ''}" ${isBusy ? 'disabled' : `data-station-id="${s.id}"`}>${btnText}</button>
          </div>
        `;
      }).join('');

      demoBody.innerHTML = `
        <div class="demo-cafe-wrap">
          <div class="demo-cafe-hero">
            <div class="demo-cafe-hero-inner">
              <div>
                <div style="font-family:var(--font-mono);font-size:0.75rem;color:#d8b4fe;letter-spacing:0.18em;margin-bottom:8px;">
                  ${sr ? 'ESPORT &amp; INTERNET LOUNGE' : 'ESPORTS &amp; INTERNET LOUNGE'}
                </div>
                <h2>PIXELHUB CAFE</h2>
                <p style="color:#c7d2fe;font-size:0.95rem;line-height:1.6;">
                  ${sr ? '240Hz/360Hz monitori, RTX 4080/4090 konfiguracije, optički internet od 10 Gbps i specialty kafa 00–24.' : '240Hz–360Hz monitors, RTX 4080/4090 rigs, gigabit fiber internet, and craft coffee open 24/7.'}
                </p>
              </div>
              <div>
                <svg viewBox="0 0 360 190" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Esports gaming arena setup">
                  <rect width="360" height="190" rx="14" fill="#101830" stroke="#00f0ff" stroke-opacity="0.45"/>
                  <rect x="64" y="34" width="232" height="100" rx="8" fill="#070b18" stroke="#9d4edd" stroke-width="2"/>
                  <path d="M88 106 L124 72 L162 96 L206 58 L266 106" stroke="#00f0ff" stroke-width="3" fill="none" stroke-linecap="round"/>
                  <rect x="158" y="134" width="44" height="14" fill="#1f2a4d"/>
                  <rect x="122" y="148" width="116" height="8" rx="4" fill="#00f0ff" fill-opacity="0.5"/>
                </svg>
              </div>
            </div>
          </div>
          <div class="cafe-specs-grid">
            <div class="cafe-spec-card"><strong>RTX 4080 / 4090</strong><span>${sr ? 'Maksimalni FPS' : 'Ultra FPS Rigs'}</span></div>
            <div class="cafe-spec-card"><strong>240Hz – 360Hz</strong><span>${sr ? 'OLED &amp; Esport ekrani' : 'Pro Display Panels'}</span></div>
            <div class="cafe-spec-card"><strong>Mechanical RGB</strong><span>${sr ? 'Rapid-Trigger tasteri' : 'Custom Switches'}</span></div>
            <div class="cafe-spec-card"><strong>10 Gbps Fiber</strong><span>${sr ? 'Ping &lt; 8ms' : 'Ultra-Low Ping'}</span></div>
          </div>
          <div class="demo-cafe-stats">
            <span style="color:#4ade80;">● ${availCount} ${sr ? 'slobodnih mesta' : 'seats available'}</span>
            <span style="color:#f3e5ab;">★ ${resCount} ${sr ? 'vaših rezervacija' : 'your reservations'}</span>
          </div>
          <div class="demo-cafe-grid">${stationsHtml}</div>
          <div class="demo-cafe-packages">
            <div class="cafe-pkg-card"><div style="font-family:var(--font-mono);color:#00f0ff;font-size:0.8rem;">1 HOUR PASS</div><div style="font-size:1.7rem;font-weight:800;margin:6px 0;">€3</div><div style="font-size:0.8rem;color:#cbd5e1;">${sr ? 'Brzi meč i optički ping' : 'Quick drop-in &amp; low ping'}</div></div>
            <div class="cafe-pkg-card"><div style="font-family:var(--font-mono);color:#f3e5ab;font-size:0.8rem;">5 HOUR BUNDLE</div><div style="font-size:1.7rem;font-weight:800;margin:6px 0;">€12</div><div style="font-size:0.8rem;color:#cbd5e1;">${sr ? 'Najpopularniji izbor' : 'Most popular session'}</div></div>
            <div class="cafe-pkg-card"><div style="font-family:var(--font-mono);color:#d8b4fe;font-size:0.8rem;">NIGHT OWL</div><div style="font-size:1.7rem;font-weight:800;margin:6px 0;">€18</div><div style="font-size:0.8rem;color:#cbd5e1;">${sr ? '22:00 – 07:00 neograničeno' : '22:00 – 07:00 unlimited'}</div></div>
          </div>
          <div class="demo-cafe-contact">
            <div class="demo-cafe-contact-box">
              <div><small style="color:#00f0ff;text-transform:uppercase;font-size:0.7rem;font-family:var(--font-mono);">${sr ? 'Demo Lokacija' : 'Demo Location'}</small><div style="font-weight:700;font-size:0.88rem;margin-top:3px;">Bulevar Oslobođenja 42</div></div>
              <div><small style="color:#00f0ff;text-transform:uppercase;font-size:0.7rem;font-family:var(--font-mono);">${sr ? 'Demo Telefon' : 'Demo Phone'}</small><div style="font-weight:700;font-size:0.88rem;margin-top:3px;">+381 60 408 0240</div></div>
              <div><small style="color:#00f0ff;text-transform:uppercase;font-size:0.7rem;font-family:var(--font-mono);">Demo Email</small><div style="font-weight:700;font-size:0.88rem;margin-top:3px;">gg@pixelhub.example</div></div>
              <div><small style="color:#00f0ff;text-transform:uppercase;font-size:0.7rem;font-family:var(--font-mono);">${sr ? 'Radno vreme' : 'Open Hours'}</small><div style="font-weight:700;font-size:0.88rem;margin-top:3px;">${sr ? '00–24h Svaki dan' : '24/7 Every Day'}</div></div>
            </div>
          </div>
        </div>
      `;
    }
  }

  function openDemo(type, triggerEl) {
    activeDemo = type;
    lastTriggerEl = triggerEl || document.activeElement;
    renderDemo(type);
    demoModal.classList.add('open');
    document.body.classList.add('modal-open');
    if (closeBtn) closeBtn.focus();
  }

  function closeDemo() {
    activeDemo = null;
    demoModal.classList.remove('open');
    document.body.classList.remove('modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  // Event delegation inside demoBody (strict CSP safe)
  demoBody.addEventListener('click', (e) => {
    const actionBtn = e.target.closest('[data-demo-action]');
    if (actionBtn) {
      const key = actionBtn.getAttribute('data-demo-action');
      const lang = getLang();
      if (TOAST_MESSAGES[lang][key]) {
        showToast(TOAST_MESSAGES[lang][key]);
      }
      return;
    }

    const stationBtn = e.target.closest('[data-station-id]');
    if (stationBtn) {
      const stationId = stationBtn.getAttribute('data-station-id');
      const station = cafeStations.find((s) => s.id === stationId);
      if (!station || station.status === 'occupied') return;
      station.status = station.status === 'reserved' ? 'available' : 'reserved';
      renderDemo('cafe');
      if (station.status === 'reserved') {
        showToast(`${station.id} — ${TOAST_MESSAGES[getLang()].reserved}`);
      }
    }
  });

  document.querySelectorAll('[data-open-demo]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      openDemo(el.getAttribute('data-open-demo'), el);
    });
  });

  if (backBtn) backBtn.addEventListener('click', closeDemo);
  if (closeBtn) closeBtn.addEventListener('click', closeDemo);
  if (orderBtn) {
    orderBtn.addEventListener('click', () => {
      const mappedType = DEMO_PROJECT_TYPE_MAP[activeDemo] || 'custom';
      closeDemo();
      const select = document.getElementById('c-type');
      if (select) select.value = mappedType;
      const contactSec = document.getElementById('contact');
      if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
      const nameInput = document.getElementById('c-name');
      if (nameInput) setTimeout(() => nameInput.focus(), 350);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && demoModal.classList.contains('open')) {
      closeDemo();
    }
  });

  onLangChange(() => {
    if (activeDemo) renderDemo(activeDemo);
  });
}
