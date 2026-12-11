/* Pâtisserie V. Marie — shop logic */

const IMG = 'Assets/images/';

const products = [
  /* ===== Desserts (curated order: Cake Pop & Donut at top) ===== */
  { id: 39, name: 'Cake Pop', category: 'desserts', price: 5, desc: 'Vanilla or chocolate.', image: IMG + 'cake-pop.jpg?v=2', options: [{ label: 'Flavour', type: 'single', choices: ['Vanilla', 'Chocolate'] }, { label: 'Ball', type: 'single', choices: ['Ball up', 'Ball down'] }, { label: 'Dip colour', type: 'text', optional: true }, { label: 'Drizzle colour', type: 'text', optional: true }, { label: 'Topping', type: 'single', optional: true, choices: ['Gold sugar', 'Silver sugar', 'White pearls', 'Multicoloured sprinkles'] }], addon: { label: 'Add a flower', price: 1 } },
  { id: 38, name: 'Old Fashioned Donut', category: 'desserts', price: 5, desc: 'Hand-dipped old fashioned donut.', image: IMG + 'donut.jpg', options: [{ label: 'Dip colour', type: 'text', optional: true }, { label: 'Drizzle colour', type: 'text', optional: true }, { label: 'Topping', type: 'single', optional: true, choices: ['Gold sugar', 'Silver sugar', 'White pearls', 'Multicoloured sprinkles'] }] },

  { id: 2, name: 'Mini Cheesecake Dome', category: 'desserts', price: 2.75, desc: 'Short crust biscuit, vanilla bean cheesecake.', image: IMG + 'mini-cheesecake.jpg' },
  { id: 4, name: 'Mini Apple Tart', category: 'desserts', price: 2.75, desc: 'Vanilla tart shell, pastry cream, roasted cinnamon apples, toasted crumble.', image: IMG + 'mini-apple-tart.jpg?v=3' },
  { id: 6, name: 'Mini Cannoli', category: 'desserts', price: 2.75, desc: 'Ricotta, Fior di Sicilia essence, traditional Sicilian cannoli shell.', image: IMG + 'mini-cannoli.jpg' },
  { id: 10, name: 'Salted Caramel Cream Puff', category: 'desserts', price: 2.75, desc: 'Choux pastry, caramel, vanilla custard, Maldon sea salt flakes.', image: IMG + 'cream-puff.jpg' },
  { id: 11, name: 'Mini Éclair', category: 'desserts', price: 2.75, desc: 'Choux pastry, custard filling.', image: IMG + 'eclair.jpg', options: [{ label: 'Filling', type: 'single', choices: ['Vanilla', 'Chocolate', 'Hazelnut'] }, { label: 'Dip colour', type: 'text', optional: true }] },
  { id: 12, name: 'Mini Bombe', category: 'desserts', price: 2.75, desc: 'Nutella or vanilla custard filling.', image: IMG + 'mini-bombe.jpg', options: [{ label: 'Filling', type: 'single', choices: ['Nutella', 'Vanilla Custard'] }] },

  { id: 1, name: "S'mores Tart", category: 'desserts', price: 2.75, dsizes: true, desc: 'Vanilla tart shell layered with caramel, homemade marshmallow, milk chocolate mousse, topped with graham cracker.', image: IMG + 'smores-tart.jpg?v=3', options: [{ label: 'Size', type: 'single', choices: [{ label: '1"', price: 2.75 }, { label: '2"', price: 4 }] }] },
  { id: 3, name: 'Lemon Meringue Tart', category: 'desserts', price: 2.75, dsizes: true, desc: 'Vanilla tart shell, lemon curd, toasted meringue.', image: IMG + 'lemon-meringue-tart.jpg', options: [{ label: 'Size', type: 'single', choices: [{ label: '1"', price: 2.75 }, { label: '2"', price: 4 }] }] },
  { id: 5, name: 'Frutti di Bosco Tart', category: 'desserts', price: 2.75, dsizes: true, desc: 'Vanilla tart shell, pastry cream, mixed fresh berries.', image: IMG + 'frutti-di-bosco-tart.jpg', options: [{ label: 'Size', type: 'single', choices: [{ label: '1"', price: 2.75 }, { label: '2"', price: 4 }] }] },

  { id: 14, name: 'Madeleine Cookie', category: 'desserts', price: 3, desc: 'Classic French butter madeleine.', image: IMG + 'madeleine.jpg', options: [{ label: 'White chocolate dip colour', type: 'text', optional: true }] },

  { id: 7, name: 'Apple Almond Tart', category: 'desserts', price: 4, desc: '2" vanilla tart shell, frangipane, pastry cream, roasted cinnamon apples, toasted crumble, golden almond.', image: IMG + 'apple-almond-tart.jpg?v=3' },
  { id: 8, name: 'Pecan Tart', category: 'desserts', price: 4, desc: '2" vanilla tart shell, maple, honey, toasted pecans.', image: IMG + 'pecan-tart.jpg' },
  { id: 9, name: 'Chocolate Crème Brûlée Tart', category: 'desserts', price: 4, desc: '2" chocolate tart shell, vanilla crème brûlée, dark chocolate mousse.', image: IMG + 'chocolate-creme-brulee-tart.jpg' },
  { id: 40, name: 'Rice Krispie Pop', category: 'desserts', price: 4, desc: 'Homemade marshmallow, vanilla, Rice Krispies on a stick.', image: IMG + 'rice-krispies.jpg?v=2', options: [{ label: 'Dip colour', type: 'text', optional: true }, { label: 'Drizzle colour', type: 'text', optional: true }, { label: 'Topping', type: 'single', optional: true, choices: ['Gold sugar', 'Silver sugar', 'White pearls'] }] },
  { id: 43, name: 'Dipped Pretzel', category: 'desserts', price: 4, desc: 'Chocolate-dipped pretzel rod.', image: IMG + 'dipped-pretzel.jpg', options: [{ label: 'Dip colour', type: 'text', optional: true }, { label: 'Drizzle colour', type: 'text', optional: true }, { label: 'Topping', type: 'single', optional: true, choices: ['Gold sugar', 'Silver sugar', 'White pearls'] }] },

  /* ===== Verrines ($3.25 each) ===== */
  { id: 15, name: 'Biscoff Verrine', category: 'verrine', price: 3.25, desc: 'Lotus cookie crumbs, vanilla cheesecake.', image: IMG + 'verrine-biscoff.jpg' },
  { id: 16, name: 'Berry Verrine', category: 'verrine', price: 3.25, desc: 'Gluten free and dairy free.', image: IMG + 'verrine-berry.jpg' },
  { id: 17, name: 'Ferrero Rocher Verrine', category: 'verrine', price: 3.25, desc: 'Nutella, dark chocolate mousse, chocolate cake, toasted hazelnut, dark chocolate crisp pearls.', image: IMG + 'verrine-ferrero-rocher.jpg' },
  { id: 18, name: 'Strawberry Cheesecake Verrine', category: 'verrine', price: 3.25, desc: 'Graham crust, layered vanilla and strawberry cheesecake.', image: IMG + 'verrine-strawberry-cheesecake.jpg' },
  { id: 19, name: 'Dulce de Leche Verrine', category: 'verrine', price: 3.25, desc: 'White chocolate mousse, dulce de leche, white chocolate crisp pearls.', image: IMG + 'verrine-dulce-de-leche.jpg?v=2' },
  { id: 20, name: 'Bueno Verrine', category: 'verrine', price: 3.25, desc: 'Nutella, hazelnut mousse, milk chocolate mousse, Kinder Bueno.', image: IMG + 'verrine-bueno.jpg' },
  { id: 21, name: 'Oreo Cheesecake Verrine', category: 'verrine', price: 3.25, desc: 'Oreo crumbs, vanilla cheesecake.', image: IMG + 'verrine-oreo.jpg' },
  { id: 22, name: 'Tiramisu Verrine', category: 'verrine', price: 3.25, desc: 'Mascarpone, espresso, savoiardi, Baileys.', image: IMG + 'verrine-tiramisu.jpg' },

  /* ===== Towers ===== */
  { id: 23, name: 'Macaron Tower', category: 'towers', price: 225, desc: '12" macaron tower. Larger sizes available on request.', options: [{ label: 'Size', type: 'single', choices: ['12"', 'Larger — request a quote'] }] },
  { id: 24, name: 'Éclair Tower', category: 'towers', price: 225, desc: '12" éclair tower. Larger sizes available on request.', options: [{ label: 'Size', type: 'single', choices: ['12"', 'Larger — request a quote'] }] },
  { id: 25, name: 'Madeleine Tower', category: 'towers', price: 225, desc: '12" madeleine tower. Larger sizes available on request.', image: IMG + 'tower-madeleine.jpg', options: [{ label: 'Size', type: 'single', choices: ['12"', 'Larger — request a quote'] }] },
  { id: 26, name: 'Cream Puff Tower', category: 'towers', price: 225, desc: '12" cream puff tower. Larger sizes available on request.', options: [{ label: 'Size', type: 'single', choices: ['12"', 'Larger — request a quote'] }] },
  { id: 42, name: 'Amaretti Tower', category: 'towers', price: 225, desc: '12" amaretti tower. Larger sizes available on request.', image: IMG + 'tower-amaretti.jpg', options: [{ label: 'Size', type: 'single', choices: ['12"', 'Larger — request a quote'] }] },
  { id: 27, name: 'Fruit Tower', category: 'towers', price: null, inquire: true, desc: 'Seasonal fruit tower — cherry, grape, strawberry, blueberry, blackberry, peach, or mandarin. Price varies per season and size.', image: IMG + 'tower-fruit-cherry.jpg', options: [{ label: 'Size', type: 'single', choices: ['12"', '15"', '20"', '26"', 'Larger — request a quote'] }, { label: 'Fruit', type: 'single', choices: ['Cherry', 'Grape', 'Strawberry', 'Blueberry', 'Blackberry', 'Peach', 'Mandarin'] }] },

  /* ===== Macarons ===== */
  { id: 28, name: 'Macaron — Raspberry', category: 'macarons', price: 2.5, desc: 'French macaron, raspberry.', image: IMG + 'macaron-raspberry.jpg' },
  { id: 29, name: 'Macaron — Double Chocolate', category: 'macarons', price: 2.5, desc: 'French macaron, double chocolate.', image: IMG + 'macaron-chocolate.jpg' },
  { id: 30, name: 'Macaron — Salted Caramel', category: 'macarons', price: 2.5, desc: 'French macaron, salted caramel.', image: IMG + 'macaron-salted-caramel.jpg' },
  { id: 31, name: 'Macaron — Passion Fruit', category: 'macarons', price: 2.5, desc: 'French macaron, passion fruit.', image: IMG + 'macaron-passion-fruit.jpg' },
  { id: 32, name: 'Macaron — Pistachio', category: 'macarons', price: 2.5, desc: 'French macaron, pistachio.', image: IMG + 'macaron-pistachio.jpg' },
  { id: 33, name: 'Macaron — Hazelnut', category: 'macarons', price: 2.5, desc: 'French macaron, hazelnut.', image: IMG + 'macaron-hazelnut.jpg' },
  { id: 34, name: 'Macaron — Vanilla Bean', category: 'macarons', price: 2.5, desc: 'French macaron, vanilla bean.', image: IMG + 'macaron-vanilla-bean.jpg' },

  /* ===== Cupcakes ($5.50 each) ===== */
  { id: 50, name: 'Vanilla Bean Cupcake', category: 'cupcakes', price: 5.5, desc: 'Vanilla bean sponge with vanilla bean buttercream.', image: IMG + 'cupcake-vanilla-bean.jpg' },
  { id: 51, name: 'Lemon Raspberry Cupcake', category: 'cupcakes', price: 5.5, desc: 'Lemon sponge with raspberry buttercream.', image: IMG + 'cupcake-lemon-raspberry.jpg' },
  { id: 52, name: 'French Toast Cupcake', category: 'cupcakes', price: 5.5, desc: 'French toast sponge with cinnamon maple buttercream.', image: IMG + 'cupcake-french-toast.jpg' },
  { id: 53, name: 'Birthday Cake Cupcake', category: 'cupcakes', price: 5.5, desc: 'Confetti sponge with vanilla buttercream and rainbow sprinkles.', image: IMG + 'cupcake-birthday-cake.jpg' },
  { id: 54, name: 'Cookies & Cream Cupcake', category: 'cupcakes', price: 5.5, desc: 'Chocolate sponge with Oreo buttercream.', image: IMG + 'cupcake-cookies-and-cream.jpg' },
  { id: 55, name: 'Marble Nutella Cupcake', category: 'cupcakes', price: 5.5, desc: 'Marble sponge with Nutella buttercream and hazelnut.', image: IMG + 'cupcake-marble-nutella.jpg' },
  { id: 56, name: 'Red Velvet Cupcake', category: 'cupcakes', price: 5.5, desc: 'Red velvet sponge with whipped cream cheese frosting.', image: IMG + 'cupcake-red-velvet.jpg' },
  { id: 57, name: 'Tiramisu Cupcake', category: 'cupcakes', price: 5.5, desc: 'Espresso-kissed sponge with mascarpone buttercream and cocoa.', image: IMG + 'cupcake-tiramisu.jpg' },
  { id: 58, name: "S'mores Cupcake", category: 'cupcakes', price: 5.5, desc: 'Chocolate sponge with chocolate buttercream, graham crumbs, and toasted marshmallow.', image: IMG + 'cupcake-smores.jpg' },
];

