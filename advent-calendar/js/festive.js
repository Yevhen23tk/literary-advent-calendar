/* Optional festive effects for the 14–31 December calendar. */
(() => {
  'use strict';
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const doneKey = `advent_festive_completed_${new Date().getFullYear()}`;
  const random = (min, max) => min + Math.random() * (max - min);
  const bonus = {
    title: 'Маленькое рождественское чудо',
    text: 'Вечером на подоконник упала звезда. На самом деле это был всего лишь отблеск гирлянды в стекле. Но мальчик загадал желание, а потом зажёг свет в комнате, чтобы прохожим на заснеженной улице стало чуточку теплее. И, может быть, именно так и сбываются маленькие чудеса.'
  };
  let pending = false;
  let celebrated = false;
  let popup;
  let calendar;
  let storyModal;

  function haptic(kind) {
    try {
      const tg = window.Telegram?.WebApp;
      if (tg?.platform && tg.platform !== 'unknown' && tg.HapticFeedback && tg.isVersionAtLeast?.('6.1')) {
        tg.HapticFeedback.notificationOccurred(kind === 'locked' ? 'warning' : 'success');
      } else if (typeof navigator.vibrate === 'function') {
        navigator.vibrate(kind === 'locked' ? [25, 35, 25] : 25);
      }
    } catch { /* unsupported device: keep the calendar working */ }
  }

  function busy() {
    return document.hidden || !storyModal.classList.contains('hidden') || popup.open;
  }

  function fly(kind) {
    if (reduced.matches || busy()) return;
    const el = document.createElement('div');
    el.className = `festive-sky ${kind === 'star' ? 'festive-star' : 'festive-santa'}`;
    el.setAttribute('aria-hidden', 'true');
    el.style.top = `${random(7, 22)}vh`;
    if (kind === 'santa') el.textContent = '🎅🛷　🦌🦌';
    document.body.append(el);
    const duration = kind === 'star' ? 1400 : 9500;
    setTimeout(() => el.remove(), duration + 200);
  }

  function schedule(kind, min, max) {
    setTimeout(() => {
      fly(kind);
      schedule(kind, kind === 'star' ? 30000 : 120000,
        kind === 'star' ? 90000 : 240000);
    }, random(min, max));
  }

  function fireworks() {
    if (reduced.matches) return;
    const layer = document.createElement('div');
    layer.className = 'festive-fireworks';
    layer.setAttribute('aria-hidden', 'true');
    popup.append(layer);
    const colors = ['#ffe08a', '#a855f7', '#22d3ee', '#ff626d', '#f4f4f8'];
    for (let burst = 0; burst < 5; burst++) {
      const x = random(12, 88), y = random(14, 82);
      for (let i = 0; i < 15; i++) {
        const p = document.createElement('i');
        const a = i * 2 * Math.PI / 15;
        const r = random(35, 95);
        p.style.left = `${x}%`;
        p.style.top = `${y}%`;
        p.style.background = colors[i % colors.length];
        p.style.setProperty('--fx-x', `${Math.cos(a) * r}px`);
        p.style.setProperty('--fx-y', `${Math.sin(a) * r}px`);
        p.style.animationDelay = `${burst * 450}ms`;
        layer.append(p);
      }
    }
    setTimeout(() => layer.remove(), 5000);
  }

  function showPopup(title, text, icon, finale = false) {
    if (popup.open) return false;
    popup.querySelector('.festive-popup-icon').textContent = icon;
    popup.querySelector('h2').textContent = title;
    popup.querySelector('p').textContent = text;
    popup.showModal();
    if (finale) fireworks();
    return true;
  }

  function alreadyCelebrated() {
    try { return localStorage.getItem(doneKey) === '1'; }
    catch { return false; }
  }

  function testMode() {
    return typeof isAdmin === 'function' && isAdmin();
  }

  function allDoorsOpened() {
    const doors = [...calendar.querySelectorAll('.door')];
    return doors.length === 18 && doors.every(d => d.classList.contains('is-open') && !d.classList.contains('is-locked'));
  }

  function completeAfterReading() {
    if (!pending || !storyModal.classList.contains('hidden') || popup.open) return;
    pending = false;
    if (celebrated || (!testMode() && alreadyCelebrated())) return;
    if (showPopup('С Новым годом!', 'Ты открыл все 18 окошек! Пусть в новом году тебя ждут замечательные книги, тёплые встречи и маленькие чудеса. Спасибо, что провёл этот декабрь с нами!', '🎆', true)) {
      celebrated = true;
      if (!testMode()) {
        try { localStorage.setItem(doneKey, '1'); } catch {}
      }
    }
  }

  function init() {
    calendar = document.getElementById('calendar');
    storyModal = document.getElementById('modal');
    const title = document.querySelector('.site-title');
    if (!calendar || !storyModal || !title || typeof HTMLDialogElement === 'undefined' || typeof HTMLDialogElement.prototype.showModal !== 'function') return;

    popup = document.createElement('dialog');
    popup.className = 'festive-popup';
    popup.setAttribute('aria-labelledby', 'festive-popup-title');
    popup.innerHTML = '<div class="festive-popup-icon" aria-hidden="true"></div><h2 id="festive-popup-title"></h2><p></p><button type="button" autofocus>Закрыть</button>';
    document.body.append(popup);
    popup.querySelector('button').addEventListener('click', () => popup.close());
    popup.addEventListener('close', () => {
      popup.querySelector('.festive-fireworks')?.remove();
      completeAfterReading();
    });


    calendar.addEventListener('click', e => {
    const door = e.target.closest('.door');

    if (!door || !calendar.contains(door)) return;

    if (door.classList.contains('is-locked')) {
        haptic('locked');
        return;
    }

    if (door.classList.contains('is-open')) return;

    haptic('opened');
}, true);

// Check calendar completion
calendar.addEventListener('click', () => {
    if (allDoorsOpened()) {
        pending = true;
        completeAfterReading();
    }
});
    new MutationObserver(completeAfterReading).observe(storyModal, { attributes: true, attributeFilter: ['class'] });
    // Recover completion if all doors were opened before this update.
    if (allDoorsOpened()) {
      pending = true;
      completeAfterReading();
    }

    let taps = 0, firstTap = 0;
    title.addEventListener('click', () => {
      const now = Date.now();
      if (now - firstTap > 4000) { taps = 0; firstTap = now; }
      if (++taps === 5) {
        taps = 0;
        if (!busy()) showPopup(bonus.title, bonus.text, '🎁');
      }
    });

    schedule('star', 12000, 20000);
    schedule('santa', 35000, 55000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
