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

  /* ---------- ?ref= : opaque invitation-source code (e.g. a01, r07) ----------
     Session-only: the 3-character code is kept in sessionStorage for this tab.
     No cookies, no banner, no personal data — nothing but the code itself. */
  var REF_KEY = 'unlisted_ref';
  var REF_RE = /^[a-z][0-9]{2}$/;

  function validRef(v) {
    v = String(v || '').toLowerCase();
    return REF_RE.test(v) ? v : '';
  }
  function urlRef() {
    try { return validRef(new URLSearchParams(location.search).get('ref')); } catch (e) { return ''; }
  }
  function withRef(href) {
    if (!refCode || !href) { return href; }
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href) || href.charAt(0) === '#') { return href; }
    var hash = '';
    var hi = href.indexOf('#');
    if (hi !== -1) { hash = href.slice(hi); href = href.slice(0, hi); }
    if (/([?&])ref=/.test(href)) { return href + hash; }
    return href + (href.indexOf('?') === -1 ? '?' : '&') + 'ref=' + refCode + hash;
  }

  var refCode = urlRef();
  if (refCode) { ssSet(REF_KEY, refCode); } else { refCode = validRef(ssGet(REF_KEY)); }

  var lang = 'ko';
  var savedLang = read(LANG_KEY);
  if (savedLang === 'en' || savedLang === 'ko') { lang = savedLang; }

  /* ---------- GATE: members area requires an invitation pass ---------- */
  if (document.body.getAttribute('data-guard') === 'member' && ssGet(PASS_KEY) !== DEMO_CODE) {
    var file = location.pathname.split('/').pop() || 'offers.html';
    location.replace('index.html?next=' + encodeURIComponent(file) + (refCode ? '&ref=' + refCode : ''));
    return;
  }

  /* keep the opaque ?ref= visible in the page URL and on internal links */
  if (refCode) {
    if (urlRef() !== refCode) {
      try {
        var refUrl = new URL(location.href);
        refUrl.searchParams.set('ref', refCode);
        history.replaceState(null, '', refUrl.pathname + refUrl.search + refUrl.hash);
      } catch (e) { /* URL API unavailable: links below still carry ref */ }
    }
    var refLinks = document.querySelectorAll('a[href]');
    for (var rl = 0; rl < refLinks.length; rl++) {
      var rh = refLinks[rl].getAttribute('href');
      var rn = withRef(rh);
      if (rn !== rh) { refLinks[rl].setAttribute('href', rn); }
    }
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
      docTitle: 'Lot 001 — Audio Magic M2 | UNLISTED',
      title: 'Audio Magic M2 <span>— Beeswax Fuse, USA</span>',
      sub: { ko: '미국 수제 밀랍 퓨즈 · Masterpiece M2 / Ultimate Premier · 1 of 1 Set', en: 'USA hand-built beeswax fuse · Masterpiece M2 / Ultimate Premier · 1 of 1 Set' },
      edition: '1 of 1 Set · Made to Order',
      grade: 'Private Offer · Maker Direct',
      sheetTitle: 'Offer Sheet',
      sheetKind: 'Private Offer',
      sheetNo: 'U-101-A',
      diagram: 'assets/img/visual-beeswax-fuse.webp?v=20270102b',
      diagramSet: 'assets/img/visual-beeswax-fuse-480.webp?v=20270102b 480w, assets/img/visual-beeswax-fuse.webp?v=20270102b 1152w',
      diagramAlt: 'Beeswax audio fuse — representative studio visual',
      figLabel: 'Fig. 01 — Beeswax Fuse',
      useLabel: { ko: '용도', en: 'Use' },
      uses: [
        { v: 'amp', ko: '앰프', en: 'Amplifier' },
        { v: 'source', ko: '소스기기', en: 'Source' },
        { v: 'both', ko: '앰프 + 소스기기', en: 'Amplifier + source' },
        { v: 'other', ko: '기타', en: 'Other' }
      ],
      cuts: [
        { ko: '박스·표기 — 모델·정격', en: 'Box and markings — model, rating' },
        { ko: '엔드 캡 — 좌', en: 'End cap — left' },
        { ko: '엔드 캡 — 우', en: 'End cap — right' },
        { ko: '보디 — 밀랍 충전', en: 'Body — beeswax fill' },
        { ko: '필라멘트', en: 'Filament' },
        { ko: '각인 — 정격 확인', en: 'Marking — rating check' },
        { ko: '저항 측정 화면', en: 'Resistance reading' },
        { ko: '세트 나란히', en: 'Set side by side' }
      ],
      rows: [
        { k: 'Type / Origin', v: 'Audio fuse · Masterpiece Series · Colorado, USA', n: 'Hand-built', nEn: 'Hand-built' },
        { k: 'Construction', v: 'Beeswax fill · black diamond · hand-built', n: '', nEn: '' },
        { k: 'Sizes', v: '5 × 20 · 6.3 × 32 · 10 × 38 · 14 × 51 mm', n: '주문 시 선택', nEn: 'Chosen at order' },
        { k: 'Rating', v: '100 mA – 16 A', n: '주문 시 선택', nEn: 'Chosen at order' },
        { k: 'Direction', v: 'Non-directional', n: '', nEn: '' },
        { k: 'Build', v: 'Made to order — 7–10 business days (M2)', n: 'Ultimate Premier 2–5일', nEn: 'Ultimate Premier 2–5 days' },
        { k: 'Testing', v: 'Each fuse tested to its rated value', n: '', nEn: '' },
        { k: 'Set', v: '2 pieces — amplifier + source', n: '한 벌', nEn: 'One set' },
        { k: 'Enquiry', v: 'Private Offer · Invited members only', n: '', nEn: '' },
        { k: 'Inspector', v: 'U-01 · 2027-01-01', n: '', nEn: '' }
      ],
      guarantee: [
        { ko: '정품 — Audio Magic 본사 직발주 · 제조사 보증', en: 'Authentic — ordered direct from Audio Magic, maker warranty' },
        { ko: '규격 — 주문한 사이즈·정격(A) 그대로, 개별 테스트 후 출고', en: 'As ordered — size and rating exactly as specified, each fuse tested before dispatch' },
        { ko: '제작 기간 — M2 7~10영업일 · Ultimate Premier 2~5영업일', en: 'Build time — 7–10 business days (M2) · 2–5 (Ultimate Premier)' },
        { ko: '검수 — 입고 후 외관·표기·저항 확인', en: 'Inspection — appearance, markings and cold resistance checked on arrival' },
        { ko: '도착 후 48시간 — 표기·규격이 다르면 전액 환불', en: '48 hours after arrival — full refund if the marking or rating differs' }
      ],
      notGuarantee: [
        { ko: '기기 호환 — 사용 기기의 정격(A)·전압·T/F 확인 필요', en: 'Equipment fit — check your unit’s rating (A), voltage, T/F type' },
        { ko: '음질 변화 — 기기·환경에 따라 다름', en: 'Change in sound — varies by system and room' },
        { ko: '규격 외 사용 — 임의 개조·과대 용량', en: 'Use outside the rating — modification, higher value' },
        { ko: '밀봉 개봉 후 — 교환·환불 불가', en: 'Once unsealed — no exchange or refund' },
        { ko: '교체 사고 — 정격 미확인 상태의 교체', en: 'Replacement mishap — fitting without confirming the rating' }
      ]
    },
    '002': {
      label: 'Lot 002',
      docTitle: 'Lot 002 — Roundale Research | UNLISTED',
      title: 'Roundale Research <span>— Diamond Cantilever, Japan</span>',
      sub: { ko: '일본 가와고에 1인 공방 · MC 카트리지 다이아몬드 캔틸레버 리·디자인 · 1 of 1 Slot', en: 'Kawagoe workshop, Japan · MC cartridge diamond cantilever re-design · 1 of 1 Slot' },
      edition: '1 of 1 Slot · Intake 1.5–2 Months',
      grade: 'Private Offer · Workshop Direct',
      sheetTitle: 'Offer Sheet',
      sheetKind: 'Private Offer',
      sheetNo: 'U-102-A',
      diagram: 'assets/img/visual-diamond-cantilever.webp?v=20270102b',
      diagramSet: 'assets/img/visual-diamond-cantilever-480.webp?v=20270102b 480w, assets/img/visual-diamond-cantilever.webp?v=20270102b 1152w',
      diagramAlt: 'Diamond cantilever MC cartridge — representative studio visual',
      figLabel: 'Fig. 02 — Diamond Cantilever',
      useLabel: { ko: '작업 범위', en: 'Scope' },
      uses: [
        { v: 'redesign', ko: '다이아몬드 캔틸레버 리·디자인', en: 'Diamond cantilever re-design' },
        { v: 'ruby', ko: '루비 캔틸레버 옵션', en: 'Ruby cantilever option' },
        { v: 'repair', ko: '수리·상태 문의', en: 'Repair inquiry' },
        { v: 'other', ko: '기타', en: 'Other' }
      ],
      cuts: [
        { ko: '접수 카트리지 — 상면', en: 'Cartridge received — top' },
        { ko: '측면 — 캔틸레버 각도', en: 'Side — cantilever angle' },
        { ko: '기존 스타일러스 상태', en: 'Stylus as received' },
        { ko: '다이아몬드 캔틸레버 접합', en: 'Diamond cantilever bond' },
        { ko: '서스펜션·댐퍼', en: 'Suspension and damper' },
        { ko: '컴플라이언스 조정', en: 'Compliance adjustment' },
        { ko: '완성 후 정렬 확인', en: 'Alignment after completion' },
        { ko: '포장·반송', en: 'Packing and return' }
      ],
      rows: [
        { k: 'Type / Origin', v: 'MC cartridge re-design · Kawagoe, Japan', n: 'Workshop direct', nEn: 'Workshop direct' },
        { k: 'Service', v: 'Diamond cantilever re-design', n: '루비 캔틸레버 옵션', nEn: 'Ruby cantilever option' },
        { k: 'Scope', v: 'Customer’s own cartridge — received, re-built, returned', n: '1기', nEn: 'One cartridge' },
        { k: 'Work', v: 'Cantilever re-design · suspension calibration · compliance adjustment', n: '', nEn: '' },
        { k: 'Intake', v: '1.5–2 months from receipt', n: '접수 순번제', nEn: 'In order of intake' },
        { k: 'Payment', v: 'On completion — after the work is inspected and approved', n: '', nEn: '' },
        { k: 'Lineage', v: 'Koetsu restoration lineage, as stated by the workshop', n: '가와고에', nEn: 'Kawagoe' },
        { k: 'Enquiry', v: 'Private Offer · Invited members only', n: '', nEn: '' },
        { k: 'Inspector', v: 'U-01 · 2027-01-01', n: '', nEn: '' }
      ],
      guarantee: [
        { ko: '작업 범위 — 고객 카트리지 1기의 다이아몬드 캔틸레버 리·디자인', en: 'Scope — one customer cartridge, diamond cantilever re-design' },
        { ko: '견적 승인 후 진행 — 접수·상태 확인 뒤 견적을 드립니다', en: 'After approval — inspected first, then quoted, then work begins' },
        { ko: '작업 전후 사진과 상태 기록', en: 'Photographs and condition notes before and after' },
        { ko: '정렬·컴플라이언스 조정 후 반송', en: 'Alignment and compliance adjusted before return' },
        { ko: '왕복 국제배송 보험 — 고가 카트리지는 별도 합의', en: 'Insured round-trip shipping — high-value cartridges agreed separately' }
      ],
      notGuarantee: [
        { ko: '작업 기간 연장 — 왕복 통관·대기 순번', en: 'Longer lead time — customs and intake order' },
        { ko: '카트리지 내부 손상 — 검수 시 별도 안내', en: 'Inner damage — reported separately after inspection' },
        { ko: '코일 손상 — 작업 범위 외 별도 견적', en: 'Coil damage — outside scope, quoted separately' },
        { ko: '작업 후 소리 — 취향과 시스템 매칭', en: 'Sound after work — taste and system matching' },
        { ko: '사용 후 마모 — 작업 이후의 사용 상태', en: 'Wear after use — condition following the work' }
      ]
    },
    '003': {
      label: 'Lot 003',
      docTitle: 'Lot 003 — Ana Mighty Sound | UNLISTED',
      title: 'Ana Mighty Sound <span>— MC Retip &amp; Rebuild, France</span>',
      sub: { ko: '프랑스 아틀리에 · MC 리팁·리빌드 · 무료 검수 → 견적 → 작업 · 8~12주', en: 'France atelier · MC retip and rebuild · free inspection → quote → work · 8–12 weeks' },
      edition: '1 of 1 Slot · 8–12 Weeks',
      grade: 'Private Offer · Atelier Direct',
      sheetTitle: 'Offer Sheet',
      sheetKind: 'Private Offer',
      sheetNo: 'U-103-A',
      diagram: 'assets/img/visual-mc-rebuild.webp?v=20270102b',
      diagramSet: 'assets/img/visual-mc-rebuild-480.webp?v=20270102b 480w, assets/img/visual-mc-rebuild.webp?v=20270102b 1152w',
      diagramAlt: 'MC cartridge rebuild atelier bench — representative studio visual',
      figLabel: 'Fig. 03 — MC Rebuild',
      useLabel: { ko: '작업 범위', en: 'Scope' },
      uses: [
        { v: 'retip', ko: '리팁', en: 'Retip' },
        { v: 'rebuild', ko: '리빌드', en: 'Rebuild' },
        { v: 'coil', ko: '코일 리와인드', en: 'Coil rewind' },
        { v: 'inspect', ko: '검수 먼저', en: 'Inspection first' },
        { v: 'other', ko: '기타', en: 'Other' }
      ],
      cuts: [
        { ko: '접수 카트리지 — 상면', en: 'Cartridge received — top' },
        { ko: '측면 — 캔틸레버', en: 'Side — cantilever' },
        { ko: '스타일러스 — 교체 전', en: 'Stylus — before' },
        { ko: '코일 저항 측정', en: 'Coil resistance' },
        { ko: '댐퍼·서스펜션', en: 'Damper and suspension' },
        { ko: '리팁 완료 후', en: 'After retip' },
        { ko: '24시간 재생 시험', en: '24-hour playback test' },
        { ko: '측정 기록·포장', en: 'Measurement record, packing' }
      ],
      rows: [
        { k: 'Type / Origin', v: 'MC cartridge retip · rebuild · France', n: 'Atelier direct', nEn: 'Atelier direct' },
        { k: 'Process', v: 'Free inspection → quote → approval → work', n: '승인 전 작업 없음', nEn: 'No work before approval' },
        { k: 'Lead time', v: '8–12 weeks from approval', n: '', nEn: '' },
        { k: 'Testing', v: '24-hour continuous playback · re-measured after', n: '', nEn: '' },
        { k: 'Documentation', v: 'Before/after photographs · measurement record', n: '', nEn: '' },
        { k: 'Scope', v: 'Retip · rebuild · coil rewind · damper replacement', n: '', nEn: '' },
        { k: 'Return', v: 'Insured round trip — Korea ↔ France', n: '', nEn: '' },
        { k: 'Enquiry', v: 'Private Offer · Invited members only', n: '', nEn: '' },
        { k: 'Inspector', v: 'U-01 · 2027-01-01', n: '', nEn: '' }
      ],
      guarantee: [
        { ko: '무료 검수 → 견적 → 승인 후 작업', en: 'Free inspection → quote → work only after approval' },
        { ko: '견적 승인 전에는 작업하지 않습니다', en: 'No work is started before the quote is approved' },
        { ko: '작업 전후 사진·측정 기록 동봉', en: 'Before/after photographs and measurement record enclosed' },
        { ko: '24시간 연속 재생 시험 후 재측정', en: '24-hour continuous playback, then re-measured' },
        { ko: '왕복 보험 배송 · 도착 후 48시간 확인', en: 'Insured round trip · 48 hours to check on arrival' }
      ],
      notGuarantee: [
        { ko: '작업 기간 연장 — 왕복 통관·대기', en: 'Longer lead time — customs and queue' },
        { ko: '코일 단선 등 내부 손상 — 검수 시 별도 안내', en: 'Broken coils or inner damage — reported separately after inspection' },
        { ko: '모델별 호환 — 제조사 규격을 따름', en: 'Model compatibility — per maker specification' },
        { ko: '작업 후 소리 — 취향과 시스템 매칭', en: 'Sound after work — taste and system matching' },
        { ko: '사용 후 마모 — 작업 이후의 사용 상태', en: 'Wear after use — condition following the work' }
      ]
    },
    '004': {
      label: 'Lot 004',
      docTitle: 'Lot 004 — Schröder Tonearms | UNLISTED',
      title: 'Schröder Tonearms <span>— Berlin, Hand-built</span>',
      sub: { ko: '베를린 1인 공방 · 주문생산 자석 베어링 톤암 · N°2 / CB / Die Referenz', en: 'Berlin workshop · made-to-order magnetic-bearing tonearms · N°2 / CB / Die Referenz' },
      edition: '1 of 1 · Made to Order',
      grade: 'Private Offer · Workshop Direct',
      sheetTitle: 'Offer Sheet',
      sheetKind: 'Private Offer',
      sheetNo: 'U-104-A',
      diagram: 'assets/img/visual-tonearm.webp?v=20270102b',
      diagramSet: 'assets/img/visual-tonearm-480.webp?v=20270102b 480w, assets/img/visual-tonearm.webp?v=20270102b 1152w',
      diagramAlt: 'Wood-wand tonearm on a slate plinth — representative studio visual',
      figLabel: 'Fig. 04 — Tonearm',
      useLabel: { ko: '모델', en: 'Model' },
      uses: [
        { v: 'n2', ko: 'N°2', en: 'N°2' },
        { v: 'cb', ko: 'CB', en: 'CB' },
        { v: 'referenz', ko: 'Die Referenz', en: 'Die Referenz' },
        { v: 'sq', ko: 'Die Referenz SQ', en: 'Die Referenz SQ' },
        { v: 'lt', ko: 'LT', en: 'LT' },
        { v: 'other', ko: '기타', en: 'Other' }
      ],
      cuts: [
        { ko: '베어링 하우징', en: 'Bearing housing' },
        { ko: '암대 — 목재 결', en: 'Arm wand — wood grain' },
        { ko: '카운터웨이트', en: 'Counterweight' },
        { ko: '헤드셸·리드선', en: 'Headshell and leads' },
        { ko: '피벗·배선', en: 'Pivot and wiring' },
        { ko: '암대 길이 확인', en: 'Arm length check' },
        { ko: '완성 검수', en: 'Final inspection' },
        { ko: '포장·반송', en: 'Packing and dispatch' }
      ],
      rows: [
        { k: 'Type / Origin', v: 'Tonearm · Berlin, Germany', n: 'Hand-built', nEn: 'Hand-built' },
        { k: 'Series', v: 'N°2 · BA · CB · Die Referenz · Die Referenz SQ · LT', n: '', nEn: '' },
        { k: 'Bearing', v: 'Magnetic (Die Referenz) · hybrid ceramic, friction <2 mg (CB)', n: '', nEn: '' },
        { k: 'Arm wand', v: 'Acacia · Bocote · Ebony · Jacaranda · Bamboo · Carbon', n: '주문 시 선택', nEn: 'Chosen at order' },
        { k: 'Length', v: '8.5 – 12 in.', n: '', nEn: '' },
        { k: 'Build', v: 'Hand-built to order · CB from 8 weeks', n: '', nEn: '' },
        { k: 'Lead time', v: '8 weeks up to 12 months (rosewood CB)', n: '주문 시 확인', nEn: 'Confirmed at order' },
        { k: 'Enquiry', v: 'Private Offer · Invited members only', n: '', nEn: '' },
        { k: 'Inspector', v: 'U-01 · 2027-01-01', n: '', nEn: '' }
      ],
      guarantee: [
        { ko: '정품 — 제조사 직발주·주문생산', en: 'Authentic — ordered direct from the maker, built to order' },
        { ko: '사양 확정 — 모델·암대 목재·길이 주문 시 확정', en: 'Specification fixed at order — model, arm wand wood, length' },
        { ko: '제조사 주문 확인서 공유', en: 'Maker order confirmation shared' },
        { ko: '검수 — 입고 후 외관·베어링·배선 확인', en: 'Inspection on arrival — finish, bearing, wiring' },
        { ko: '왕복 보험 운송', en: 'Insured shipping' }
      ],
      notGuarantee: [
        { ko: '제작 기간 — 8주~최대 12개월(로즈우드 CB)', en: 'Lead time — 8 weeks up to 12 months (rosewood CB)' },
        { ko: '천연 목재 무늬 편차', en: 'Natural wood grain variation' },
        { ko: '카트리지 호환 — 별도 확인 필요', en: 'Cartridge compatibility — confirmed separately' },
        { ko: '소리 매칭 — 시스템·취향', en: 'Sound matching — system and taste' },
        { ko: '통관 지연', en: 'Customs delays' }
      ]
    },
    '005': {
      label: 'Lot 005',
      docTitle: 'Lot 005 — Shindo Laboratory | UNLISTED',
      title: 'Shindo Laboratory <span>— Cortese 300B, Japan</span>',
      sub: { ko: '일본 수제 진공관 앰프 · Cortese 300B / Monbrison / Giscours · 100 V·220 V 확인', en: 'Japan hand-built tube amplifier · Cortese 300B / Monbrison / Giscours · 100 V / 220 V confirmed at order' },
      edition: '1 of 1 Set · Hand-built to Order',
      grade: 'Private Offer · Maker Direct',
      sheetTitle: 'Offer Sheet',
      sheetKind: 'Private Offer',
      sheetNo: 'U-105-A',
      diagram: 'assets/img/visual-tube-amp.webp?v=20270102b',
      diagramSet: 'assets/img/visual-tube-amp-480.webp?v=20270102b 480w, assets/img/visual-tube-amp.webp?v=20270102b 1152w',
      diagramAlt: '300B vacuum tube amplifier — representative studio visual',
      figLabel: 'Fig. 05 — 300B Amplifier',
      useLabel: { ko: '모델', en: 'Model' },
      uses: [
        { v: 'cortese', ko: 'Cortese 300B', en: 'Cortese 300B' },
        { v: 'monbrison', ko: 'Monbrison', en: 'Monbrison' },
        { v: 'giscours', ko: 'Giscours', en: 'Giscours' },
        { v: 'montille', ko: 'Montille CV391', en: 'Montille CV391' },
        { v: 'other', ko: '기타', en: 'Other' }
      ],
      cuts: [
        { ko: '상판 — 모델 표기', en: 'Top plate — model' },
        { ko: '진공관 — 300B', en: 'Tubes — 300B' },
        { ko: '출력 트랜스', en: 'Output transformer' },
        { ko: '배선 — 하부', en: 'Wiring — underside' },
        { ko: '전압·플러그 표기', en: 'Voltage and plug marking' },
        { ko: '입력 단자', en: 'Input terminals' },
        { ko: '검수 후 시운전', en: 'Inspection and test run' },
        { ko: '포장·반송', en: 'Packing and dispatch' }
      ],
      rows: [
        { k: 'Type / Origin', v: 'Tube amplifier · Japan', n: 'Hand-built', nEn: 'Hand-built' },
        { k: 'Maker', v: 'Shindo Laboratory · since 1977', n: '', nEn: '' },
        { k: 'Models', v: 'Cortese 300B · Monbrison · Giscours · Montille CV391', n: '', nEn: '' },
        { k: 'Build', v: 'Hand-wired, one at a time · made to order', n: '', nEn: '' },
        { k: 'Parts', v: 'NOS WE300B · vintage stock components', n: '', nEn: '' },
        { k: 'Voltage', v: '100 V / 220 V — confirmed at order', n: '플러그 포함 확인', nEn: 'Plug confirmed too' },
        { k: 'Lead time', v: 'Confirmed at order — built one at a time', n: '', nEn: '' },
        { k: 'Enquiry', v: 'Private Offer · Invited members only', n: '', nEn: '' },
        { k: 'Inspector', v: 'U-01 · 2027-01-01', n: '', nEn: '' }
      ],
      guarantee: [
        { ko: '정품 — Shindo Laboratory 직발주·주문생산', en: 'Authentic — ordered direct from Shindo Laboratory, built to order' },
        { ko: '전압·플러그 — 주문 시 100 V / 220 V 확인 후 발주', en: 'Voltage and plug — 100 V / 220 V confirmed at order, then placed' },
        { ko: '입고 검수 — 배선·외관·진공관 확인', en: 'Inspection on arrival — wiring, finish, tubes' },
        { ko: '프레이트 보험 운송', en: 'Insured freight shipping' },
        { ko: '도착 후 48시간 — 표기·사양이 다르면 별도 안내', en: '48 hours after arrival — marking or spec differences handled separately' }
      ],
      notGuarantee: [
        { ko: '제조 기간 — 수작업·주문생산(주문 시 안내)', en: 'Lead time — hand-built to order, confirmed at order' },
        { ko: '빈티지 부품·NOS 진공관 상태', en: 'Condition of vintage parts and NOS tubes' },
        { ko: '진공관 수명 — 사용 조건에 따름', en: 'Tube life — depends on use' },
        { ko: '소리 — 시스템·취향', en: 'Sound — system and taste' },
        { ko: '100 V 전용 사용 시 — 별도 변압기 필요', en: 'For 100 V units — a separate step-down transformer is needed' }
      ]
    },
    's01': {
      label: 'Sample S01',
      docTitle: 'Sample S01 — Mullard ECC83 | UNLISTED',
      title: 'Mullard ECC83 <span>— Blackburn, 1962</span>',
      sub: { ko: 'NOS 매칭 진공관 페어 · 1 of 1 Pair', en: 'NOS matched vacuum tube pair · 1 of 1 Pair' },
      edition: '1 of 1 Pair',
      grade: 'Curator Grade A+ · Measured',
      sheetNo: 'U-001-A',
      diagram: 'assets/img/visual-tube-pair.webp?v=20270102b',
      diagramSet: 'assets/img/visual-tube-pair-480.webp?v=20270102b 480w, assets/img/visual-tube-pair.webp?v=20270102b 1152w',
      diagramAlt: 'Matched pair of ECC83 vacuum tubes — representative studio visual',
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
    's02': {
      label: 'Sample S02',
      docTitle: 'Sample S02 — MC Cartridge Retip | UNLISTED',
      title: 'MC Cartridge Retip <span>— One Slot</span>',
      sub: { ko: 'MC 카트리지 리팁 슬롯 · 1 of 1 Slot', en: 'MC cartridge retip slot · 1 of 1 Slot' },
      edition: '1 of 1 Slot',
      grade: 'Curator Service · Diagnosed',
      sheetNo: 'U-002-A',
      diagram: 'assets/img/visual-cartridge.webp?v=20270102b',
      diagramSet: 'assets/img/visual-cartridge-480.webp?v=20270102b 480w, assets/img/visual-cartridge.webp?v=20270102b 1152w',
      diagramAlt: 'MC cartridge with ruby cantilever — representative studio visual',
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
    's03': {
      label: 'Sample S03',
      docTitle: 'Sample S03 — Audiophile Fuse | UNLISTED',
      title: 'Audiophile Fuse <span>— 5 × 20 mm, 2 A</span>',
      sub: { ko: '오디오파일 퓨즈 1세트 · 1 of 1 Set', en: 'Audiophile fuse set · 1 of 1 Set' },
      edition: '1 of 1 Set',
      grade: 'Curator Grade A · Sealed',
      sheetNo: 'U-003-A',
      diagram: 'assets/img/visual-fuse.webp?v=20270102b',
      diagramSet: 'assets/img/visual-fuse-480.webp?v=20270102b 480w, assets/img/visual-fuse.webp?v=20270102b 1152w',
      diagramAlt: 'Audiophile fuse — representative studio visual',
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
    var factNote = document.getElementById('factNote');
    if (factNote) {
      factNote.textContent = (lot.sheetKind === 'Private Offer')
        ? (lang === 'en' ? 'Private Offer · Invited members, by enquiry' : 'Private Offer · 초대 회원 문의')
        : 'Sample — 시안 예시';
    }
    document.getElementById('sheetNo').textContent = lot.sheetNo;
    var sheetH = document.getElementById('sheetH');
    if (sheetH) { sheetH.textContent = lot.sheetTitle || 'Matching Sheet'; }
    var sheetKind = document.getElementById('sheetKind');
    if (sheetKind) { sheetKind.textContent = lot.sheetKind || 'Sample'; }
    var useLabel = document.getElementById('oUseLabel');
    if (useLabel && lot.useLabel) { useLabel.textContent = lot.useLabel[lang]; }
    var useSel = document.getElementById('oUse');
    if (useSel && lot.uses) {
      useSel.innerHTML = '';
      lot.uses.forEach(function (u) {
        var opt = document.createElement('option');
        opt.value = u.v;
        opt.textContent = u[lang];
        useSel.appendChild(opt);
      });
    }
    document.getElementById('plateLabel').textContent = lot.figLabel;
    document.getElementById('plateTag').textContent = lot.plateTag || ('Plate ' + code.toUpperCase() + ' — Studio Visual');

    var img = document.getElementById('lotDiagram');
    img.srcset = lot.diagramSet;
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
        location.href = withRef(next);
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