const CATEGORY_LABELS = {
  desserts: 'Desserts',
  verrine: 'Verrines',
  towers: 'Towers',
  macarons: 'Macarons',
  cupcakes: 'Cupcakes',
};

let cart = [];
let currentFilter = 'desserts';
let activeCustomizeId = null;
let customizeQty = 1;
let customizeChoices = [];
let customizeAddon = false;
let modalProductId = null;

function money(n) {
  return '$' + n.toFixed(2);
}

function choiceLabel(c) {
  return typeof c === 'string' ? c : c.label;
}

function choicePrice(c) {
  return typeof c === 'string' ? null : c.price;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatLocalYMD(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function setDateBounds(inputEl, minDays = 2) {
  if (!inputEl) return;
  const today = new Date();
  const minDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + minDays);
  const maxDate = new Date(today.getFullYear() + 3, today.getMonth(), today.getDate());
  inputEl.min = formatLocalYMD(minDate);
  inputEl.max = formatLocalYMD(maxDate);
}

function validateFutureDate(inputEl, noteEl, minDays = 2) {
  if (!inputEl) return true;
  const val = (inputEl.value || '').trim();
  let msg = '';
  if (!val) {
    msg = 'Please select a date';
  } else {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(val);
    if (!match) {
      msg = 'Please enter a valid date';
    } else {
      const y = Number(match[1]);
      const m = Number(match[2]);
      const d = Number(match[3]);
      const dt = new Date(y, m - 1, d);
      const now = new Date();
      const minDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + minDays);
      const maxDate = new Date(now.getFullYear() + 3, now.getMonth(), now.getDate());
      if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) {
        msg = 'Please enter a valid calendar date';
      } else if (dt < minDate) {
        msg = 'Please select a date at least 48 hours in advance';
      } else if (dt > maxDate) {
        msg = 'Please choose a date within 3 years';
      }
    }
  }
  inputEl.classList.toggle('is-invalid', msg !== '');
  if (noteEl) {
    noteEl.hidden = msg === '';
    noteEl.textContent = msg;
  }
  return msg === '';
}

