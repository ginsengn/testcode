/**
 * MODULE: PHƯƠNG VỊ THEO TUỔI (pvtt.js) — v2 (Tích hợp Quét Đa Năm Tự Động)
 * Chuẩn cổ pháp Hiệp Kỷ Biện Phương Thư — 60 Hoa Giáp
 */

(function () {
  "use strict";

  var SON_24 = [
    "Nhâm", "Tý", "Quý",
    "Sửu", "Cấn", "Dần",
    "Giáp", "Mão", "Ất",
    "Thìn", "Tốn", "Tỵ",
    "Bính", "Ngọ", "Đinh",
    "Mùi", "Khôn", "Thân",
    "Canh", "Dậu", "Tân",
    "Tuất", "Càn", "Hợi"
  ];

  var SON_TO_PHUONG = {
    "Nhâm": "Bắc", "Tý": "Bắc", "Quý": "Bắc",
    "Sửu": "Đông Bắc", "Cấn": "Đông Bắc", "Dần": "Đông Bắc",
    "Giáp": "Đông", "Mão": "Đông", "Ất": "Đông",
    "Thìn": "Đông Nam", "Tốn": "Đông Nam", "Tỵ": "Đông Nam",
    "Bính": "Nam", "Ngọ": "Nam", "Đinh": "Nam",
    "Mùi": "Tây Nam", "Khôn": "Tây Nam", "Thân": "Tây Nam",
    "Canh": "Tây", "Dậu": "Tây", "Tân": "Tây",
    "Tuất": "Tây Bắc", "Càn": "Tây Bắc", "Hợi": "Tây Bắc"
  };

  var THANG_NAMES = ["", "Giêng", "Hai", "Ba", "Tư", "Năm", "Sáu", "Bảy", "Tám", "Chín", "Mười", "Một", "Chạp"];

  var EXTRA_MAP = {
    "bắc": ["Nhâm", "Tý", "Quý"],
    "đông bắc": ["Sửu", "Cấn", "Dần"],
    "đông": ["Giáp", "Mão", "Ất"],
    "đông nam": ["Thìn", "Tốn", "Tỵ"],
    "nam": ["Bính", "Ngọ", "Đinh"],
    "tây nam": ["Mùi", "Khôn", "Thân"],
    "tây": ["Canh", "Dậu", "Tân"],
    "tây bắc": ["Tuất", "Càn", "Hợi"],
    "khảm": ["Nhâm", "Tý", "Quý"],
    "cấn": ["Sửu", "Cấn", "Dần"],
    "chấn": ["Giáp", "Mão", "Ất"],
    "tốn": ["Thìn", "Tốn", "Tỵ"],
    "ly": ["Bính", "Ngọ", "Đinh"],
    "khôn": ["Mùi", "Khôn", "Thân"],
    "đoài": ["Canh", "Dậu", "Tân"],
    "càn": ["Tuất", "Càn", "Hợi"],
    "tị": ["Tỵ"],
    "thủy": ["Nhâm", "Tý", "Quý", "Hợi"],
    "mộc": ["Giáp", "Mão", "Ất", "Dần"],
    "hỏa": ["Bính", "Ngọ", "Đinh", "Tỵ"],
    "kim": ["Canh", "Dậu", "Tân", "Thân"],
    "thổ": ["Sửu", "Thìn", "Mùi", "Tuất", "Cấn", "Khôn"]
  };

  var DAI_HUNG_KEYS = [
    "thái tuế", "tuế phá", "tam sát", "tọa sát hướng sát", "không vong", "phù thiên không vong",
    "niên khắc sơn gia", "âm phủ thái tuế", "tuần sơn la hầu",
    "nguyệt kiến", "nguyệt phá", "nguyệt khắc sơn gia", "âm phủ",
    "độc hỏa", "bính đinh độc hỏa", "nguyệt du hỏa", "ngũ quỷ", "phá bại ngũ quỷ",
    "đại sát", "phi đại sát", "đại nguyệt kiến", "kim thần"
  ];

  var TRUNG_HUNG_KEYS = [
    "thiên quan phù", "địa quan phù", "tiểu nguyệt kiến", "đại tướng quân",
    "tuế hình", "bạch hổ", "tang môn", "điếu khách", "tử phù", "lục hại", "cứu thoái",
    "bệnh phù", "kiếp sát", "tai sát", "nguyệt sát", "nguyệt hình", "nguyệt hại", "nguyệt yếm"
  ];

  var DAI_CAT_KEYS = [
    "tuế đức", "tuế đức hợp", "tuế chi đức",
    "thiên đức", "thiên đức hợp", "nguyệt đức", "nguyệt đức hợp", "thiên đạo",
    "thái dương", "thái âm", "1 bạch", "6 bạch", "8 bạch", "9 tử"
  ];

  function norm(s) {
    return String(s || "").toLowerCase().trim();
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function matchSonEnhanced(dataStr, targetSon) {
    if (!dataStr || !targetSon) return false;
    var raw = String(dataStr)
      .replace(/sơn\.?/gi, "")
      .replace(/Tị/g, "Tỵ");

    var lower = raw.toLowerCase();
    var multiWords = ["tây nam", "đông bắc", "đông nam", "tây bắc"];
    for (var m = 0; m < multiWords.length; m++) {
      var mw = multiWords[m];
      if (lower.indexOf(mw) !== -1) {
        if (EXTRA_MAP[mw] && EXTRA_MAP[mw].indexOf(targetSon) !== -1) return true;
        lower = lower.replace(new RegExp(mw, "g"), " ");
      }
    }

    var tokens = raw.split(/[\s,.;:()–-]+/).map(function (t) { return t.trim(); }).filter(Boolean);
    for (var i = 0; i < tokens.length; i++) {
      var tk = tokens[i];
      if (tk === targetSon) return true;
      var kLow = tk.toLowerCase();
      if (EXTRA_MAP[kLow] && EXTRA_MAP[kLow].indexOf(targetSon) !== -1) return true;
    }
    return false;
  }

  function classifyHungLevel(hungName) {
    var k = norm(hungName);
    for (var i = 0; i < DAI_HUNG_KEYS.length; i++) {
      if (k.indexOf(DAI_HUNG_KEYS[i]) !== -1) {
        return { level: "DAI_HUNG", weight: 100, label: "Đại Hung" };
      }
    }
    for (var j = 0; j < TRUNG_HUNG_KEYS.length; j++) {
      if (k.indexOf(TRUNG_HUNG_KEYS[j]) !== -1) {
        return { level: "TRUNG_HUNG", weight: 5, label: "Trung Hung" };
      }
    }
    return { level: "TIEU_HUNG", weight: 3, label: "Tiểu Sát" };
  }

  function classifyCatWeight(catName) {
    var k = norm(catName);
    for (var i = 0; i < DAI_CAT_KEYS.length; i++) {
      if (k.indexOf(DAI_CAT_KEYS[i]) !== -1) return 2;
    }
    return 1;
  }

  function extractYearSonProfile(d, son, nguyen) {
    var cats = [];
    var hungs = [];
    var k;

    for (k in (d.cat || {})) {
      if (matchSonEnhanced(d.cat[k], son)) {
        cats.push({ name: k, group: "Cát thần năm", weight: classifyCatWeight(k) });
      }
    }

    if (d.tamNguyenTuBach && d.tamNguyenTuBach[nguyen]) {
      var tb = d.tamNguyenTuBach[nguyen];
      for (k in tb) {
        if (matchSonEnhanced(tb[k], son)) {
          cats.push({ name: k + " (" + nguyen + " nguyên)", group: "Tử Bạch", weight: 2 });
        }
      }
    }

    for (k in (d.caiSonHoangDao || {})) {
      if (matchSonEnhanced(d.caiSonHoangDao[k], son)) {
        cats.push({ name: "Hoàng Đạo: " + k, group: "Hoàng Đạo", weight: 1 });
      }
    }

    for (k in (d.thongThienKhieu || {})) {
      if (norm(k).indexOf("12 cát sơn") !== -1) continue;
      if (matchSonEnhanced(d.thongThienKhieu[k], son)) {
        cats.push({ name: "Thông Thiên (" + k + ")", group: "Thông Thiên Khiếu", weight: 1 });
      }
    }

    for (k in (d.tauMaLucNham || {})) {
      if (norm(k).indexOf("12 cát sơn") !== -1) continue;
      if (matchSonEnhanced(d.tauMaLucNham[k], son)) {
        cats.push({ name: "Lục Nhâm: " + k, group: "Tấu Mã Lục Nhâm", weight: 1 });
      }
    }

    for (k in (d.tuLoiTamNguyen || {})) {
      if (matchSonEnhanced(d.tuLoiTamNguyen[k], son)) {
        cats.push({ name: k, group: "Tứ Lợi Tam Nguyên", weight: classifyCatWeight(k) });
      }
    }

    var h = d.hung || {};
    var hungGroups = [
      { key: "chung", label: "Hung chung" },
      { key: "khaiSonHung", label: "Khai sơn hung" },
      { key: "lapHuongHung", label: "Lập hướng hung" },
      { key: "tuPhuongHung", label: "Tu phương hung" }
    ];

    hungGroups.forEach(function (grp) {
      var obj = h[grp.key] || {};
      for (var hk in obj) {
        if (norm(hk).indexOf("ghi chú") !== -1) continue;
        if (matchSonEnhanced(obj[hk], son)) {
          var info = classifyHungLevel(hk);
          hungs.push({
            name: hk,
            group: grp.label,
            level: info.level,
            weight: info.weight,
            label: info.label
          });
        }
      }
    });

    var hasDaiHung = hungs.some(function (x) { return x.level === "DAI_HUNG"; });
    var catPower = cats.reduce(function (sum, c) { return sum + c.weight; }, 0);
    var hungPower = hungs.reduce(function (sum, x) { return sum + x.weight; }, 0);

    var status = "CANCEL";
    var verdictText = "";

    if (hungs.length === 0 && cats.length > 0) {
      status = "THUAN_CAT";
      verdictText = "Thuần Cát (100% sạch hung sát năm, có cát khí chủ quản)";
    } else if (hungs.length === 0 && cats.length === 0) {
      status = "BINH_HOA";
      verdictText = "Bình Hòa (Sạch hung sát năm, không phạm kỵ)";
    } else if (hasDaiHung) {
      status = "CANCEL";
      verdictText = "LOẠI BỎ — Phạm Đại Hung Sát năm (" + hungs.filter(function (x) { return x.level === "DAI_HUNG"; }).map(function (x) { return x.name; }).join(", ") + ")";
    } else if (cats.length === 0) {
      status = "CANCEL";
      verdictText = "LOẠI BỎ — Thuần Hung (" + hungs.map(function (x) { return x.name; }).join(", ") + ")";
    } else if (catPower >= hungPower * 1.5 && cats.some(function (c) { return c.weight >= 2; })) {
      status = "CAT_CHE_HUNG";
      verdictText = "Cát Chế Hung (Có tiểu/trung sát nhưng Đại Cát hội tụ đủ lực áp chế)";
    } else {
      status = "CANCEL";
      verdictText = "LOẠI BỎ — Cát Hung đan xen nhưng Cát không địch nổi Hung (" + hungs.map(function (x) { return x.name; }).join(", ") + ")";
    }

    return {
      son: son,
      phuong: SON_TO_PHUONG[son],
      cats: cats,
      hungs: hungs,
      catPower: catPower,
      hungPower: hungPower,
      status: status,
      usable: status === "THUAN_CAT" || status === "BINH_HOA" || status === "CAT_CHE_HUNG",
      verdictText: verdictText
    };
  }

  function extractMonthSonProfile(d, son, monthIdx1Based) {
    var idx = monthIdx1Based - 1;
    var cats = [];
    var hungs = [];
    var k;

    if (d.thangCat) {
      for (k in d.thangCat) {
        var arr = d.thangCat[k];
        if (Array.isArray(arr) && arr[idx] && matchSonEnhanced(arr[idx], son)) {
          cats.push({ name: k, weight: classifyCatWeight(k) });
        }
      }
    }

    if (d.khaiSonHungThang) {
      for (k in d.khaiSonHungThang) {
        var a1 = d.khaiSonHungThang[k];
        if (Array.isArray(a1) && a1[idx] && matchSonEnhanced(a1[idx], son)) {
          var inf1 = classifyHungLevel(k);
          hungs.push({ name: k + " (Khai sơn)", level: inf1.level, weight: inf1.weight });
        }
      }
    }

    if (d.tuPhuongHungThang) {
      for (k in d.tuPhuongHungThang) {
        var a2 = d.tuPhuongHungThang[k];
        if (Array.isArray(a2) && a2[idx] && matchSonEnhanced(a2[idx], son)) {
          var inf2 = classifyHungLevel(k);
          hungs.push({ name: k + " (Tu phương)", level: inf2.level, weight: inf2.weight });
        }
      }
    }

    var hasDaiHung = hungs.some(function (x) { return x.level === "DAI_HUNG"; });
    var catPower = cats.reduce(function (s, c) { return s + c.weight; }, 0);
    var hungPower = hungs.reduce(function (s, x) { return s + x.weight; }, 0);

    var clean = false;
    var note = "";
    if (hungs.length === 0) {
      clean = true;
      note = cats.length > 0 ? "Sạch hung tháng + Đắc cát thần" : "Sạch hung tháng (Bình hòa)";
    } else if (!hasDaiHung && cats.length > 0 && catPower >= hungPower * 1.5 && cats.some(function (c) { return c.weight >= 2; })) {
      clean = true;
      note = "Cát tháng chế được tiểu sát";
    } else {
      clean = false;
      note = "Phạm hung tháng (" + hungs.map(function (x) { return x.name; }).join(", ") + ")";
    }

    return {
      thang: monthIdx1Based,
      thangName: THANG_NAMES[monthIdx1Based],
      cats: cats,
      hungs: hungs,
      clean: clean,
      note: note
    };
  }

  function analyzeHoaGiapFull(d, nguyen) {
    var allSons = SON_24.map(function (son) {
      var yearProf = extractYearSonProfile(d, son, nguyen);
      var goodMonths = [];
      var badMonths = [];
      for (var m = 1; m <= 12; m++) {
        var mp = extractMonthSonProfile(d, son, m);
        if (mp.clean) goodMonths.push(mp);
        else badMonths.push(mp);
      }
      yearProf.goodMonths = goodMonths;
      yearProf.badMonths = badMonths;
      return yearProf;
    });

    return {
      hoaGiap: d.name,
      meta: d.meta || "",
      nguyen: nguyen,
      allSons: allSons,
      usableSons: allSons.filter(function (s) { return s.usable; }),
      canceledSons: allSons.filter(function (s) { return !s.usable; })
    };
  }

  /**
   * Tìm data Niên biểu trong yearData theo tên Can Chi (vd: "Bính Ngọ", "Đinh Mùi")
   */
  function findYearDataByCanChi(yd, canChiName) {
    var keys = Object.keys(yd);
    for (var i = 0; i < keys.length; i++) {
      if (yd[keys[i]] && yd[keys[i]].name === canChiName) {
        return yd[keys[i]];
      }
    }
    return null;
  }

  /**
   * Quét đa năm cho các Cát Sơn của bản mệnh (từ năm bắt đầu qua `spanYears` năm tiếp theo)
   */
  function scanMultiYearsForUsableSons(yd, usableSons, startYear, spanYears, nguyen) {
    var results = [];
    if (!usableSons || !usableSons.length || typeof window.TraCuuApp.getYearCanChi !== "function") {
      return results;
    }

    for (var offset = 0; offset < spanYears; offset++) {
      var yr = startYear + offset;
      var cc = window.TraCuuApp.getYearCanChi(yr);
      var dYr = findYearDataByCanChi(yd, cc);

      var yearRow = {
        year: yr,
        canChi: cc,
        hasData: !!(dYr && dYr.status !== "input here"),
        sonChecks: []
      };

      if (yearRow.hasData) {
        usableSons.forEach(function (uSon) {
          var yrProf = extractYearSonProfile(dYr, uSon.son, nguyen);
          var cleanMonths = [];
          for (var m = 1; m <= 12; m++) {
            var mp = extractMonthSonProfile(dYr, uSon.son, m);
            if (mp.clean) cleanMonths.push(mp);
          }
          yearRow.sonChecks.push({
            son: uSon.son,
            phuong: uSon.phuong,
            yearUsable: yrProf.usable,
            yearVerdict: yrProf.verdictText,
            yearHungs: yrProf.hungs,
            yearCats: yrProf.cats,
            cleanMonths: cleanMonths,
            finalOk: yrProf.usable && cleanMonths.length > 0
          });
        });
      }

      results.push(yearRow);
    }

    return results;
  }

  // ====================== GIAO DIỆN & TƯƠNG TÁC ======================
  function injectStyles() {
    if (document.getElementById("pvtt-style")) return;
    var st = document.createElement("style");
    st.id = "pvtt-style";
    st.textContent =
      ".pvtt-card{border:2px solid #0f766e;background:var(--card)}" +
      ".pvtt-card h2::before{background:linear-gradient(#0f766e,#14b8a6)}" +
      ".pvtt-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:10px;margin-top:10px}" +
      ".pvtt-son-box{border:1px solid var(--border);border-radius:10px;padding:10px 12px;background:#fff}" +
      ".pvtt-son-box.ok{border-left:5px solid #15803d;background:#f7fee7}" +
      ".pvtt-son-box.warn-ok{border-left:5px solid #d97706;background:#fffbeb}" +
      ".pvtt-son-box.bad{border-left:5px solid #be123c;background:#fff1f2;opacity:.92}" +
      ".pvtt-son-head{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:.98rem;margin-bottom:6px}" +
      ".pvtt-cross-box{margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid #cbd5e1;background:#f8fafc}" +
      ".pvtt-cross-box.pass{border:2px solid #16a34a;background:#f0fdf4}" +
      ".pvtt-cross-box.fail{border:2px solid #be123c;background:#fff1f2}" +
      ".pvtt-yr-row{border:1px solid var(--border);border-radius:10px;padding:10px 12px;margin-top:8px;background:#fff}" +
      ".pvtt-yr-row.pass{border-left:5px solid #16a34a;background:#f0fdf4}" +
      ".pvtt-yr-row.fail{border-left:5px solid #be123c;background:#fff1f2}" +
      "@media (prefers-color-scheme:dark){" +
      ".pvtt-son-box,.pvtt-yr-row{background:#23264d}.pvtt-son-box.ok,.pvtt-yr-row.pass{background:#163024}.pvtt-son-box.warn-ok{background:#332917}.pvtt-son-box.bad,.pvtt-yr-row.fail{background:#381824}" +
      ".pvtt-cross-box{background:#23264d;border-color:#3b3f75}.pvtt-cross-box.pass{background:#153324}.pvtt-cross-box.fail{background:#3b1824}" +
      "}";
    document.head.appendChild(st);
  }

  function renderUI() {
    if (document.getElementById("pvttModuleCard")) return;
    injectStyles();

    var anchor = document.getElementById("analysisResult");
    if (!anchor || !anchor.parentNode) return;

    var curYrDefault = new Date().getFullYear();
    var card = document.createElement("div");
    card.id = "pvttModuleCard";
    card.className = "card pvtt-card";
    card.innerHTML =
      '<h2>Phương Vị Theo Tuổi (Hoa Giáp Bản Mệnh — Hiệp Kỷ Biện Phương Thư)</h2>' +
      '<p class="note">Lọc 24 Sơn gốc theo Hoa Giáp bản mệnh (loại bỏ sơn hung hoặc cát không địch nổi hung), sau đó tự động quét qua Năm hiện hành &amp; các năm kế tiếp để tìm ra tháng sạch hung trên cả niên biểu năm lẫn nguyệt biểu.</p>' +
      '<div class="row">' +
        '<div class="form-group">' +
          '<label for="pvttBirthYearInput">1. Năm Sinh Dương Lịch (tùy chọn):</label>' +
          '<input type="number" id="pvttBirthYearInput" placeholder="Ví dụ: 1956, 1992, 2016" min="1900" max="2100" inputmode="numeric">' +
        '</div>' +
        '<div class="form-group">' +
          '<label for="pvttHoaGiapSelect">2. Niên Biểu Tuổi (60 Hoa Giáp):</label>' +
          '<select id="pvttHoaGiapSelect"></select>' +
        '</div>' +
        '<div class="form-group" style="flex:0 1 160px;">' +
          '<label for="pvttStartYearInput">3. Quét từ năm DL:</label>' +
          '<input type="number" id="pvttStartYearInput" value="' + curYrDefault + '" min="1900" max="2100" inputmode="numeric">' +
        '</div>' +
        '<button type="button" id="pvttRunBtn" style="background:linear-gradient(135deg,#0f766e,#0d9488);">🧭 Lọc Phương Vị Theo Tuổi &amp; Quét Năm Làm</button>' +
      '</div>' +
      '<div id="pvttResultContainer" style="margin-top:12px;"></div>';

    anchor.parentNode.insertBefore(card, anchor.nextSibling);
    populatePvttDropdown();

    var birthInput = document.getElementById("pvttBirthYearInput");
    birthInput.addEventListener("input", function () {
      var y = parseInt(this.value, 10);
      if (y >= 1900 && y <= 2100 && window.TraCuuApp && typeof window.TraCuuApp.getYearCanChi === "function") {
        var cc = window.TraCuuApp.getYearCanChi(y);
        var sel = document.getElementById("pvttHoaGiapSelect");
        for (var i = 0; i < sel.options.length; i++) {
          if (sel.options[i].dataset.canChi === cc) {
            sel.selectedIndex = i;
            break;
          }
        }
      }
    });

    document.getElementById("pvttRunBtn").addEventListener("click", runPvttAnalysis);
  }

  function populatePvttDropdown() {
    var sel = document.getElementById("pvttHoaGiapSelect");
    if (!sel || !window.TraCuuApp) return;
    var yd = window.TraCuuApp.getYearData() || {};
    sel.innerHTML = "";
    Object.keys(yd).forEach(function (k) {
      var item = yd[k];
      var opt = document.createElement("option");
      opt.value = k;
      opt.dataset.canChi = item.name;
      opt.textContent = item.status === "input here"
        ? item.name + " (Chưa có data)"
        : item.name + " ✓";
      sel.appendChild(opt);
    });
  }

  function runPvttAnalysis() {
    var out = document.getElementById("pvttResultContainer");
    var yd = window.TraCuuApp.getYearData() || {};
    var tuoiKey = document.getElementById("pvttHoaGiapSelect").value;
    var dTuoi = yd[tuoiKey];

    if (!dTuoi || dTuoi.status === "input here") {
      out.innerHTML = '<div class="empty-notice">⚠️ Niên biểu tuổi <strong>' + esc(dTuoi ? dTuoi.name : "") + '</strong> chưa có dữ liệu trong <code>nienbieu.html</code>.</div>';
      return;
    }

    var nguyen = (document.getElementById("nguyenSelect") && document.getElementById("nguyenSelect").value) || "Hạ";
    var startYear = parseInt(document.getElementById("pvttStartYearInput").value, 10) || new Date().getFullYear();
    var report = analyzeHoaGiapFull(dTuoi, nguyen);
    window.PVTT_LAST_REPORT = report;

    var html = '<div class="ratio">' +
      '<strong>Hồ sơ Hoa Giáp bản mệnh:</strong> ' + esc(report.hoaGiap) + ' (' + esc(report.meta) + ') &nbsp;|&nbsp; ' +
      '<strong>Vận xét Tử Bạch:</strong> ' + esc(nguyen) + ' nguyên<br>' +
      '<span class="good">✅ Số Sơn Cát dùng được cho bản mệnh: ' + report.usableSons.length + ' / 24 sơn</span> &nbsp;|&nbsp; ' +
      '<span class="warning">⛔ Số Sơn Hung / Cát không địch nổi Hung (đã loại): ' + report.canceledSons.length + ' / 24 sơn</span>' +
      '</div>';

    // PHẦN 1: TỰ ĐỘNG QUÉT CÁC CÁT SƠN CỦA TUỔI QUA NĂM HIỆN HÀNH & 5 NĂM KẾ TIẾP
    html += '<h3 style="margin-top:14px;">1. Quét Tự Động Cát Sơn Của Tuổi ' + esc(report.hoaGiap) + ' Qua Năm ' + startYear + ' &amp; Các Năm Kế Tiếp</h3>';
    if (!report.usableSons.length) {
      html += '<div class="empty-notice">Hoa Giáp này không có sơn nào đạt chuẩn thuần cát nên không thể quét năm thi công.</div>';
    } else {
      var multiScan = scanMultiYearsForUsableSons(yd, report.usableSons, startYear, 6, nguyen);
      multiScan.forEach(function (yrItem) {
        if (!yrItem.hasData) {
          html += '<div class="pvtt-yr-row" style="opacity:.75;"><strong>Năm ' + yrItem.year + ' (' + esc(yrItem.canChi) + '):</strong> <span class="note">Chưa nạp dữ liệu niên biểu năm này.</span></div>';
          return;
        }
        yrItem.sonChecks.forEach(function (sc) {
          var rowCls = sc.finalOk ? "pass" : "fail";
          var statusBadge = sc.finalOk
            ? '<span class="good">✅ DÙNG ĐƯỢC — TÌM THẤY THÁNG SẠCH HUNG</span>'
            : '<span class="warning">⛔ KHÔNG DÙNG ĐƯỢC NĂM NÀY — GÁC QUA NĂM SAU</span>';

          html += '<div class="pvtt-yr-row ' + rowCls + '">' +
            '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;font-weight:700;margin-bottom:4px;">' +
              '<span>Năm ' + yrItem.year + ' (' + esc(yrItem.canChi) + ') — Xét Sơn ' + esc(sc.son) + ' (' + esc(sc.phuong) + ')</span>' +
              statusBadge +
            '</div>' +
            '<div style="font-size:.86rem;">• <strong>Tổng thể tầng Năm ' + esc(yrItem.canChi) + ' tại sơn ' + esc(sc.son) + ':</strong> ' +
              (sc.yearUsable ? '<span class="good">' + esc(sc.yearVerdict) + '</span>' : '<span class="warning">' + esc(sc.yearVerdict) + '</span>') +
            '</div>';

          if (sc.yearUsable) {
            if (sc.cleanMonths.length > 0) {
              var mHtml = sc.cleanMonths.map(function (m) {
                var cStr = m.cats.map(function (c) { return c.name; }).join(", ");
                return '<span class="tag tag-cat" title="' + esc(cStr || "Sạch hung") + '">Tháng ' + esc(m.thangName) + (m.cats.length ? ' (' + m.cats.length + ' cát)' : '') + '</span>';
              }).join("");
              html += '<div style="font-size:.86rem;margin-top:4px;">• <strong>Nguyệt biểu năm ' + esc(yrItem.canChi) + ' — Các tháng sơn ' + esc(sc.son) + ' sạch hung:</strong> ' + mHtml + '</div>';
            } else {
              html += '<div style="font-size:.86rem;margin-top:4px;color:#be123c;">• <strong>Nguyệt biểu năm ' + esc(yrItem.canChi) + ':</strong> Tổng thể năm sạch nhưng cả 12 tháng đều phạm hung sát tháng tại sơn ' + esc(sc.son) + ' → Không làm năm này.</div>';
            }
          }
          html += '</div>';
        });
      });
    }

    // PHẦN 2: ĐỐI CHIẾU CHÉO VỚI LỰA CHỌN CỤ THỂ TRÊN FORM CHÍNH (NẾU NGƯỜI DÙNG ĐANG CHỌN)
    var curYearKey = document.getElementById("yearSelect") ? document.getElementById("yearSelect").value : "";
    var curHuong = document.getElementById("huongSelect") ? document.getElementById("huongSelect").value : "";
    var curThang = document.getElementById("thangSelect") ? (parseInt(document.getElementById("thangSelect").value, 10) || 0) : 0;
    var dCur = yd[curYearKey];

    if (curHuong && dCur && dCur.status !== "input here") {
      var targetSons = window.TraCuuApp.getSons(curHuong);
      html += '<h3 style="margin-top:16px;">2. Đối Chiếu Trực Tiếp Lựa Chọn Ở Form Trên: Năm ' + esc(dCur.name) + (curThang > 0 ? ' — Tháng ' + THANG_NAMES[curThang] : '') + ' tại [' + esc(curHuong) + ']</h3>';

      targetSons.forEach(function (son) {
        var profTuoi = report.allSons.find(function (s) { return s.son === son; });
        var profCurYear = extractYearSonProfile(dCur, son, nguyen);
        var profCurMonth = curThang > 0 ? extractMonthSonProfile(dCur, son, curThang) : null;
        var profTuoiMonth = curThang > 0 ? extractMonthSonProfile(dTuoi, son, curThang) : null;

        var okThoi = profCurYear.usable && (!profCurMonth || profCurMonth.clean);
        var okMenh = profTuoi.usable;
        var allPass = okThoi && okMenh;

        html += '<div class="pvtt-cross-box ' + (allPass ? 'pass' : 'fail') + '">' +
          '<div style="font-size:1rem;font-weight:800;margin-bottom:6px;">Sơn ' + esc(son) + ' (' + esc(SON_TO_PHUONG[son]) + '): ' +
            (allPass
              ? '<span class="good">✅ ĐẠT CHUẨN CỔ PHÁP — CÓ THỂ TIẾN HÀNH (Hồ cá / Thác nước / Phong thủy luân)</span>'
              : '<span class="warning">⛔ KHÔNG ĐẠT — HỦY BỎ HOẶC DỜI SANG NĂM/THÁNG KHÁC</span>') +
          '</div>' +
          '<p>• <strong>Bản mệnh tuổi ' + esc(report.hoaGiap) + ':</strong> ' + (okMenh ? '<span class="good">Hợp mệnh (' + esc(profTuoi.verdictText) + ')</span>' : '<span class="warning">Kỵ mệnh (' + esc(profTuoi.verdictText) + ')</span>') +
            (profTuoiMonth ? ' | <em>Tham khảo nguyệt biểu tuổi T.' + THANG_NAMES[curThang] + ': ' + esc(profTuoiMonth.note) + '</em>' : '') + '</p>' +
          '<p>• <strong>Thời thế năm ' + esc(dCur.name) + (curThang > 0 ? ', Tháng ' + THANG_NAMES[curThang] : '') + ':</strong> ' +
            (okThoi ? '<span class="good">Sạch hung</span>' : '<span class="warning">Phạm hung</span>') +
            ' — Năm: ' + esc(profCurYear.verdictText) +
            (profCurMonth ? ' | Tháng ' + THANG_NAMES[curThang] + ': ' + esc(profCurMonth.note) : '') + '</p>' +
        '</div>';
      });
    }

    // PHẦN 3: HỒ SƠ CHI TIẾT 24 SƠN CỦA BẢN MỆNH
    html += '<h3 style="margin-top:16px;">3. Hồ Sơ Gốc 24 Sơn Của Tuổi ' + esc(report.hoaGiap) + ' (Cát Sơn Dùng Được: ' + report.usableSons.length + ' / Loại Bỏ: ' + report.canceledSons.length + ')</h3>';
    if (report.usableSons.length) {
      html += '<div class="pvtt-grid">';
      report.usableSons.forEach(function (s) {
        var boxCls = s.status === "CAT_CHE_HUNG" ? "warn-ok" : "ok";
        var badge = s.status === "THUAN_CAT"
          ? '<span class="tag tag-cat">Thuần Cát</span>'
          : (s.status === "BINH_HOA" ? '<span class="tag tag-neutral">Bình Hòa</span>' : '<span class="tag tag-warn">Cát Chế Hung</span>');

        var monthTags = s.goodMonths.length
          ? s.goodMonths.map(function (m) {
              return '<span class="tag tag-cat">T.' + esc(m.thangName) + '</span>';
            }).join("")
          : '<span class="warning">Không có</span>';

        html += '<div class="pvtt-son-box ' + boxCls + '">' +
          '<div class="pvtt-son-head"><span>Sơn ' + esc(s.son) + ' (' + esc(s.phuong) + ')</span>' + badge + '</div>' +
          '<div style="font-size:.82rem;margin-bottom:4px;"><strong>Cát khí năm:</strong> ' +
            (s.cats.length ? s.cats.map(function (c) { return esc(c.name); }).join(", ") : "<em>Bình hòa sạch sát</em>") +
          '</div>' +
          (s.hungs.length ? '<div style="font-size:.82rem;margin-bottom:4px;color:#b45309;"><strong>Tiểu sát đi kèm (đã bị chế):</strong> ' + s.hungs.map(function (x) { return esc(x.name); }).join(", ") + '</div>' : '') +
          '<div style="font-size:.82rem;margin-top:6px;"><strong>Tháng cát trên nguyệt biểu tuổi:</strong> ' + monthTags + '</div>' +
        '</div>';
      });
      html += '</div>';
    }

    html += '<details style="margin-top:12px;"><summary style="cursor:pointer;font-weight:700;color:var(--hung);">Xem danh sách ' + report.canceledSons.length + ' Sơn bị loại bỏ của tuổi ' + esc(report.hoaGiap) + '</summary><div class="pvtt-grid">';
    report.canceledSons.forEach(function (s) {
      html += '<div class="pvtt-son-box bad">' +
        '<div class="pvtt-son-head"><span>⛔ Sơn ' + esc(s.son) + ' (' + esc(s.phuong) + ')</span><span class="tag tag-hung">Loại bỏ</span></div>' +
        '<div style="font-size:.82rem;color:#881337;"><strong>Hung sát năm:</strong> ' +
          s.hungs.map(function (x) { return esc(x.name) + ' [' + esc(x.label) + ']'; }).join(", ") +
        '</div>' +
        (s.cats.length ? '<div style="font-size:.8rem;margin-top:4px;color:#475569;"><strong>Cát đi kèm (không địch nổi):</strong> ' + s.cats.map(function (c) { return esc(c.name); }).join(", ") + '</div>' : '') +
      '</div>';
    });
    html += '</div></details>';

    out.innerHTML = html;
  }

  if (window.TraCuuApp && window.TraCuuApp.ready) {
    renderUI();
  } else {
    document.addEventListener("nienbieu:ready", renderUI);
  }
})();
