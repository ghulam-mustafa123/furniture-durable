document.addEventListener('DOMContentLoaded', () => {

  const furnitureDB = [
    {
      id: 'durian-luxe-sofa',
      name: 'BRAND',
      brand: 'DURIAN',
      category: 'Sofa',
      image: 'DurianImages/Header.avif',
      price: '₹29,990+',
      material: 'Premium fabric + solid wood frame',
      dimensions: '200cm (W) × 90cm (D) × 85cm (H)',
      warranty: '2 Years',
      delivery: '3–5 Days',
      rating: '4.7/5',
      highlights: 'High-density cushions • Easy-clean fabric'
    },
    {
      id: 'ikea-nordic-bed',
      name: 'BRAND',
      brand: 'IKEA',
      category: 'Bed',
      image: 'IkeaImages/Banner.jpg',
      price: '₹18,990+',
      material: 'Engineered wood + veneer finish',
      dimensions: '160cm (W) × 200cm (L)',
      warranty: '1 Year',
      delivery: '5–7 Days',
      rating: '4.5/5',
      highlights: 'Minimal design • Strong slat support'
    },
    {
      id: 'interwood-classic-bed',
      name: 'BRAND',
      brand: 'INTERWOOD',
      category: 'Bed',
      image: 'INTERWOODimages/nathan-fertig-FBXuXp57eM0-unsplash.jpg',
      price: '₹21,990+',
      material: 'Hardwood + premium polish',
      dimensions: '160cm (W) × 200cm (L)',
      warranty: '2 Years',
      delivery: '3–6 Days',
      rating: '4.6/5',
      highlights: 'Solid build • Smooth finish'
    },
    {
      id: 'habitt-dining-6',
      name: 'BRAND',
      brand: 'HABITT',
      category: 'Dining',
      image: 'habittimages/Habittbanner.jpg',
      price: '₹34,990+',
      material: 'Wood top + sturdy legs',
      dimensions: 'Table: 150cm (L) • 6 Chairs',
      warranty: '1 Year',
      delivery: '4–7 Days',
      rating: '4.4/5',
      highlights: 'Family size • Easy maintenance'
    },
    {
      id: 'master-wardrobe-3door',
      name: 'BRAND',
      brand: 'MASTER',
      category: 'Wardrobe',
      image: 'MasterImages/Wedding-Bedroom-Furniture-Design-500x417.webp',
      price: '₹26,990+',
      material: 'Engineered wood + laminated finish',
      dimensions: '120cm (W) × 52cm (D) × 200cm (H)',
      warranty: '2 Years',
      delivery: '4–6 Days',
      rating: '4.3/5',
      highlights: 'Spacious storage • Modern look'
    },
    {
      id: 'premiumplus-office-chair',
      name: 'BRAND',
      brand: 'PREMIUM+',
      category: 'Office Chair',
      image: 'PremiumImages/bannerpre.jpg',
      price: '₹12,990+',
      material: 'Mesh back + steel base',
      dimensions: 'Adjustable height & recline',
      warranty: '1 Year',
      delivery: '3–5 Days',
      rating: '4.6/5',
      highlights: 'Lumbar support • Breathable mesh'
    }
  ];

  const maxSlots = 5;
  let currentSlots = 3;

  const headRow = document.getElementById('headRow');
  const tbody = document.getElementById('tableBody');
  const addBtn = document.getElementById('addSlotBtn');
  const resetBtn = document.getElementById('resetBtn');

  function populateSelect(selectEl) {
    while (selectEl.options.length > 1) selectEl.remove(1);

    furnitureDB.forEach(item => {
      const opt = document.createElement('option');
      opt.value = item.id;
      opt.textContent = `${item.brand} — ${item.name}`;
      selectEl.appendChild(opt);
    });
  }

  function emptyColumn(colIndex) {
    const rows = tbody.querySelectorAll('tr');
    rows.forEach(r => {
      const key = r.getAttribute('data-key');
      const cell = r.children[colIndex];
      if (!cell) return;

      if (key === 'image') {
        cell.innerHTML = '<div class="img-placeholder">-</div>';
      } else {
        cell.textContent = '-';
      }
    });
  }

  function fillColumn(item, colIndex) {
    const rows = tbody.querySelectorAll('tr');
    rows.forEach(r => {
      const key = r.getAttribute('data-key');
      const cell = r.children[colIndex];
      if (!cell) return;

      if (key === 'image') {
        cell.innerHTML = `<img src="${item.image}" alt="${item.name}">`;
      } else {
        cell.textContent = item[key] || '-';
      }
    });
  }

  function bindSelect(selectEl) {
    selectEl.addEventListener('change', () => {
      const colIndex = parseInt(selectEl.dataset.col, 10);
      const id = selectEl.value;

      if (!id) {
        emptyColumn(colIndex);
        return;
      }
      const item = furnitureDB.find(x => x.id === id);
      if (!item) {
        emptyColumn(colIndex);
        return;
      }
      fillColumn(item, colIndex);
    });
  }

  function init() {
    document.querySelectorAll('.compare-select').forEach(sel => {
      populateSelect(sel);
      bindSelect(sel);
      emptyColumn(parseInt(sel.dataset.col, 10));
    });
  }

  function addSlot() {
    if (currentSlots >= maxSlots) return;

    currentSlots += 1;

    const th = document.createElement('th');
    th.innerHTML = `
      <select class="form-select compare-select" data-col="${currentSlots}">
        <option value="">Select Item ${currentSlots}</option>
      </select>
    `;
    headRow.appendChild(th);

    const newSelect = th.querySelector('select');
    populateSelect(newSelect);
    bindSelect(newSelect);

    const rows = tbody.querySelectorAll('tr');
    rows.forEach(r => {
      const key = r.getAttribute('data-key');
      const td = document.createElement('td');
      if (key === 'image') td.className = 'cell-img';
      td.textContent = '-';
      r.appendChild(td);
    });

    emptyColumn(currentSlots);

    if (currentSlots >= maxSlots) {
      addBtn.disabled = true;
      addBtn.style.opacity = '.7';
      addBtn.style.cursor = 'not-allowed';
    }
  }

  function reset() {
    while (headRow.children.length > 4) headRow.removeChild(headRow.lastChild);

    const rows = tbody.querySelectorAll('tr');
    rows.forEach(r => {
      while (r.children.length > 4) r.removeChild(r.lastChild);
    });

    document.querySelectorAll('.compare-select').forEach((sel, idx) => {
      sel.dataset.col = String(idx + 1);
      sel.selectedIndex = 0;
      populateSelect(sel);
      emptyColumn(idx + 1);
    });

    currentSlots = 3;
    addBtn.disabled = false;
    addBtn.style.opacity = '1';
    addBtn.style.cursor = 'pointer';
  }

  addBtn.addEventListener('click', addSlot);
  resetBtn.addEventListener('click', reset);

  init();
});

    const burger = document.getElementById('burger');
    const panel = document.getElementById('mobilePanel');

    burger.addEventListener('click', () => {
        const open = panel.classList.toggle('open');
        burger.setAttribute('aria-expanded', String(open));
    });

    function bindDropdowns(root) {
        root.querySelectorAll('.dd').forEach(dd => {
            const btn = dd.querySelector('.dd-btn');
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                root.querySelectorAll('.dd').forEach(other => {
                    if (other !== dd) other.classList.remove('open');
                });
                dd.classList.toggle('open');
            });
        });
    }

    bindDropdowns(document.getElementById('desktopNav'));
    bindDropdowns(document.getElementById('mobileNav'));

    document.addEventListener('click', () => {
        document.querySelectorAll('.dd').forEach(d => d.classList.remove('open'));
    });

    document.querySelectorAll('#mobileNav a').forEach(a => {
        a.addEventListener('click', () => {
            panel.classList.remove('open');
            burger.setAttribute('aria-expanded', 'false');
        });
    });
