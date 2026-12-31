import { esc } from '../src/context.mjs';
import { recordId } from './record-id.mjs';

const size = bytes => bytes < 1024 ? `${bytes} B` : `${(bytes / 1024).toFixed(1)} KiB`;
const details = m => `${m.width} × ${m.height} · ${size(m.bytes)}`;
const imageSrc = m => m.data || '../' + m.src;
const categories = media => [...new Set(media.map(m => m.category).filter(Boolean))].sort();
const option = (value, label, selected) =>
  `<option value="${esc(value)}"${value === selected ? ' selected' : ''}>${esc(label)}</option>`;
const imageName = m => m.id.startsWith('upload-') ? m.alt || m.id : m.id.replaceAll('-', ' ');
const large = m => m.bytes > 500 * 1024;

function requireText(input, message) {
  const validate = () => input.setCustomValidity(input.value.trim() ? '' : message);
  input.addEventListener('input', validate);
  validate();
}

async function compress(file) {
  if (!/^image\/(png|webp|jpeg|avif)$/.test(file.type))
    throw new Error('Choose a JPEG, PNG, AVIF or WebP image.');
  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error('This image could not be decoded. Try exporting it as a JPEG or PNG.');
  });
  const canvas = document.createElement('canvas');
  try {
    const scale = Math.min(1, 1920 / bitmap.width, 1440 / bitmap.height);
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  } finally {
    bitmap.close();
  }
  const { width, height } = canvas;
  let encoded;
  for (const quality of [0.85, 0.77, 0.69]) {
    const data = canvas.toDataURL('image/webp', quality);
    const prefix = 'data:image/webp;base64,';
    if (!data.startsWith(prefix)) throw new Error('Use a browser that can export WebP images.');
    const bytes = Math.floor((data.replace(/=+$/, '').length - prefix.length) * 3 / 4);
    encoded = { data, bytes, width, height };
    if (!large(encoded)) break;
  }
  return encoded;
}

