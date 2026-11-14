(function () {
  const DATA = window.BOOK_DATA;

  const state = {
    activeTab: 'vocab',
    unitId: 1,
    vocabCategory: 'ทั้งหมด',
    vocabQuery: '',
    slowSpeech: false,
    sfxEnabled: true,
    fontModeIdx: 0,
    uiScale: 1,
    stars: Number(localStorage.getItem('en120002_stars') || 0),
    learnedWords: new Set(JSON.parse(localStorage.getItem('en120002_learned') || '[]')),

    // Listen & Tap Sound Game
    soundGameOpen: false,
    soundTarget: null,
    soundOptions: [],
    soundSolved: false,

    // Role-play state
    muteRole: 'none',
    dialogueAbort: false,

    // Sign Detective & Phone Simulator
    signDetectiveActive: false,
    signQuestIdx: 0,
    dialedDigits: '1669',

    // Go-Bag game state
    bagPackedIds: new Set(),
    bagWrongIds: new Set(),
    bagShuffled: [],
    bagTimer: null,
    bagTimeLeft: 60,

    // Map Navigator state (3 missions)
    missionIdx: 0,
    playerPos: { r: 4, c: 0 },
    visitedCells: new Set(['4,0']),
    collectedStars: new Set(),
    mapSteps: 0,
    mapWon: false,
    selectedAvatar: '👧',

    // Quiz Show state
    quizFilter: 'all',
    quizTeamMode: true,
    quizTurn: 0,
    teamScores: [0, 0],
    teamStreaks: [0, 0],
    lifeline50Used: [false, false],
    quizPool: [],
    quizIndex: 0,
    quizAnswered: false,
    eliminatedChoices: new Set(),
    hintShown: false
  };

  // ==================== CONFETTI FIREWORKS ENGINE ====================
  const confettiParticles = [];
  let confettiAnimId = null;

  function launchConfetti(count = 85) {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#FACC15', '#38BDF8', '#FB7185', '#4ADE80', '#A78BFA', '#FB923C'];
    for (let i = 0; i < count; i++) {
      confettiParticles.push({
        x: canvas.width * (0.2 + Math.random() * 0.6),
        y: canvas.height * 0.35,
        vx: (Math.random() - 0.5) * 16,
        vy: -Math.random() * 14 - 5,
        size: 7 + Math.random() * 7,
        color: colors[i % colors.length],
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 12,
        life: 95 + Math.random() * 35
      });
    }
    if (!confettiAnimId) animateConfetti();
  }

  function animateConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = confettiParticles.length - 1; i >= 0; i--) {
      const p = confettiParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.36;
      p.rot += p.vrot;
      p.life--;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
      if (p.life <= 0 || p.y > canvas.height + 40) {
        confettiParticles.splice(i, 1);
      }
    }
    if (confettiParticles.length > 0) {
      confettiAnimId = requestAnimationFrame(animateConfetti);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      confettiAnimId = null;
    }
  }

  // ==================== STAR REWARDS & HERO RANKS ====================
  let toastTimer = null;
  function getHeroRank(stars) {
    if (stars >= 150) return '👑 กัปตันพิชิตภัยพิบัติสูงสุด';
    if (stars >= 90) return '🦸 ฮีโร่กู้ชีพมือโปร';
    if (stars >= 40) return '🧭 ผู้นำทางปลอดภัย';
    return '🌱 นักสำรวจน้อย';
  }

  function updateStarUI() {
    document.getElementById('starCountText').textContent = state.stars;
    document.getElementById('heroRankText').textContent = getHeroRank(state.stars);
  }

  function awardStars(amount, label) {
    state.stars += amount;
    try { localStorage.setItem('en120002_stars', String(state.stars)); } catch (_) {}
    updateStarUI();
    const toast = document.getElementById('starToast');
    if (toast) {
      toast.textContent = `⭐ +${amount} ดาว! ${label || 'เก่งมากเลย!'}`;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
    }
  }

  // ==================== AUDIO & SPEECH ENGINE ====================
  let audioCtx = null;
  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function playTone(type, extraFreq) {
    if (!state.sfxEnabled) return;
    try {
      const ctx = ensureAudio();
      if (!ctx) return;
      const now = ctx.currentTime;

      if (type === 'good') {
        [523.25, 659.25, 783.99].forEach((f, idx) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.type = 'triangle';
          o.connect(g); g.connect(ctx.destination);
          o.frequency.setValueAtTime(f, now + idx * 0.08);
          g.gain.setValueAtTime(0.18, now + idx * 0.08);
          g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.24);
          o.start(now + idx * 0.08);
          o.stop(now + idx * 0.08 + 0.24);
        });
      } else if (type === 'bad') {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sawtooth';
        o.connect(g); g.connect(ctx.destination);
        o.frequency.setValueAtTime(230, now);
        o.frequency.linearRampToValueAtTime(140, now + 0.28);
        g.gain.setValueAtTime(0.15, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        o.start(now); o.stop(now + 0.3);
      } else if (type === 'win') {
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, idx) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.type = 'triangle';
          o.connect(g); g.connect(ctx.destination);
          o.frequency.setValueAtTime(f, now + idx * 0.09);
          g.gain.setValueAtTime(0.2, now + idx * 0.09);
          g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.32);
          o.start(now + idx * 0.09);
          o.stop(now + idx * 0.09 + 0.32);
        });
      } else if (type === 'dtmf') {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.connect(g); g.connect(ctx.destination);
        o.frequency.setValueAtTime(extraFreq || 770, now);
        g.gain.setValueAtTime(0.14, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
        o.start(now); o.stop(now + 0.11);
      } else if (type === 'ring') {
        [0, 0.32].forEach(offset => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.type = 'sine';
          o.connect(g); g.connect(ctx.destination);
          o.frequency.setValueAtTime(440, now + offset);
          g.gain.setValueAtTime(0.16, now + offset);
          g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.22);
          o.start(now + offset); o.stop(now + offset + 0.22);
        });
      } else {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.connect(g); g.connect(ctx.destination);
        o.frequency.setValueAtTime(720, now);
        g.gain.setValueAtTime(0.08, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
        o.start(now); o.stop(now + 0.07);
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
    utter.rate = state.slowSpeech ? 0.75 : 0.95;
    utter.pitch = 1.05;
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
    document.documentElement.style.setProperty('--unit-dark', u.color);
    document.documentElement.style.setProperty('--unit-accent', u.accent);
    document.documentElement.style.setProperty('--unit-soft', u.bgSoft);
  }

  function openModal(imgSrc, titleHtml, bodyHtml, speakText) {
    const backdrop = document.getElementById('spotlightModal');
    const box = document.getElementById('modalBox');
    const imgEl = document.getElementById('modalImg');
    if (imgSrc) {
      imgEl.src = imgSrc;
      imgEl.style.display = 'block';
      box?.classList.remove('compact-modal');
    } else {
      imgEl.style.display = 'none';
      box?.classList.add('compact-modal');
    }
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

  // ==================== TAB 1: SPEAKING VOCABULARY + LISTEN & TAP GAME ====================
  function startNewSoundRound() {
    const u = currentUnit();
    const pool = [...u.vocab].sort(() => Math.random() - 0.5);
    state.soundOptions = pool.slice(0, Math.min(4, pool.length));
    state.soundTarget = state.soundOptions[Math.floor(Math.random() * state.soundOptions.length)];
    state.soundSolved = false;
    renderSoundGame();
    speakEnglish(state.soundTarget.en);
  }

  function renderSoundGame() {
    const box = document.getElementById('soundGameBox');
    box.classList.toggle('open', state.soundGameOpen);
    if (!state.soundGameOpen || !state.soundTarget) return;

    document.getElementById('soundGamePrompt').innerHTML = state.soundSolved
      ? `🎉 เยี่ยมมาก! คำที่ได้ยินคือ <span style="color:#15803D">"${state.soundTarget.en}" (${state.soundTarget.th})</span>`
      : `👂 ตั้งใจฟังเสียงภาษาอังกฤษ แล้วแตะเลือกการ์ดคำศัพท์ที่ตรงกับเสียงเลย!`;

    const grid = document.getElementById('soundOptionsGrid');
    grid.innerHTML = state.soundOptions.map((opt, idx) => `
      <div class="sound-opt-card" data-soidx="${idx}">
        <div style="font-size:2.6rem;margin-bottom:0.25rem">${opt.icon}</div>
        <div style="font-size:1.18rem;font-weight:700;color:#0F172A">${opt.en}</div>
        <div style="font-size:0.9rem;color:#475569;margin-top:0.15rem">${opt.th}</div>
      </div>
    `).join('');

    grid.querySelectorAll('.sound-opt-card').forEach((card, idx) => {
      card.addEventListener('click', () => {
        if (state.soundSolved) return;
        const chosen = state.soundOptions[idx];
        if (chosen.en === state.soundTarget.en) {
          state.soundSolved = true;
          card.classList.add('right');
          playTone('good');
          speakEnglish(`Awesome! ${chosen.en}!`);
          awardStars(5, `ทายเสียง "${chosen.en}" ถูกต้อง!`);
          launchConfetti(45);
          document.getElementById('soundGamePrompt').innerHTML =
            `🎉 ถูกต้องเลย! <span style="color:#15803D">"${chosen.en}" แปลว่า ${chosen.th}</span>`;
        } else {
          card.classList.add('wrong');
          playTone('bad');
          speakEnglish(state.soundTarget.en);
        }
      });
    });
  }

  function renderVocabTab() {
    renderUnitSelectors('vocabUnitSelector', () => {
      if (state.soundGameOpen) startNewSoundRound();
      renderVocabTab();
      renderDialogueTab();
    });
    const u = currentUnit();

    document.getElementById('sceneTitle').textContent = `✨ ${u.code}: ${u.titleTh} (${u.titleEn})`;
    const gal = document.getElementById('sceneGallery');
    gal.innerHTML = u.gallery.map((g, idx) => `
      <div class="gallery-card" data-gidx="${idx}">
        <img src="${g.img}" alt="${g.cap}">
        <p>${g.cap}</p>
      </div>
    `).join('');
    gal.querySelectorAll('.gallery-card').forEach(card => {
      card.addEventListener('click', () => {
        playTone('click');
        const g = u.gallery[Number(card.dataset.gidx)];
        openModal(
          g.img,
          `<span style="color:${u.color}">${g.cap}</span>`,
          `<p style="font-size:1.05rem;color:#334155">ชวนนักเรียนสังเกตเหตุการณ์ในภาพประกอบ แล้วช่วยกันบอกคำศัพท์ภาษาอังกฤษที่เห็นในภาพนี้!</p>`,
          u.titleEn
        );
      });
    });

    const cats = ['ทั้งหมด', ...new Set(u.vocab.map(v => v.cat))];
    const chipsEl = document.getElementById('vocabCatChips');
    chipsEl.innerHTML = cats.map(c => `
      <button class="chip-btn ${state.vocabCategory === c ? 'active' : ''}" data-cat="${c}">${c}</button>
    `).join('');
    chipsEl.querySelectorAll('.chip-btn').forEach(b => {
      b.addEventListener('click', () => {
        playTone('click');
        state.vocabCategory = b.dataset.cat;
        renderVocabTab();
      });
    });

    renderVocabCards();
  }

  function markWordLearned(enWord) {
    if (!state.learnedWords.has(enWord)) {
      state.learnedWords.add(enWord);
      try { localStorage.setItem('en120002_learned', JSON.stringify([...state.learnedWords])); } catch (_) {}
      awardStars(2, `ฝึกออกเสียง "${enWord}" สำเร็จ!`);
      renderVocabCards();
    }
  }

  function renderVocabCards() {
    const u = currentUnit();
    const q = state.vocabQuery.trim().toLowerCase();
    const list = u.vocab.filter(v => {
      const matchCat = state.vocabCategory === 'ทั้งหมด' || v.cat === state.vocabCategory;
      const matchQ = !q || v.en.toLowerCase().includes(q) || v.th.toLowerCase().includes(q) || v.pron.toLowerCase().includes(q);
      return matchCat && matchQ;
    });

    document.getElementById('vocabCountLabel').textContent = `🌟 คำศัพท์ ${list.length} คำ`;
    const grid = document.getElementById('vocabGrid');
    if (!list.length) {
      grid.innerHTML = `<div class="panel-card" style="grid-column:1/-1;text-align:center;padding:2rem;">🔍 ไม่พบคำศัพท์ที่ค้นหา ลองพิมพ์คำอื่นดูนะ!</div>`;
      return;
    }

    grid.innerHTML = list.map((v, idx) => {
      const isLearned = state.learnedWords.has(v.en);
      return `
        <div class="vocab-card ${isLearned ? 'learned' : ''}" data-vidx="${idx}">
          ${isLearned ? '<span class="learned-stamp">⭐ ฝึกแล้ว!</span>' : ''}
          <div>
            <div class="vocab-top">
              <div class="vocab-icon-bubble">${v.icon}</div>
              <div>
                <span class="vocab-cat">${v.cat}</span>
                <div class="vocab-word">${v.en}</div>
              </div>
            </div>
            <div class="vocab-pron" style="margin-top:0.4rem">🔊 คำอ่าน: ${v.pron}</div>
            <div class="vocab-th" style="margin-top:0.45rem">${v.th}</div>
          </div>
          <div class="vocab-example">
            <strong>💬 ${v.exEn}</strong>
            <span>${v.exTh}</span>
          </div>
          <div class="card-actions">
            <button class="btn-candy act-word" style="flex:1;padding:0.5rem 0.6rem">🔊 คำศัพท์</button>
            <button class="btn-candy secondary act-ex" style="flex:1;padding:0.5rem 0.6rem">🗣️ ประโยค</button>
            <button class="btn-candy amber act-zoom" style="padding:0.5rem 0.75rem" title="ขยายใหญ่กลางห้อง">🔍</button>
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.vocab-card').forEach((card, idx) => {
      const item = list[idx];
      card.querySelector('.act-word').addEventListener('click', e => {
        e.stopPropagation();
        speakEnglish(item.en);
        markWordLearned(item.en);
      });
      card.querySelector('.act-ex').addEventListener('click', e => {
        e.stopPropagation();
        speakEnglish(item.exEn);
        markWordLearned(item.en);
      });
      card.querySelector('.act-zoom').addEventListener('click', e => {
        e.stopPropagation();
        openModal(
          item.img,
          `<span style="font-size:1.75rem">${item.icon} ${item.en}</span> <span style="color:#0284C7;font-size:1.05rem">(${item.pron})</span>`,
          `<div style="font-size:1.35rem;font-weight:700;color:#0F172A;margin-bottom:0.6rem">💡 ความหมาย: ${item.th}</div>
           <div style="background:#FFFBEB;border:2px dashed #FCD34D;padding:0.95rem;border-radius:16px;font-size:1.12rem">
             <strong>💬 ประโยคตัวอย่าง:</strong> ${item.exEn}<br>
             <span style="color:#475569">${item.exTh}</span>
           </div>`,
          `${item.en}. ${item.exEn}`
        );
        speakEnglish(item.en);
        markWordLearned(item.en);
      });
    });
  }

  // ==================== TAB 2: SENTENCES & DIALOGUE THEATRE ====================
  const SPEAKER_AVATARS = {
    Teacher: '👩‍🏫',
    Nam: '👧',
    Ton: '👦',
    Operator: '👩‍🚒',
    Keng: '👦',
    'Aid Worker': '🦺',
    Mali: '👧',
    Father: '👨',
    Mother: '👩',
    Grandma: '👵'
  };

  function renderDialogueTab() {
    renderUnitSelectors('dialogueUnitSelector', () => {
      renderDialogueTab();
      renderVocabTab();
    });
    const u = currentUnit();

    document.getElementById('sentPanelTitle').textContent = `📌 โครงสร้างประโยคฮีโร่ประจำ${u.code}`;
    const sList = document.getElementById('sentenceList');
    sList.innerHTML = u.sentences.map((s, idx) => `
      <div class="sentence-item" data-sidx="${idx}">
        <span class="sent-pattern">${s.pattern}</span>
        <div class="sent-en">${s.en}</div>
        <div class="sent-pron">🔊 คำอ่าน: ${s.pron}</div>
        <div class="sent-th">${s.th}</div>
        <div style="margin-top:0.55rem">
          <button class="btn-candy" style="padding:0.42rem 0.95rem">🔊 ฟังเสียงและพูดตาม</button>
        </div>
      </div>
    `).join('');
    sList.querySelectorAll('.sentence-item').forEach((el, idx) => {
      el.querySelector('button').addEventListener('click', () => {
        speakEnglish(u.sentences[idx].en);
        awardStars(2, 'ฝึกพูดประโยคเอาชีวิตรอด!');
      });
    });

    const d = u.dialogue;
    document.getElementById('dialogueTitle').textContent = `🎭 ${d.title}`;
    document.getElementById('dialogueImg').src = d.img;
    document.getElementById('muteRoleABtn').textContent = `🎤 นักเรียนพากย์ ${d.roleA.split(' ')[0]}`;
    document.getElementById('muteRoleBBtn').textContent = `🎤 นักเรียนพากย์ ${d.roleB.split(' ')[0]}`;
    document.getElementById('muteNoneBtn').classList.toggle('active', state.muteRole === 'none');
    document.getElementById('muteRoleABtn').classList.toggle('active', state.muteRole === 'A');
    document.getElementById('muteRoleBBtn').classList.toggle('active', state.muteRole === 'B');

    const stream = document.getElementById('dialogueStream');
    stream.innerHTML = d.lines.map((line, i) => {
      const isMuted = state.muteRole === line.role;
      const av = SPEAKER_AVATARS[line.speaker] || '🗣️';
      return `
        <div class="chat-bubble role-${line.role} ${isMuted ? 'muted-role' : ''}" id="chatLine_${i}" data-lidx="${i}">
          <div class="chat-speaker">
            <span><span style="font-size:1.3rem">${av}</span> ${line.speaker}</span>
            <span style="color:#0284C7">🔊 แตะฟังเสียง</span>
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
      setTimeout(() => {
        if (el) el.classList.remove('speaking');
        cb();
      }, 2700);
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

  // ==================== TAB 3: SAFETY SIGNS + DETECTIVE + PHONE SIMULATOR ====================
  const SIGN_QUESTS = [
    { q: '🕵️ ภารกิจที่ 1: เกิดไฟดับในอาคาร ต้องเดินออกไปข้างนอกให้ปลอดภัย ควรมองหาป้ายใด?', ansCode: 'EXIT' },
    { q: '🕵️ ภารกิจที่ 2: เพื่อนหกล้มหัวเข่าถลอก ต้องไปทำแผลที่ป้ายสัญลักษณ์ใด?', ansCode: 'FIRST AID' },
    { q: '🕵️ ภารกิจที่ 3: อพยพออกจากตึกเรียนแล้ว ต้องไปยืนเข้าแถวรวมตัวเช็กชื่อที่ป้ายใด?', ansCode: 'MEETING POINT' },
    { q: '🕵️ ภารกิจที่ 4: มีเสาไฟฟ้ารั่วข้างถนนน้ำท่วม! ป้ายใดเตือนว่าห้ามเข้าไปแตะเด็ดขาด?', ansCode: 'HIGH VOLTAGE' },
    { q: '🕵️ ภารกิจที่ 5: น้ำท่วมหมู่บ้าน ต้องพาครอบครัวไปพักที่อาคารปลอดภัยตามป้ายใด?', ansCode: 'SHELTER' }
  ];

  function renderSignQuestBanner() {
    const banner = document.getElementById('signDetectiveBanner');
    banner.style.display = state.signDetectiveActive ? 'block' : 'none';
    if (!state.signDetectiveActive) return;
    const sq = SIGN_QUESTS[state.signQuestIdx % SIGN_QUESTS.length];
    document.getElementById('signDetectiveQuestion').textContent = sq.q;
  }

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
            <div style="font-size:0.75rem;font-weight:700;color:${s.color};margin-bottom:0.2rem">${s.shape}</div>
            <h4 style="font-size:1.08rem;color:#0F172A">${s.th}</h4>
            <p style="margin-top:0.25rem">${s.action}</p>
          </div>
          <button class="btn-candy" style="--unit-color:${s.color};--unit-dark:${s.color};width:100%;margin-top:0.45rem">🔊 ฟังเสียงคำเตือน</button>
        </div>
      </div>
    `).join('');

    sGrid.querySelectorAll('.sign-card').forEach((card, idx) => {
      card.addEventListener('click', () => {
        const s = DATA.signs[idx];
        if (state.signDetectiveActive) {
          const sq = SIGN_QUESTS[state.signQuestIdx % SIGN_QUESTS.length];
          if (s.code === sq.ansCode) {
            playTone('win');
            launchConfetti(50);
            awardStars(5, `นักสืบหาป้าย ${s.code} เจอแล้ว!`);
            document.getElementById('signDetectiveQuestion').innerHTML =
              `🎉 ถูกต้อง! ป้าย <strong>${s.code} (${s.th})</strong> — กดปุ่ม "โจทย์ถัดไป" เพื่อสืบข้อต่อไปเลย!`;
          } else {
            playTone('bad');
          }
        } else {
          playTone('click');
        }
        speakEnglish(s.enSay);
      });
    });

    const hGrid = document.getElementById('hotlineGrid');
    hGrid.innerHTML = DATA.hotlines.map((h, idx) => `
      <div class="hotline-card" style="border-top:7px solid ${h.color}">
        <div class="hotline-num" style="color:${h.color}">📞 ${h.num}</div>
        <div style="font-weight:700;color:#0F172A">${h.en}</div>
        <div style="font-size:0.86rem;color:#475569">${h.th}</div>
        <div class="hotline-phrase">"${h.phrase}"</div>
        <button class="btn-candy" style="--unit-color:${h.color};--unit-dark:${h.color};width:100%" data-hidx="${idx}">📲 กดโทรจำลองเบอร์ ${h.num}</button>
      </div>
    `).join('');

    hGrid.querySelectorAll('button[data-hidx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const h = DATA.hotlines[Number(btn.dataset.hidx)];
        state.dialedDigits = h.num;
        document.getElementById('phoneDigitsDisplay').textContent = state.dialedDigits;
        triggerEmergencyCall();
      });
    });
  }

  function triggerEmergencyCall() {
    const num = state.dialedDigits.trim();
    const matched = DATA.hotlines.find(h => h.num === num);
    const resBox = document.getElementById('phoneCallResultBox');
    const statusLbl = document.getElementById('phoneStatusLabel');

    if (!matched) {
      playTone('bad');
      statusLbl.textContent = '⚠️ เบอร์ไม่ถูกต้อง!';
      resBox.innerHTML = `<span style="color:#DC2626;font-weight:700">❌ ไม่พบสายด่วนหมายเลข "${num || '-'}"!</span> ลองกด <strong>191</strong>, <strong>1669</strong>, <strong>199</strong> หรือ <strong>1784</strong> ดูนะ!`;
      return;
    }

    playTone('ring');
    statusLbl.textContent = `📞 กำลังโทรออก ${matched.num}...`;
    resBox.innerHTML = `
      <div style="font-size:1.15rem;font-weight:700;color:${matched.color}">
        👩‍🚒 เจ้าหน้าที่รับสาย ${matched.num} (${matched.en}) แล้ว!
      </div>
      <div style="margin-top:0.35rem;color:#1E293B">
        <strong>Operator:</strong> "Emergency Center ${matched.num}. What happened?"<br>
        <strong>🗣️ ให้นักเรียนพูดตอบดัง ๆ ว่า:</strong> <span style="color:#C2410C;font-size:1.12rem">"${matched.phrase}"</span>
      </div>
    `;
    setTimeout(() => {
      awardStars(5, `ฝึกโทรแจ้งสายด่วน ${matched.num} สำเร็จ!`);
      launchConfetti(40);
      speakEnglish(`Emergency ${matched.num.split('').join(' ')}. ${matched.phrase}`);
    }, 550);
  }

  // ==================== TAB 4: PACK THE GO-BAG GAME + 60s RACE ====================
  function stopBagTimer() {
    if (state.bagTimer) {
      clearInterval(state.bagTimer);
      state.bagTimer = null;
    }
    document.getElementById('bagTimerBadge').style.display = 'none';
  }

  function startBagRace() {
    resetGoBagGame();
    state.bagTimeLeft = 60;
    const badge = document.getElementById('bagTimerBadge');
    const secEl = document.getElementById('bagTimerSec');
    badge.style.display = 'inline-block';
    secEl.textContent = state.bagTimeLeft;
    playTone('good');
    renderGoBagGame('⏱️ เริ่มจับเวลา 60 วินาทีแล้ว! รีบแตะของจำเป็นให้ครบ 9 ชิ้นก่อนพายุมาถึง!');

    state.bagTimer = setInterval(() => {
      state.bagTimeLeft--;
      secEl.textContent = state.bagTimeLeft;
      if (state.bagTimeLeft <= 0) {
        stopBagTimer();
        playTone('bad');
        renderGoBagGame('⏰ หมดเวลา 60 วินาทีแล้ว! กดปุ่ม "แข่งจับเวลา 60 วิ!" เพื่อท้าประลองรอบใหม่ได้เลย!');
      }
    }, 1000);
  }

  function resetGoBagGame() {
    stopBagTimer();
    state.bagPackedIds.clear();
    state.bagWrongIds.clear();
    state.bagShuffled = [...DATA.gobagItems].sort(() => Math.random() - 0.5);
    renderGoBagGame('👆 แตะเลือกสิ่งของที่จำเป็นสำหรับการยังชีพ 72 ชั่วโมง ใส่เป้ให้ครบทั้ง 9 ชิ้นเลย!');
  }

  function renderGoBagGame(feedbackHtml) {
    const essentials = DATA.gobagItems.filter(i => i.essential);
    const totalEssential = essentials.length;
    const packedCount = state.bagPackedIds.size;
    const pct = Math.round((packedCount / totalEssential) * 100);

    document.getElementById('bagCountText').textContent = `🎒 จัดใส่เป้แล้ว ${packedCount} / ${totalEssential} ชิ้น`;
    document.getElementById('bagProgressBar').style.width = `${pct}%`;
    if (feedbackHtml) {
      document.getElementById('bagFeedback').innerHTML = feedbackHtml;
    }

    // Visual 9 slots
    const packedItems = essentials.filter(e => state.bagPackedIds.has(e.id));
    let slotsHtml = '';
    for (let s = 0; s < totalEssential; s++) {
      const p = packedItems[s];
      slotsHtml += `<div class="slot-dot ${p ? 'filled' : ''}">${p ? p.icon : '❔'}</div>`;
    }
    document.getElementById('packedSlots').innerHTML = slotsHtml;

    const shelf = document.getElementById('gobagShelf');
    shelf.innerHTML = state.bagShuffled.map(item => {
      const isPacked = state.bagPackedIds.has(item.id);
      const isWrong = state.bagWrongIds.has(item.id);
      return `
        <div class="gobag-item ${isPacked ? 'packed' : ''} ${isWrong ? 'wrong' : ''}" data-gid="${item.id}">
          <span class="g-icon">${item.icon}</span>
          <div class="g-en">${item.en}</div>
          <div class="g-th">${item.th}</div>
          <div style="margin-top:0.4rem;font-size:0.8rem;font-weight:700;color:${isPacked ? '#15803D' : isWrong ? '#B91C1C' : '#0284C7'}">
            ${isPacked ? '✅ อยู่ในเป้แล้ว!' : isWrong ? '❌ ห้ามใส่เป้นะ!' : '👆 แตะใส่เป้'}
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
          const wasAlready = state.bagPackedIds.has(item.id);
          state.bagPackedIds.add(item.id);
          const doneAll = state.bagPackedIds.size === totalEssential;
          if (doneAll && !wasAlready) {
            stopBagTimer();
            playTone('win');
            launchConfetti(110);
            awardStars(15, 'จัดกระเป๋าฉุกเฉินครบทั้ง 9 ชิ้น!');
          } else {
            playTone('good');
            if (!wasAlready) awardStars(2, `หยิบ ${item.en} ใส่เป้!`);
          }
          const msg = doneAll
            ? `🎉 <span style="color:#15803D">เก่งสุดยอด! จัดเป้ยังชีพ 72 ชม. ครบทั้ง 9 ชิ้นแล้ว! We are ready to evacuate!</span>`
            : `✅ <span style="color:#15803D">ถูกต้อง! <strong>${item.en}</strong> (${item.th})</span> — ${item.reason}`;
          renderGoBagGame(msg);
        } else {
          state.bagWrongIds.add(item.id);
          playTone('bad');
          renderGoBagGame(`⚠️ <span style="color:#DC2626">อุ๊ปส์! <strong>${item.en}</strong> (${item.th})</span> — ${item.reason}`);
        }
      });
    });
  }

  // ==================== TAB 5: 3-MISSION EVACUATION NAVIGATOR & AVATAR ID CARD ====================
  const MAP_MISSIONS = [
    {
      title: '🌊 ด่านที่ 1: พาครอบครัวหนีน้ำท่วมขึ้นวัดบนที่สูง',
      grid: [
        [
          { type: 'hazard', emoji: '🌊', label: 'Deep River\n(น้ำเชี่ยว)' },
          { type: 'hazard', emoji: '🌊', label: 'Flood Zone\n(เขตน้ำท่วม)' },
          { type: 'road', emoji: '⛰️', label: 'Hill Road\n(ทางขึ้นเนิน)', bonus: true },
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
          { type: 'road', emoji: '🏫', label: 'School\n(โรงเรียน)', bonus: true },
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
      ]
    },
    {
      title: '🏚️ ด่านที่ 2: อพยพจากห้องเรียนหลังแผ่นดินไหวไปสนามจุดรวมพล',
      grid: [
        [
          { type: 'hazard', emoji: '🧱', label: 'Falling Wall\n(กำแพงร้าว)' },
          { type: 'road', emoji: '🟢', label: 'EXIT Door\n(ประตูฉุกเฉิน)' },
          { type: 'road', emoji: '🌿', label: 'Open Lawn\n(ลานโล่ง)', bonus: true },
          { type: 'road', emoji: '🏥', label: 'First Aid\n(จุดทำแผล)' },
          { type: 'goal', emoji: '📍', label: 'Meeting Point\n(จุดรวมพล)' }
        ],
        [
          { type: 'road', emoji: '🪜', label: 'Safe Stairs\n(บันไดหนีไฟ)', bonus: true },
          { type: 'road', emoji: '🚶', label: 'Walk Slowly\n(เดินชิดขวา)' },
          { type: 'hazard', emoji: '🪟', label: 'Broken Glass\n(กระจกแตก!)' },
          { type: 'hazard', emoji: '⚡', label: 'Sparking Box\n(ตู้ไฟช็อต!)' },
          { type: 'road', emoji: '🌳', label: 'School Yard\n(สนามหญ้า)' }
        ],
        [
          { type: 'road', emoji: '走廊', label: 'Hallway\n(ระเบียงทางเดิน)' },
          { type: 'hazard', emoji: '🛗', label: 'Elevator\n(ห้ามใช้ลิฟต์!)' },
          { type: 'road', emoji: '🪧', label: 'Green Sign\n(ตามป้ายเขียว)' },
          { type: 'road', emoji: '🚶', label: 'Clear Way\n(ทางเดินโล่ง)' },
          { type: 'hazard', emoji: '🧱', label: 'Cracked Pillar\n(เสาร้าว!)' }
        ],
        [
          { type: 'road', emoji: '🚪', label: 'Class Door\n(ประตูห้อง)' },
          { type: 'hazard', emoji: '📚', label: 'Fallen Shelf\n(ตู้หนังสือล้ม)' },
          { type: 'road', emoji: '👟', label: 'Corridor\n(โถงชั้นล่าง)' },
          { type: 'hazard', emoji: '🪟', label: 'Glass Window\n(หน้าต่างกระจก)' },
          { type: 'road', emoji: '🌿', label: 'Side Walk\n(ทางข้างตึก)' }
        ],
        [
          { type: 'start', emoji: '🪑', label: 'Classroom\n(ใต้โต๊ะเรียน)' },
          { type: 'road', emoji: '👟', label: 'Walk Out\n(เดินเรียงเดี่ยว)' },
          { type: 'road', emoji: '🟢', label: 'Follow Teacher\n(ตามคุณครู)' },
          { type: 'hazard', emoji: '🛗', label: 'Lift Lobby\n(หน้าลิฟต์)' },
          { type: 'road', emoji: '🌳', label: 'Garden\n(สวนหย่อม)' }
        ]
      ]
    },
    {
      title: '⛈️ ด่านที่ 3: คืนพายุใหญ่ไฟดับ ใช้ไฟฉายส่องทางไปศูนย์พักพิง',
      grid: [
        [
          { type: 'hazard', emoji: '⛰️', label: 'Landslide!\n(ดินโคลนถล่ม)' },
          { type: 'hazard', emoji: '🌊', label: 'Flash Flood\n(น้ำป่าหลาก)' },
          { type: 'hazard', emoji: '⚡', label: 'Power Pole\n(เสาไฟล้ม)' },
          { type: 'road', emoji: '🔦', label: 'Lighted Hill\n(เนินสว่าง)', bonus: true },
          { type: 'goal', emoji: '🏛️', label: 'Safe Shelter\n(ศูนย์พักพิง)' }
        ],
        [
          { type: 'road', emoji: '🛣️', label: 'High Road\n(ถนนที่ดอน)' },
          { type: 'road', emoji: '📣', label: 'Rescue Post\n(จุดกู้ภัย)', bonus: true },
          { type: 'road', emoji: '🟢', label: 'Safe Bridge\n(สะพานปูน)' },
          { type: 'road', emoji: '🪧', label: 'Shelter Sign\n(ป้ายบอกทาง)' },
          { type: 'hazard', emoji: '🌊', label: 'Deep Mud\n(หล่มโคลน)' }
        ],
        [
          { type: 'road', emoji: '🔦', label: 'Dry Street\n(ถนนแห้ง)' },
          { type: 'hazard', emoji: '🌳', label: 'Fallen Tree\n(ต้นไม้ใหญ่ล้ม)' },
          { type: 'hazard', emoji: '🌊', label: 'Swollen Creek\n(ลำห้วยน้ำเชี่ยว)' },
          { type: 'road', emoji: '🏫', label: 'Village Hall\n(ศาลาหมู่บ้าน)' },
          { type: 'road', emoji: '🛣️', label: 'Upward Slope\n(ทางลาดขึ้น)' }
        ],
        [
          { type: 'hazard', emoji: '⚡', label: 'Live Wire!\n(สายไฟขาด)' },
          { type: 'road', emoji: '🧥', label: 'Main Lane\n(ซอยหลัก)' },
          { type: 'road', emoji: '🏪', label: 'Bright Shop\n(หน้าร้านค้า)' },
          { type: 'road', emoji: '🛣️', label: 'East Road\n(ถนนตะวันออก)' },
          { type: 'hazard', emoji: '🌊', label: 'Overflow\n(น้ำล้นตลิ่ง)' }
        ],
        [
          { type: 'start', emoji: '🏠', label: 'Dark House\n(บ้านไฟดับ)' },
          { type: 'road', emoji: '🔦', label: 'Use Flashlight\n(เปิดไฟฉายเดิน)' },
          { type: 'hazard', emoji: '🌊', label: 'Ditch\n(คูน้ำลึก)' },
          { type: 'road', emoji: '🌳', label: 'Safe Alley\n(ซอยปลอดภัย)' },
          { type: 'road', emoji: '🌳', label: 'Safe Alley\n(ซอยปลอดภัย)' }
        ]
      ]
    }
  ];

  // Fix tiny Chinese char typo if any -> replace '走廊' with '🏫'
  MAP_MISSIONS[1].grid[2][0].emoji = '🏫';

  function resetMapGame() {
    state.playerPos = { r: 4, c: 0 };
    state.visitedCells = new Set(['4,0']);
    state.collectedStars = new Set();
    state.mapSteps = 0;
    state.mapWon = false;
    const m = MAP_MISSIONS[state.missionIdx];
    renderMapGame(`🧭 <strong>${m.title}</strong> — กดปุ่มทิศทางพาครอบครัวไปให้ถึงจุดหมายสีเขียวเลย!`);
  }

  function movePlayer(dr, dc, cmdEn) {
    if (state.mapWon) return;
    const m = MAP_MISSIONS[state.missionIdx];
    const nr = state.playerPos.r + dr;
    const nc = state.playerPos.c + dc;
    if (nr < 0 || nr >= 5 || nc < 0 || nc >= 5) {
      playTone('bad');
      renderMapGame('⛔ สุดขอบแผนที่แล้ว! เลือกเลี้ยวไปทิศทางอื่นนะ');
      return;
    }
    const cell = m.grid[nr][nc];
    if (cell.type === 'hazard') {
      playTone('bad');
      speakEnglish(`Stop! Danger! Avoid ${cell.label.split('\n')[0]}!`);
      renderMapGame(`🚨 <span style="color:#DC2626">อันตราย! ข้างหน้าคือ <strong>${cell.label.replace('\n', ' ')}</strong> — Avoid the danger zone!</span>`);
      return;
    }

    state.playerPos = { r: nr, c: nc };
    const key = `${nr},${nc}`;
    state.visitedCells.add(key);
    state.mapSteps++;
    speakEnglish(cmdEn);

    if (cell.bonus && !state.collectedStars.has(key)) {
      state.collectedStars.add(key);
      awardStars(5, 'เก็บดาวโบนัสระหว่างอพยพได้!');
    }

    if (cell.type === 'goal') {
      state.mapWon = true;
      playTone('win');
      launchConfetti(95);
      awardStars(12, `ผ่าน${m.title.split(':')[0]}สำเร็จ!`);
      speakEnglish('Hooray! We arrived safely!');
      renderMapGame(`🎉 <span style="color:#15803D">ชนะภารกิจใน ${state.mapSteps} ก้าว! เดินทางถึง <strong>${cell.label.replace('\n', ' ')}</strong> ปลอดภัยแล้ว! ลองเล่นด่านถัดไปด้านบนได้เลย!</span>`);
    } else {
      playTone('good');
      renderMapGame(`✅ <strong>${cmdEn}</strong> → ตอนนี้อยู่ที่ <strong>${cell.label.replace('\n', ' ')}</strong> (ก้าวที่ ${state.mapSteps})`);
    }
  }

  function renderMapGame(statusHtml) {
    if (statusHtml) {
      document.getElementById('mapStatusBox').innerHTML = statusHtml;
    }
    const m = MAP_MISSIONS[state.missionIdx];
    const grid = document.getElementById('townGrid');
    let html = '';
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const cell = m.grid[r][c];
        const key = `${r},${c}`;
        const isPlayer = state.playerPos.r === r && state.playerPos.c === c;
        const isVisited = state.visitedCells.has(key);
        const showBonus = cell.bonus && !state.collectedStars.has(key);
        const cls = [
          'map-cell',
          cell.type,
          isVisited ? 'visited' : '',
          isPlayer ? 'player' : ''
        ].join(' ');
        html += `
          <div class="${cls}">
            ${showBonus ? '<span class="bonus-star-badge">⭐</span>' : ''}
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
      document.getElementById('prevAvatar').textContent = state.selectedAvatar;
      document.getElementById('prevName').textContent = document.getElementById('idName').value || 'Mali Jaidee';
      document.getElementById('prevAge').textContent = `${document.getElementById('idAge').value || '11'} years old`;
      document.getElementById('prevBlood').textContent = document.getElementById('idBlood').value || 'O';
      document.getElementById('prevAddr').textContent = document.getElementById('idAddress').value || '45 Moo 3, near Wat Klong Ha Temple';
      document.getElementById('prevPhone').textContent = document.getElementById('idParentPhone').value || '081-234-5678';
      document.getElementById('prevAllergy').textContent = document.getElementById('idAllergy').value || 'None (ไม่มีประวัติแพ้ยา)';
    }
    fields.forEach(id => document.getElementById(id).addEventListener('input', updatePreview));

    document.querySelectorAll('#avatarPicker .avatar-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        playTone('click');
        state.selectedAvatar = btn.dataset.av;
        document.querySelectorAll('#avatarPicker .avatar-opt').forEach(b => b.classList.toggle('active', b === btn));
        updatePreview();
      });
    });
    updatePreview();

    document.getElementById('speakIdCardBtn').addEventListener('click', () => {
      const name = document.getElementById('idName').value || 'Mali Jaidee';
      const age = document.getElementById('idAge').value || '11';
      const addr = document.getElementById('idAddress').value || '45 Moo 3, near the temple';
      const phone = document.getElementById('idParentPhone').value || '081-234-5678';
      awardStars(3, 'ฝึกพูดแนะนำตนเองจากบัตรฉุกเฉิน!');
      speakEnglish(`Hello! My name is ${name}. I am ${age} years old. I live at ${addr}. My parent's phone number is ${phone}.`);
    });
  }

  // ==================== TAB 6: KAHOOT-STYLE QUIZ SHOW ARENA ====================
  function startQuiz() {
    const raw = state.quizFilter === 'all'
      ? [...DATA.quizBank]
      : DATA.quizBank.filter(q => q.u === Number(state.quizFilter));
    state.quizPool = raw.sort(() => Math.random() - 0.5);
    state.quizIndex = 0;
    state.quizTurn = 0;
    state.teamScores = [0, 0];
    state.teamStreaks = [0, 0];
    state.lifeline50Used = [false, false];
    state.quizAnswered = false;
    state.eliminatedChoices.clear();
    state.hintShown = false;
    renderQuiz();
  }

  function renderQuiz() {
    const sb = document.getElementById('quizScoreboard');
    if (state.quizTeamMode) {
      sb.innerHTML = `
        <div class="team-box ${state.quizTurn === 0 ? 'active-turn' : ''}">
          <div style="font-weight:700;color:#0284C7">🐬 ทีมโลมาสีฟ้า (Team A) ${state.teamStreaks[0] >= 2 ? `🔥x${state.teamStreaks[0]}` : ''}</div>
          <div class="team-score">${state.teamScores[0]} แต้ม</div>
        </div>
        <div class="team-box ${state.quizTurn === 1 ? 'active-turn' : ''}">
          <div style="font-weight:700;color:#EA580C">🐯 ทีมเสือสีส้ม (Team B) ${state.teamStreaks[1] >= 2 ? `🔥x${state.teamStreaks[1]}` : ''}</div>
          <div class="team-score" style="color:#EA580C">${state.teamScores[1]} แต้ม</div>
        </div>
      `;
    } else {
      sb.innerHTML = `
        <div class="team-box active-turn">
          <div style="font-weight:700;color:#DB2777">⭐ คะแนนสะสมรวม ${state.teamStreaks[0] >= 2 ? `🔥 คอมโบ x${state.teamStreaks[0]}` : ''}</div>
          <div class="team-score" style="color:#DB2777">${state.teamScores[0]} แต้ม</div>
        </div>
      `;
    }

    const stage = document.getElementById('quizStage');
    if (state.quizIndex >= state.quizPool.length) {
      playTone('win');
      launchConfetti(130);
      const winnerMsg = state.quizTeamMode
        ? (state.teamScores[0] > state.teamScores[1]
            ? '🏆 ทีมโลมาสีฟ้า (Team A) คว้าถ้วยแชมป์พิชิตภัยพิบัติ!'
            : state.teamScores[1] > state.teamScores[0]
              ? '🏆 ทีมเสือสีส้ม (Team B) คว้าถ้วยแชมป์พิชิตภัยพิบัติ!'
              : '🤝 คะแนนเสมอกันสุดมันส์! เก่งยอดเยี่ยมทั้งสองทีม!')
        : `🎉 ยอดเยี่ยมมาก! ทำคะแนนรวมได้ถึง ${state.teamScores[0]} แต้ม!`;

      stage.innerHTML = `
        <div style="text-align:center;padding:1.8rem">
          <div style="font-size:4.2rem">🏆🎉</div>
          <h2 style="font-size:1.85rem;color:#BE185D;margin:0.5rem 0">${winnerMsg}</h2>
          <p style="font-size:1.1rem;color:#475569;margin-bottom:1.4rem">ทุกคนพร้อมใช้ภาษาอังกฤษเอาชีวิตรอดจากภัยพิบัติทางธรรมชาติได้อย่างมั่นใจแล้ว!</p>
          <button class="btn-candy pink" id="restartQuizBtn" style="font-size:1.1rem;padding:0.8rem 1.8rem">🔄 เปิดศึกแข่งขันรอบใหม่!</button>
        </div>
      `;
      document.getElementById('restartQuizBtn').addEventListener('click', startQuiz);
      return;
    }

    const item = state.quizPool[state.quizIndex];
    const shapes = ['🔺 A', '🔷 B', '🟡 C', '🟩 D'];
    const curTeam = state.quizTeamMode ? state.quizTurn : 0;
    const used50 = state.lifeline50Used[curTeam];

    stage.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.6rem">
        <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap">
          <span style="background:#FCE7F3;color:#BE185D;font-weight:700;padding:0.28rem 0.85rem;border-radius:999px">
            ✨ ข้อที่ ${state.quizIndex + 1} / ${state.quizPool.length} • บทที่ ${item.u}
          </span>
          ${state.quizTeamMode ? `<span style="font-weight:700;color:#B45309;background:#FEF3C7;padding:0.25rem 0.8rem;border-radius:999px">👉 ตาของ: ${state.quizTurn === 0 ? '🐬 ทีมโลมาสีฟ้า' : '🐯 ทีมเสือสีส้ม'}</span>` : ''}
        </div>

        <div class="lifeline-bar">
          <button id="lifeline50Btn" class="btn-candy amber" style="padding:0.38rem 0.85rem;font-size:0.85rem" ${used50 || state.quizAnswered ? 'disabled' : ''}>
            ✂️ ตัวช่วย 50:50 ${used50 ? '(ใช้แล้ว)' : ''}
          </button>
          <button id="lifelineHintBtn" class="btn-candy secondary" style="padding:0.38rem 0.85rem;font-size:0.85rem" ${state.quizAnswered ? 'disabled' : ''}>
            💡 คำใบ้คุณครู
          </button>
        </div>
      </div>

      ${state.hintShown ? `<div style="margin-top:0.7rem;padding:0.6rem 0.95rem;background:#FEF9C3;border:2px solid #FACC15;border-radius:14px;font-weight:600;color:#854D0E">💡 คำใบ้: ${item.exp.slice(0, Math.max(24, Math.floor(item.exp.length * 0.65)))}...</div>` : ''}

      <div class="quiz-question">${item.q}</div>

      <div class="quiz-choices">
        ${item.choices.map((ch, idx) => `
          <button class="choice-btn ${state.eliminatedChoices.has(idx) ? 'eliminated' : ''}" data-cidx="${idx}">
            <span class="choice-shape">${shapes[idx]}</span>
            <span>${ch}</span>
          </button>
        `).join('')}
      </div>
      <div id="quizFeedbackArea" style="margin-top:1.15rem"></div>
    `;

    const btn50 = document.getElementById('lifeline50Btn');
    if (btn50) {
      btn50.addEventListener('click', () => {
        if (used50 || state.quizAnswered) return;
        playTone('good');
        state.lifeline50Used[curTeam] = true;
        const wrongs = [0, 1, 2, 3].filter(i => i !== item.ans).sort(() => Math.random() - 0.5);
        state.eliminatedChoices.add(wrongs[0]);
        state.eliminatedChoices.add(wrongs[1]);
        renderQuiz();
      });
    }

    const btnHint = document.getElementById('lifelineHintBtn');
    if (btnHint) {
      btnHint.addEventListener('click', () => {
        playTone('click');
        state.hintShown = true;
        renderQuiz();
      });
    }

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
          else b.classList.add('dimmed');
        });

        // Speak English words if the answer choice contains English
        if (/[a-zA-Z]/.test(item.choices[item.ans])) {
          speakEnglish(item.choices[item.ans]);
        }

        let earned = 10;
        if (isCorrect) {
          state.teamStreaks[curTeam]++;
          if (state.teamStreaks[curTeam] >= 2) earned = 15;
          state.teamScores[curTeam] += earned;
          playTone('good');
          launchConfetti(55);
          awardStars(4, 'ตอบควิซถูกต้อง!');
        } else {
          state.teamStreaks[curTeam] = 0;
          playTone('bad');
        }

        // Update scoreboard header immediately
        renderQuizScoreboardOnly();

        document.getElementById('quizFeedbackArea').innerHTML = `
          <div style="padding:1rem 1.2rem;border-radius:18px;background:${isCorrect ? '#DCFCE7' : '#FEE2E2'};border:3px solid ${isCorrect ? '#22C55E' : '#EF4444'}">
            <div style="font-weight:700;font-size:1.15rem;color:${isCorrect ? '#14532D' : '#991B1B'}">
              ${isCorrect ? `🎉 ถูกต้องสุดยอด! รับ +${earned} แต้ม ${state.teamStreaks[curTeam] >= 2 ? '🔥 (โบนัสตอบถูกต่อเนื่อง!)' : ''}` : '💪 เกือบถูกแล้ว! มาดูเฉลยจำไปใช้กันนะ:'}
            </div>
            <div style="margin-top:0.3rem;color:#1E293B;font-weight:600">💡 ${item.exp}</div>
            <button class="btn-candy green" id="nextQuizQuestionBtn" style="margin-top:0.8rem">➡️ ลุยข้อถัดไปเลย! (Next)</button>
          </div>
        `;

        document.getElementById('nextQuizQuestionBtn').addEventListener('click', () => {
          state.quizIndex++;
          if (state.quizTeamMode) state.quizTurn = state.quizTurn === 0 ? 1 : 0;
          state.quizAnswered = false;
          state.eliminatedChoices.clear();
          state.hintShown = false;
          renderQuiz();
        });
      });
    });
  }

  function renderQuizScoreboardOnly() {
    const sb = document.getElementById('quizScoreboard');
    if (state.quizTeamMode) {
      sb.innerHTML = `
        <div class="team-box ${state.quizTurn === 0 ? 'active-turn' : ''}">
          <div style="font-weight:700;color:#0284C7">🐬 ทีมโลมาสีฟ้า (Team A) ${state.teamStreaks[0] >= 2 ? `🔥x${state.teamStreaks[0]}` : ''}</div>
          <div class="team-score">${state.teamScores[0]} แต้ม</div>
        </div>
        <div class="team-box ${state.quizTurn === 1 ? 'active-turn' : ''}">
          <div style="font-weight:700;color:#EA580C">🐯 ทีมเสือสีส้ม (Team B) ${state.teamStreaks[1] >= 2 ? `🔥x${state.teamStreaks[1]}` : ''}</div>
          <div class="team-score" style="color:#EA580C">${state.teamScores[1]} แต้ม</div>
        </div>
      `;
    } else {
      sb.innerHTML = `
        <div class="team-box active-turn">
          <div style="font-weight:700;color:#DB2777">⭐ คะแนนสะสมรวม ${state.teamStreaks[0] >= 2 ? `🔥 คอมโบ x${state.teamStreaks[0]}` : ''}</div>
          <div class="team-score" style="color:#DB2777">${state.teamScores[0]} แต้ม</div>
        </div>
      `;
    }
  }

  // ==================== INITIALIZATION & GLOBAL EVENTS ====================
  function init() {
    const FONT_MODES = [
      { key: 'mali', label: '🌸 มะลิ' },
      { key: 'itim', label: '🎈 ไอติม' },
      { key: 'kodchasan', label: '🧸 กชสาร' }
    ];
    const savedFont = localStorage.getItem('en120002_font');
    const savedFontIdx = FONT_MODES.findIndex(f => f.key === savedFont);
    if (savedFontIdx >= 0) state.fontModeIdx = savedFontIdx;

    function applyFontMode() {
      const mode = FONT_MODES[state.fontModeIdx] || FONT_MODES[0];
      document.body.dataset.font = mode.key;
      const btn = document.getElementById('toggleFontBtn');
      if (btn) {
        btn.classList.add('active');
        btn.textContent = mode.label;
      }
      localStorage.setItem('en120002_font', mode.key);
    }

    applyFontMode();
    applyUnitTheme();
    updateStarUI();

    document.getElementById('heroLogoImg')?.addEventListener('click', () => {
      playTone('click');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Hero Badges Modal (compact & fits comfortably inside screen)
    function openBadgesModal() {
      const s = state.stars;
      const badges = [
        { need: 0, icon: '🌱', name: 'นักสำรวจน้อย', desc: 'เริ่มต้นเรียนรู้ (0⭐)' },
        { need: 40, icon: '🧭', name: 'ผู้นำทางปลอดภัย', desc: 'สะสมครบ 40 ดาว' },
        { need: 90, icon: '🦸', name: 'ฮีโร่กู้ชีพมือโปร', desc: 'สะสมครบ 90 ดาว' },
        { need: 150, icon: '👑', name: 'กัปตันพิชิตภัยพิบัติ', desc: 'สะสมครบ 150 ดาว!' }
      ];
      const nextBadge = badges.find(b => s < b.need);
      const progressText = nextBadge
        ? `อีก <strong>${nextBadge.need - s} ⭐</strong> จะปลดล็อก "${nextBadge.icon} ${nextBadge.name}"`
        : '🎉 ปลดล็อกครบทุกเหรียญตราสูงสุดแล้ว!';

      const earnWays = [
        ['🔊 +2⭐', 'กดฟังคำศัพท์/ประโยคใหม่'],
        ['🎒 +2⭐', 'หยิบของจำเป็นใส่เป้ / ครบ 9 ชิ้น +15⭐'],
        ['🪪 +3⭐', 'พูดแนะนำตัวจากบัตรฉุกเฉิน'],
        ['🏆 +4⭐', 'ตอบเกมคำถาม (Game Show) ถูก'],
        ['🎧 +5⭐', 'ทายเสียง / สืบป้าย / โทร 1669 / พากย์ละคร'],
        ['🗺️ +12⭐', 'พาครอบครัวหนีภัยถึงที่หมาย (+5⭐ ดาวโบนัส)']
      ];

      openModal(
        null,
        `🏆 สมุดสะสมเหรียญตราฮีโร่ • <span style="color:#D97706">${s} ⭐</span>`,
        `<div style="font-size:0.86rem;color:#0369A1;background:#E0F2FE;padding:0.4rem 0.7rem;border-radius:12px;margin-bottom:0.55rem">
          ${progressText}
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.45rem;margin-bottom:0.55rem">
          ${badges.map(b => {
            const unlocked = s >= b.need;
            return `<div style="padding:0.48rem 0.6rem;border-radius:14px;border:2px solid ${unlocked ? '#22C55E' : '#CBD5E1'};background:${unlocked ? '#DCFCE7' : '#F8FAFC'};opacity:${unlocked ? 1 : 0.72}">
              <div style="font-weight:700;color:#0F172A;font-size:0.88rem">${b.icon} ${b.name} ${unlocked ? '✅' : '🔒'}</div>
              <div style="font-size:0.75rem;color:#475569">${b.desc}</div>
            </div>`;
          }).join('')}
        </div>
        <div style="background:#FFFBEB;border:2px dashed #F59E0B;border-radius:14px;padding:0.55rem 0.7rem">
          <div style="font-weight:700;font-size:0.86rem;color:#B45309;margin-bottom:0.35rem">🎯 วิธีเก็บดาวสะสมแต้มในห้องเรียน:</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.25rem 0.55rem;font-size:0.76rem;color:#334155">
            ${earnWays.map(([pts, act]) => `<div><strong style="color:#D97706">${pts}</strong> ${act}</div>`).join('')}
          </div>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.4rem;margin-top:0.55rem;font-size:0.8rem;color:#475569">
          <span>💡 ฝึกคำศัพท์แล้ว <strong>${state.learnedWords.size}</strong> คำ (จำให้อัตโนมัติ)</span>
          <button id="resetStarsBtn" style="border:1.5px solid #FCA5A5;background:#FEF2F2;color:#B91C1C;border-radius:10px;padding:0.2rem 0.55rem;font-size:0.76rem;font-weight:700;cursor:pointer">🔄 เริ่มนับ 0 ⭐ ใหม่</button>
        </div>`,
        null
      );

      document.getElementById('resetStarsBtn')?.addEventListener('click', () => {
        if (!window.confirm('ต้องการเริ่มนับดาวสะสม 0 ⭐ และคำศัพท์ใหม่สำหรับห้องเรียนถัดไปใช่หรือไม่?')) return;
        state.stars = 0;
        state.learnedWords.clear();
        try {
          localStorage.setItem('en120002_stars', '0');
          localStorage.setItem('en120002_learned', '[]');
        } catch (_) {}
        updateStarUI();
        renderVocabCards();
        playTone('click');
        openBadgesModal();
      });
    }

    document.getElementById('openBadgesBtn').addEventListener('click', () => {
      playTone('good');
      openBadgesModal();
    });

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

    // Font switcher (3-way cute Thai + English fonts)
    const fontBtn = document.getElementById('toggleFontBtn');
    fontBtn.addEventListener('click', () => {
      playTone('click');
      state.fontModeIdx = (state.fontModeIdx + 1) % FONT_MODES.length;
      applyFontMode();
    });

    const slowBtn = document.getElementById('toggleSlowBtn');
    slowBtn.addEventListener('click', () => {
      state.slowSpeech = !state.slowSpeech;
      slowBtn.classList.toggle('active', state.slowSpeech);
      slowBtn.textContent = state.slowSpeech ? '🐢 0.75x' : '🐇 1.0x';
    });

    const sfxBtn = document.getElementById('toggleSfxBtn');
    sfxBtn.addEventListener('click', () => {
      state.sfxEnabled = !state.sfxEnabled;
      sfxBtn.classList.toggle('active', state.sfxEnabled);
      sfxBtn.textContent = state.sfxEnabled ? '🔔 เสียงเกม' : '🔕 ปิดเสียง';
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
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    });

    // Vocab controls & Sound Game
    document.getElementById('vocabSearchInput').addEventListener('input', e => {
      state.vocabQuery = e.target.value;
      renderVocabCards();
    });

    document.getElementById('toggleSoundGameBtn').addEventListener('click', () => {
      state.soundGameOpen = true;
      startNewSoundRound();
    });
    document.getElementById('closeSoundGameBtn').addEventListener('click', () => {
      state.soundGameOpen = false;
      renderSoundGame();
    });
    document.getElementById('replaySoundPromptBtn').addEventListener('click', () => {
      if (state.soundTarget) speakEnglish(state.soundTarget.en);
    });
    document.getElementById('nextSoundRoundBtn').addEventListener('click', startNewSoundRound);

    document.getElementById('luckyWordBtn').addEventListener('click', () => {
      const u = currentUnit();
      const v = u.vocab[Math.floor(Math.random() * u.vocab.length)];
      playTone('good');
      launchConfetti(35);
      openModal(
        v.img,
        `🎲 คำศัพท์ท้าทายประจำรอบ: <span style="color:#DB2777">${v.icon} ${v.en}</span>`,
        `<div style="font-size:1.15rem;color:#0284C7;font-weight:700;margin-bottom:0.4rem">🔊 คำอ่าน: ${v.pron}</div>
         <div style="font-size:1.35rem;font-weight:700;color:#0F172A;margin-bottom:0.6rem">แปลว่า: ${v.th}</div>
         <div style="background:#FFFBEB;border:2px dashed #F59E0B;padding:0.9rem;border-radius:16px">
           <strong>🗣️ ลองพูดพร้อมกันทั้งห้อง:</strong> "${v.exEn}"<br>
           <span style="color:#475569">${v.exTh}</span>
         </div>`,
        `${v.en}. ${v.exEn}`
      );
      speakEnglish(v.en);
    });

    document.getElementById('playUnitVocabBtn').addEventListener('click', () => {
      const u = currentUnit();
      let idx = 0;
      function step() {
        if (idx >= u.vocab.length || state.activeTab !== 'vocab') return;
        const v = u.vocab[idx];
        openModal(
          v.img,
          `<span style="font-size:1.65rem">${v.icon} ${v.en}</span> <span style="color:#0284C7">(${v.pron})</span>`,
          `<div style="font-size:1.3rem;font-weight:700;margin-bottom:0.5rem">${v.th}</div>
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
    document.getElementById('applauseBtn').addEventListener('click', () => {
      playTone('win');
      launchConfetti(90);
      awardStars(5, 'นักแสดงพากย์บทสนทนายอดเยี่ยม!');
      speakEnglish('Great job everyone! You are amazing!');
    });

    // Signs Detective & Toy Phone Keypad
    document.getElementById('startSignDetectiveBtn').addEventListener('click', () => {
      state.signDetectiveActive = !state.signDetectiveActive;
      playTone('good');
      renderSignQuestBanner();
    });
    document.getElementById('nextSignQuestBtn').addEventListener('click', () => {
      state.signQuestIdx++;
      playTone('click');
      renderSignQuestBanner();
    });

    document.querySelectorAll('#phoneKeypad .key-btn[data-key]').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.key;
        playTone('dtmf', 650 + Number(k) * 45);
        if (state.dialedDigits.length < 6) {
          state.dialedDigits += k;
          document.getElementById('phoneDigitsDisplay').textContent = state.dialedDigits;
        }
      });
    });
    document.getElementById('phoneClearBtn').addEventListener('click', () => {
      playTone('click');
      state.dialedDigits = '';
      document.getElementById('phoneDigitsDisplay').textContent = '';
      document.getElementById('phoneStatusLabel').textContent = '📲 กดหมายเลขฉุกเฉิน';
    });
    document.getElementById('phoneCallBtn').addEventListener('click', triggerEmergencyCall);

    // Go-Bag controls
    document.getElementById('resetGoBagBtn').addEventListener('click', resetGoBagGame);
    document.getElementById('startBagRaceBtn').addEventListener('click', startBagRace);

    // Map Mission Selector, D-Pad & Keyboard Arrows
    document.querySelectorAll('#mapMissionTabs .chip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        playTone('click');
        state.missionIdx = Number(btn.dataset.midx);
        document.querySelectorAll('#mapMissionTabs .chip-btn').forEach(b => b.classList.toggle('active', b === btn));
        resetMapGame();
      });
    });
    document.getElementById('btnUp').addEventListener('click', () => movePlayer(-1, 0, 'Go straight ahead!'));
    document.getElementById('btnDown').addEventListener('click', () => movePlayer(1, 0, 'Go back carefully!'));
    document.getElementById('btnLeft').addEventListener('click', () => movePlayer(0, -1, 'Turn left!'));
    document.getElementById('btnRight').addEventListener('click', () => movePlayer(0, 1, 'Turn right!'));
    document.getElementById('resetMapBtn').addEventListener('click', resetMapGame);

    window.addEventListener('keydown', e => {
      if (state.activeTab !== 'map') return;
      if (document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
      if (e.key === 'ArrowUp') { e.preventDefault(); movePlayer(-1, 0, 'Go straight ahead!'); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); movePlayer(1, 0, 'Go back carefully!'); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); movePlayer(0, -1, 'Turn left!'); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); movePlayer(0, 1, 'Turn right!'); }
    });

    // Quiz controls
    document.getElementById('quizUnitFilter').addEventListener('change', e => {
      state.quizFilter = e.target.value;
      startQuiz();
    });
    document.getElementById('quizModeToggle').addEventListener('click', e => {
      state.quizTeamMode = !state.quizTeamMode;
      e.currentTarget.textContent = state.quizTeamMode ? '👥 โหมดแข่ง 2 ทีม (Team A vs B)' : '👤 โหมดเล่นเดี่ยวสะสมแต้ม';
      startQuiz();
    });

    // Modal close (buttons, backdrop click & Escape key)
    function handleCloseModal() {
      window.speechSynthesis?.cancel();
      closeModal();
    }
    document.getElementById('closeModalBtn').addEventListener('click', handleCloseModal);
    document.getElementById('modalTopCloseBtn')?.addEventListener('click', handleCloseModal);
    document.getElementById('spotlightModal').addEventListener('click', e => {
      if (e.target.id === 'spotlightModal') handleCloseModal();
    });
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape' && document.getElementById('spotlightModal').classList.contains('open')) {
        handleCloseModal();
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

    // Deep-link ?tab= and ?modal=
    const urlParams = new URLSearchParams(window.location.search);
    const urlTab = urlParams.get('tab');
    if (urlTab) {
      const targetTab = document.querySelector(`.nav-tab[data-tab="${urlTab}"]`);
      if (targetTab) targetTab.click();
    }
    if (urlParams.get('modal') === 'badges') {
      openBadgesModal();
    }

    // PWA Service Worker & Install Button
    let deferredInstallPrompt = null;
    if ('serviceWorker' in navigator && /^https?:/i.test(window.location.protocol)) {
      navigator.serviceWorker.register('./sw.js').then(reg => reg.update()).catch(() => {});
    }
    window.addEventListener('beforeinstallprompt', e => {
      e.preventDefault();
      deferredInstallPrompt = e;
    });
    const installBtn = document.getElementById('installPwaBtn');
    if (installBtn) {
      if (window.matchMedia('(display-mode: standalone)').matches) {
        installBtn.textContent = '✅ ออฟไลน์';
      }
      installBtn.addEventListener('click', async () => {
        if (deferredInstallPrompt) {
          deferredInstallPrompt.prompt();
          await deferredInstallPrompt.userChoice.catch(() => {});
          deferredInstallPrompt = null;
          return;
        }
        openModal(
          null,
          '📲 วิธีติดตั้งเป็นแอปไว้เปิดสอนตอนไม่มีอินเทอร์เน็ต (~3.7 MB)',
          `<div style="font-size:1.02rem;color:#1E293B;line-height:1.7">
            <p style="margin-bottom:0.6rem">✅ <strong>ขณะนี้เบราว์เซอร์ได้จำคำศัพท์ รูปภาพ และเกมทั้ง 4 บทไว้ในเครื่องเรียบร้อยแล้ว!</strong></p>
            <ul style="padding-left:1.3rem">
              <li><strong>Chrome / Edge บนคอมและ Android:</strong> กดปุ่ม <strong>"ติดตั้ง"</strong> บนแถบที่อยู่ด้านบน หรือกดเมนู <code>⋮</code> เลือก <strong>"ติดตั้งแอป"</strong></li>
              <li><strong>iPhone / iPad (Safari):</strong> กดปุ่มแชร์ <code>⬆️</code> แล้วเลือก <strong>"เพิ่มไปยังหน้าจอโฮม (Add to Home Screen)"</strong></li>
            </ul>
          </div>`,
          null
        );
      });
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
