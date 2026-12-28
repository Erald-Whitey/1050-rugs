// Collection and craft content. To add a photo, put it at the `image` path shown below.
// Rug photos live in one folder per category: images/collection/<category>/<rug>.jpg
const CATEGORIES = [
  { name: 'Qilim',   folder: 'qilim' },
  { name: 'Velenxë', folder: 'velenxe' },
  { name: 'Runner',  folder: 'runner' },
];

const RUGS = [
  { slug: 'gramoz',   name: 'Gramoz',   type: 'Qilim',   size: '200 × 300', colors: 'madder red, black',   price: '€680', desc: 'Flat-woven kilim with the stacked diamond motif of Kolonjë, dyed with madder root.', ph: 'Red/black diamond kilim' },
  { slug: 'bjeshka',  name: 'Bjeshka',  type: 'Velenxë', size: '170 × 240', colors: 'undyed ivory',        price: '€540', desc: 'Deep-pile velenxë in natural fleece, soft enough for a bedroom floor or the end of a bed.', ph: 'Ivory shaggy velenxë' },
  { slug: 'kolonja',  name: 'Kolonja',  type: 'Qilim',   size: '160 × 230', colors: 'rust, cream, indigo', price: '€520', desc: 'Eagle-wing border around an open field — a pattern woven in Ersekë for generations.', ph: 'Eagle-wing kilim' },
  { slug: 'osum',     name: 'Osum',     type: 'Runner',  size: '70 × 300',  colors: 'walnut, cream',       price: '€290', desc: 'A long hallway runner named for the river that rises in the Kolonjë hills.', ph: 'Hallway runner' },
  { slug: 'borova',   name: 'Borova',   type: 'Velenxë', size: '140 × 200', colors: 'natural black wool',  price: '€390', desc: 'Woven from the dark fleece of black sheep — no dye at all, just the colour of the flock.', ph: 'Charcoal velenxë' },
  { slug: 'leskovik', name: 'Leskovik', type: 'Runner',  size: '80 × 250',  colors: 'red, ochre, black',   price: '€260', desc: 'Narrow kilim runner with comb and tree-of-life motifs, for stairs or a bedside.', ph: 'Patterned runner' },
].map(r => ({ ...r, image: `images/collection/${CATEGORIES.find(c => c.name === r.type).folder}/${r.slug}.jpg` }));

const STEPS = [
  { n: 'I',   title: 'Shearing', body: 'Each spring the flocks of Kolonjë are shorn by hand, fleece by fleece.', image: 'images/craft/shearing.jpg' },
  { n: 'II',  title: 'Washing',  body: 'Wool is washed in cold mountain water, keeping some lanolin for durability.', image: 'images/craft/washing.jpg' },
  { n: 'III', title: 'Spinning', body: 'Carded and spun on the spindle into a strong, slightly irregular yarn.', image: 'images/craft/spinning.jpg' },
  { n: 'IV',  title: 'Dyeing',   body: 'Madder, walnut and wild plants — or left in the natural colour of the sheep.', image: 'images/craft/dyeing.jpg' },
  { n: 'V',   title: 'Weaving',  body: 'Knotted and woven on a wooden loom, one row at a time.', image: 'images/craft/weaving.jpg' },
];

const SHOW_PRICES = true;

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slot = (src, caption) => `<figure class="slot"><img src="${esc(src)}" alt="${esc(caption)}" loading="lazy" onerror="this.parentNode.classList.add('empty')"><figcaption class="ph"><span>${esc(caption)}</span><code>${esc(src)}</code></figcaption></figure>`;

document.getElementById('steps').innerHTML = STEPS.map(s => `
  <div style="display:flex;flex-direction:column;gap:16px">
    <div style="position:relative;aspect-ratio:3/4;min-width:0;overflow:hidden">${slot(s.image, s.title)}</div>
    <div style="display:flex;align-items:baseline;gap:12px;border-top:1px solid #231b16;padding-top:14px">
      <span style="font-family:'Cormorant Garamond',serif;font-size:22px;color:#8a2f22">${s.n}</span>
      <span style="font-family:'Cormorant Garamond',serif;font-size:26px;font-weight:500">${esc(s.title)}</span>
    </div>
    <p style="margin:0;font-size:15px;line-height:1.6;color:#4a3e34;text-wrap:pretty">${esc(s.body)}</p>
  </div>`).join('');

let filter = 'All';
const label = r => `${r.name} — ${r.size} cm`;
const interest = document.getElementById('interest');
interest.innerHTML = [...RUGS.map(label), 'Custom rug'].map(o => `<option>${esc(o)}</option>`).join('');
interest.value = 'Custom rug';

function render() {
  document.getElementById('filters').innerHTML = ['All', ...CATEGORIES.map(c => c.name)].map(f => {
    const on = f === filter;
    return `<button data-filter="${esc(f)}" style="background:${on ? '#231b16' : 'transparent'};color:${on ? '#f3ede3' : '#231b16'};border:1px solid #231b16;padding:10px 18px;font-size:13px;letter-spacing:0.1em;text-transform:uppercase;cursor:pointer">${esc(f)}</button>`;
  }).join('');
  document.getElementById('rugs').innerHTML = RUGS.filter(r => filter === 'All' || r.type === filter).map(r => `
    <article style="display:flex;flex-direction:column;gap:16px">
      <div style="position:relative;aspect-ratio:4/5;background:#e9e0d2;min-width:0;overflow:hidden">
        ${slot(r.image, r.ph)}
        <span style="position:absolute;top:14px;left:14px;background:#f3ede3;padding:6px 10px;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;pointer-events:none">${esc(r.type)}</span>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:baseline;gap:16px">
        <h3 style="margin:0;font-family:'Cormorant Garamond',serif;font-weight:400;font-size:32px;line-height:1">${esc(r.name)}</h3>
        ${SHOW_PRICES ? `<span style="font-size:17px;font-weight:600">${esc(r.price)}</span>` : ''}
      </div>
      <p style="margin:0;font-size:15px;line-height:1.6;color:#4a3e34;text-wrap:pretty">${esc(r.desc)}</p>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:16px;border-top:1px solid #ddd3c4;padding-top:14px">
        <span style="font-size:13px;color:#6b5d50;letter-spacing:0.06em">${esc(r.size)} cm · ${esc(r.colors)}</span>
        <a href="#inquire" data-pick="${esc(label(r))}" style="font-size:13px;letter-spacing:0.12em;text-transform:uppercase;font-weight:600;color:#8a2f22">Inquire →</a>
      </div>
    </article>`).join('');
}

document.getElementById('filters').addEventListener('click', e => {
  const b = e.target.closest('[data-filter]');
  if (b) { filter = b.dataset.filter; render(); }
});
document.getElementById('rugs').addEventListener('click', e => {
  const a = e.target.closest('[data-pick]');
  if (a) { interest.value = a.dataset.pick; showForm(); }
});

const form = document.getElementById('inquiry');
const thanks = document.getElementById('thanks');
function showForm() { form.style.display = 'flex'; thanks.hidden = true; thanks.style.display = 'none'; }
form.addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('thanks-item').textContent = interest.value;
  form.style.display = 'none'; thanks.hidden = false; thanks.style.display = 'flex';
});

render();