function clampQty(raw) {
  const n = parseInt(raw, 10);
  if (Number.isNaN(n) || n < 1) return null;
  return Math.min(999, n);
}

function hasPricedOptions(p) {
  return (p.options || []).some((opt) => (opt.choices || []).some((c) => choicePrice(c) != null));
}

function minPrice(p) {
  let min = p.price;
  (p.options || []).forEach((opt) => {
    (opt.choices || []).forEach((c) => {
      const cp = choicePrice(c);
      if (cp != null && cp < min) min = cp;
    });
  });
  return min;
}

function priceDisplay(p) {
  if (p.inquire) return 'Inquire';
  if (hasPricedOptions(p)) return 'from ' + money(minPrice(p));
  return money(p.price);
}

function getUnitPrice(p, choices, addonOn) {
  let price = p.price;
  (p.options || []).forEach((opt, i) => {
    const sel = choices[i];
    if (!sel || !opt.choices) return;
    const c = opt.choices.find((x) => choiceLabel(x) === sel);
    const cp = c && choicePrice(c);
    if (cp != null) price = cp;
  });
  if (addonOn && p.addon) price += p.addon.price;
  return price;
}

function optionsLabel(p, choices, addonOn) {
  const parts = [];
  (p.options || []).forEach((opt, i) => {
    const val = String(choices[i] || '').trim();
    if (!val) return;
    parts.push(opt.type === 'text' ? `${opt.label}: ${val}` : val);
  });
  if (addonOn && p.addon) parts.push(p.addon.label);
  return parts.join(' · ');
}