function mediaLibrary(root, state, api) {
  root.innerHTML = `<section class="panel v-library">
    <div class="v-row"><div><h2>Image library</h2>
      <p class="muted">Images stay in this browser. Export a backup to keep a copy of your uploads.</p>
    </div><button type="button" class="btn primary" data-upload>Upload image</button></div>
    <div class="v-filters">
      <label>Search images<input type="search" placeholder="Filename or alt text"></label>
      <label>Category<select data-category></select></label>
      <label>Filter<select data-filter><option value="">All images</option>
        <option value="used">In use</option><option value="unused">Unused</option>
        <option value="local">Local changes</option><option value="large">Over 500 KiB</option>
        <option value="alt">Missing alt text</option></select></label>
    </div>
    <p data-count class="muted" role="status"></p>
    <div class="v-gallery"></div>
    <dialog class="v-editor" aria-labelledby="v-editor-title"></dialog>
  </section>`;
  const view = root.querySelector('.v-library');
  const gallery = view.querySelector('.v-gallery');
  const category = view.querySelector('[data-category]');
  const filter = view.querySelector('[data-filter]');
  const search = view.querySelector('[type=search]');
  const dialog = view.querySelector('dialog');
  const upload = view.querySelector('[data-upload]');

  function display() {
    const used = api.used();
    const query = search.value.trim().toLowerCase();
    const rows = state.media.filter(m => {
      if (category.value && m.category !== category.value) return false;
      if (!`${m.alt} ${m.src} ${m.category}`.toLowerCase().includes(query)) return false;
      switch (filter.value) {
        case 'used': return used.has(m.id);
        case 'unused': return !used.has(m.id);
        case 'local': return !!m.data;
        case 'large': return large(m);
        case 'alt': return !m.alt.trim();
        default: return true;
      }
    });
    view.querySelector('[data-count]').textContent = `${rows.length} of ${state.media.length} images · ${state.media.filter(m => !used.has(m.id)).length} unused in the library`;
    gallery.innerHTML = rows.map(m => `<article class="v-asset">
      <img alt="${esc(m.alt)}" loading="lazy" decoding="async" width="${m.width}" height="${m.height}">
      <div class="v-asset-info">
        <div class="v-row"><span class="badge">${esc(m.category)}</span>
          <span class="muted">${used.has(m.id) ? 'In use' : 'Unused'}</span></div>
        <strong title="${esc(m.src)}">${esc(m.src.split('/').pop())}</strong>
        <span class="muted">${details(m)}${m.data ? ' · Local file' : ''}</span>
        <p class="v-alt">${esc(m.alt) || '<span class="v-warning">Add alt text</span>'}</p>
        ${large(m) ? '<span class="v-warning">Over 500 KiB. Consider a smaller file.</span>' : ''}
        <button class="btn" type="button" aria-label="Edit image ${esc(imageName(m))}">Edit image</button>
      </div></article>`).join('') || '<p>No images match these filters.</p>';
    gallery.querySelectorAll('.v-asset').forEach((card, i) => {
      card.querySelector('img').src = imageSrc(rows[i]);
      card.querySelector('button').onclick = () => edit(rows[i]);
    });
  }

  function refresh() {
    category.innerHTML = '<option value="">All categories</option>' +
      categories(state.media).map(c => option(c, c, category.value)).join('');
    display();
  }

  function edit(current) {
    dialog.innerHTML = `<form>
      <div class="v-row"><h2 id="v-editor-title">${current ? 'Edit image' : 'Upload image'}</h2>
        <button class="btn" type="button" data-close aria-label="Close image editor">Close</button>
      </div>
      ${current ? `<p class="muted">${esc(current.src)} · Changes apply everywhere this image appears.</p>` : ''}
      <img class="v-photo" alt="" ${current ? '' : 'hidden'}>
      <p data-size class="muted" role="status"></p>
      <label>${current ? 'Replace image (optional)' : 'Choose image'}
        <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" ${current ? '' : 'required'}></label>
      <p class="muted">JPEG, PNG, WebP or AVIF. The browser saves a WebP up to 1920 × 1440 pixels.</p>
      <label>Alt text<textarea name="alt" required rows="2" maxlength="300" placeholder="Describe the subject and setting">${esc(current?.alt)}</textarea></label>
      <label>Category<input name="category" list="v-categories" maxlength="48" required value="${esc(current?.category ?? 'Uploads')}"></label>
      <datalist id="v-categories">${categories(state.media).map(c => option(c, c)).join('')}</datalist>
      <p class="v-warning" role="alert"></p>
      <button type="submit" class="btn primary">Save image</button>
    </form>`;
    const form = dialog.querySelector('form');
    const fileInput = form.querySelector('[type=file]');
    const submit = form.querySelector('[type=submit]');
    const error = form.querySelector('[role=alert]');
    const preview = form.querySelector('img');
    const stats = form.querySelector('[data-size]');
    const { alt, category: group } = form.elements;
    requireText(alt, 'Describe this image.');
    requireText(group, 'Choose or type a category.');
    let replacement;
    function show(image, file) {
      preview.src = imageSrc(image);
      preview.hidden = false;
      stats.textContent = (file ? `Original ${size(file.size)} → WebP ` : '') + details(image) +
        (large(image) ? ' · Over 500 KiB. Consider a smaller file.' : '');
    }
    if (current) show(current);
    form.querySelector('[data-close]').onclick = () => dialog.close();
    fileInput.onchange = async () => {
      const [file] = fileInput.files;
      if (!file) return;
      error.textContent = '';
      stats.textContent = 'Preparing preview…';
      submit.disabled = fileInput.disabled = true;
      try {
        replacement = await compress(file);
        show(replacement, file);
      } catch (err) {
        replacement = undefined;
        fileInput.value = '';
        error.textContent = err.message;
        if (current) show(current);
        else {
          preview.hidden = true;
          stats.textContent = '';
        }
      } finally {
        fileInput.disabled = submit.disabled = false;
      }
    };
    form.onsubmit = event => {
      event.preventDefault();
      if (submit.disabled || (!current && !replacement)) return;
      const id = current?.id || 'upload-' + recordId();
      const original = current || { id, src: 'assets/images/' + id + '.webp', small: '', hero: '',
        heroSmall: '', heroSize: [], smallWidth: 0 };
      const next = {...original, ...replacement, alt: alt.value.trim(), category: group.value.trim()};
      const before = state.media;
      state.media = current ? before.map(m => m.id === id ? next : m) : [next, ...before];
      try {
        api.save(`${current ? 'Updated' : 'Added'} image ${id}`);
      } catch (err) {
        state.media = before;
        error.textContent = 'Unable to save. ' + err.message + ' If storage is full, try a smaller image.';
        return;
      }
      dialog.close();
      category.value = filter.value = search.value = '';
      refresh();
      const index = state.media.indexOf(next);
      gallery.querySelectorAll('button')[index]?.focus({preventScroll: true});
      api.notice('Image saved in this browser.');
    };
    dialog.showModal();
  }

  upload.onclick = () => edit();
  category.onchange = filter.onchange = search.oninput = display;
  refresh();
}

