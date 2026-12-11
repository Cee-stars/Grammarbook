(function () {
  "use strict";

  var KEY = "grammarbook.patterns.v1";
  var BUILD = "v23";

  var DATA = load();

  var cardsEl   = document.getElementById("cards");
  var editorEl  = document.getElementById("editor");
  var slotsEl   = document.getElementById("slots");
  var previewEl = document.getElementById("preview");
  var statusEl  = document.getElementById("status");
  var fPattern  = document.getElementById("fPattern");
  var fMeaning  = document.getElementById("fMeaning");
  var delBtn    = document.getElementById("del");
  var titleEl   = document.getElementById("editorTitle");
  var moveset   = document.getElementById("moveset");
  var menuEl    = document.getElementById("menu");
  var countNote = document.getElementById("countNote");

  var editingId = null;  // null = 新規
  var draft = null;      // 編集中のマス構成
  var delArmed = false;
  var resetArmed = false;
  var mergeArmed = false;

  /* ---------- data ---------- */
  function seed() {
    return JSON.parse(JSON.stringify(window.SEED_PATTERNS || []));
  }
  function valid(list) {
    return Array.isArray(list) && list.every(function (it) {
      return it && typeof it.pattern === "string" && Array.isArray(it.slots) &&
        it.slots.every(function (s) {
          return s && (s.k === "f" ? typeof s.t === "string" : Array.isArray(s.o));
        });
    });
  }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (valid(parsed)) return parsed;
      }
    } catch (e) {}
    return seed();
  }
  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(DATA));
      say("保存しました");
    } catch (e) {
      say("保存できませんでした（端末の空き容量を確認してください）");
    }
    updateCount();
  }
  function say(msg) {
    statusEl.textContent = msg;
    if (msg) setTimeout(function () {
      if (statusEl.textContent === msg) statusEl.textContent = "";
    }, 4000);
  }
  function updateCount() {
    countNote.textContent = DATA.length + " 項目 ・ ビルド " + BUILD;
  }

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function patternHTML(p) {
    return esc(p).replace(/【([^】]*)】/g, function (_, inner) {
      var en = /^[ -~]+$/.test(inner);
      return '<span class="slot' + (en ? " en" : "") + '">' + inner + "</span>";
    });
  }
  function opts(s) {
    return (s.o || []).filter(function (x) { return String(x || "").trim() !== ""; });
  }
  function rowCount(item) {
    var n = 1;
    item.slots.forEach(function (s) { if (s.k === "v") n = Math.max(n, opts(s).length); });
    return n;
  }
  function colsFor(item) {
    var soft = softFixed(item);
    return item.slots.map(function (s) {
      var len = s.k === "f"
        ? String(s.t || "").length
        : opts(s).concat([""]).reduce(function (m, o) { return Math.max(m, o.length + 2); }, 1);
      var fr = Math.max(0.45, Math.min(2.4, len / 9)).toFixed(2) + "fr";
      /* どのマスも、一番長い単語の幅までなら縮めてよい。それ以下にすると
         番号や文字が切れる（320px の4〜5列） */
      return "minmax(" + (s.k === "f" && !soft ? "max-content" : "min-content") + "," + fr + ")";
    }).join(" ");
  }
  /* 固定句の合計が13文字以上の表は、一行ずつでは横幅に収まらないことが
     ある。その表に限り、固定マスを単語の間で折り返してよいことにする */
  function softFixed(item) {
    var n = 0;
    item.slots.forEach(function (s) { if (s.k === "f") n += String(s.t || "").length; });
    return n >= 13;
  }
  function fixedClass(item) { return "cell fixed" + (softFixed(item) ? " soft" : ""); }

  /* 疑問文の項目は item.end に "?" を持たせる。持っていなければ "." */
  function withPeriod(t, mark) {
    t = String(t || "").trim();
    return (t === "" || /[.!?]$/.test(t)) ? t : t + (mark === "?" ? "?" : ".");
  }

  /* ---------- rendering ---------- */
  function frameOne(item) {
    var last = item.slots.length - 1;
    var cells = item.slots.map(function (s, i) {
      var t = s.k === "f" ? s.t : (opts(s)[0] || "");
      if (i === last) t = withPeriod(t, item.end);
      return '<div class="cell">' + esc(t) + "</div>";
    }).join("");
    return '<div class="frame" style="--cols:' + colsFor(item) + '">' + cells + "</div>";
  }
  function frameTwo(item) {
    var rows = rowCount(item), out = "";
    item.slots.forEach(function (s, i) {
      var col = i + 1;
      if (s.k === "f") {
        out += '<div class="' + fixedClass(item) + '" style="grid-column:' + col + ";grid-row:1 / span " + rows + '">' + esc(s.t) + "</div>";
      } else {
        var o = opts(s);
        for (var r = 0; r < rows; r++) {
          var body = o[r] ? '<i class="n">' + (r + 1) + "</i>" + esc(o[r]) : "";
          out += '<div class="cell" style="grid-column:' + col + ";grid-row:" + (r + 1) + '">' + body + "</div>";
        }
      }
    });
    return '<div class="frame" style="--cols:' + colsFor(item) + '">' + out + "</div>";
  }
  function frameThree(item) {
    var cells = item.slots.map(function (s) {
      return s.k === "f"
        ? '<div class="' + fixedClass(item) + '">' + esc(s.t) + "</div>"
        : '<div class="cell blank"></div>';
    }).join("");
    return '<div class="frame" style="--cols:' + colsFor(item) + '">' + cells + "</div>";
  }
  function cardHTML(item, n, forPreview) {
    return "" +
      '<section class="card' + (forPreview ? " allsteps" : "") + '" data-stage="1" data-id="' + esc(item.id) + '">' +
        '<header class="card-head">' +
          '<span class="num">' + n + "</span>" +
          '<div class="headtext">' +
            '<p class="pattern">' + patternHTML(item.pattern) + "</p>" +
            (item.meaning ? '<p class="meaning">' + esc(item.meaning) + "</p>" : "") +
          "</div>" +
          (forPreview ? "" : '<button type="button" class="edit" data-edit="' + esc(item.id) + '">編集</button>') +
        "</header>" +
        '<div class="step step-one tap" data-reveal="2" role="button" tabindex="0" aria-expanded="false">' +
          '<span class="step-no">1</span><div class="wrap">' + frameOne(item) + '</div><span class="chev" aria-hidden="true">▸</span>' +
        "</div>" +
        '<div class="step step-two tap" data-reveal="3" role="button" tabindex="0" aria-expanded="false">' +
          '<span class="step-no">2</span><div class="wrap">' + frameTwo(item) + '</div><span class="chev" aria-hidden="true">▸</span>' +
        "</div>" +
        '<div class="step step-three tap" data-reveal="1" role="button" tabindex="0">' +
          '<span class="step-no">3</span><div class="wrap">' + frameThree(item) + '</div><span class="chev" aria-hidden="true">↺</span>' +
        "</div>" +
      "</section>";
  }
  function renderCards() {
    if (!DATA.length) {
      cardsEl.innerHTML = '<p class="empty">まだ項目がありません。<br>右上の「＋ 追加」から作れます。</p>';
    } else {
      cardsEl.innerHTML = DATA.map(function (it, i) { return cardHTML(it, i + 1, false); }).join("");
    }
    updateCount();
  }

  /* ---------- editor ---------- */
  function blankSlots() {
    return [{ k: "v", o: ["", "", ""] }, { k: "f", t: "" }, { k: "v", o: ["", "", ""] }];
  }
  function renderSlots() {
    slotsEl.innerHTML = draft.map(function (s, i) {
      var body;
      if (s.k === "f") {
        body = '<div class="optrow"><span class="optno"></span>' +
               '<input type="text" data-si="' + i + '" data-oi="-1" value="' + esc(s.t) + '" placeholder="例: used to" autocomplete="off" autocapitalize="off"></div>';
      } else {
        body = [0, 1, 2].map(function (r) {
          return '<div class="optrow"><span class="optno">' + (r + 1) + "</span>" +
                 '<input type="text" data-si="' + i + '" data-oi="' + r + '" value="' + esc((s.o || [])[r] || "") +
                 '" placeholder="' + (r === 0 ? "例: doing this" : "") + '" autocomplete="off" autocapitalize="off"></div>';
        }).join("");
      }
      return '<div class="slotrow">' +
        '<div class="slothead">' +
          '<span class="slotno">マス ' + (i + 1) + "</span>" +
          '<select data-kind="' + i + '">' +
            '<option value="f"' + (s.k === "f" ? " selected" : "") + ">固定（毎回同じ）</option>" +
            '<option value="v"' + (s.k === "v" ? " selected" : "") + ">差し替え（3つまで）</option>" +
          "</select>" +
          (draft.length > 2 ? '<button type="button" class="sdel" data-sdel="' + i + '">削除</button>' : "") +
        "</div>" + body +
      "</div>";
    }).join("");
  }
  function indexOfId(id) {
    for (var i = 0; i < DATA.length; i++) if (DATA[i].id === id) return i;
    return -1;
  }
  function currentItem() {
    /* 文末記号は編集画面に出していないので、編集中の項目から引き継ぐ。
       引き継がないと ? が . に化ける */
    var prev = editingId ? DATA[indexOfId(editingId)] : null;
    var item = {
      id: editingId || "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      pattern: fPattern.value.trim(),
      meaning: fMeaning.value.trim(),
      slots: draft.map(function (s) {
        return s.k === "f"
          ? { k: "f", t: String(s.t || "").trim() }
          : { k: "v", o: (s.o || []).map(function (x) { return String(x || "").trim(); }) };
      })
    };
    if (prev && prev.end) item.end = prev.end;
    return item;
  }
  function renderPreview() {
    var it = currentItem();
    if (!it.pattern) it.pattern = "（型をここに）";
    var n = editingId ? indexOfId(editingId) + 1 : DATA.length + 1;
    previewEl.innerHTML = cardHTML(it, n, true);
  }
  function openEditor(id) {
    editingId = id || null;
    delArmed = false;
    delBtn.textContent = "削除";
    delBtn.hidden = !editingId;
    moveset.hidden = !editingId;
    titleEl.textContent = editingId ? "項目を編集" : "項目を追加";
    var item = editingId ? DATA[indexOfId(editingId)] : null;
    fPattern.value = item ? item.pattern : "";
    fMeaning.value = item ? item.meaning : "";
    draft = item
      ? item.slots.map(function (s) {
          return s.k === "f"
            ? { k: "f", t: s.t }
            : { k: "v", o: [(s.o || [])[0] || "", (s.o || [])[1] || "", (s.o || [])[2] || ""] };
        })
      : blankSlots();
    renderSlots();
    renderPreview();
    editorEl.hidden = false;
    editorEl.scrollIntoView({ block: "start", behavior: "smooth" });
    fPattern.focus();
  }
  function closeEditor() {
    editorEl.hidden = true;
    editingId = null;
    draft = null;
  }

  slotsEl.addEventListener("input", function (e) {
    var el = e.target;
    if (el.tagName !== "INPUT") return;
    var si = Number(el.dataset.si), oi = Number(el.dataset.oi);
    if (oi < 0) draft[si].t = el.value; else draft[si].o[oi] = el.value;
    renderPreview();
  });
  slotsEl.addEventListener("change", function (e) {
    var sel = e.target.closest("select[data-kind]");
    if (!sel) return;
    var i = Number(sel.dataset.kind);
    draft[i] = sel.value === "f" ? { k: "f", t: "" } : { k: "v", o: ["", "", ""] };
    renderSlots();
    renderPreview();
  });
  slotsEl.addEventListener("click", function (e) {
    var b = e.target.closest("[data-sdel]");
    if (!b) return;
    draft.splice(Number(b.dataset.sdel), 1);
    renderSlots();
    renderPreview();
  });
  fPattern.addEventListener("input", renderPreview);
  fMeaning.addEventListener("input", renderPreview);

  document.getElementById("addSlot").addEventListener("click", function () {
    if (draft.length >= 5) { say("マスは5つまでです"); return; }
    draft.push({ k: "v", o: ["", "", ""] });
    renderSlots();
    renderPreview();
  });

  document.getElementById("addBtn").addEventListener("click", function () { openEditor(null); });
  document.getElementById("cancel").addEventListener("click", closeEditor);

  document.getElementById("save").addEventListener("click", function () {
    var it = currentItem();
    if (!it.pattern) { say("型を入力してください"); fPattern.focus(); return; }
    var bad = it.slots.some(function (s) {
      return s.k === "f" ? s.t === "" : s.o.filter(function (x) { return x !== ""; }).length === 0;
    });
    if (bad) { say("空のマスがあります"); return; }
    if (editingId) DATA[indexOfId(editingId)] = it;
    else DATA.push(it);
    closeEditor();
    renderCards();
    save();
  });

  delBtn.addEventListener("click", function () {
    if (!delArmed) {
      delArmed = true;
      delBtn.textContent = "もう一度押すと削除";
      return;
    }
    DATA.splice(indexOfId(editingId), 1);
    closeEditor();
    renderCards();
    save();
  });

  function move(dir) {
    var i = indexOfId(editingId), j = i + dir;
    if (i < 0 || j < 0 || j >= DATA.length) return;
    var tmp = DATA[i]; DATA[i] = DATA[j]; DATA[j] = tmp;
    renderCards();
    save();
    renderPreview();
  }
  document.getElementById("moveUp").addEventListener("click", function () { move(-1); });
  document.getElementById("moveDown").addEventListener("click", function () { move(1); });

  /* ---------- card interaction ---------- */
  function sync(card) {
    var stage = Number(card.dataset.stage);
    var one = card.querySelector(".step-one"), two = card.querySelector(".step-two");
    if (one) one.setAttribute("aria-expanded", stage >= 2 ? "true" : "false");
    if (two) two.setAttribute("aria-expanded", stage >= 3 ? "true" : "false");
  }
  function activate(step) {
    if (document.body.classList.contains("show-all")) return;
    var card = step.closest(".card");
    card.dataset.stage = step.dataset.reveal;
    sync(card);
  }
  cardsEl.addEventListener("click", function (e) {
    var ed = e.target.closest("[data-edit]");
    if (ed) { openEditor(ed.dataset.edit); return; }
    var step = e.target.closest(".step.tap");
    if (step) activate(step);
  });
  cardsEl.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var step = e.target.closest(".step.tap");
    if (!step) return;
    e.preventDefault();
    activate(step);
  });

  var openBtn = document.getElementById("openAll");
  openBtn.addEventListener("click", function () {
    var on = document.body.classList.toggle("show-all");
    openBtn.textContent = on ? "タップ練習に戻す" : "すべて開く";
    if (!on) {
      Array.prototype.forEach.call(cardsEl.querySelectorAll(".card"), function (c) {
        c.dataset.stage = "1";
        sync(c);
      });
    }
  });

  /* ---------- menu: backup / restore / print / reset ---------- */
  function closeMenu() {
    menuEl.removeAttribute("open");
    resetArmed = false;
    mergeArmed = false;
    document.getElementById("resetBtn").textContent = "初期データに戻す";
    document.getElementById("mergeBtn").textContent = "初期の項目を最新にする";
  }
  document.addEventListener("click", function (e) {
    if (!menuEl.contains(e.target)) closeMenu();
  });

  document.getElementById("exportBtn").addEventListener("click", function () {
    var blob = new Blob([JSON.stringify(DATA, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    var d = new Date();
    var stamp = d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
    a.href = url;
    a.download = "grammarbook-" + stamp + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    closeMenu();
    say("バックアップを保存しました");
  });

  var importFile = document.getElementById("importFile");
  document.getElementById("importBtn").addEventListener("click", function () {
    closeMenu();
    importFile.click();
  });
  importFile.addEventListener("change", function () {
    var f = importFile.files && importFile.files[0];
    if (!f) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var parsed = JSON.parse(String(reader.result));
        if (!valid(parsed)) throw new Error("bad");
        DATA = parsed;
        renderCards();
        save();
        say("読み込みました（" + DATA.length + " 項目）");
      } catch (e) {
        say("このファイルは読み込めませんでした");
      }
      importFile.value = "";
    };
    reader.readAsText(f);
  });

  /* 端末に残った古いファイルを捨てて読み直す。項目のデータは消さない */
  document.getElementById("updateBtn").addEventListener("click", function () {
    closeMenu();
    say("最新にしています…");
    var jobs = [];
    if (window.caches) {
      jobs.push(caches.keys().then(function (ks) {
        return Promise.all(ks.map(function (k) { return caches.delete(k); }));
      }));
    }
    if (navigator.serviceWorker) {
      jobs.push(navigator.serviceWorker.getRegistrations().then(function (rs) {
        return Promise.all(rs.map(function (r) { return r.unregister(); }));
      }));
    }
    Promise.all(jobs).catch(function () {}).then(function () {
      location.replace(location.pathname + "?r=" + Date.now());
    });
  });

  document.getElementById("printBtn").addEventListener("click", function () {
    closeMenu();
    window.print();
  });

  /* 初期データ側の項目を最新の内容に置き換え、足りないものを足す。
     自分で作った項目（初期データに無い id）はそのまま残す。 */
  document.getElementById("mergeBtn").addEventListener("click", function () {
    var btn = document.getElementById("mergeBtn");
    if (!mergeArmed) {
      mergeArmed = true;
      btn.textContent = "もう一度押すと更新（編集した分は戻ります）";
      return;
    }
    var list = seed();
    var byId = {};
    list.forEach(function (s) { byId[s.id] = s; });

    var changed = 0;
    DATA = DATA.map(function (d) {
      var s = byId[d.id];
      if (!s) return d;
      if (JSON.stringify(s) !== JSON.stringify(d)) changed++;
      return s;
    });

    var have = {};
    DATA.forEach(function (d) { have[d.id] = true; });
    var added = list.filter(function (s) { return !have[s.id]; });
    DATA = DATA.concat(added);

    closeMenu();
    renderCards();
    if (!changed && !added.length) { say("変わった項目はありません"); return; }
    save();
    say("更新 " + changed + " 件 ・ 追加 " + added.length + " 件");
  });

  document.getElementById("resetBtn").addEventListener("click", function () {
    var btn = document.getElementById("resetBtn");
    if (!resetArmed) {
      resetArmed = true;
      btn.textContent = "もう一度押すと初期データに戻る";
      return;
    }
    DATA = seed();
    renderCards();
    save();
    closeMenu();
  });

  /* ---------- boot ---------- */
  renderCards();

  if ("serviceWorker" in navigator) {
    /* 新しい service worker が引き継いだら一度だけ読み直して、
       更新したファイルをその場で反映する */
    var hadController = !!navigator.serviceWorker.controller;
    var reloading = false;
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (!hadController || reloading) return;
      reloading = true;
      location.reload();
    });
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").then(function (reg) {
        reg.update();
      }).catch(function () {});
    });
  }
})();