function priceSuffix(p) {
  if (p.category === 'towers' || p.inquire) return '';
  return ' <small>/each</small>';
}

function defaultChoices(p) {
  return (p.options || []).map((opt) => {
    if (opt.type === 'text' || opt.optional) return '';
    return choiceLabel(opt.choices[0]);
  });
}

function getProduct(id) {
  return products.find((p) => p.id === id);
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove('show'), 2800);
}

function goToCakeInquiry(p, choices) {
  closeCustomize();
  closeProductModal();
  const section = document.getElementById('custom-cakes');
  const regarding = document.getElementById('cakeRegarding');
  const notes = document.getElementById('cakeNotes');
  if (regarding) regarding.value = 'Other';
  if (notes && (!notes.value.trim() || notes.value.startsWith('Fruit Tower inquiry'))) {
    const details = choices ? optionsLabel(p, choices, false) : '';
    notes.value = details ? `${p.name} inquiry (${details})` : `${p.name} inquiry`;
  }
  section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function syncCustomizePanelUI(skipInputValue) {
  const panel = document.querySelector('.customize-panel[data-panel]');
  if (!panel || activeCustomizeId == null) return;
  const p = getProduct(activeCustomizeId);
  if (!p) return;
  const qtyInput = panel.querySelector('[data-qty-input]');
  const totalEl = panel.querySelector('.customize-total');
  if (qtyInput && !skipInputValue) qtyInput.value = String(customizeQty);
  if (totalEl && !p.inquire) totalEl.textContent = money(getUnitPrice(p, customizeChoices, customizeAddon) * customizeQty);
}

function renderOptionChips(p, groupIndex) {
  const opt = p.options[groupIndex];
  const note = opt.optional ? ' <span class="opt-note">Optional</span>' : '';
  if (opt.type === 'text') {
    const value = escapeHtml(customizeChoices[groupIndex] || '');
    return `
    <div>
      <span class="customize-label">${escapeHtml(opt.label)}${note}</span>
      <input type="text" class="customize-input" data-text-group="${groupIndex}" value="${value}" autocomplete="off" maxlength="40">
    </div>`;
  }
  return `
    <div>
      <span class="customize-label">${escapeHtml(opt.label)}${note}</span>
      <div class="flavor-chips" role="group" aria-label="${escapeHtml(opt.label)}">
        ${opt.choices.map((c) => {
          const label = choiceLabel(c);
          const price = choicePrice(c);
          const selected = customizeChoices[groupIndex] === label;
          const priceTag = price != null ? `<span class="chip-price">${money(price)}</span>` : '';
          return `<button type="button" class="flavor-chip${selected ? ' selected' : ''}" data-group="${groupIndex}" data-choice="${escapeHtml(label)}" aria-pressed="${selected}">${escapeHtml(label)}${priceTag}</button>`;
        }).join('')}
      </div>
    </div>`;
}

function renderAddonChip(p) {
  if (!p.addon) return '';
  return `
    <div>
      <span class="customize-label">Extras</span>
      <div class="flavor-chips" role="group" aria-label="Extras">
        <button type="button" class="flavor-chip${customizeAddon ? ' selected' : ''}" data-addon="1" aria-pressed="${customizeAddon}">${escapeHtml(p.addon.label)} +${money(p.addon.price).replace('.00', '')}</button>
      </div>
    </div>`;
}

function renderCustomizePanel(p) {
  const chips = (p.options || []).map((_, i) => renderOptionChips(p, i)).join('');
  const addon = renderAddonChip(p);
  const foot = p.inquire
    ? `<div class="customize-foot"><button type="button" class="customize-add" data-confirm-add="${p.id}">Inquire</button></div>`
    : `<div class="customize-foot"><span class="customize-total">${money(getUnitPrice(p, customizeChoices, customizeAddon) * customizeQty)}</span><button type="button" class="customize-add" data-confirm-add="${p.id}">Add</button></div>`;

  return `
    <div class="customize-panel" data-panel="${p.id}">
      <div class="customize-head">
        <h3 class="product-name">${escapeHtml(p.name)}</h3>
        <button type="button" class="customize-close" data-close-panel aria-label="Close"><span aria-hidden="true">×</span></button>
      </div>
      ${p.inquire ? '' : `
      <div>
        <span class="customize-label">Quantity</span>
        <div class="customize-qty">
          <button type="button" data-qty-delta="-1" aria-label="Decrease">−</button>
          <input type="number" class="qty-input" data-qty-input min="1" max="999" inputmode="numeric" value="${customizeQty}" aria-label="Quantity">
          <button type="button" data-qty-delta="1" aria-label="Increase">+</button>
        </div>
      </div>`}
      ${chips}
      ${addon}
      ${foot}
    </div>`;
}

function bindCustomizePanel(panel) {
  if (!panel) return;
  const p = getProduct(Number(panel.dataset.panel));

  panel.addEventListener('click', (e) => e.stopPropagation());

  panel.querySelector('[data-close-panel]')?.addEventListener('click', (e) => {
    e.stopPropagation();
    closeCustomize();
  });

  panel.querySelectorAll('[data-qty-delta]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      customizeQty = Math.min(999, Math.max(1, customizeQty + Number(btn.dataset.qtyDelta)));
      syncCustomizePanelUI();
    });
  });

  const qtyInput = panel.querySelector('[data-qty-input]');
  if (qtyInput) {
    qtyInput.addEventListener('click', (e) => e.stopPropagation());
    qtyInput.addEventListener('keydown', (e) => e.stopPropagation());
    qtyInput.addEventListener('input', () => {
      const parsed = clampQty(qtyInput.value);
      if (parsed != null) {
        customizeQty = parsed;
        syncCustomizePanelUI(true);
      }
    });
    qtyInput.addEventListener('blur', () => {
      const parsed = clampQty(qtyInput.value);
      customizeQty = parsed != null ? parsed : 1;
      syncCustomizePanelUI();
    });
  }

  panel.querySelectorAll('.flavor-chip[data-group]').forEach((chip) => {
    chip.addEventListener('click', (e) => {
      e.stopPropagation();
      const group = Number(chip.dataset.group);
      const opt = p.options[group];
      const choice = chip.dataset.choice;
      const next = opt.optional && customizeChoices[group] === choice ? '' : choice;
      customizeChoices[group] = next;
      panel.querySelectorAll(`.flavor-chip[data-group="${group}"]`).forEach((c) => {
        const on = next !== '' && c.dataset.choice === next;
        c.classList.toggle('selected', on);
        c.setAttribute('aria-pressed', String(on));
      });
      syncCustomizePanelUI();
    });
  });

  panel.querySelectorAll('[data-text-group]').forEach((input) => {
    input.addEventListener('click', (e) => e.stopPropagation());
    input.addEventListener('keydown', (e) => e.stopPropagation());
    input.addEventListener('input', () => {
      customizeChoices[Number(input.dataset.textGroup)] = input.value;
    });
  });

  panel.querySelectorAll('.flavor-chip[data-addon]').forEach((chip) => {
    chip.addEventListener('click', (e) => {
      e.stopPropagation();
      customizeAddon = !chip.classList.contains('selected');
      chip.classList.toggle('selected', customizeAddon);
      chip.setAttribute('aria-pressed', String(customizeAddon));
      syncCustomizePanelUI();
    });
  });

  panel.querySelector('[data-confirm-add]')?.addEventListener('click', (e) => {
    e.stopPropagation();
    confirmAdd(Number(panel.dataset.panel));
  });
}

