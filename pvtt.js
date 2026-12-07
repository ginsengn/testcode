/**
 * MODULE: PHƯƠNG VỊ THEO TUỔI (pvtt.js) — v3
 * Chuẩn cổ pháp Hiệp Kỷ Biện Phương Thư — 60 Hoa Giáp
 * Bao gồm:
 *  - Phần I: Lọc 24 Sơn gốc theo Hoa Giáp bản mệnh & Quét đa năm tự động.
 *  - Phần II (Menu ON/OFF): Tra cứu chuyên sâu Tuổi × Phương Vị (Bát Quái) × Năm muốn tra
 *    (Hung Cát chung của Cung, 3 Sơn riêng rẽ, Khai Sơn / Tu Phương / Lập Hướng & Hướng nhìn,
 *     chi tiết 12 tháng Dần -> Sửu, phân cấp Tháng Hung Nhất vs Tháng Nhẹ Hơn).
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

  var CUNG_BAT_QUAI = {
    "Khảm": { huong: "Bắc", sons: ["Nhâm", "Tý", "Quý"], hanh: "Thủy" },
    "Cấn":  { huong: "Đông Bắc", sons: ["Sửu", "Cấn", "Dần"], hanh: "Thổ" },
    "Chấn": { huong: "Đông", sons: ["Giáp", "Mão", "Ất"], hanh: "Mộc" },
    "Tốn":  { huong: "Đông Nam", sons: ["Thìn", "Tốn", "Tỵ"], hanh: "Mộc" },
    "Ly":   { huong: "Nam", sons: ["Bính", "Ngọ", "Đinh"], hanh: "Hỏa" },
    "Khôn": { huong: "Tây Nam", sons: ["Mùi", "Khôn", "Thân"], hanh: "Thổ" },
    "Đoài": { huong: "Tây", sons: ["Canh", "Dậu", "Tân"], hanh: "Kim" },
    "Càn":  { huong: "Tây Bắc", sons: ["Tuất", "Càn", "Hợi"], hanh: "Kim" }
  };

  var THANG_NAMES = ["", "Giêng", "Hai", "Ba", "Tư", "Năm", "Sáu", "Bảy", "Tám", "Chín", "Mười", "Một", "Chạp"];
  var THANG_CHI = ["", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi", "Tý", "Sửu"];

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
        return { level: "DAI_HUNG", weight: 100, severityScore: 10, label: "Đại Hung" };
      }
    }
    for (var j = 0; j < TRUNG_HUNG_KEYS.length; j++) {
      if (k.indexOf(TRUNG_HUNG_KEYS[j]) !== -1) {
        return { level: "TRUNG_HUNG", weight: 5, severityScore: 5, label: "Trung Hung" };
      }
    }
    return { level: "TIEU_HUNG", weight: 3, severityScore: 3, label: "Tiểu Sát" };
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
    var byGroup = {
      chung: [],
      khaiSon: [],
      lapHuong: [],
      tuPhuong: []
    };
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
      { key: "chung", target: "chung", label: "Hung chung" },
      { key: "khaiSonHung", target: "khaiSon", label: "Khai sơn hung" },
      { key: "lapHuongHung", target: "lapHuong", label: "Lập hướng hung" },
      { key: "tuPhuongHung", target: "tuPhuong", label: "Tu phương hung" }
    ];

    hungGroups.forEach(function (grp) {
      var obj = h[grp.key] || {};
      for (var hk in obj) {
        if (norm(hk).indexOf("ghi chú") !== -1) continue;
        if (matchSonEnhanced(obj[hk], son)) {
          var info = classifyHungLevel(hk);
          var item = {
            name: hk,
            group: grp.label,
            level: info.level,
            weight: info.weight,
            severityScore: info.severityScore,
            label: info.label
          };
          hungs.push(item);
          byGroup[grp.target].push(item);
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
      byGroup: byGroup,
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
    var khaiSonHungs = [];
    var tuPhuongHungs = [];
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
          var obj1 = { name: k, tag: k + " (Khai sơn)", level: inf1.level, weight: inf1.weight, severityScore: inf1.severityScore, label: inf1.label };
          hungs.push(obj1);
          khaiSonHungs.push(obj1);
        }
      }
    }

    if (d.tuPhuongHungThang) {
      for (k in d.tuPhuongHungThang) {
        var a2 = d.tuPhuongHungThang[k];
        if (Array.isArray(a2) && a2[idx] && matchSonEnhanced(a2[idx], son)) {
          var inf2 = classifyHungLevel(k);
          var obj2 = { name: k, tag: k + " (Tu phương)", level: inf2.level, weight: inf2.weight, severityScore: inf2.severityScore, label: inf2.label };
          hungs.push(obj2);
          tuPhuongHungs.push(obj2);
        }
      }
    }

    var hasDaiHung = hungs.some(function (x) { return x.level === "DAI_HUNG"; });
    var catPower = cats.reduce(function (s, c) { return s + c.weight; }, 0);
    var hungPower = hungs.reduce(function (s, x) { return s + x.weight; }, 0);
    var severityTotal = hungs.reduce(function (s, x) { return s + x.severityScore; }, 0);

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
      note = "Phạm hung tháng (" + hungs.map(function (x) { return x.tag; }).join(", ") + ")";
    }

    return {
      thang: monthIdx1Based,
      thangName: THANG_NAMES[monthIdx1Based],
      thangChi: THANG_CHI[monthIdx1Based],
      cats: cats,
      hungs: hungs,
      khaiSonHungs: khaiSonHungs,
      tuPhuongHungs: tuPhuongHungs,
      severityTotal: severityTotal,
      hasDaiHung: hasDaiHung,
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

  function findYearDataByCanChi(yd, canChiName) {
    var keys = Object.keys(yd);
    for (var i = 0; i < keys.length; i++) {
      if (yd[keys[i]] && yd[keys[i]].name === canChiName) {
        return yd[keys[i]];
      }
    }
    return null;
  }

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

  // ====================== PHÂN TÍCH CHUYÊN SÂU CUNG BÁT QUÁI (MENU BỔ SUNG) ======================
  function analyzeCungDeepDive(dTuoi, dNamTra, cungName, nguyen) {
    var cungInfo = CUNG_BAT_QUAI[cungName];
    var sons = cungInfo.sons;

    // 1. Đánh giá 3 Sơn của Cung trên Niên biểu TUỔI (gốc bản mệnh)
    var tuoiProfiles = sons.map(function (s) {
      return extractYearSonProfile(dTuoi, s, nguyen);
    });

    // 2. Đánh giá 3 Sơn của Cung trên Niên biểu NĂM MUỐN TRA (tầng Năm)
    var namProfiles = sons.map(function (s) {
      return extractYearSonProfile(dNamTra, s, nguyen);
    });

    // Gom Hung Cát chung toàn Cung trong Năm muốn tra
    var cungChungHungMap = {};
    var cungKhaiSonHungMap = {};
    var cungLapHuongHungMap = {};
    var cungTuPhuongHungMap = {};
    var cungCatMap = {};

    namProfiles.forEach(function (p) {
      p.byGroup.chung.forEach(function (h) {
        cungChungHungMap[h.name] = cungChungHungMap[h.name] || { info: h, sons: [] };
        cungChungHungMap[h.name].sons.push(p.son);
      });
      p.byGroup.khaiSon.forEach(function (h) {
        cungKhaiSonHungMap[h.name] = cungKhaiSonHungMap[h.name] || { info: h, sons: [] };
        cungKhaiSonHungMap[h.name].sons.push(p.son);
      });
      p.byGroup.lapHuong.forEach(function (h) {
        cungLapHuongHungMap[h.name] = cungLapHuongHungMap[h.name] || { info: h, sons: [] };
        cungLapHuongHungMap[h.name].sons.push(p.son);
      });
      p.byGroup.tuPhuong.forEach(function (h) {
        cungTuPhuongHungMap[h.name] = cungTuPhuongHungMap[h.name] || { info: h, sons: [] };
        cungTuPhuongHungMap[h.name].sons.push(p.son);
      });
      p.cats.forEach(function (c) {
        cungCatMap[c.name] = cungCatMap[c.name] || { info: c, sons: [] };
        cungCatMap[c.name].sons.push(p.son);
      });
    });

    // 3. Phân tích 12 Tháng (từ Tháng Giêng/Dần đến Tháng Chạp/Sửu) cho toàn Cung & từng Sơn
    var monthsReport = [];
    for (var m = 1; m <= 12; m++) {
      var sonMonthList = sons.map(function (s) {
        return {
          son: s,
          prof: extractMonthSonProfile(dNamTra, s, m)
        };
      });

      // Tính tổng điểm hung của cả Cung trong tháng m (cộng cả hung nền năm + hung tháng)
      var monthSeverity = 0;
      var daiHungCount = 0;
      var allMonthHungNames = [];
      var allMonthCatNames = [];

      sonMonthList.forEach(function (item, idx) {
        var baseYearSev = namProfiles[idx].hungs.reduce(function (acc, x) { return acc + x.severityScore; }, 0);
        monthSeverity += baseYearSev + item.prof.severityTotal;
        if (item.prof.hasDaiHung || namProfiles[idx].hungs.some(function (x) { return x.level === "DAI_HUNG"; })) {
          daiHungCount++;
        }
        item.prof.hungs.forEach(function (h) {
          var label = h.tag + " [" + item.son + "]";
          if (allMonthHungNames.indexOf(label) === -1) allMonthHungNames.push(label);
        });
        item.prof.cats.forEach(function (c) {
          var label = c.name + " [" + item.son + "]";
          if (allMonthCatNames.indexOf(label) === -1) allMonthCatNames.push(label);
        });
      });

      monthsReport.push({
        thang: m,
        thangName: THANG_NAMES[m],
        thangChi: THANG_CHI[m],
        sonMonthList: sonMonthList,
        monthSeverity: monthSeverity,
        daiHungCount: daiHungCount,
        allMonthHungNames: allMonthHungNames,
        allMonthCatNames: allMonthCatNames
      });
    }

    // Xác định ngưỡng Hung Nhất (Maximum) vs Ít Hung hơn
    var maxSev = Math.max.apply(null, monthsReport.map(function (x) { return x.monthSeverity; }));
    var minSev = Math.min.apply(null, monthsReport.map(function (x) { return x.monthSeverity; }));

    monthsReport.forEach(function (mr) {
      if (mr.monthSeverity === 0) {
        mr.dangerTier = "CLEAN";
        mr.dangerLabel = "✅ Sạch hung tháng (An toàn)";
      } else if (mr.monthSeverity >= maxSev * 0.85 && maxSev > 0) {
        mr.dangerTier = "MAX_DANGER";
        mr.dangerLabel = "🔥 HUNG NHẤT / NGUY HIỂM MAXIMUM (" + mr.monthSeverity + " điểm sát)";
      } else if (mr.daiHungCount > 0 || mr.monthSeverity > minSev) {
        mr.dangerTier = "HIGH_DANGER";
        mr.dangerLabel = "⛔ Hung nặng — Cảnh báo đỏ (" + mr.monthSeverity + " điểm sát)";
      } else {
        mr.dangerTier = "MODERATE_DANGER";
        mr.dangerLabel = "⚠️ Ít hung hơn — Mức độ nhẹ hơn đỉnh điểm (" + mr.monthSeverity + " điểm sát)";
      }
    });

    return {
      cungName: cungName,
      cungInfo: cungInfo,
      tuoiProfiles: tuoiProfiles,
      namProfiles: namProfiles,
      cungChungHungMap: cungChungHungMap,
      cungKhaiSonHungMap: cungKhaiSonHungMap,
      cungLapHuongHungMap: cungLapHuongHungMap,
      cungTuPhuongHungMap: cungTuPhuongHungMap,
      cungCatMap: cungCatMap,
      monthsReport: monthsReport,
      maxSev: maxSev,
      minSev: minSev
    };
  }

  // ====================== GIAO DIỆN & TƯƠNG TÁC ======================
  function injectStyles() {
    if (document.getElementById("pvtt-style")) return;
    var st = document.createElement("style");
    st.id = "pvtt-style";
    st.textContent =
      ".pvtt-card{border:2px solid #0f766e;background:var(--card)}" +
      ".pvtt-card h2::before{background:linear-gradient(#0f766e,#14b8a6)}" +
      ".pvtt-header-bar{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px}" +
      ".pvtt-header-bar h2{margin:0}" +
      ".pvtt-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:10px;margin-top:10px}" +
      ".pvtt-son-box{border:1px solid var(--border);border-radius:10px;padding:10px 12px;background:#fff}" +
      ".pvtt-son-box.ok{border-left:5px solid #15803d;background:#f7fee7}" +
      ".pvtt-son-box.warn-ok{border-left:5px solid #d97706;background:#fffbeb}" +
      ".pvtt-son-box.bad{border-left:5px solid #be123c;background:#fff1f2;opacity:.94}" +
      ".pvtt-son-head{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:.98rem;margin-bottom:6px}" +
      ".pvtt-cross-box{margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid #cbd5e1;background:#f8fafc}" +
      ".pvtt-cross-box.pass{border:2px solid #16a34a;background:#f0fdf4}" +
      ".pvtt-cross-box.fail{border:2px solid #be123c;background:#fff1f2}" +
      ".pvtt-yr-row{border:1px solid var(--border);border-radius:10px;padding:10px 12px;margin-top:8px;background:#fff}" +
      ".pvtt-yr-row.pass{border-left:5px solid #16a34a;background:#f0fdf4}" +
      ".pvtt-yr-row.fail{border-left:5px solid #be123c;background:#fff1f2}" +
      /* Menu bổ sung ON/OFF */
      ".pvtt-deep-panel{margin-top:14px;padding:14px;border-radius:12px;border:2px dashed #be123c;background:#fffafb}" +
      ".pvtt-m-card{border:1px solid var(--border);border-radius:10px;padding:10px 12px;margin-top:8px;background:#fff}" +
      ".pvtt-m-card.max-danger{border:2px solid #9f1239;background:#ffe4e6}" +
      ".pvtt-m-card.high-danger{border-left:5px solid #e11d48;background:#fff1f2}" +
      ".pvtt-m-card.mod-danger{border-left:5px solid #f59e0b;background:#fffbeb}" +
      ".pvtt-m-card.clean{border-left:5px solid #16a34a;background:#f0fdf4}" +
      ".pvtt-huong-box{border:2px solid #7c3aed;background:#f5f3ff;border-radius:10px;padding:12px;margin-top:10px}" +
      ".pvtt-wisdom-box{border:1px solid #d97706;background:#fffbeb;border-radius:10px;padding:11px 13px;margin-top:10px;font-size:.88rem;color:#78350f}" +
      "@media (prefers-color-scheme:dark){" +
      ".pvtt-son-box,.pvtt-yr-row,.pvtt-m-card{background:#23264d}.pvtt-son-box.ok,.pvtt-yr-row.pass,.pvtt-m-card.clean{background:#163024}" +
      ".pvtt-son-box.warn-ok,.pvtt-m-card.mod-danger{background:#332917}.pvtt-son-box.bad,.pvtt-yr-row.fail,.pvtt-m-card.high-danger{background:#381824}" +
      ".pvtt-m-card.max-danger{background:#4c1426;border-color:#fb7185}" +
      ".pvtt-deep-panel{background:#231829;border-color:#e11d48}" +
      ".pvtt-huong-box{background:#261e47;border-color:#8b5cf6}" +
      ".pvtt-wisdom-box{background:#2e2416;border-color:#d97706;color:#fde68a}" +
      ".pvtt-cross-box{background:#23264d;border-color:#3b3f75}.pvtt-cross-box.pass{background:#153324}.pvtt-cross-box.fail{background:#3b1824}" +
      "}";
    document.head.appendChild(st);
  }

  var isDeepMenuOn = false;

  function loadDeepMenuState() {
    try {
      isDeepMenuOn = localStorage.getItem("pvtt_deep_menu_on") === "1";
    } catch (e) {}
  }

  function toggleDeepMenu(checked) {
    isDeepMenuOn = !!checked;
    try { localStorage.setItem("pvtt_deep_menu_on", isDeepMenuOn ? "1" : "0"); } catch (e) {}
    var badge = document.getElementById("pvttDeepBadge");
    var body = document.getElementById("pvttDeepMenuBody");
    if (badge) badge.textContent = isDeepMenuOn ? "ON" : "OFF";
    if (body) body.style.display = isDeepMenuOn ? "block" : "none";
  }

  function renderUI() {
    if (document.getElementById("pvttModuleCard")) return;
    injectStyles();
    loadDeepMenuState();

    var anchor = document.getElementById("analysisResult");
    if (!anchor || !anchor.parentNode) return;

    var curYrDefault = new Date().getFullYear();
    var card = document.createElement("div");
    card.id = "pvttModuleCard";
    card.className = "card pvtt-card";
    card.innerHTML =
      '<div class="pvtt-header-bar">' +
        '<h2>Phương Vị Theo Tuổi (Hoa Giáp Bản Mệnh — Hiệp Kỷ Biện Phương Thư)</h2>' +
        '<label class="nb-toggle-wrap" title="Bật/Tắt menu tra cứu chi tiết Cung Bát Quái, 12 tháng Dần-Sửu, Khai Sơn/Tu Phương/Lập Hướng & Hướng nhìn công trình">' +
          '<span>🧭 Tra Cứu Sâu Cung &amp; 12 Tháng</span>' +
          '<input type="checkbox" id="pvttDeepToggleCb"' + (isDeepMenuOn ? ' checked' : '') + '>' +
          '<span class="nb-switch"></span>' +
          '<span class="nb-state-badge" id="pvttDeepBadge">' + (isDeepMenuOn ? 'ON' : 'OFF') + '</span>' +
        '</label>' +
      '</div>' +
      '<p class="note">Lọc 24 Sơn gốc theo Hoa Giáp bản mệnh (loại bỏ sơn hung hoặc cát không địch nổi hung), tự động quét qua Năm hiện hành &amp; các năm kế tiếp để tìm tháng sạch hung.</p>' +
      '<div class="row">' +
        '<div class="form-group">' +
          '<label for="pvttBirthYearInput">1. Năm Sinh Dương Lịch (tùy chọn):</label>' +
          '<input type="number" id="pvttBirthYearInput" placeholder="Ví dụ: 1956, 1984, 1992" min="1900" max="2100" inputmode="numeric">' +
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

      /* ===== MENU BỔ SUNG (ON/OFF): TRA CỨU SÂU TUỔI × CUNG BÁT QUÁI × NĂM TRA ===== */
      '<div id="pvttDeepMenuBody" class="pvtt-deep-panel" style="display:' + (isDeepMenuOn ? 'block' : 'none') + ';">' +
        '<h3 style="color:#9f1239;margin-bottom:6px;">🔎 Menu Bổ Sung: Phân Tích Sâu Tuổi × Phương Vị Cung (8 Quái) × Năm Hành Sự</h3>' +
        '<p class="note">Kiểm tra chi tiết Hung/Cát chung của Cung, từng Sơn riêng rẽ (Khai Sơn, Tu Phương, Lập Hướng, Hướng nhìn công trình) và mức độ nặng/nhẹ qua đủ 12 tháng (Dần → Sửu) để hiểu rõ thần sát đã hoặc sẽ chạm phải.</p>' +
        '<div class="row">' +
          '<div class="form-group">' +
            '<label for="pvttCungSelect">Chọn Phương Vị Cung (Bát Quái):</label>' +
            '<select id="pvttCungSelect">' +
              '<option value="Khảm">Cung Khảm — Bắc (Nhâm - Tý - Quý)</option>' +
              '<option value="Cấn">Cung Cấn — Đông Bắc (Sửu - Cấn - Dần)</option>' +
              '<option value="Chấn">Cung Chấn — Đông (Giáp - Mão - Ất)</option>' +
              '<option value="Tốn">Cung Tốn — Đông Nam (Thìn - Tốn - Tỵ)</option>' +
              '<option value="Ly" selected>Cung Ly — Nam (Bính - Ngọ - Đinh)</option>' +
              '<option value="Khôn">Cung Khôn — Tây Nam (Mùi - Khôn - Thân)</option>' +
              '<option value="Đoài">Cung Đoài — Tây (Canh - Dậu - Tân)</option>' +
              '<option value="Càn">Cung Càn — Tây Bắc (Tuất - Càn - Hợi)</option>' +
            '</select>' +
          '</div>' +
          '<div class="form-group">' +
            '<label for="pvttTargetYearSelect">Chọn Năm (60 Hoa Giáp) Muốn Tra:</label>' +
            '<select id="pvttTargetYearSelect"></select>' +
          '</div>' +
          '<button type="button" id="pvttDeepRunBtn" style="background:linear-gradient(135deg,#be123c,#9f1239);">🔥 Phân Tích Hung/Cát Cung &amp; 12 Tháng</button>' +
        '</div>' +
        '<div id="pvttDeepResultContainer" style="margin-top:12px;"></div>' +
      '</div>' +

      '<div id="pvttResultContainer" style="margin-top:12px;"></div>';

    anchor.parentNode.insertBefore(card, anchor.nextSibling);
    populatePvttDropdowns();

    document.getElementById("pvttDeepToggleCb").addEventListener("change", function () {
      toggleDeepMenu(this.checked);
    });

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
    document.getElementById("pvttDeepRunBtn").addEventListener("click", runDeepCungAnalysis);
  }

  function populatePvttDropdowns() {
    var selTuoi = document.getElementById("pvttHoaGiapSelect");
    var selNam = document.getElementById("pvttTargetYearSelect");
    if (!selTuoi || !window.TraCuuApp) return;
    var yd = window.TraCuuApp.getYearData() || {};
    selTuoi.innerHTML = "";
    if (selNam) selNam.innerHTML = "";

    var keys = Object.keys(yd);
    keys.forEach(function (k) {
      var item = yd[k];
      var label = item.status === "input here" ? item.name + " (Chưa có data)" : item.name + " ✓";

      var opt1 = document.createElement("option");
      opt1.value = k;
      opt1.dataset.canChi = item.name;
      opt1.textContent = label;
      selTuoi.appendChild(opt1);

      if (selNam) {
        var opt2 = document.createElement("option");
        opt2.value = k;
        opt2.dataset.canChi = item.name;
        opt2.textContent = label;
        selNam.appendChild(opt2);
      }
    });

    var firstReady = keys.find(function (k) { return yd[k].status !== "input here"; });
    if (firstReady && selNam) selNam.value = firstReady;
  }

  // ====================== CHẠY MENU BỔ SUNG: PHÂN TÍCH SÂU CUNG & 12 THÁNG ======================
  function formatMapItems(mapObj, badgeCls, prefix) {
    var keys = Object.keys(mapObj);
    if (!keys.length) return '<span class="note">Không ghi nhận</span>';
    return keys.map(function (k) {
      var entry = mapObj[k];
      var sonList = entry.sons.join(", ");
      return '<span class="tag ' + badgeCls + '">' + (prefix || '') + esc(k) + ' <em>(Sơn: ' + esc(sonList) + ')</em></span>';
    }).join(" ");
  }

  function runDeepCungAnalysis() {
    var out = document.getElementById("pvttDeepResultContainer");
    var yd = window.TraCuuApp.getYearData() || {};
    var tuoiKey = document.getElementById("pvttHoaGiapSelect").value;
    var namKey = document.getElementById("pvttTargetYearSelect").value;
    var cungName = document.getElementById("pvttCungSelect").value;
    var nguyen = (document.getElementById("nguyenSelect") && document.getElementById("nguyenSelect").value) || "Hạ";

    var dTuoi = yd[tuoiKey];
    var dNam = yd[namKey];

    if (!dTuoi || dTuoi.status === "input here") {
      out.innerHTML = '<div class="empty-notice">⚠️ Niên biểu tuổi <strong>' + esc(dTuoi ? dTuoi.name : "") + '</strong> chưa có dữ liệu!</div>';
      return;
    }
    if (!dNam || dNam.status === "input here") {
      out.innerHTML = '<div class="empty-notice">⚠️ Niên biểu năm muốn tra <strong>' + esc(dNam ? dNam.name : "") + '</strong> chưa có dữ liệu!</div>';
      return;
    }

    var deep = analyzeCungDeepDive(dTuoi, dNam, cungName, nguyen);
    var sonsStr = deep.cungInfo.sons.join(" – ");

    // Đánh giá độ hợp/kỵ của Cung này với Hoa Giáp bản mệnh
    var cleanTuoiSons = deep.tuoiProfiles.filter(function (p) { return p.usable; }).map(function (p) { return p.son; });
    var kỵTuoiSons = deep.tuoiProfiles.filter(function (p) { return !p.usable; });

    var html = '<div class="ratio">' +
      '<strong>Hồ sơ đối chiếu:</strong> Tuổi <strong>' + esc(dTuoi.name) + '</strong> × Năm hành sự <strong>' + esc(dNam.name) + '</strong> × <strong>Cung ' + esc(cungName) + ' (' + esc(deep.cungInfo.huong) + ' — gồm 3 sơn: ' + esc(sonsStr) + ')</strong><br>' +
      (cleanTuoiSons.length === 3
        ? '<span class="good">✅ Gốc bản mệnh tuổi ' + esc(dTuoi.name) + ': Cả 3 sơn của Cung ' + esc(cungName) + ' đều hợp mệnh.</span>'
        : '<span class="warning">⛔ Gốc bản mệnh tuổi ' + esc(dTuoi.name) + ': Cung ' + esc(cungName) + ' KỴ BẢN MỆNH tại ' + kỵTuoiSons.length + '/3 sơn (' +
          kỵTuoiSons.map(function (x) { return x.son + ': ' + x.hungs.map(function (h) { return h.name; }).join(", "); }).join(" | ") + ')</span>') +
      '</div>';

    // KHỐI 1: HUNG CÁT CHUNG CỦA CẢ CUNG TRONG NĂM ĐÃ CHỌN
    html += '<div class="section-box" style="border-left:5px solid #be123c;">' +
      '<h4>1. Hung &amp; Cát Chung Của Toàn Cung ' + esc(cungName) + ' (' + esc(sonsStr) + ') Trong Năm ' + esc(dNam.name) + '</h4>' +
      '<p style="margin-bottom:6px;"><strong>⛔ Hung chung toàn cung (Đại sát tầng năm):</strong><br>' + formatMapItems(deep.cungChungHungMap, "tag-hung", "⛔ ") + '</p>' +
      '<p style="margin-bottom:6px;"><strong>⛏️ Hung về Khai Sơn (Động thổ đào bới):</strong><br>' + formatMapItems(deep.cungKhaiSonHungMap, "tag-hung", "⛔ ") + '</p>' +
      '<p style="margin-bottom:6px;"><strong>🛠️ Hung về Tu Phương (Sửa chữa, đặt để tại cung):</strong><br>' + formatMapItems(deep.cungTuPhuongHungMap, "tag-hung", "⛔ ") + '</p>' +
      '<p style="margin-bottom:6px;"><strong>🧭 Hung về Lập Hướng (Xây dựng trên đất không đào bới &amp; Hướng nhìn):</strong><br>' + formatMapItems(deep.cungLapHuongHungMap, "tag-hung", "⛔ ") + '</p>' +
      '<p style="margin-bottom:0;"><strong>✨ Cát khí hiện diện trong cung năm ' + esc(dNam.name) + ':</strong><br>' + formatMapItems(deep.cungCatMap, "tag-cat", "✨ ") + '</p>' +
    '</div>';

    // KHỐI 2: PHÂN TÍCH HUNG SÁT VỀ HƯỚNG CÔNG TRÌNH (TỌA CUNG NÀY & HƯỚNG NHÌN VỀ CUNG NÀY)
    html += '<div class="pvtt-huong-box">' +
      '<h4 style="color:#5b21b6;margin-bottom:6px;">2. Xét Riêng Về HƯỚNG Công Trình (Tọa ' + esc(cungName) + ' — Hướng nhìn về chính ' + esc(cungName) + ' / ' + esc(sonsStr) + ' năm ' + esc(dNam.name) + ')</h4>' +
      '<p style="font-size:.88rem;margin-bottom:6px;">Khi xây cất/đặt công trình tại phương <strong>' + esc(cungName) + '</strong> mà mặt hướng cũng nhìn thẳng về phía <strong>' + esc(cungName) + ' (' + esc(sonsStr) + ')</strong>, mặt tiền công trình sẽ đón trực diện toàn bộ thần sát của hướng đó:</p>';

    deep.namProfiles.forEach(function (np) {
      var huongDirectHungs = np.byGroup.lapHuong.concat(np.byGroup.chung);
      html += '<div style="font-size:.86rem;margin-bottom:5px;padding:6px 8px;border-radius:8px;background:rgba(255,255,255,.65);">' +
        '<strong>• Mặt hướng nhìn về Sơn ' + esc(np.son) + ':</strong> ' +
        (huongDirectHungs.length
          ? '<span class="warning">Phạm trực diện ' + huongDirectHungs.map(function (x) { return x.name + ' [' + x.group + ']'; }).join(", ") + '</span>'
          : '<span class="good">✓ Không phạm Lập Hướng Hung / Hung chung tầng năm</span>') +
        (np.byGroup.tuPhuong.length ? ' <span class="note">(Kèm sát Tu phương tại vị trí đặt: ' + np.byGroup.tuPhuong.map(function (x) { return x.name; }).join(", ") + ')</span>' : '') +
      '</div>';
    });
    html += '</div>';

    // KHỐI 3: HUNG CÁT TỪNG SƠN RIÊNG RẼ (3 SƠN TRONG CUNG)
    html += '<h4 style="margin-top:12px;">3. Chi Tiết Hung / Cát Từng Sơn Riêng Rẽ Trong Cung ' + esc(cungName) + ' (Năm ' + esc(dNam.name) + ' vs Gốc Tuổi ' + esc(dTuoi.name) + ')</h4>';
    html += '<div class="pvtt-grid">';
    deep.namProfiles.forEach(function (np, idx) {
      var tp = deep.tuoiProfiles[idx];
      var isCleanBoth = np.usable && tp.usable;
      html += '<div class="pvtt-son-box ' + (isCleanBoth ? 'ok' : 'bad') + '">' +
        '<div class="pvtt-son-head"><span>Sơn ' + esc(np.son) + '</span>' +
          (isCleanBoth ? '<span class="tag tag-cat">Sạch năm &amp; hợp tuổi</span>' : '<span class="tag tag-hung">Có Hung Sát</span>') +
        '</div>' +
        '<div style="font-size:.82rem;margin-bottom:4px;"><strong>• Gốc tuổi ' + esc(dTuoi.name) + ':</strong> ' +
          (tp.usable ? '<span class="good">Hợp mệnh</span>' : '<span class="warning">Kỵ (' + tp.hungs.map(function (x) { return esc(x.name); }).join(", ") + ')</span>') +
        '</div>' +
        '<div style="font-size:.82rem;margin-bottom:4px;"><strong>• Hung năm ' + esc(dNam.name) + ':</strong> ' +
          (np.hungs.length ? '<span class="warning">' + np.hungs.map(function (x) { return esc(x.name) + ' (' + esc(x.group) + ')'; }).join(", ") + '</span>' : '<span class="good">Không có</span>') +
        '</div>' +
        '<div style="font-size:.82rem;"><strong>• Cát năm ' + esc(dNam.name) + ':</strong> ' +
          (np.cats.length ? np.cats.map(function (c) { return esc(c.name); }).join(", ") : '<em>Không có</em>') +
        '</div>' +
      '</div>';
    });
    html += '</div>';

    // KHỐI 4: DIỄN BIẾN 12 THÁNG (TỪ THÁNG DẦN ĐẾN THÁNG SỬU) — XẾP HẠNG THÁNG HUNG NHẤT VS NHẸ HƠN
    var maxMonths = deep.monthsReport.filter(function (m) { return m.dangerTier === "MAX_DANGER"; });
    var lighterMonths = deep.monthsReport.filter(function (m) { return m.dangerTier === "MODERATE_DANGER" || m.dangerTier === "CLEAN"; });

    html += '<h4 style="margin-top:14px;">4. Biến Động Hung / Cát Qua 12 Tháng (Tháng Giêng/Dần → Tháng Chạp/Sửu) Tại Cung ' + esc(cungName) + ' — Năm ' + esc(dNam.name) + '</h4>';
    html += '<div class="nien-khac-banner" style="background:#fff1f2;border-left-color:#9f1239;color:#881337;">' +
      '<strong>🔥 Tháng Hung Nhất / Nguy hiểm Maximum:</strong> ' +
      (maxMonths.length ? maxMonths.map(function (m) { return 'Tháng ' + m.thangName + ' (' + m.thangChi + ')'; }).join(", ") : 'Không có') +
      '<br><strong>⚠️ Các tháng ít Hung hơn (mức độ nhẹ hơn đỉnh điểm):</strong> ' +
      (lighterMonths.length ? lighterMonths.map(function (m) { return 'Tháng ' + m.thangName + ' (' + m.thangChi + ')'; }).join(", ") : 'Tất cả các tháng đều chịu sát nặng') +
    '</div>';

    deep.monthsReport.forEach(function (mr) {
      var cardCls = mr.dangerTier === "MAX_DANGER" ? "max-danger"
        : (mr.dangerTier === "HIGH_DANGER" ? "high-danger"
        : (mr.dangerTier === "MODERATE_DANGER" ? "mod-danger" : "clean"));

      html += '<div class="pvtt-m-card ' + cardCls + '">' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:6px;font-weight:700;font-size:.92rem;margin-bottom:5px;">' +
          '<span>Tháng ' + esc(mr.thangName) + ' (Tháng ' + mr.thang + ' — Chi ' + esc(mr.thangChi) + ')</span>' +
          '<span>' + mr.dangerLabel + '</span>' +
        '</div>';

      // Chi tiết từng sơn trong tháng này
      mr.sonMonthList.forEach(function (sm) {
        var hList = sm.prof.hungs.map(function (x) { return esc(x.tag); });
        var cList = sm.prof.cats.map(function (x) { return esc(x.name); });
        html += '<div style="font-size:.82rem;margin-bottom:3px;padding-left:8px;border-left:2px solid rgba(0,0,0,.15);">' +
          '<strong>Sơn ' + esc(sm.son) + ':</strong> ' +
          (hList.length ? '<span class="warning">Hung tháng: ' + hList.join(", ") + '</span>' : '<span class="good">Sạch hung tháng</span>') +
          (cList.length ? ' &nbsp;|&nbsp; <span class="good">Cát tháng: ' + cList.join(", ") + '</span>' : '') +
        '</div>';
      });

      html += '</div>';
    });

    // KHỐI 5: LỜI KHUYÊN CỔ PHÁP (BIẾT ĐỂ TRÁNH, KHÔNG TỰ Ý TRẤN YỂM)
    html += '<div class="pvtt-wisdom-box">' +
      '<strong>📜 Nguyên tắc ứng xử cổ pháp:</strong> Dữ liệu trên giúp gia chủ và người xem nắm rõ <strong>chính xác thần sát nào đã hoặc sẽ động chạm</strong> tại Cung <strong>' + esc(cungName) + '</strong> vào thời điểm đã chọn. ' +
      'Nếu quá khứ đã lỡ động thổ, tu sửa hoặc xây cất phạm vào cung/tháng hung kỵ của bản mệnh và lưu niên, nguyên tắc chuẩn là <strong>biết để giữ tĩnh, kiêng tránh kích hoạt hoặc sử dụng khu vực này</strong> — tuyệt đối không tự ý đập phá cải tạo hay bày biện vật phẩm "trấn yểm" bừa bãi khi chưa chọn được đại cát cục hóa giải.' +
    '</div>';

    out.innerHTML = html;
  }

  // ====================== CHẠY LỌC CƠ BẢN & QUÉT ĐA NĂM ======================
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
