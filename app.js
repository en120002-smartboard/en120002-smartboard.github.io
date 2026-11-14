(function () {
  const DATA = window.BOOK_DATA;

  const state = {
    activeTab: 'vocab',
    unitId: 1,
    vocabCategory: 'ทั้งหมด',
    vocabQuery: '',
    slowSpeech: false,
    sfxEnabled: true,
    uiScale: 1,
    // Role-play state
    muteRole: 'none', // 'none' | 'A' | 'B'
    isPlayingDialogue: false,
    dialogueAbort: false,
    // Go-Bag game state
    bagPackedIds: new Set(),
    bagWrongIds: new Set(),
    bagShuffled: [],
    // Map Navigator state
    playerPos: { r: 4, c: 0 },
    visitedCells: new Set(['4,0']),
    mapSteps: 0,
    mapWon: false,
    // Quiz state
    quizFilter: 'all',
    quizTeamMode: true,
    quizTurn: 0, // 0 = Team A, 1 = Team B
    teamScores: [0, 0],
    quizPool: [],
    quizIndex: 0,
    quizAnswered: false
  };

  // ==================== AUDIO & SPEECH ENGINE ====================
  let audioCtx = null;
  function playTone(type) {
    if (!state.sfxEnabled) return;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      if (type === 'good') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(659.25, now + 0.09);
        osc.frequency.setValueAtTime(783.99, now + 0.18);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
        osc.start(now);
        osc.stop(now + 0.38);
      } else if (type === 'bad') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(145, now + 0.26);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
        osc.start(now);
        osc.stop(now + 0.28);
      } else if (type === 'win') {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, idx) => {
          const o = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          o.type = 'triangle';
          o.connect(g);
          g.connect(audioCtx.destination);
          o.frequency.setValueAtTime(freq, now + idx * 0.1);
          g.gain.setValueAtTime(0.18, now + idx * 0.1);
          g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.28);
          o.start(now + idx * 0.1);
          o.stop(now + idx * 0.1 + 0.28);
        });
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(660, now);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
      }
    } catch (_) {}
  }

  function speakEnglish(text, onEnd) {
    if (!('speechSynthesis' in window)) {
      if (onEnd) setTimeout(onEnd, 900);
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = state.slowSpeech ? 0.75 : 0.96;
    utter.pitch = 1.02;
    const voices = window.speechSynthesis.getVoices();
    const enVoice =
      voices.find(v => /en-US/i.test(v.lang) && /Google|Natural|Zira|Aria|Samantha/i.test(v.name)) ||
      voices.find(v => /^en/i.test(v.lang));
    if (enVoice) utter.voice = enVoice;
    utter.onend = () => { if (onEnd) onEnd(); };
    utter.onerror = () => { if (onEnd) onEnd(); };
    window.speechSynthesis.speak(utter);
  }

  // ==================== HELPERS ====================
  function currentUnit() {
    return DATA.units.find(u => u.id === state.unitId) || DATA.units[0];
  }

  function applyUnitTheme() {
    const u = currentUnit();
    document.documentElement.style.setProperty('--unit-color', u.color);
    document.documentElement.style.setProperty('--unit-accent', u.accent);
    document.documentElement.style.setProperty('--unit-soft', u.bgSoft);
  }

  function openModal(imgSrc, titleHtml, bodyHtml, speakText) {
    const backdrop = document.getElementById('spotlightModal');
    document.getElementById('modalImg').src = imgSrc;
    document.getElementById('modalTitle').innerHTML = titleHtml;
    document.getElementById('modalBody').innerHTML = bodyHtml;
    const speakBtn = document.getElementById('modalSpeakBtn');
    if (speakText) {
      speakBtn.style.display = 'inline-flex';
      speakBtn.onclick = () => speakEnglish(speakText);
    } else {
      speakBtn.style.display = 'none';
    }
    backdrop.classList.add('open');
  }

  function closeModal() {
    document.getElementById('spotlightModal').classList.remove('open');
  }

  // ==================== UNIT PILL SELECTORS ====================
  function renderUnitSelectors(containerId, onSelect) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = DATA.units.map(u => {
      const active = u.id === state.unitId ? 'active' : '';
      return `
        <button class="unit-pill ${active}" style="--u-color:${u.color};--u-soft:${u.bgSoft}" data-uid="${u.id}">
          <img src="${u.heroImg}" alt="${u.code}">
          <div>
            <span class="u-code" style="background:${u.color};color:#fff">${u.code}</span>
            <div class="u-title">${u.titleTh}</div>
          </div>
        </button>
      `;
    }).join('');
    el.querySelectorAll('.unit-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        playTone('click');
        state.unitId = Number(btn.dataset.uid);
        state.vocabCategory = 'ทั้งหมด';
        state.dialogueAbort = true;
        applyUnitTheme();
        onSelect();
      });
    });
  }

  // ==================== TAB 1: SPEAKING VOCABULARY & SCENES ====================
  function renderVocabTab() {
    renderUnitSelectors('vocabUnitSelector', () => {
      renderVocabTab();
      renderDialogueTab();
    });
    const u = currentUnit();

    // Scene Gallery
    document.getElementById('sceneTitle').textContent = `${u.code}: ${u.titleTh} (${u.titleEn})`;
    const gal = document.getElementById('sceneGallery');
    gal.innerHTML = u.gallery.map((g, idx) => `
      <div class="gallery-card" data-gidx="${idx}">
        <img src="${g.img}" alt="${g.cap}">
        <p>${g.cap}</p>
      </div>
    `).join('');
    gal.querySelectorAll('.gallery-card').forEach(card => {
      card.addEventListener('click', () => {
        const g = u.gallery[Number(card.dataset.gidx)];
        openModal(
          g.img,
          `<span style="color:${u.color}">${g.cap}</span>`,
          `<p style="font-size:1.05rem;color:#334155">ภาพประกอบบทเรียนสำหรับฉายบนกระดานอัจฉริยะ (Smartboard) ให้ผู้เรียนร่วมกันสังเกตเหตุการณ์และฝึกออกเสียงคำศัพท์ภาษาอังกฤษในสถานการณ์จริง</p>`,
          u.titleEn
        );
      });
    });

    // Category Chips
    const cats = ['ทั้งหมด', ...new Set(u.vocab.map(v => v.cat))];
    const chipsEl = document.getElementById('vocabCatChips');
    chipsEl.innerHTML = cats.map(c => `
      <button class="chip-btn ${state.vocabCategory === c ? 'active' : ''}" data-cat="${c}">${c}</button>
    `).join('');
    chipsEl.querySelectorAll('.chip-btn').forEach(b => {
      b.addEventListener('click', () => {
        state.vocabCategory = b.dataset.cat;
        renderVocabCards();
        renderVocabTab();
      });
    });

    renderVocabCards();
  }

  function renderVocabCards() {
    const u = currentUnit();
    const q = state.vocabQuery.trim().toLowerCase();
    const list = u.vocab.filter(v => {
      const matchCat = state.vocabCategory === 'ทั้งหมด' || v.cat === state.vocabCategory;
      const matchQ = !q || v.en.toLowerCase().includes(q) || v.th.toLowerCase().includes(q) || v.pron.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    document.getElementById('vocabCountLabel').textContent = `แสดงคำศัพท์ ${list.length} คำ`;
    const grid = document.getElementById('vocabGrid');
    if (!list.length) {
      grid.innerHTML = `<div class="panel-card" style="grid-column:1/-1;text-align:center;padding:2rem;">ไม่พบคำศัพท์ที่ค้นหา ลองเปลี่ยนคำค้นหรือหมวดหมู่</div>`;
      return;
    }

    grid.innerHTML = list.map((v, idx) => `
      <div class="vocab-card" data-vidx="${idx}">
        <div>
          <div class="vocab-top">
            <span class="vocab-cat">${v.cat}</span>
            <span class="vocab-icon">${v.icon}</span>
          </div>
          <div class="vocab-word">${v.en}</div>
          <div class="vocab-pron">🔊 คำอ่าน: ${v.pron}</div>
          <div class="vocab-th" style="margin-top:0.45rem">${v.th}</div>
        </div>
        <div class="vocab-example">
          <strong>💬 ${v.exEn}</strong>
          <span>${v.exTh}</span>
        </div>
        <div class="card-actions">
          <button class="btn-speak act-word">🔊 ฟังคำศัพท์</button>
          <button class="btn-speak secondary act-ex">🗣️ ฟังประโยค</button>
          <button class="btn-speak secondary act-zoom" style="flex:0 0 44px" title="ขยายใหญ่หน้าชั้นเรียน">🔍</button>
        </div>
      </div>
    `).join('');

    grid.querySelectorAll('.vocab-card').forEach((card, idx) => {
      const item = list[idx];
      card.querySelector('.act-word').addEventListener('click', e => {
        e.stopPropagation();
        speakEnglish(item.en);
      });
      card.querySelector('.act-ex').addEventListener('click', e => {
        e.stopPropagation();
        speakEnglish(item.exEn);
      });
      card.querySelector('.act-zoom').addEventListener('click', e => {
        e.stopPropagation();
        openModal(
          item.img,
          `<span style="font-size:1.7rem">${item.icon} ${item.en}</span> <span style="color:#0284C7;font-size:1.1rem">(${item.pron})</span>`,
          `<div style="font-size:1.35rem;font-weight:800;color:#0F172A;margin-bottom:0.6rem">ความหมาย: ${item.th}</div>
           <div style="background:#F1F5F9;padding:0.9rem;border-radius:12px;font-size:1.15rem">
             <strong>ประโยคตัวอย่าง:</strong> ${item.exEn}<br>
             <span style="color:#475569">${item.exTh}</span>
           </div>`,
          `${item.en}. ${item.exEn}`
        );
        speakEnglish(item.en);
      });
    });
  }

  // ==================== TAB 2: SENTENCES & DIALOGUE THEATRE ====================
  function renderDialogueTab() {
    renderUnitSelectors('dialogueUnitSelector', () => {
      renderDialogueTab();
      renderVocabTab();
    });
    const u = currentUnit();

    // Key sentences
    document.getElementById('sentPanelTitle').textContent = `📌 โครงสร้างประโยคสำคัญประจำ${u.code}`;
    const sList = document.getElementById('sentenceList');
    sList.innerHTML = u.sentences.map((s, idx) => `
      <div class="sentence-item" data-sidx="${idx}">
        <span class="sent-pattern">${s.pattern}</span>
        <div class="sent-en">${s.en}</div>
        <div class="sent-pron">คำอ่าน: ${s.pron}</div>
        <div class="sent-th">${s.th}</div>
        <div style="margin-top:0.55rem">
          <button class="btn-speak" style="padding:0.42rem 0.9rem;width:auto">🔊 ฟังเสียงประโยค (Listen)</button>
        </div>
      </div>
    `).join('');
    sList.querySelectorAll('.sentence-item').forEach((el, idx) => {
      el.querySelector('button').addEventListener('click', () => {
        speakEnglish(u.sentences[idx].en);
      });
    });

    // Dialogue Theatre
    const d = u.dialogue;
    document.getElementById('dialogueTitle').textContent = `🎭 ${d.title}`;
    document.getElementById('dialogueImg').src = d.img;
    document.getElementById('muteRoleABtn').textContent = `🎤 นักเรียนพากย์เป็น ${d.roleA}`;
    document.getElementById('muteRoleBBtn').textContent = `🎤 นักเรียนพากย์เป็น ${d.roleB}`;
    document.getElementById('muteNoneBtn').classList.toggle('active', state.muteRole === 'none');
    document.getElementById('muteRoleABtn').classList.toggle('active', state.muteRole === 'A');
    document.getElementById('muteRoleBBtn').classList.toggle('active', state.muteRole === 'B');

    const stream = document.getElementById('dialogueStream');
    stream.innerHTML = d.lines.map((line, i) => {
      const isMuted = state.muteRole === line.role;
      return `
        <div class="chat-bubble role-${line.role} ${isMuted ? 'muted-role' : ''}" id="chatLine_${i}" data-lidx="${i}">
          <div class="chat-speaker">
            <span>${line.role === 'A' ? '🟦' : '🟧'} ${line.speaker}</span>
            <span>🔊 แตะเพื่อฟัง</span>
          </div>
          <div class="chat-en">${line.en}</div>
          <div class="chat-th">${line.th}</div>
        </div>
      `;
    }).join('');

    stream.querySelectorAll('.chat-bubble').forEach(bub => {
      bub.addEventListener('click', () => {
        const idx = Number(bub.dataset.lidx);
        bub.classList.remove('muted-role');
        highlightAndSpeakLine(idx);
      });
    });
  }

  function highlightAndSpeakLine(idx, cb) {
    const u = currentUnit();
    const line = u.dialogue.lines[idx];
    document.querySelectorAll('.chat-bubble').forEach(b => b.classList.remove('speaking'));
    const el = document.getElementById(`chatLine_${idx}`);
    if (el) el.classList.add('speaking');

    if (state.muteRole === line.role && cb) {
      // Pause 2.6 seconds so students in classroom can speak their role!
      setTimeout(() => {
        if (el) el.classList.remove('speaking');
        cb();
      }, 2600);
    } else {
      speakEnglish(line.en, () => {
        if (el) el.classList.remove('speaking');
        if (cb) cb();
      });
    }
  }

  function playAllDialogue() {
    const u = currentUnit();
    state.dialogueAbort = false;
    let i = 0;
    function next() {
      if (state.dialogueAbort || i >= u.dialogue.lines.length) return;
      highlightAndSpeakLine(i, () => {
        i++;
        setTimeout(next, 350);
      });
    }
    next();
  }

  // ==================== TAB 3: SAFETY SIGNS & HOTLINES ====================
  function renderSignsTab() {
    const sGrid = document.getElementById('signsGrid');
    sGrid.innerHTML = DATA.signs.map((s, idx) => `
      <div class="sign-card" data-sidx="${idx}">
        <div class="sign-placard" style="background:${s.color}">
          <span class="s-icon">${s.icon}</span>
          <span class="s-code">${s.code}</span>
        </div>
        <div class="sign-body">
          <div>
            <div style="font-size:0.76rem;font-weight:800;color:${s.color};margin-bottom:0.2rem">${s.shape}</div>
            <h4>${s.th}</h4>
            <p style="margin-top:0.25rem">${s.action}</p>
          </div>
          <button class="btn-speak" style="background:${s.color};margin-top:0.5rem">🔊 ฟังคำเตือนภาษาอังกฤษ</button>
        </div>
      </div>
    `).join('');

    sGrid.querySelectorAll('.sign-card').forEach((card, idx) => {
      card.addEventListener('click', () => {
        playTone('click');
        speakEnglish(DATA.signs[idx].enSay);
      });
    });

    const hGrid = document.getElementById('hotlineGrid');
    hGrid.innerHTML = DATA.hotlines.map((h, idx) => `
      <div class="hotline-card" style="border-top:6px solid ${h.color}">
        <div class="hotline-num" style="color:${h.color}">📞 ${h.num}</div>
        <div style="font-weight:800;color:#0F172A">${h.en}</div>
        <div style="font-size:0.86rem;color:#475569">${h.th}</div>
        <div class="hotline-phrase">"${h.phrase}"</div>
        <button class="btn-speak" style="background:${h.color}" data-hidx="${idx}">🗣️ ฝึกพูดแจ้งเหตุฉุกเฉิน</button>
      </div>
    `).join('');

    hGrid.querySelectorAll('button[data-hidx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const h = DATA.hotlines[Number(btn.dataset.hidx)];
        speakEnglish(`Call ${h.num.split('').join(' ')}. ${h.phrase}`);
      });
    });
  }

  // ==================== TAB 4: PACK THE GO-BAG GAME ====================
  function resetGoBagGame() {
    state.bagPackedIds.clear();
    state.bagWrongIds.clear();
    state.bagShuffled = [...DATA.gobagItems].sort(() => Math.random() - 0.5);
    renderGoBagGame('แตะเลือกสิ่งของที่จำเป็นสำหรับการยังชีพ 72 ชั่วโมง ใส่ลงในกระเป๋าฉุกเฉินให้ครบทั้ง 9 ชิ้น!');
  }

  function renderGoBagGame(feedbackHtml) {
    const totalEssential = DATA.gobagItems.filter(i => i.essential).length;
    const packedCount = state.bagPackedIds.size;
    const pct = Math.round((packedCount / totalEssential) * 100);

    document.getElementById('bagCountText').textContent = `${packedCount} / ${totalEssential} ชิ้นที่จำเป็น`;
    document.getElementById('bagProgressBar').style.width = `${pct}%`;
    if (feedbackHtml) {
      document.getElementById('bagFeedback').innerHTML = feedbackHtml;
    }

    const shelf = document.getElementById('gobagShelf');
    shelf.innerHTML = state.bagShuffled.map(item => {
      const isPacked = state.bagPackedIds.has(item.id);
      const isWrong = state.bagWrongIds.has(item.id);
      return `
        <div class="gobag-item ${isPacked ? 'packed' : ''} ${isWrong ? 'wrong' : ''}" data-gid="${item.id}">
          <span class="g-icon">${item.icon}</span>
          <div class="g-en">${item.en}</div>
          <div class="g-th">${item.th}</div>
          <div style="margin-top:0.4rem;font-size:0.8rem;font-weight:800;color:${isPacked ? '#15803D' : isWrong ? '#B91C1C' : '#0284C7'}">
            ${isPacked ? '✅ จัดใส่กระเป๋าแล้ว!' : isWrong ? '❌ ไม่ควรนำใส่กระเป๋า' : '👆 แตะเพื่อเลือก'}
          </div>
        </div>
      `;
    }).join('');

    shelf.querySelectorAll('.gobag-item').forEach(el => {
      el.addEventListener('click', () => {
        const item = DATA.gobagItems.find(x => x.id === el.dataset.gid);
        if (!item) return;
        speakEnglish(item.en);

        if (item.essential) {
          state.bagPackedIds.add(item.id);
          const doneAll = state.bagPackedIds.size === totalEssential;
          playTone(doneAll ? 'win' : 'good');
          const msg = doneAll
            ? `🎉 <span style="color:#15803D">ยอดเยี่ยมมาก! จัดกระเป๋าฉุกเฉิน 72 ชั่วโมงครบทั้ง 9 ชิ้นแล้ว! We are ready to evacuate safely!</span>`
            : `✅ <span style="color:#15803D">ถูกต้อง! <strong>${item.en}</strong> (${item.th})</span> — ${item.reason}`;
          renderGoBagGame(msg);
        } else {
          state.bagWrongIds.add(item.id);
          playTone('bad');
          renderGoBagGame(`⚠️ <span style="color:#DC2626">ระวัง! <strong>${item.en}</strong> (${item.th})</span> — ${item.reason}`);
        }
      });
    });
  }

  // ==================== TAB 5: EVACUATION ROUTE NAVIGATOR & ID CARD ====================
  // 5x5 Community Grid
  const MAP_LAYOUT = [
    [
      { type: 'hazard', emoji: '🌊', label: 'Deep River\n(น้ำเชี่ยว)' },
      { type: 'hazard', emoji: '🌊', label: 'Flood Zone\n(เขตน้ำท่วม)' },
      { type: 'road', emoji: '⛰️', label: 'Hill Road\n(ทางขึ้นเนิน)' },
      { type: 'road', emoji: '🪧', label: 'EXIT Arrow\n(ตามลูกศร)' },
      { type: 'goal', emoji: '🏛️', label: 'Safe Shelter\n(ศูนย์พักพิงวัด)' }
    ],
    [
      { type: 'hazard', emoji: '🌊', label: 'Flood Zone\n(เขตน้ำท่วม)' },
      { type: 'hazard', emoji: '⚡', label: 'High Voltage\n(เสาไฟรั่ว!)' },
      { type: 'road', emoji: '🌳', label: 'Uphill Path\n(ทางดอน)' },
      { type: 'hazard', emoji: '🚧', label: 'Blocked!\n(ต้นไม้ล้ม)' },
      { type: 'road', emoji: '🏥', label: 'First Aid\n(จุดพยาบาล)' }
    ],
    [
      { type: 'hazard', emoji: '🌊', label: 'Flood Water\n(น้ำท่วมลึก)' },
      { type: 'road', emoji: '🏫', label: 'School\n(โรงเรียน)' },
      { type: 'road', emoji: '📍', label: 'Meeting Point\n(จุดนัดพบ)' },
      { type: 'hazard', emoji: '🌊', label: 'Broken Bridge\n(สะพานขาด)' },
      { type: 'road', emoji: '🌳', label: 'Park\n(สวนชุมชน)' }
    ],
    [
      { type: 'road', emoji: '🛣️', label: 'Main Road\n(ถนนสายหลัก)' },
      { type: 'road', emoji: '🛣️', label: 'Turn Right\n(แยกตลาด)' },
      { type: 'hazard', emoji: '⚡', label: 'Downed Wire\n(สายไฟขาด)' },
      { type: 'road', emoji: '🏪', label: 'Market\n(ตลาดสด)' },
      { type: 'hazard', emoji: '🌊', label: 'Low Canal\n(คลองน้ำล้น)' }
    ],
    [
      { type: 'start', emoji: '🏠', label: 'My House\n(จุดเริ่มต้น)' },
      { type: 'hazard', emoji: '🌊', label: 'Flooded Soi\n(ซอยน้ำท่วม)' },
      { type: 'road', emoji: '🌳', label: 'Village Lane\n(ซอยหมู่บ้าน)' },
      { type: 'road', emoji: '🌳', label: 'Dry Path\n(ทางเดินแห้ง)' },
      { type: 'road', emoji: '🌳', label: 'Dry Path\n(ทางเดินแห้ง)' }
    ]
  ];

  function resetMapGame() {
    state.playerPos = { r: 4, c: 0 };
    state.visitedCells = new Set(['4,0']);
    state.mapSteps = 0;
    state.mapWon = false;
    renderMapGame('🧭 ภารกิจ: พาครอบครัวเดินทางจาก <strong>My House (🏠)</strong> หลีกเลี่ยงเขตน้ำท่วมและสายไฟขาด ไปยัง <strong>Safe Shelter (🏛️)</strong> มุมขวาบน!');
  }

  function movePlayer(dr, dc, cmdEn) {
    if (state.mapWon) return;
    const nr = state.playerPos.r + dr;
    const nc = state.playerPos.c + dc;
    if (nr < 0 || nr >= 5 || nc < 0 || nc >= 5) {
      playTone('bad');
      renderMapGame('⛔ ออกนอกขอบเขตแผนที่ไม่ได้! ลองเลือกทิศทางใหม่');
      return;
    }
    const cell = MAP_LAYOUT[nr][nc];
    if (cell.type === 'hazard') {
      playTone('bad');
      speakEnglish(`Stop! Danger! Avoid ${cell.label.split('\n')[0]}!`);
      renderMapGame(`🚨 <span style="color:#DC2626">อันตราย! ข้างหน้าคือ <strong>${cell.label.replace('\n', ' ')}</strong> — Avoid the danger zone! เลือกเส้นทางอื่น</span>`);
      return;
    }

    state.playerPos = { r: nr, c: nc };
    state.visitedCells.add(`${nr},${nc}`);
    state.mapSteps++;
    speakEnglish(cmdEn);

    if (cell.type === 'goal') {
      state.mapWon = true;
      playTone('win');
      speakEnglish('Congratulations! We arrived at the safe shelter!');
      renderMapGame(`🎉 <span style="color:#15803D">ภารกิจสำเร็จใน ${state.mapSteps} ก้าว! ครอบครัวเดินทางถึง <strong>Safe Shelter (ศูนย์พักพิงวัดบนที่สูง)</strong> อย่างปลอดภัยแล้ว!</span>`);
    } else {
      playTone('good');
      renderMapGame(`✅ <strong>${cmdEn}</strong> → ตอนนี้อยู่ที่ <strong>${cell.label.replace('\n', ' ')}</strong> (เดินแล้ว ${state.mapSteps} ก้าว)`);
    }
  }

  function renderMapGame(statusHtml) {
    if (statusHtml) {
      document.getElementById('mapStatusBox').innerHTML = statusHtml;
    }
    const grid = document.getElementById('townGrid');
    let html = '';
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const cell = MAP_LAYOUT[r][c];
        const isPlayer = state.playerPos.r === r && state.playerPos.c === c;
        const isVisited = state.visitedCells.has(`${r},${c}`);
        const cls = [
          'map-cell',
          cell.type,
          isVisited ? 'visited' : '',
          isPlayer ? 'player' : ''
        ].join(' ');
        html += `
          <div class="${cls}">
            <span class="m-emoji">${isPlayer ? '👨‍👩‍👧‍👦' : cell.emoji}</span>
            <span>${cell.label.replace('\n', '<br>')}</span>
          </div>
        `;
      }
    }
    grid.innerHTML = html;
  }

  function bindIdCardBuilder() {
    const fields = ['idName', 'idAge', 'idBlood', 'idAddress', 'idParentPhone', 'idAllergy'];
    function updatePreview() {
      const name = document.getElementById('idName').value || 'Mali Jaidee';
      const age = document.getElementById('idAge').value || '11';
      const blood = document.getElementById('idBlood').value || 'O';
      const addr = document.getElementById('idAddress').value || '45 Moo 3, near Wat Klong Ha Temple';
      const phone = document.getElementById('idParentPhone').value || '081-234-5678';
      const allergy = document.getElementById('idAllergy').value || 'None (ไม่มีประวัติแพ้ยา)';

      document.getElementById('prevName').textContent = name;
      document.getElementById('prevAge').textContent = `${age} years old`;
      document.getElementById('prevBlood').textContent = blood;
      document.getElementById('prevAddr').textContent = addr;
      document.getElementById('prevPhone').textContent = phone;
      document.getElementById('prevAllergy').textContent = allergy;
    }
    fields.forEach(id => {
      document.getElementById(id).addEventListener('input', updatePreview);
    });
    updatePreview();

    document.getElementById('speakIdCardBtn').addEventListener('click', () => {
      const name = document.getElementById('idName').value || 'Mali Jaidee';
      const age = document.getElementById('idAge').value || '11';
      const addr = document.getElementById('idAddress').value || '45 Moo 3, near the temple';
      const phone = document.getElementById('idParentPhone').value || '081-234-5678';
      speakEnglish(`Hello! My name is ${name}. I am ${age} years old. I live at ${addr}. My parent's phone number is ${phone}.`);
    });
  }

  // ==================== TAB 6: CLASSROOM QUIZ SHOW ====================
  function startQuiz() {
    const raw = state.quizFilter === 'all'
      ? [...DATA.quizBank]
      : DATA.quizBank.filter(q => q.u === Number(state.quizFilter));
    state.quizPool = raw.sort(() => Math.random() - 0.5);
    state.quizIndex = 0;
    state.quizTurn = 0;
    state.teamScores = [0, 0];
    state.quizAnswered = false;
    renderQuiz();
  }

  function renderQuiz() {
    const sb = document.getElementById('quizScoreboard');
    if (state.quizTeamMode) {
      sb.innerHTML = `
        <div class="team-box ${state.quizTurn === 0 ? 'active-turn' : ''}">
          <div style="font-weight:800;color:#0284C7">🐬 ทีมโลมาสีฟ้า (Team A)</div>
          <div class="team-score">${state.teamScores[0]} คะแนน</div>
        </div>
        <div class="team-box ${state.quizTurn === 1 ? 'active-turn' : ''}">
          <div style="font-weight:800;color:#EA580C">🐯 ทีมเสือสีส้ม (Team B)</div>
          <div class="team-score" style="color:#EA580C">${state.teamScores[1]} คะแนน</div>
        </div>
      `;
    } else {
      sb.innerHTML = `
        <div class="team-box active-turn">
          <div style="font-weight:800;color:#0F4C81">⭐ คะแนนสะสมรวม</div>
          <div class="team-score">${state.teamScores[0]} / ${state.quizPool.length * 10}</div>
        </div>
      `;
    }

    const stage = document.getElementById('quizStage');
    if (state.quizIndex >= state.quizPool.length) {
      playTone('win');
      const winnerMsg = state.quizTeamMode
        ? (state.teamScores[0] > state.teamScores[1]
            ? '🏆 ทีมโลมาสีฟ้า (Team A) ชนะการแข่งขัน!'
            : state.teamScores[1] > state.teamScores[0]
              ? '🏆 ทีมเสือสีส้ม (Team B) ชนะการแข่งขัน!'
              : '🤝 ทั้งสองทีมคะแนนเสมอกัน ยอดเยี่ยมทั้งคู่!')
        : `🎉 ทำคะแนนได้ ${state.teamScores[0]} จากเต็ม ${state.quizPool.length * 10} คะแนน!`;

      stage.innerHTML = `
        <div style="text-align:center;padding:1.5rem">
          <div style="font-size:3.5rem">🏆</div>
          <h2 style="font-size:1.8rem;color:#0F4C81;margin:0.5rem 0">${winnerMsg}</h2>
          <p style="font-size:1.1rem;color:#475569;margin-bottom:1.25rem">ผู้เรียนทุกคนพร้อมใช้ภาษาอังกฤษเพื่อเอาชีวิตรอดจากภัยพิบัติทางธรรมชาติได้อย่างมั่นใจ!</p>
          <button class="btn-speak" id="restartQuizBtn" style="max-width:280px;margin:0 auto">🔄 เริ่มเล่นรอบใหม่อีกครั้ง</button>
        </div>
      `;
      document.getElementById('restartQuizBtn').addEventListener('click', startQuiz);
      return;
    }

    const item = state.quizPool[state.quizIndex];
    const letters = ['A', 'B', 'C', 'D'];
    stage.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem">
        <span style="background:#E0F2FE;color:#0F4C81;font-weight:800;padding:0.25rem 0.75rem;border-radius:999px">
          ข้อที่ ${state.quizIndex + 1} / ${state.quizPool.length} • บทที่ ${item.u}
        </span>
        ${state.quizTeamMode ? `<span style="font-weight:800;color:#B45309">👉 ตาของ: ${state.quizTurn === 0 ? '🐬 ทีมโลมาสีฟ้า (Team A)' : '🐯 ทีมเสือสีส้ม (Team B)'}</span>` : ''}
      </div>
      <div class="quiz-question">${item.q}</div>
      <div class="quiz-choices">
        ${item.choices.map((ch, idx) => `
          <button class="choice-btn" data-cidx="${idx}">
            <span style="color:#0284C7;margin-right:0.4rem">${letters[idx]}.</span> ${ch}
          </button>
        `).join('')}
      </div>
      <div id="quizFeedbackArea" style="margin-top:1.1rem"></div>
    `;

    stage.querySelectorAll('.choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (state.quizAnswered) return;
        state.quizAnswered = true;
        const chosen = Number(btn.dataset.cidx);
        const isCorrect = chosen === item.ans;

        stage.querySelectorAll('.choice-btn').forEach((b, idx) => {
          b.disabled = true;
          if (idx === item.ans) b.classList.add('correct');
          else if (idx === chosen) b.classList.add('incorrect');
        });

        speakEnglish(item.choices[item.ans]);

        if (isCorrect) {
          playTone('good');
          state.teamScores[state.quizTeamMode ? state.quizTurn : 0] += 10;
        } else {
          playTone('bad');
        }

        document.getElementById('quizFeedbackArea').innerHTML = `
          <div style="padding:0.95rem 1.1rem;border-radius:12px;background:${isCorrect ? '#DCFCE7' : '#FEE2E2'};border:2px solid ${isCorrect ? '#16A34A' : '#DC2626'}">
            <div style="font-weight:900;font-size:1.1rem;color:${isCorrect ? '#14532D' : '#7F1D1D'}">
              ${isCorrect ? '✅ ถูกต้อง! รับ +10 คะแนน!' : '❌ ยังไม่ถูกนะ มาดูเฉลยกัน:'}
            </div>
            <div style="margin-top:0.25rem;color:#1E293B;font-weight:700">💡 ${item.exp}</div>
            <button class="btn-speak" id="nextQuizQuestionBtn" style="margin-top:0.75rem;max-width:240px">➡️ ข้อถัดไป (Next Question)</button>
          </div>
        `;

        document.getElementById('nextQuizQuestionBtn').addEventListener('click', () => {
          state.quizIndex++;
          if (state.quizTeamMode) state.quizTurn = state.quizTurn === 0 ? 1 : 0;
          state.quizAnswered = false;
          renderQuiz();
        });
      });
    });
  }

  // ==================== INITIALIZATION & GLOBAL EVENTS ====================
  function init() {
    applyUnitTheme();

    // Tab switching
    document.querySelectorAll('.nav-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        playTone('click');
        state.activeTab = tab.dataset.tab;
        state.dialogueAbort = true;
        document.querySelectorAll('.nav-tab').forEach(t => t.classList.toggle('active', t === tab));
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `panel-${state.activeTab}`));
      });
    });

    // Header Smartboard Controls
    const slowBtn = document.getElementById('toggleSlowBtn');
    slowBtn.addEventListener('click', () => {
      state.slowSpeech = !state.slowSpeech;
      slowBtn.classList.toggle('active', state.slowSpeech);
      slowBtn.textContent = state.slowSpeech ? '🐢 เสียงช้า 0.75x (เปิด)' : '🐇 เสียงปกติ 1.0x';
    });

    const sfxBtn = document.getElementById('toggleSfxBtn');
    sfxBtn.addEventListener('click', () => {
      state.sfxEnabled = !state.sfxEnabled;
      sfxBtn.classList.toggle('active', state.sfxEnabled);
      sfxBtn.textContent = state.sfxEnabled ? '🔔 เอฟเฟกต์เสียง: เปิด' : '🔕 เอฟเฟกต์เสียง: ปิด';
    });

    document.getElementById('fontUpBtn').addEventListener('click', () => {
      state.uiScale = Math.min(1.25, +(state.uiScale + 0.06).toFixed(2));
      document.documentElement.style.setProperty('--ui-scale', state.uiScale);
    });
    document.getElementById('fontDownBtn').addEventListener('click', () => {
      state.uiScale = Math.max(0.88, +(state.uiScale - 0.06).toFixed(2));
      document.documentElement.style.setProperty('--ui-scale', state.uiScale);
    });

    document.getElementById('fullscreenBtn').addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.();
      } else {
        document.exitFullscreen?.();
      }
    });

    // Search input
    document.getElementById('vocabSearchInput').addEventListener('input', e => {
      state.vocabQuery = e.target.value;
      renderVocabCards();
    });

    // Play All Unit Vocab Slideshow
    document.getElementById('playUnitVocabBtn').addEventListener('click', () => {
      const u = currentUnit();
      let idx = 0;
      function step() {
        if (idx >= u.vocab.length || state.activeTab !== 'vocab') return;
        const v = u.vocab[idx];
        openModal(
          v.img,
          `<span style="font-size:1.65rem">${v.icon} ${v.en}</span> <span style="color:#0284C7">(${v.pron})</span>`,
          `<div style="font-size:1.3rem;font-weight:800;margin-bottom:0.5rem">${v.th}</div>
           <div style="font-size:1.05rem;color:#334155">💬 ${v.exEn} — ${v.exTh}</div>`,
          v.en
        );
        speakEnglish(`${v.en}. ${v.exEn}`, () => {
          idx++;
          if (document.getElementById('spotlightModal').classList.contains('open')) {
            setTimeout(step, 650);
          }
        });
      }
      step();
    });

    // Dialogue controls
    document.getElementById('playDialogueBtn').addEventListener('click', playAllDialogue);
    document.getElementById('stopDialogueBtn').addEventListener('click', () => {
      state.dialogueAbort = true;
      window.speechSynthesis?.cancel();
      document.querySelectorAll('.chat-bubble').forEach(b => b.classList.remove('speaking'));
    });
    document.getElementById('muteNoneBtn').addEventListener('click', () => { state.muteRole = 'none'; renderDialogueTab(); });
    document.getElementById('muteRoleABtn').addEventListener('click', () => { state.muteRole = 'A'; renderDialogueTab(); });
    document.getElementById('muteRoleBBtn').addEventListener('click', () => { state.muteRole = 'B'; renderDialogueTab(); });

    // Go-Bag Reset
    document.getElementById('resetGoBagBtn').addEventListener('click', resetGoBagGame);

    // Map Controls
    document.getElementById('btnUp').addEventListener('click', () => movePlayer(-1, 0, 'Go straight ahead!'));
    document.getElementById('btnDown').addEventListener('click', () => movePlayer(1, 0, 'Go back carefully!'));
    document.getElementById('btnLeft').addEventListener('click', () => movePlayer(0, -1, 'Turn left!'));
    document.getElementById('btnRight').addEventListener('click', () => movePlayer(0, 1, 'Turn right!'));
    document.getElementById('resetMapBtn').addEventListener('click', resetMapGame);

    // Quiz Controls
    document.getElementById('quizUnitFilter').addEventListener('change', e => {
      state.quizFilter = e.target.value;
      startQuiz();
    });
    document.getElementById('quizModeToggle').addEventListener('click', e => {
      state.quizTeamMode = !state.quizTeamMode;
      e.currentTarget.textContent = state.quizTeamMode ? '👥 โหมดแข่ง 2 ทีม (Team A vs B)' : '👤 โหมดเล่นเดี่ยวทั้งห้อง';
      startQuiz();
    });

    // Modal close
    document.getElementById('closeModalBtn').addEventListener('click', () => {
      window.speechSynthesis?.cancel();
      closeModal();
    });
    document.getElementById('spotlightModal').addEventListener('click', e => {
      if (e.target.id === 'spotlightModal') {
        window.speechSynthesis?.cancel();
        closeModal();
      }
    });

    // Initial renders
    renderVocabTab();
    renderDialogueTab();
    renderSignsTab();
    resetGoBagGame();
    resetMapGame();
    bindIdCardBuilder();
    startQuiz();

    // Optional ?tab= deep-link for classroom bookmarks
    const urlTab = new URLSearchParams(window.location.search).get('tab');
    if (urlTab) {
      const targetTab = document.querySelector(`.nav-tab[data-tab="${urlTab}"]`);
      if (targetTab) targetTab.click();
    }

    // PWA Service Worker & Install Button
    let deferredInstallPrompt = null;
    if ('serviceWorker' in navigator && /^https?:/i.test(window.location.protocol)) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    window.addEventListener('beforeinstallprompt', e => {
      e.preventDefault();
      deferredInstallPrompt = e;
    });

    const installBtn = document.getElementById('installPwaBtn');
    if (installBtn) {
      if (window.matchMedia('(display-mode: standalone)').matches) {
        installBtn.textContent = '✅ พร้อมใช้งานออฟไลน์';
      }
      installBtn.addEventListener('click', async () => {
        if (deferredInstallPrompt) {
          deferredInstallPrompt.prompt();
          await deferredInstallPrompt.userChoice.catch(() => {});
          deferredInstallPrompt = null;
          return;
        }
        openModal(
          'assets/cover_hero.jpg',
          '📲 วิธีเก็บเป็นแอปไว้เปิดสอนตอนไม่มีอินเทอร์เน็ต (ใช้พื้นที่เพียง ~3.7 MB)',
          `<div style="font-size:1.02rem;color:#1E293B;line-height:1.7">
            <p style="margin-bottom:0.6rem">✅ <strong>ขณะนี้เบราว์เซอร์ได้จำคำศัพท์ รูปภาพ และเกมทั้ง 4 บทไว้ในเครื่องเรียบร้อยแล้ว!</strong> หากต้องการวางไอคอนไว้บนหน้าจอ:</p>
            <ul style="padding-left:1.3rem">
              <li><strong>มือถือ Android / คอมพิวเตอร์ (Chrome, Edge):</strong> กดเมนูจุดสามจุดมุมขวาบน <code>⋮</code> แล้วเลือก <strong>"ติดตั้งแอป (Install app)"</strong> หรือ <strong>"เพิ่มลงในหน้าจอหลัก"</strong></li>
              <li><strong>iPhone / iPad (Safari):</strong> กดปุ่มแชร์ <code>⬆️</code> ด้านล่างหรือมุมขวาบน แล้วเลือก <strong>"เพิ่มไปยังหน้าจอโฮม (Add to Home Screen)"</strong></li>
            </ul>
          </div>`,
          null
        );
      });
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