function bindProductEvents() {
  document.querySelectorAll('.product-card').forEach((card) => {
    const id = Number(card.dataset.id);

    card.addEventListener('click', (e) => {
      if (e.target.closest('.add-btn, .customize-panel, button, input, a')) return;
      openProductModal(id);
    });

    card.addEventListener('keydown', (e) => {
      if (e.target !== card) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProductModal(id);
      }
    });
  });

  document.querySelectorAll('[data-add]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openCustomize(Number(btn.dataset.add));
    });
  });

  document.querySelectorAll('[data-inquire-card]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const p = getProduct(Number(btn.dataset.inquireCard));
      if (p) goToCakeInquiry(p, null);
    });
  });
}

function openCustomize(id) {
  const p = getProduct(id);
  if (!p) return;
  if (activeCustomizeId === id) return;

  closeCustomize();

  const card = document.querySelector(`.product-card[data-id="${id}"]`);
  if (!card) return;

  activeCustomizeId = id;
  customizeQty = 1;
  customizeChoices = defaultChoices(p);
  customizeAddon = false;

  card.classList.add('is-customizing');
  const info = card.querySelector('.product-info');
  info.insertAdjacentHTML('beforeend', renderCustomizePanel(p));
  bindCustomizePanel(info.querySelector('.customize-panel'));
}