function designPanel(root, state, api) {
  const home = state.pages.find(p => p.id === 'index');
  const initial = state.design;
  const colors = { ink: 'Navy', teal: 'Teal', mint: 'Mint' };
  const select = (name, label, choices) => `<label>${label}<select name="${name}" required>
    ${choices.map(([value, text]) => option(value, text, initial[name])).join('')}</select></label>`;
  const imagePicker = (name, label) => `<label>${label}<select name="${name}">
    <option value="">Ready Home Warranty default</option>
    ${state.media.map(m => option(m.id, imageName(m), initial[name])).join('')}</select></label>`;
  const number = (name, label, min, max) => `<label>${label}
    <input type="number" name="${name}" required min="${min}" max="${max}" value="${initial[name]}"></label>`;

  root.innerHTML = `<section class="v-studio">
    <form class="v-layout">
      <div class="v-tools">
        <section class="panel">
          <h2>Brand colors</h2>
          <div class="v-palette">${Object.entries(colors).map(([name,label]) => `
            <div><label for="v-${name}">${label}</label><div class="v-paint">
              <input type="color" aria-label="Pick ${label.toLowerCase()} color" data-color="${name}" value="${initial[name]}">
              <input id="v-${name}" name="${name}" required pattern="#[A-Fa-f0-9]{6}" maxlength="7"
                spellcheck="false" title="Use # and six hexadecimal digits." value="${initial[name]}">
            </div></div>`).join('')}</div>
          <p class="muted">Check text and button contrast in the preview before publishing.</p>
          <div class="fields">
            ${select('font','Heading font',[['Manrope','Manrope'],['DM Sans','DM Sans'],['Georgia','Georgia']])}
            ${select('motion','Animation',[['full','Full motion'],['quiet','Reduced motion']])}
            ${number('radius','Corners (px)',0,48)}
            ${number('buttonRadius','Button radius (px)',0,50)}
            ${number('seconds','Seconds per slide',2,15)}
          </div>
          <p class="muted">Choose 2–15 seconds for each slide in the home carousel.</p>
        </section>
        <section class="panel">
          <h2>Brand images</h2>
          <div class="fields">${imagePicker('logo','Logo mark')}${imagePicker('favicon','Favicon')}</div>
          <p class="muted">Add a square image in the media library first. Choose the Ready Home Warranty default to restore the supplied logo.</p>
          <label>Footer description<textarea name="footer" required maxlength="300" rows="3">${esc(state.footer)}</textarea></label>
        </section>
        <section class="panel">
          <h2>Home page sections</h2>
          <p class="muted">Uncheck a section to hide it. Its content stays in the editor.</p>
          <div class="v-sections">${home.sections.map(s => `
            <label><input name="section-${s.key}" type="checkbox" ${s.visible ? 'checked' : ''} ${s.key === 0 ? 'disabled' : ''}>
              <span>${esc(s.label)}</span>${s.key === 0 ? '<small class="muted">Required</small>' : ''}</label>`).join('')}</div>
        </section>
      </div>
      <div class="panel v-preview">
        <div class="v-row"><h2>Live preview</h2><div class="v-sizes" role="group" aria-label="Preview width">
          <button class="btn" type="button" data-size="1280" aria-pressed="true">Desktop</button>
          <button class="btn" type="button" data-size="390" aria-pressed="false">Mobile</button>
        </div></div>
        <div class="v-frame"><iframe title="Home page design preview" sandbox="" referrerpolicy="no-referrer"></iframe></div>
        <div class="v-row">
          <span class="muted" data-status role="status">Saved design</span>
          <div class="v-actions"><button type="button" class="btn" data-revert>Discard edits</button>
            <button class="btn primary" type="submit">Save design</button></div>
        </div>
        <div class="v-warning" role="alert"></div>
      </div>
    </form>
  </section>`;

  const form = root.querySelector('.v-layout');
  const fields = form.elements;
  const status = form.querySelector('[data-status]');
  const warning = form.querySelector('[role=alert]');
  const frame = form.querySelector('iframe');
  const viewport = frame.parentElement;
  requireText(fields.footer, 'Add a short footer description.');

  function resize() {
    const width = Number(form.querySelector('[aria-pressed=true]').dataset.size);
    const scale = Math.min(1, viewport.clientWidth / width);
    if (!scale) return;
    frame.style.width = width + 'px';
    frame.style.height = Math.ceil(viewport.clientHeight / scale) + 'px';
    frame.style.transform = `scale(${scale})`;
  }
  const observer = new ResizeObserver(() => {
    if (form.isConnected) resize();
    else observer.disconnect();
  });
  observer.observe(viewport);
  const widths = form.querySelectorAll('[data-size]');
  widths.forEach(button => {
    button.onclick = () => {
      widths.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      resize();
    };
  });

  function draft() {
    const design = Object.fromEntries(Object.keys(initial).map(name => [name,
      fields[name].type === 'number' ? fields[name].valueAsNumber : fields[name].value]));
    const sections = home.sections.map(s => ({...s, visible: s.key === 0 || fields['section-' + s.key].checked}));
    return { design, footer: fields.footer.value.trim(), sections };
  }

  function preview() {
    if (!form.checkValidity() || !form.isConnected) return;
    const { design, footer, sections } = draft();
    const pages = state.pages.map(p => p === home ? {...p, sections} : p);
    try {
      api.preview(frame, {...state, pages, design, footer}, 'index');
      warning.textContent = '';
      return true;
    } catch (err) {
      warning.textContent = 'Preview unavailable. ' + err.message;
      return false;
    }
  }

  let delay;
  form.oninput = ({target}) => {
    if (target.dataset.color) fields[target.dataset.color].value = target.value;
    if (Object.hasOwn(colors, target.name) && target.validity.valid)
      form.querySelector(`[data-color="${target.name}"]`).value = target.value;
    status.textContent = form.checkValidity() ? 'Unsaved changes' : 'Check the highlighted fields';
    clearTimeout(delay);
    delay = setTimeout(preview, 220);
  };

  form.querySelector('[data-revert]').onclick = () => {
    clearTimeout(delay);
    observer.disconnect();
    designPanel(root, state, api);
    root.querySelector('[data-revert]').focus({preventScroll:true});
  };

  form.onsubmit = event => {
    event.preventDefault();
    clearTimeout(delay);
    if (!preview()) return;
    const before = { design:state.design, footer:state.footer, sections:home.sections };
    const { design, footer, sections } = draft();
    state.design = design;
    state.footer = footer;
    home.sections = sections;
    try {
      api.save('Updated design and homepage sections');
      status.textContent = 'Saved in this browser';
      api.notice('Design saved. Export to publish these changes.');
    } catch (err) {
      state.design = before.design;
      state.footer = before.footer;
      home.sections = before.sections;
      warning.textContent = 'Unable to save. ' + err.message;
    }
  };
  resize();
  preview();
}

export function visuals(tab, root, state, api) {
  if (tab === 'media') mediaLibrary(root, state, api);
  if (tab === 'design') designPanel(root, state, api);
}
