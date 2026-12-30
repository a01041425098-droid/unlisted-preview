/* ============================================================
   UNLISTED — Private Offer · MVP prototype behaviour
   Static prototype: all submissions stay on this device (localStorage)
   ============================================================ */
(function () {
  'use strict';

  var PASS_KEY = 'unlisted_pass';
  var LANG_KEY = 'unlisted_lang';
  var DEADLINE_KEY = 'unlisted_deadline';
  var DEMO_CODE = 'U-0001';
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function read(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function store(key, value) { try { localStorage.setItem(key, value); return true; } catch (e) { return false; } }
  function ssGet(key) { try { return sessionStorage.getItem(key); } catch (e) { return null; } }
  function ssSet(key, value) { try { sessionStorage.setItem(key, value); return true; } catch (e) { return false; } }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  var lang = 'ko';
  var savedLang = read(LANG_KEY);
  if (savedLang === 'en' || savedLang === 'ko') { lang = savedLang; }

  /* ---------- GATE: members area requires an invitation pass ---------- */
  if (document.body.getAttribute('data-guard') === 'member' && ssGet(PASS_KEY) !== DEMO_CODE) {
    var file = location.pathname.split('/').pop() || 'offers.html';
    location.replace('index.html?next=' + encodeURIComponent(file));
    return;
  }

  /* ---------- copy ---------- */
  var COPY = {
    invRequired: { ko: '초대코드를 입력해 주세요.', en: 'Please enter your invitation code.' },
    invInvalid: { ko: '초대코드가 확인되지 않았습니다.', en: 'This invitation code was not recognised.' },
    waitOk: { ko: '대기명단에 등록되었습니다. 초대 시 이 이메일로 코드를 보냅니다.', en: 'You are on the waiting list. Your code will come to this email.' },
    waitDup: { ko: '이미 등록된 이메일입니다.', en: 'This email is already on the list.' },
    nickReq: { ko: '닉네임을 입력해 주세요.', en: 'Please enter a nickname.' },
    emailReq: { ko: '이메일 주소를 확인해 주세요.', en: 'Please check your email address.' },
    priceReq: { ko: '희망가를 숫자로 입력해 주세요.', en: 'Please enter your price in numbers.' },
    agreeReq: { ko: '확인 항목에 체크해 주세요.', en: 'Please tick the confirmation box.' },
    wantItemReq: { ko: '찾는 품목을 입력해 주세요.', en: 'Please enter the item you are looking for.' },
    wantOk: { ko: '기록되었습니다. 입고되면 이 이메일로 가장 먼저 연락드립니다.', en: 'Noted. When one arrives, we write to this email first.' }
  };
  function t(key) { return COPY[key][lang]; }

  function setMsg(el, key, ok) {
    if (!el) { return; }
    el.textContent = key ? t(key) : '';
    el.className = ok ? 'msg msg--ok' : 'msg';
  }

  /* ---------- LOTS (all sample data) ---------- */
  var LOTS = {
    '001': {
      label: 'Lot 001',
      docTitle: 'Lot 001 — Mullard ECC83 | UNLISTED',
      title: 'Mullard ECC83 <span>— Blackburn, 1962</span>',
      sub: { ko: 'NOS 매칭 진공관 페어 · 1 of 1 Pair', en: 'NOS matched vacuum tube pair · 1 of 1 Pair' },
      edition: '1 of 1 Pair',
      grade: 'Curator Grade A+ · Measured',
      sheetNo: 'U-001-A',
      diagram: 'assets/img/diagram-tube.svg',
      diagramAlt: 'ECC83 matched pair — geometric diagram',
      figLabel: 'Fig. 01 — ECC83 / 12AX7',
      cuts: [
        { ko: '정면 라벨 — 제조사 · 코드', en: 'Front label — maker, code' },
        { ko: '게터 (Getter)', en: 'Getter flashing' },
        { ko: '상부 마이카', en: 'Upper mica' },
        { ko: '하단 베이스', en: 'Lower base' },
        { ko: '핀 · 접점', en: 'Pins and contacts' },
        { ko: '오리지널 박스 코드', en: 'Original box code' },
        { ko: '측정기 화면', en: 'Tester screen' },
        { ko: '페어 나란히', en: 'Pair side by side' }
      ],
      rows: [
        { k: 'Type / Era / Factory', v: 'ECC83 (12AX7) / 1962 / Blackburn, UK', n: '', nEn: '' },
        { k: 'Tester', v: 'Amplitrex AT-1000 · Tektronix 576', n: '커브 트레이서 10 grid-bias plots', nEn: '10 grid-bias plots' },
        { k: 'Plate voltage — Vp', v: '250 V', n: '', nEn: '' },
        { k: 'Plate current — Ip', v: 'A 1.42 mA / B 1.40 mA', n: 'Δ 1.4%', nEn: 'Δ 1.4%' },
        { k: 'Transconductance — Gm', v: 'A 1,640 µmhos / B 1,620 µmhos', n: 'Δ 1.2%', nEn: 'Δ 1.2%' },
        { k: 'Grid leakage — Leak', v: 'A 0.1 µA / B 0.1 µA', n: '', nEn: '' },
        { k: 'Microphonic (by ear)', v: 'A 1/5 · B 1/5', n: '1 = 최저', nEn: '1 = lowest' },
        { k: 'Triode balance', v: 'A 2% / B 3%', n: '', nEn: '' },
        { k: 'Deviation', v: 'Ip 1.4% · Gm 1.2%', n: '페어 편차', nEn: 'Pair deviation' },
        { k: 'Inspector', v: 'U-01 · 2026-12-29', n: '', nEn: '' }
      ],
      guarantee: [
        { ko: '측정값 — 위 Matching Sheet의 수치', en: 'Measured values — as printed on the sheet above' },
        { ko: '매칭 편차 — Ip Δ1.4% · Gm Δ1.2% 이내', en: 'Match deviation — within Ip Δ1.4% · Gm Δ1.2%' },
        { ko: '표기 연대·공장 — Blackburn, 1962', en: 'Stated era and factory — Blackburn, 1962' },
        { ko: '사진 — 실물 8컷 (검수 후 업로드)', en: 'Photographs — eight cuts of the actual lot, after inspection' },
        { ko: '도착 후 48시간 — 측정서와 다르면 전액 환불', en: '48 hours after arrival — full refund if it differs from the sheet' }
      ],
      notGuarantee: [
        { ko: '사용 기기의 호환성 — 회로·소켓 적합 여부', en: 'Compatibility with your equipment — circuit and socket' },
        { ko: '소리 취향 — 사용 후 느끼는 음색', en: 'Taste in sound — the tone you hear after use' },
        { ko: '빈티지 부품의 노화 — 도착 시점 상태 기준', en: 'Ageing of vintage parts — condition at the time of arrival' },
        { ko: '매칭 쌍을 나누어 쓰는 경우의 재매칭', en: 'Re-matching if the pair is split' },
        { ko: '측정 장비 간 수치 차이 — 기준기 오차 범위', en: 'Differences between testers — within reference tolerance' }
      ]
    },
    '002': {
      label: 'Lot 002',
      docTitle: 'Lot 002 — MC Cartridge Retip | UNLISTED',
      title: 'MC Cartridge Retip <span>— One Slot</span>',
      sub: { ko: 'MC 카트리지 리팁 슬롯 · 1 of 1 Slot', en: 'MC cartridge retip slot · 1 of 1 Slot' },
      edition: '1 of 1 Slot',
      grade: 'Curator Service · Diagnosed',
      sheetNo: 'U-002-A',
      diagram: 'assets/img/diagram-cartridge.svg',
      diagramAlt: 'MC cartridge — geometric diagram',
      figLabel: 'Fig. 02 — MC Cartridge',
      cuts: [
        { ko: '상면 — 모델 · 마운트', en: 'Top view — model, mount' },
        { ko: '측면 — 캔틸레버 각도', en: 'Side view — cantilever angle' },
        { ko: '스타일러스 (현재)', en: 'Stylus, as received' },
        { ko: '캔틸레버 결 상태', en: 'Cantilever bond' },
        { ko: '코일 저항 — L / R', en: 'Coil resistance — L / R' },
        { ko: '서스펜션 확인', en: 'Suspension check' },
        { ko: '진단 체크리스트', en: 'Diagnosis checklist' },
        { ko: '리팁 완료 후 검수', en: 'Inspection after retip' }
      ],
      rows: [
        { k: 'Service / Slot', v: 'Retip — Ruby cantilever · Line contact stylus', n: '1 slot · 왕복 1회', nEn: 'One slot · one round trip' },
        { k: 'Tester', v: '40× optical microscope · diagnosis checklist', n: '', nEn: '' },
        { k: 'Coil resistance — R', v: 'L 4.2 Ω / R 4.3 Ω', n: 'Δ 2.3%', nEn: 'Δ 2.3%' },
        { k: 'Channel balance', v: 'L −0.1 dB / R 0.0 dB', n: 'Δ 0.1 dB', nEn: 'Δ 0.1 dB' },
        { k: 'Cantilever straightness', v: 'Within 0.3°', n: '', nEn: '' },
        { k: 'Suspension', v: 'No hardening · normal compliance', n: '', nEn: '' },
        { k: 'Stylus wear — before', v: 'Est. under 15% · to be replaced', n: '신품 대비', nEn: 'Against new' },
        { k: 'Microphonic', v: 'Not applicable — inspected after retip', n: '', nEn: '' },
        { k: 'Deviation', v: 'R 2.3% · Balance 0.1 dB', n: '좌우 편차', nEn: 'Left–right' },
        { k: 'Inspector', v: 'U-01 · 2026-12-29', n: '', nEn: '' }
      ],
      guarantee: [
        { ko: '진단 결과 — 위 수치와 사진', en: 'Diagnosis — the values and photographs above' },
        { ko: '작업 범위 — 리팁 1회, 캔틸레버·스타일러스 포함', en: 'Scope — one retip, cantilever and stylus included' },
        { ko: '코일·서스펜션 — 접수 시점 상태 유지', en: 'Coils and suspension — kept as received' },
        { ko: '사진 — 실물 8컷 (검수 후 업로드)', en: 'Photographs — eight cuts of the actual lot, after inspection' },
        { ko: '도착 후 48시간 — 측정서와 다르면 전액 환불', en: '48 hours after arrival — full refund if it differs from the sheet' }
      ],
      notGuarantee: [
        { ko: '리팁 후 소리 — 취향과 기기 매칭', en: 'Sound after retip — taste and system matching' },
        { ko: '코일 단선·내부 손상 — 진단 시 별도 안내', en: 'Broken coils or inner damage — reported separately' },
        { ko: '모델별 호환 — 제조사 사양을 따름', en: 'Model compatibility — per maker specification' },
        { ko: '작업 기간 연장 — 해외 왕복 통관 지연', en: 'Longer lead time — customs delays abroad' },
        { ko: '사용 후 마모 — 리팁 이후의 사용 상태', en: 'Wear after use — condition following the retip' }
      ]
    },
    '003': {
      label: 'Lot 003',
      docTitle: 'Lot 003 — Audiophile Fuse | UNLISTED',
      title: 'Audiophile Fuse <span>— 5 × 20 mm, 2 A</span>',
      sub: { ko: '오디오파일 퓨즈 1세트 · 1 of 1 Set', en: 'Audiophile fuse set · 1 of 1 Set' },
      edition: '1 of 1 Set',
      grade: 'Curator Grade A · Sealed',
      sheetNo: 'U-003-A',
      diagram: 'assets/img/diagram-fuse.svg',
      diagramAlt: 'Slow-blow fuse — geometric diagram',
      figLabel: 'Fig. 03 — Slow-blow fuse',
      cuts: [
        { ko: '정면 — 표기 확인', en: 'Front — markings' },
        { ko: '측면 — 캡 마감', en: 'Side — end caps' },
        { ko: '내부 필라멘트', en: 'Filament' },
        { ko: '엔드 캡 접점', en: 'End-cap contact' },
        { ko: '오리지널 박스', en: 'Original box' },
        { ko: '밀봉 확인', en: 'Seal check' },
        { ko: '저항 측정 화면', en: 'Resistance reading' },
        { ko: '세트 나란히', en: 'Set side by side' }
      ],
      rows: [
        { k: 'Type / Size', v: '5 × 20 mm · Slow-blow (T) · 2 A / 250 V', n: '', nEn: '' },
        { k: 'Construction', v: 'Silver-plated cap · Ceramic body', n: '', nEn: '' },
        { k: 'Resistance — cold', v: 'L 0.42 Ω / R 0.43 Ω', n: 'Δ 2.4%', nEn: 'Δ 2.4%' },
        { k: 'Continuity', v: 'Pass · 4-point contact normal', n: '', nEn: '' },
        { k: 'Visual', v: 'Filament intact', n: '정면·측면 2컷', nEn: 'Front and side, 2 cuts' },
        { k: 'Sealing', v: 'Original sealed — unopened', n: '', nEn: '' },
        { k: 'Set', v: 'Two pieces · same batch', n: '1 of 1', nEn: '1 of 1' },
        { k: 'Deviation', v: 'R 2.4%', n: '좌우 편차', nEn: 'Left–right' },
        { k: 'Inspector', v: 'U-01 · 2026-12-29', n: '', nEn: '' }
      ],
      guarantee: [
        { ko: '표기 규격 — 5×20 mm, 2 A / 250 V, T', en: 'Stated rating — 5×20 mm, 2 A / 250 V, T' },
        { ko: '저항 편차 — Δ2.4% 이내', en: 'Resistance deviation — within Δ2.4%' },
        { ko: '밀봉 — 오리지널 미개봉', en: 'Sealing — original, unopened' },
        { ko: '사진 — 실물 8컷 (검수 후 업로드)', en: 'Photographs — eight cuts of the actual lot, after inspection' },
        { ko: '도착 후 48시간 — 측정서와 다르면 전액 환불', en: '48 hours after arrival — full refund if it differs from the sheet' }
      ],
      notGuarantee: [
        { ko: '기기 호환성 — 사용 기기의 정격 확인', en: 'Equipment compatibility — check your rating' },
        { ko: '음질 변화 — 기기·환경에 따라 다름', en: 'Change in sound — varies by system and room' },
        { ko: '규격 외 사용 — 임의 개조·대용량 사용', en: 'Use outside the rating — modification, higher value' },
        { ko: '밀봉 개봉 후 — 교환·환불 불가', en: 'Once unsealed — no exchange or refund' },
        { ko: '측정 장비 간 수치 차이 — 기준기 오차 범위', en: 'Differences between testers — within reference tolerance' }
      ]
    }
  };

  var currentLot = '001';

  function getLotCode() {
    var q = '';
    try { q = new URLSearchParams(location.search).get('lot') || ''; } catch (e) { q = ''; }
    return LOTS[q] ? q : '001';
  }

  function renderLot() {
    var page = document.getElementById('lotPage');
    if (!page) { return; }
    var code = getLotCode();
    currentLot = code;
    var lot = LOTS[code];

    document.title = lot.docTitle;
    document.getElementById('crumbLot').textContent = lot.label;
    document.getElementById('lotEyebrow').textContent = lot.label + ' — Private Offer Week 01';
    document.getElementById('lotTitle').innerHTML = lot.title;
    document.getElementById('lotSub').textContent = lot.sub[lang];
    document.getElementById('factEdition').textContent = lot.edition;
    document.getElementById('factGrade').textContent = lot.grade;
    document.getElementById('sheetNo').textContent = lot.sheetNo;
    document.getElementById('plateLabel').textContent = lot.figLabel;
    document.getElementById('plateTag').textContent = 'Plate ' + code + ' — Diagram';

    var img = document.getElementById('lotDiagram');
    img.src = lot.diagram;
    img.alt = lot.diagramAlt;

    var ol = document.getElementById('cutList');
    ol.innerHTML = '';
    lot.cuts.forEach(function (c, i) {
      var li = document.createElement('li');
      var n = document.createElement('span');
      n.textContent = pad(i + 1);
      li.appendChild(n);
      li.appendChild(document.createTextNode(c[lang]));
      ol.appendChild(li);
    });

    var dl = document.getElementById('sheetTable');
    dl.innerHTML = '';
    lot.rows.forEach(function (r) {
      var row = document.createElement('div');
      row.className = 'srow';
      var dt = document.createElement('dt');
      dt.textContent = r.k;
      var dd = document.createElement('dd');
      dd.textContent = r.v;
      var note = document.createElement('dd');
      note.className = 'srow__note';
      note.textContent = lang === 'en' ? (r.nEn || '') : (r.n || '');
      row.appendChild(dt);
      row.appendChild(dd);
      row.appendChild(note);
      dl.appendChild(row);
    });

    var g = document.getElementById('listGuarantee');
    g.innerHTML = '';
    lot.guarantee.forEach(function (item) {
      var li = document.createElement('li');
      li.textContent = item[lang];
      g.appendChild(li);
    });

    var ng = document.getElementById('listNot');
    ng.innerHTML = '';
    lot.notGuarantee.forEach(function (item) {
      var li = document.createElement('li');
      li.textContent = item[lang];
      ng.appendChild(li);
    });
  }

  /* ---------- language: English menus and headers, Korean body by default ---------- */
  function applyLang() {
    document.documentElement.lang = lang === 'en' ? 'en' : 'ko';

    var nodes = document.querySelectorAll('[data-en]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el.hasAttribute('data-ko')) { el.setAttribute('data-ko', el.textContent); }
      var val = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-ko');
      if (val.indexOf('<') !== -1) { el.innerHTML = val; } else { el.textContent = val; }
    }

    var ph = document.querySelectorAll('[data-ph-en]');
    for (var j = 0; j < ph.length; j++) {
      var p = ph[j];
      p.setAttribute('placeholder', lang === 'en' ? p.getAttribute('data-ph-en') : p.getAttribute('data-ph-ko'));
    }

    var btns = document.querySelectorAll('.lang-switch button');
    for (var k = 0; k < btns.length; k++) {
      btns[k].setAttribute('aria-pressed', btns[k].getAttribute('data-lang') === lang ? 'true' : 'false');
    }

    var msgs = document.querySelectorAll('.msg');
    for (var m = 0; m < msgs.length; m++) { msgs[m].textContent = ''; msgs[m].className = 'msg'; }

    renderLot();
    tick();
  }

  var langBtns = document.querySelectorAll('.lang-switch button');
  for (var lb = 0; lb < langBtns.length; lb++) {
    langBtns[lb].addEventListener('click', function () {
      var next = this.getAttribute('data-lang');
      if (next === lang) { return; }
      lang = next;
      store(LANG_KEY, lang);
      applyLang();
    });
  }

  /* ---------- countdown: calm, small, rolling 2d 14h from first visit ---------- */
  function getDeadline() {
    var v = read(DEADLINE_KEY);
    var end = v ? Number(v) : 0;
    if (end && end > Date.now()) { return end; }
    end = Date.now() + ((2 * 24 * 3600 + 14 * 3600 + 22 * 60 + 7) * 1000);
    store(DEADLINE_KEY, String(end));
    return end;
  }

  function tick() {
    var els = document.querySelectorAll('[data-countdown]');
    var closingEl = document.getElementById('lotClosing');
    if (!els.length && !closingEl) { return; }
    var ms = Math.max(0, getDeadline() - Date.now());
    var d = Math.floor(ms / 86400000);
    var h = Math.floor(ms / 3600000) % 24;
    var m = Math.floor(ms / 60000) % 60;
    var s = Math.floor(ms / 1000) % 60;
    var html, closing;
    if (ms > 0) {
      html = pad(d) + '<span class="u">d</span> ' + pad(h) + '<span class="u">h</span> ' +
             pad(m) + '<span class="u">m</span> ' + pad(s) + '<span class="u">s</span>';
      var dd = d >= 1 ? d : 1;
      closing = lang === 'en' ? 'Closing D-' + dd : '마감 D-' + dd;
    } else {
      html = lang === 'en' ? 'Closed' : '마감됨';
      closing = lang === 'en' ? 'Closed' : '마감됨';
    }
    for (var i = 0; i < els.length; i++) { els[i].innerHTML = html; }
    if (closingEl) { closingEl.textContent = closing; }
  }
  window.setInterval(tick, 1000);

  /* ---------- PAGE 1: gate ---------- */
  var inviteForm = document.getElementById('inviteForm');
  if (inviteForm) {
    var codeInput = document.getElementById('inviteCode');
    var inviteMsg = document.getElementById('inviteMsg');
    codeInput.addEventListener('input', function () { codeInput.value = codeInput.value.toUpperCase(); });
    inviteForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var code = (codeInput.value || '').replace(/\s+/g, '').toUpperCase();
      if (!code) { setMsg(inviteMsg, 'invRequired'); return; }
      if (code === DEMO_CODE) {
        ssSet(PASS_KEY, code);
        var next = 'offers.html';
        try { next = new URLSearchParams(location.search).get('next') || 'offers.html'; } catch (err) { next = 'offers.html'; }
        if (!/^[a-z]+\.html$/.test(next)) { next = 'offers.html'; }
        location.href = next;
      } else {
        setMsg(inviteMsg, 'invInvalid');
        codeInput.select();
      }
    });
  }

  var waitToggle = document.getElementById('waitToggle');
  var waitPanel = document.getElementById('waitForm');
  if (waitToggle && waitPanel) {
    var openWait = function () {
      waitPanel.hidden = false;
      waitToggle.setAttribute('aria-expanded', 'true');
    };
    waitToggle.addEventListener('click', function () {
      if (waitPanel.hidden) {
        openWait();
        var first = document.getElementById('wNick');
        if (first) { first.focus(); }
      } else {
        waitPanel.hidden = true;
        waitToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (location.hash === '#waitlist') {
      openWait();
      var wl = document.getElementById('waitlist');
      if (wl) { setTimeout(function () { wl.scrollIntoView({ block: 'center' }); }, 80); }
    }

    waitPanel.addEventListener('submit', function (e) {
      e.preventDefault();
      var nick = document.getElementById('wNick');
      var email = document.getElementById('wEmail');
      var msg = document.getElementById('waitMsg');
      nick.setAttribute('aria-invalid', 'false');
      email.setAttribute('aria-invalid', 'false');
      if (!nick.value.trim()) { nick.setAttribute('aria-invalid', 'true'); setMsg(msg, 'nickReq'); nick.focus(); return; }
      if (!EMAIL_RE.test(email.value.trim())) { email.setAttribute('aria-invalid', 'true'); setMsg(msg, 'emailReq'); email.focus(); return; }
      var list = [];
      try { list = JSON.parse(read('unlisted_waitlist') || '[]'); } catch (err) { list = []; }
      for (var i = 0; i < list.length; i++) {
        if (list[i].email === email.value.trim().toLowerCase()) { setMsg(msg, 'waitDup'); return; }
      }
      list.push({ nickname: nick.value.trim(), email: email.value.trim().toLowerCase(), at: new Date().toISOString() });
      store('unlisted_waitlist', JSON.stringify(list));
      setMsg(msg, 'waitOk', true);
      waitPanel.reset();
    });
  }

  /* ---------- PAGE 3: submit your price ---------- */
  function orderNumber() {
    var now = new Date();
    var kst = new Date(now.getTime() + (now.getTimezoneOffset() + 540) * 60000);
    var y = kst.getFullYear();
    var mm = pad(kst.getMonth() + 1);
    var dd = pad(kst.getDate());
    var seq = parseInt(read('unlisted_order_seq') || '0', 10) + 1;
    store('unlisted_order_seq', String(seq));
    return 'OP-' + y + '-' + mm + dd + '-' + ('00' + seq).slice(-3);
  }

  var offerForm = document.getElementById('offerForm');
  if (offerForm) {
    var priceInput = document.getElementById('oPrice');
    priceInput.addEventListener('input', function () {
      var digits = priceInput.value.replace(/[^\d]/g, '');
      priceInput.value = digits ? Number(digits).toLocaleString('en-US') : '';
    });

    offerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var nick = document.getElementById('oNick');
      var email = document.getElementById('oEmail');
      var agree = document.getElementById('oAgree');
      var use = document.getElementById('oUse');
      var msg = document.getElementById('offerMsg');
      var fields = [nick, email, priceInput];
      for (var i = 0; i < fields.length; i++) { fields[i].setAttribute('aria-invalid', 'false'); }

      if (!nick.value.trim()) { nick.setAttribute('aria-invalid', 'true'); setMsg(msg, 'nickReq'); nick.focus(); return; }
      if (!EMAIL_RE.test(email.value.trim())) { email.setAttribute('aria-invalid', 'true'); setMsg(msg, 'emailReq'); email.focus(); return; }
      var priceNum = Number(priceInput.value.replace(/[^\d]/g, ''));
      if (!priceNum) { priceInput.setAttribute('aria-invalid', 'true'); setMsg(msg, 'priceReq'); priceInput.focus(); return; }
      if (!agree.checked) { setMsg(msg, 'agreeReq'); agree.focus(); return; }

      var no = orderNumber();
      var list = [];
      try { list = JSON.parse(read('unlisted_offers') || '[]'); } catch (err) { list = []; }
      list.push({
        order: no,
        lot: currentLot,
        nickname: nick.value.trim(),
        email: email.value.trim().toLowerCase(),
        price: priceNum,
        use: use ? use.value : '',
        at: new Date().toISOString()
      });
      store('unlisted_offers', JSON.stringify(list));

      document.getElementById('doneNo').textContent = no;
      offerForm.hidden = true;
      var done = document.getElementById('offerDone');
      done.hidden = false;
      if (done.scrollIntoView) { done.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    });
  }

  /* ---------- PAGE 5: want list ---------- */
  var wantForm = document.getElementById('wantForm');
  if (wantForm) {
    wantForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var item = document.getElementById('wantItem');
      var email = document.getElementById('wantEmail');
      var msg = document.getElementById('wantMsg');
      item.setAttribute('aria-invalid', 'false');
      email.setAttribute('aria-invalid', 'false');
      if (!item.value.trim()) { item.setAttribute('aria-invalid', 'true'); setMsg(msg, 'wantItemReq'); item.focus(); return; }
      if (!EMAIL_RE.test(email.value.trim())) { email.setAttribute('aria-invalid', 'true'); setMsg(msg, 'emailReq'); email.focus(); return; }
      var list = [];
      try { list = JSON.parse(read('unlisted_wantlist') || '[]'); } catch (err) { list = []; }
      list.push({ item: item.value.trim(), email: email.value.trim().toLowerCase(), at: new Date().toISOString() });
      store('unlisted_wantlist', JSON.stringify(list));
      setMsg(msg, 'wantOk', true);
      wantForm.reset();
    });
  }

  /* ---------- init ---------- */
  applyLang();
})();