function closeCustomize() {
  if (activeCustomizeId == null) return;
  const card = document.querySelector(`.product-card[data-id="${activeCustomizeId}"]`);
  if (card) {
    card.classList.remove('is-customizing');
    card.querySelector('.customize-panel')?.remove();
  }
  activeCustomizeId = null;
}

function confirmAdd(id) {
  const p = getProduct(id);
  if (!p) return false;

  if (p.inquire) {
    goToCakeInquiry(p, customizeChoices);
    return true;
  }

  const qty = Math.min(999, Math.max(1, Number(customizeQty) || 1));
  const unit = getUnitPrice(p, customizeChoices, customizeAddon);
  const label = optionsLabel(p, customizeChoices, customizeAddon);
  const key = label;
  const existing = cart.find((c) => c.id === id && (c.optionsKey || '') === key);

  if (existing) {
    existing.qty = Math.min(999, existing.qty + qty);
  } else {
    cart.push({
      id: p.id,
      name: p.name,
      price: unit,
      image: p.image,
      qty,
      optionsLabel: label,
      optionsKey: key,
    });
  }

  closeCustomize();
  updateCartUI();
  showToast(`${p.name} added`);
  return true;
}

function updateCartUI() {
  const count = cart.reduce((s, c) => s + c.qty, 0);
  const countEl = document.getElementById('cartCount');
  countEl.textContent = String(count);
  countEl.classList.toggle('show', count > 0);

  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);

  if (cart.length === 0) {
    footerEl.hidden = true;
    itemsEl.innerHTML = '<div class="cart-empty"><p>Your selection is empty</p></div>';
    return;
  }

  footerEl.hidden = false;
  document.getElementById('cartSubtotal').textContent = money(total);
  document.getElementById('cartTotal').textContent = money(total);

  itemsEl.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <div class="cart-item-image${item.image ? '' : ' cart-item-image--blank'}">${item.image ? `<img src="${escapeHtml(item.image)}" alt="">` : ''}</div>
      <div class="cart-item-details">
        <p class="cart-item-name">${escapeHtml(item.name)}</p>
        ${item.optionsLabel ? `<p class="cart-item-meta">${escapeHtml(item.optionsLabel)}</p>` : ''}
        <div class="qty-inline">
          <button type="button" data-cart-qty="${index}" data-delta="-1" aria-label="Decrease">−</button>
          <input type="number" class="qty-input" data-cart-qty-input="${index}" min="1" max="999" inputmode="numeric" value="${item.qty}" aria-label="Quantity">
          <button type="button" data-cart-qty="${index}" data-delta="1" aria-label="Increase">+</button>
        </div>
        <p class="cart-item-total" data-cart-item-total="${index}">${money(item.price * item.qty)}</p>
        <button type="button" class="cart-item-remove" data-cart-remove="${index}">Remove</button>
      </div>
    </div>
  `).join('');

  itemsEl.querySelectorAll('[data-cart-qty]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.cartQty);
      const delta = Number(btn.dataset.delta);
      cart[i].qty += delta;
      if (cart[i].qty <= 0) cart.splice(i, 1);
      else cart[i].qty = Math.min(999, cart[i].qty);
      updateCartUI();
    });
  });

  itemsEl.querySelectorAll('[data-cart-qty-input]').forEach((input) => {
    const i = Number(input.dataset.cartQtyInput);
    input.addEventListener('input', () => {
      const parsed = clampQty(input.value);
      if (parsed == null) return;
      cart[i].qty = parsed;
      const newCount = cart.reduce((s, c) => s + c.qty, 0);
      const newTotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
      document.getElementById('cartCount').textContent = String(newCount);
      document.getElementById('cartSubtotal').textContent = money(newTotal);
      document.getElementById('cartTotal').textContent = money(newTotal);
      const rowTotal = itemsEl.querySelector(`[data-cart-item-total="${i}"]`);
      if (rowTotal) rowTotal.textContent = money(cart[i].price * cart[i].qty);
    });
    input.addEventListener('blur', () => {
      const parsed = clampQty(input.value);
      if (parsed == null) {
        input.value = String(cart[i].qty);
      } else {
        cart[i].qty = parsed;
        updateCartUI();
      }
    });
  });

  itemsEl.querySelectorAll('[data-cart-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      cart.splice(Number(btn.dataset.cartRemove), 1);
      updateCartUI();
    });
  });
}

function openCart() {
  document.getElementById('cartOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cartOverlay').classList.remove('open');
  if (!document.getElementById('modalOverlay').classList.contains('open')) {
    document.body.style.overflow = '';
  }
}

function openProductModal(id) {
  const p = getProduct(id);
  if (!p) return;
  closeCustomize();
  modalProductId = id;
  customizeQty = 1;
  customizeChoices = defaultChoices(p);
  customizeAddon = false;

  const overlay = document.getElementById('modalOverlay');
  const modal = document.getElementById('productModal');
  const price = p.inquire ? 'Price varies per season' : priceDisplay(p) + priceSuffix(p);
  const chips = (p.options || []).map((_, i) => renderOptionChips(p, i)).join('');
  const imageHtml = p.image
    ? `<div class="modal-image"><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}"></div>`
    : '';
  modal.classList.toggle('product-modal--text', !p.image);

  const addon = p.addon ? `
    <div>
      <span class="customize-label">Extras</span>
      <div class="flavor-chips" role="group" aria-label="Extras">
        <button type="button" class="flavor-chip" id="modalAddon" data-addon="1" aria-pressed="false">${escapeHtml(p.addon.label)} +${money(p.addon.price).replace('.00', '')}</button>
      </div>
    </div>` : '';

  const foot = p.inquire
    ? `<div class="customize-foot"><button type="button" class="customize-add" id="modalAdd">Inquire</button></div>`
    : `<div class="customize-foot"><span class="customize-total" id="modalTotal">${money(getUnitPrice(p, customizeChoices, customizeAddon))}</span><button type="button" class="customize-add" id="modalAdd">Add</button></div>`;

  modal.innerHTML = `
    <button type="button" class="modal-close" id="modalClose" aria-label="Close"><span aria-hidden="true">×</span></button>
    ${imageHtml}
    <div class="modal-body">
      <p class="modal-category">${escapeHtml(CATEGORY_LABELS[p.category])}</p>
      <h3>${escapeHtml(p.name)}</h3>
      <p class="modal-desc">${escapeHtml(p.desc)}</p>
      <p class="modal-price">${price}</p>
      <div class="modal-actions">
        <div class="customize-panel">
          ${p.inquire ? '' : `
          <span class="customize-label">Quantity</span>
          <div class="customize-qty">
            <button type="button" id="modalQtyMinus" aria-label="Decrease">−</button>
            <input type="number" class="qty-input" id="modalQtyInput" min="1" max="999" inputmode="numeric" value="1" aria-label="Quantity">
            <button type="button" id="modalQtyPlus" aria-label="Increase">+</button>
          </div>`}
          ${chips}
          ${addon}
          ${foot}
        </div>
      </div>
    </div>
  `;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';

  const syncModal = (skipInputValue) => {
    if (!p.inquire) {
      if (!skipInputValue) {
        const inputEl = document.getElementById('modalQtyInput');
        if (inputEl) inputEl.value = String(customizeQty);
      }
      document.getElementById('modalTotal').textContent = money(getUnitPrice(p, customizeChoices, customizeAddon) * customizeQty);
    }
  };

  document.getElementById('modalClose').addEventListener('click', closeProductModal);
  document.getElementById('modalQtyMinus')?.addEventListener('click', () => {
    customizeQty = Math.max(1, customizeQty - 1);
    syncModal();
  });
  document.getElementById('modalQtyPlus')?.addEventListener('click', () => {
    customizeQty = Math.min(999, customizeQty + 1);
    syncModal();
  });
  const modalQtyInput = document.getElementById('modalQtyInput');
  if (modalQtyInput) {
    modalQtyInput.addEventListener('input', () => {
      const parsed = clampQty(modalQtyInput.value);
      if (parsed != null) {
        customizeQty = parsed;
        syncModal(true);
      }
    });
    modalQtyInput.addEventListener('blur', () => {
      const parsed = clampQty(modalQtyInput.value);
      customizeQty = parsed != null ? parsed : 1;
      syncModal();
    });
  }

  modal.querySelectorAll('.flavor-chip[data-group]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const group = Number(chip.dataset.group);
      const opt = p.options[group];
      const choice = chip.dataset.choice;
      const next = opt.optional && customizeChoices[group] === choice ? '' : choice;
      customizeChoices[group] = next;
      modal.querySelectorAll(`.flavor-chip[data-group="${group}"]`).forEach((c) => {
        const on = next !== '' && c.dataset.choice === next;
        c.classList.toggle('selected', on);
        c.setAttribute('aria-pressed', String(on));
      });
      syncModal();
    });
  });
  modal.querySelectorAll('[data-text-group]').forEach((input) => {
    input.addEventListener('input', () => {
      customizeChoices[Number(input.dataset.textGroup)] = input.value;
    });
  });
  document.getElementById('modalAddon')?.addEventListener('click', (e) => {
    customizeAddon = !e.currentTarget.classList.contains('selected');
    e.currentTarget.classList.toggle('selected', customizeAddon);
    e.currentTarget.setAttribute('aria-pressed', String(customizeAddon));
    syncModal();
  });
  document.getElementById('modalAdd').addEventListener('click', () => {
    if (p.inquire) {
      goToCakeInquiry(p, customizeChoices);
      return;
    }
    if (confirmAdd(id)) closeProductModal();
  });
}

function closeProductModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  modalProductId = null;
  if (!document.getElementById('cartOverlay').classList.contains('open')) {
    document.body.style.overflow = '';
  }
}

function submitOrder(e) {
  if (e) e.preventDefault();
  if (cart.length === 0) return;

  const form = document.getElementById('cartOrderForm');
  const dateInput = document.getElementById('cartDate');
  const dateNote = document.getElementById('cartDateNote');
  const dateOk = validateFutureDate(dateInput, dateNote);
  if (form && (!form.reportValidity() || !dateOk)) return;

  cart = [];
  if (form) form.reset();
  if (dateInput) dateInput.classList.remove('is-invalid');
  if (dateNote) {
    dateNote.hidden = true;
    dateNote.textContent = '';
  }
  updateCartUI();
  closeCart();
  showToast('Inquiry sent');
}

function scrollShopToTopIfNeeded() {
  if (!window.matchMedia('(max-width: 860px)').matches) return;
  const store = document.getElementById('store');
  if (!store) return;
  const navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 0;
  if (store.getBoundingClientRect().top < navH - 8) {
    store.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function filterProducts(category) {
  closeCustomize();
  renderProducts(category);
  scrollShopToTopIfNeeded();
}

function renderProducts(filter) {
  currentFilter = filter;
  const grid = document.getElementById('productsGrid');
  const filtered = products.filter((p) => p.category === filter);

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });

  activeCustomizeId = null;

  const cardHtml = (p) => {
    const btn = p.inquire
      ? `<button type="button" class="add-btn" data-inquire-card="${p.id}">Inquire</button>`
      : `<button type="button" class="add-btn" data-add="${p.id}">Add</button>`;
    const imageHtml = `
        <div class="product-image${p.image ? '' : ' product-image--blank'}">
          ${p.image ? `<img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" loading="lazy" width="600" height="600">` : '<span class="product-placeholder">Photo coming soon</span>'}
        </div>`;
    return `
      <article class="product-card fade-in visible" data-id="${p.id}" role="button" tabindex="0" aria-label="${escapeHtml(p.name)}">
        ${imageHtml}
        <div class="product-info">
          <h3 class="product-name">${escapeHtml(p.name)}</h3>
          <p class="product-desc">${escapeHtml(p.desc)}</p>
          <div class="product-footer">
            <span class="product-price">${priceDisplay(p)}${priceSuffix(p)}</span>
            ${btn}
          </div>
        </div>
      </article>
    `;
  };

  grid.innerHTML = filtered.map(cardHtml).join('');

  bindProductEvents();
}

function initShop() {
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      filterProducts(btn.dataset.filter);
    });
  });

  document.querySelectorAll('[data-shop-filter]').forEach((el) => {
    el.addEventListener('click', () => {
      filterProducts(el.dataset.shopFilter);
      document.getElementById('store')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.getElementById('cartToggle').addEventListener('click', openCart);
  document.getElementById('cartClose').addEventListener('click', closeCart);
  document.getElementById('cartContinue')?.addEventListener('click', closeCart);
  document.getElementById('cartOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'cartOverlay') closeCart();
  });

  const cartDateInput = document.getElementById('cartDate');
  const cartDateNote = document.getElementById('cartDateNote');
  setDateBounds(cartDateInput);
  cartDateInput?.addEventListener('input', () => validateFutureDate(cartDateInput, cartDateNote));
  cartDateInput?.addEventListener('change', () => validateFutureDate(cartDateInput, cartDateNote));

  document.getElementById('cartOrderForm')?.addEventListener('submit', submitOrder);

  document.getElementById('modalOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'modalOverlay') closeProductModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeCart();
      closeCustomize();
    }
  });

  renderProducts('desserts');
  updateCartUI();
}

document.addEventListener('DOMContentLoaded', initShop);
