const one = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const menu = one('.menu');
const nav = one('#site-nav');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
  menu.firstChild.textContent = open ? 'Close ' : 'Menu ';
}
menu.addEventListener('click', event => {
  const opening = !nav.classList.contains('open');
  setMenu(opening);
  if (opening && event.detail === 0) nav.querySelector('a').focus();
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.mast')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width:760px)').addEventListener('change', () => setMenu(false));

const links = all('#site-nav a');
const sections = links.map(link => one(link.hash));
function highlightSection() {
  const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const index = bottom ? links.length - 1 : sections.reduce((current, section, i) =>
    section.getBoundingClientRect().top < innerHeight * .35 ? i : current, 0);
  links.forEach((link, i) => {
    if (i !== index) link.removeAttribute('aria-current');
    else if (!link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'location');
  });
}
window.addEventListener('scroll', highlightSection, { passive:true });
window.addEventListener('resize', highlightSection);
highlightSection();

const photos = all('.stage img');
let frame = 0;
function changePhoto(step) {
  frame = (frame + photos.length + step) % photos.length;
  photos.forEach((img, i) => {
    img.classList.toggle('visible', i === frame);
    img.setAttribute('aria-hidden', String(i !== frame));
  });
  const data = photos[frame].dataset;
  one('.caption').textContent = data.caption + ' / ' + data.year;
  one('.counter b').textContent = String(frame + 1).padStart(2, '0');
}
all('.photo-controls button').forEach((button, i) => {
  button.onclick = () => changePhoto(i ? 1 : -1);
});

const grid = one('.records');
const records = all('.record');
const views = all('.view-switch button');
const stories = all('.story');
const reader = one('.reader');
let activeStory = 0;
let pinned = null;

function fitNotes(panel) {
  const scrollable = panel.scrollHeight > panel.clientHeight + 1;
  panel.classList.toggle('scrollable', scrollable);
  if (scrollable) panel.tabIndex = 0;
  else panel.removeAttribute('tabindex');
}
function showNotes(selected) {
  records.forEach(record => {
    const panel = record.querySelector('.notes');
    const open = record === selected;
    const toggle = record.querySelector('.toggle');
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.firstChild.textContent = open && pinned !== record ? 'Pin notes ' : 'Album notes ';
    toggle.setAttribute('aria-label', toggle.firstChild.textContent + 'for ' + record.querySelector('h3').textContent);
    if (open) {
      panel.scrollTop = 0;
      fitNotes(panel);
    }
  });
}
views.forEach((button, i) => {
  button.onclick = () => {
    pinned = null;
    showNotes(null);
    grid.classList.toggle('list', i === 1);
    views.forEach(view => view.setAttribute('aria-pressed', String(view === button)));
  };
});
const resizeNotes = new ResizeObserver(() => {
  const open = one('.notes:not([hidden])');
  if (open) fitNotes(open);
});
resizeNotes.observe(grid);

function openStory(index) {
  activeStory = (index + stories.length) % stories.length;
  stories.forEach((story, i) => { story.hidden = i !== activeStory; });
  stories[activeStory].querySelector('details').open = false;
  reader.setAttribute('aria-labelledby', 'story-title-' + activeStory);
  one('.page-count').textContent = '0' + (activeStory + 1) + ' / 0' + stories.length;
  if (!reader.open) reader.showModal();
  reader.scrollTo({top:0,behavior:'instant'});
}
records.forEach((record, i) => {
  const toggle = record.querySelector('.toggle');
  const panel = record.querySelector('.notes');
  toggle.onclick = () => {
    pinned = pinned === record ? null : record;
    showNotes(pinned);
  };
  record.querySelector('.read').onclick = () => openStory(i);
  record.onpointerenter = event => {
    if (event.pointerType === 'mouse' && !grid.classList.contains('list') && matchMedia('(hover:hover)').matches) {
      if (record !== pinned) pinned = null;
      showNotes(record);
    }
  };
  record.onpointerleave = event => {
    if (event.pointerType === 'mouse' && !pinned && !grid.classList.contains('list') && !panel.hidden &&
        !record.querySelector(':focus-visible')) showNotes(null);
  };
  record.onkeydown = event => {
    if (event.key === 'Escape' && !panel.hidden) {
      pinned = null;
      showNotes(null);
      toggle.focus({preventScroll:true});
    }
  };
});
document.addEventListener('click', event => {
  if (pinned && !event.target.closest('.record,dialog')) {
    pinned = null;
    showNotes(null);
  }
});
one('.prev-story').onclick = () => openStory(activeStory - 1);
one('.next-story').onclick = () => openStory(activeStory + 1);
reader.onkeydown = event => {
  if (event.key === 'ArrowLeft') openStory(activeStory - 1);
  if (event.key === 'ArrowRight') openStory(activeStory + 1);
};
one('.credits-open').onclick = () => one('.credits').showModal();
all('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.addEventListener('click', event => {
    const box = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
  });
});

const signup = one('.signup');
signup.addEventListener('submit', event => {
  event.preventDefault();
  signup.reset();
  one('.status').textContent = 'Valid address. Demo complete, no subscription created.';
});
signup.addEventListener('input', () => { one('.status').textContent = ''; });
