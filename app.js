(function () {
  var CONFIG = window.PULSE_CONFIG || {};
  var DATA = window.PULSE_DATA;
  var $ = function (id) { return document.getElementById(id); };

  var state = { lang: "en", category: "ALL", query: "", toolId: null };
  try {
    var saved = localStorage.getItem("pulse-lang");
    state.lang = saved === "en" || saved === "km" ? saved : "vi";
  } catch (e) { state.lang = "vi"; }

  // Bản dịch tiếng Anh: tra theo câu tiếng Việt (i18n-en.js)
  var EN = window.PULSE_EN || {};
  // Bản dịch tiếng Khmer (i18n-km.js): câu chưa dịch hiện tiếng Việt
  var KM = window.PULSE_KM || {}, KMS = window.PULSE_KM_STATIC || {};
  var kmReviewedUnitCopy = {"#/khoa/tc": {"Tổ trưởng: CNĐD. Nguyễn Thị Diễm Phương.": "ប្រធានក្រុម៖ CNĐD. Nguyễn Thị Diễm Phương។"}, "#/khoa/noi-th": {"Hạn chế rượu bia, thuốc lá; tuân thủ điều trị và tái khám đúng hẹn.": "កាត់បន្ថយការពិសាគ្រឿងស្រវឹង និងការជក់បារី។ អនុវត្តតាមផែនការព្យាបាល និងមកពិនិត្យឡើងវិញតាមការណាត់។"}, "#/khoa/lien-ck": {"Làm theo hướng dẫn nhỏ mắt, súc miệng, vệ sinh tai mũi họng sau thủ thuật; không tự ý dụi mắt, cạy vết mổ.": "ក្រោយធ្វើនីតិវិធីព្យាបាល សូមអនុវត្តតាមការណែនាំអំពីការបន្តក់ថ្នាំភ្នែក ការខ្ពុរមាត់ និងការសម្អាតត្រចៀក ច្រមុះ និងបំពង់ក។ កុំញីភ្នែក ឬកេះមុខរបួសវះកាត់ដោយខ្លួនឯង។"}, "#/khoa/ngoai-tq": {"Trước mổ nhịn ăn, uống đúng giờ được dặn; tháo trang sức, răng giả, tẩy sơn móng.": "មុនវះកាត់ សូមឈប់ញ៉ាំ និងផឹកតាមពេលដែលក្រុមព្យាបាលបានណែនាំ។ ដោះគ្រឿងអលង្ការ និងធ្មេញសិប្បនិម្មិត ហើយលុបថ្នាំលាបក្រចក។", "Sau mổ vận động sớm theo hướng dẫn; giữ vết mổ khô, sạch; báo khi vết mổ đau tăng, chảy dịch, sốt.": "ក្រោយវះកាត់ សូមចាប់ផ្តើមធ្វើចលនាឱ្យបានឆាប់តាមការណែនាំ។ រក្សាមុខរបួសឱ្យស្ងួត និងស្អាត។ ប្រាប់បុគ្គលិកសុខាភិបាលបើរបួសឈឺកាន់តែខ្លាំង មានទឹកហូរចេញពីរបួស ឬក្តៅខ្លួន។"}, "#/khoa/ngoai-ct": {"Giữ nẹp, bột đúng tư thế; báo ngay khi chi tê, lạnh, tím, sưng đau tăng.": "រក្សាឧបករណ៍ទប់ ឬពុម្ពម្នាងសិលាឱ្យនៅក្នុងទីតាំងត្រឹមត្រូវ។ ប្រាប់បុគ្គលិកសុខាភិបាលភ្លាមៗ បើដៃឬជើងស្ពឹក ត្រជាក់ ប្រែពណ៌ស្វាយ ឬហើមនិងឈឺកាន់តែខ្លាំង។", "Tập vận động theo hướng dẫn để phòng cứng khớp, huyết khối.": "ហាត់ធ្វើចលនាតាមការណែនាំ ដើម្បីជួយបង្ការសន្លាក់រឹង និងការកកឈាមក្នុងសរសៃឈាម។"}, "#/khoa/ptgmhs": {"Nhịn ăn, uống trước mổ đúng giờ được dặn; báo dị ứng thuốc, tiền sử gây mê.": "មុនវះកាត់ សូមឈប់ញ៉ាំ និងផឹកតាមពេលដែលក្រុមព្យាបាលបានណែនាំ។ ប្រាប់ក្រុមព្យាបាលអំពីអាលែកស៊ីថ្នាំ និងប្រវត្តិធ្លាប់ទទួលថ្នាំសន្លប់។"}, "#/khoa/duoc": {"Kiểm tra tên thuốc, số lượng khi nhận; hỏi lại cách dùng; không tự mua thêm thuốc khi chưa hỏi bác sĩ.": "ពេលទទួលថ្នាំ សូមពិនិត្យឈ្មោះថ្នាំ និងចំនួនថ្នាំ ហើយសួរបញ្ជាក់ពីរបៀបប្រើ។ កុំទិញថ្នាំបន្ថែមដោយខ្លួនឯង មុនពេលសួរគ្រូពេទ្យ។"}, "#/khoa/ksnk": {"Rửa tay đúng cách; đeo khẩu trang khi ho, sốt; bỏ rác đúng thùng theo màu.": "លាងដៃឱ្យបានត្រឹមត្រូវ។ ពាក់ម៉ាសពេលក្អក ឬក្តៅខ្លួន។ ចោលសំរាមក្នុងធុងត្រឹមត្រូវតាមពណ៌។"}, "#/khoa/dinh-duong": {"Ăn theo chế độ bệnh lý bác sĩ chỉ định; báo trước khi mang thức ăn từ ngoài vào cho người bệnh ăn kiêng.": "បរិភោគតាមរបបអាហារសម្រាប់ជំងឺដែលគ្រូពេទ្យបានកំណត់។ ប្រាប់បុគ្គលិកជាមុន បើចង់យកអាហារពីខាងក្រៅឱ្យអ្នកជំងឺដែលត្រូវតមអាហារមួយចំនួន។"}};
  var approvedUnitAdvice = {"#/khoa/tc": {"Trước tiêm: tiếp đón, đo nhiệt độ, cân nặng, nhịp thở, hỗ trợ bác sĩ khám sàng lọc; thực hiện “3 kiểm tra, 5 đối chiếu” và công khai vắc xin (tên, hạn dùng, tình trạng lọ) cho người nhà xem trước khi tiêm.": {"vi": "Trước tiêm: người tiêm được khám sàng lọc và tư vấn. Nhân viên y tế cho người tiêm hoặc người đưa trẻ đi tiêm xem lọ vắc xin trước khi tiêm.", "en": "Before vaccination, the person receiving the vaccine is screened and offered advice. Staff show the vaccine vial to the recipient or the person accompanying the child before giving the vaccine.", "km": "មុនចាក់វ៉ាក់សាំង អ្នកទទួលវ៉ាក់សាំងនឹងត្រូវបានពិនិត្យ និងទទួលការណែនាំ។ បុគ្គលិកសុខាភិបាលបង្ហាញដបវ៉ាក់សាំងដល់អ្នកទទួលវ៉ាក់សាំង ឬអ្នកនាំកុមារមកចាក់ មុនពេលចាក់។"}, "Trong khi tiêm: chuẩn bị dụng cụ vô khuẩn, pha hồi chỉnh vắc xin đúng kỹ thuật, tiêm đúng đường, đúng liều, thao tác nhẹ nhàng.": {"vi": "Khi tiêm: nhân viên y tế kiểm tra vắc xin và thực hiện tiêm theo chỉ định, đúng quy trình chuyên môn.", "en": "At vaccination, staff check the vaccine and administer it as prescribed, following the appropriate clinical procedure.", "km": "ពេលចាក់វ៉ាក់សាំង បុគ្គលិកសុខាភិបាលពិនិត្យវ៉ាក់សាំង និងចាក់តាមវេជ្ជបញ្ជា និងតាមនីតិវិធីវិជ្ជាជីវៈ។"}, "Theo dõi trẻ tại nhà trong 24–48 giờ đầu: nhiệt độ, ăn, ngủ, chỗ tiêm.": {"vi": "Sau tiêm: ở lại điểm tiêm để được theo dõi ít nhất 30 phút. Về nhà, tiếp tục theo dõi trẻ ít nhất 24 giờ và làm theo hướng dẫn đã nhận.", "en": "After vaccination, stay at the vaccination site for observation for at least 30 minutes. At home, continue to monitor your child for at least 24 hours and follow the instructions you were given.", "km": "ក្រោយចាក់វ៉ាក់សាំង សូមស្នាក់នៅកន្លែងចាក់យ៉ាងតិច ៣០ នាទី ដើម្បីឱ្យបុគ្គលិកតាមដាន។ ពេលត្រឡប់ទៅផ្ទះ សូមបន្តតាមដានកុមារយ៉ាងតិច ២៤ ម៉ោង និងអនុវត្តតាមការណែនាំដែលបានទទួល។"}, "Sốt nhẹ, sưng đau tại chỗ tiêm là phản ứng thường gặp; cho trẻ bú, uống nhiều hơn, không đắp, chườm gì lên chỗ tiêm.": {"vi": "Trẻ có thể sốt nhẹ hoặc đau chỗ tiêm. Theo dõi theo hướng dẫn đã nhận và liên hệ nhân viên y tế nếu có phản ứng bất thường hoặc khiến gia đình lo lắng.", "en": "Your child may have a mild fever or soreness where the vaccine was given. Follow the monitoring instructions and contact a healthcare professional if a reaction is unexpected or worries you.", "km": "កុមារអាចក្តៅខ្លួនស្រាល ឬឈឺត្រង់កន្លែងចាក់។ សូមតាមដានតាមការណែនាំដែលបានទទួល និងទាក់ទងបុគ្គលិកសុខាភិបាល បើមានប្រតិកម្មមិនធម្មតា ឬធ្វើឱ្យគ្រួសារព្រួយបារម្ភ។"}, "Đưa trẻ đến cơ sở y tế gần nhất ngay khi sốt cao, quấy khóc kéo dài, phát ban, khó thở, tím tái hoặc li bì.": {"vi": "Nếu trẻ khó thở, tím tái, sưng môi hoặc họng, hoặc khó đánh thức, gọi 115 ngay. Khoa Cấp cứu Bệnh viện Đa khoa Nhật Tân tiếp nhận 24/24. Nếu trẻ sốt cao, quấy khóc kéo dài hoặc phát ban, liên hệ cơ sở y tế ngay để được đánh giá.", "en": "If your child has difficulty breathing, turns blue, has swelling of the lips or throat, or is hard to wake, call 115 immediately. The Emergency Department at Nhat Tan General Hospital is open 24 hours a day. If your child has a high fever, cries for a prolonged period or develops a rash, contact a healthcare facility promptly for assessment.", "km": "បើកុមារពិបាកដកដង្ហើម ប្រែពណ៌ស្វាយខៀវ ហើមបបូរមាត់ ឬបំពង់ក ឬពិបាកដាស់ឱ្យភ្ញាក់ សូមទូរសព្ទទៅលេខ ១១៥ ភ្លាមៗ។ ផ្នែកសង្គ្រោះបន្ទាន់នៃមន្ទីរពេទ្យពហុព្យាបាល ញ៉ាត់តឹន ទទួលអ្នកជំងឺ ២៤ ម៉ោងក្នុងមួយថ្ងៃ។ បើកុមារក្តៅខ្លួនខ្លាំង យំយូរមិនឈប់ ឬមានកន្ទួល សូមទាក់ទងមណ្ឌលសុខាភិបាលភ្លាមៗ ដើម្បីទទួលការវាយតម្លៃ។"}}, "#/khoa/tnt": {"Lọc máu HDF Online giúp tăng hiệu quả loại bỏ chất độc phân tử trung bình.": {"vi": "Bộ phận thực hiện lọc máu HDF Online cho người bệnh đủ điều kiện, theo chỉ định chuyên môn.", "en": "The unit provides online haemodiafiltration (HDF) for eligible patients when clinically indicated.", "km": "ផ្នែកនេះផ្តល់សេវាលាងឈាមតាមបច្ចេកទេស HDF Online ដល់អ្នកជំងឺដែលមានលក្ខខណ្ឌសមស្រប តាមការកំណត់របស់ក្រុមព្យាបាល។"}, "Dinh dưỡng hợp lý: hạn chế muối, kali, phospho; kiểm soát lượng nước uống hằng ngày.": {"vi": "Khi lọc máu, hỏi đội điều trị về lượng muối, kali, phospho và dịch phù hợp với kết quả xét nghiệm và tình trạng của mình.", "en": "If you are on dialysis, ask your care team about the amount of salt, potassium, phosphorus and fluid that is right for your test results and health needs.", "km": "បើអ្នកកំពុងលាងឈាម សូមសួរក្រុមព្យាបាលអំពីបរិមាណអំបិល ប៉ូតាស្យូម ផូស្វ័រ និងជាតិទឹកដែលសមស្របនឹងលទ្ធផលពិនិត្យ និងស្ថានភាពសុខភាពរបស់អ្នក។"}}};
  function unitAdvice(s) { var byRoute = approvedUnitAdvice[location.hash.replace(/\/$/, "")]; return byRoute && Object.prototype.hasOwnProperty.call(byRoute, s) ? byRoute[s][state.lang] : null; }
  function tr(s) {
    if (typeof s !== "string") return s;
    var advice = unitAdvice(s); if (advice) return advice;
    if (state.lang === "en") {
      if (s === "Video: Phương châm giao tiếp – SBAR và AIDET") return "Video: Communication principles: SBAR and AIDET";
      return EN[s] || s;
    }
    if (state.lang === "km") { var reviewed = kmReviewedUnitCopy[location.hash.replace(/\/$/, "")]; if (reviewed && Object.prototype.hasOwnProperty.call(reviewed, s)) return reviewed[s]; var gi = /^#\/khoa\/noi-th\/?$/.test(location.hash) ? window.PULSE_GI_KM_COPY || {} : {}; return gi[s] || KM[s] || s; }
    return s;
  }
  // Câu ghép có số: dịch theo mẫu
  var KMP = [
    [/^Có (\d+) bài phù hợp\.$/, "មានអត្ថបទ $1 ត្រូវគ្នា។"],
    [/^Có (\d+) bài\. Chọn nhóm chủ đề hoặc khoa bên dưới\.$/, "មានអត្ថបទ $1។ ជ្រើសក្រុមប្រធានបទ ឬផ្នែកខាងក្រោម។"],
    [/^Xem thêm (\d+) tin$/, "មើលព័ត៌មាន $1 ទៀត"], [/^Xem thêm (\d+) chủ đề$/, "មើលប្រធានបទ $1 ទៀត"],
    [/^Xem thêm (\d+) hoạt động$/, "មើលសកម្មភាព $1 ទៀត"], [/^Xem thêm (\d+) bài$/, "មើលអត្ថបទ $1 ទៀត"],
    [/^Xem (\d+) bước$/, "មើល $1 ជំហាន"], [/^Tất cả khoa, bộ phận \((\d+) bài\)$/, "គ្រប់ផ្នែក ($1 អត្ថបទ)"],
    [/^Phòng khám chuyên khoa \((\d+)\)$/, "បន្ទប់ពិនិត្យឯកទេស ($1)"], [/^Bài giáo dục sức khỏe \((\d+)\)$/, "អត្ថបទអប់រំសុខភាព ($1)"],
    [/^Nguồn tham khảo \((\d+)\) — bấm để xem$/, "ឯកសារយោង ($1) — ចុចដើម្បីមើល"]
  ];
  function kmL(vi) {
    if (KM[vi]) return KM[vi];
    for (var i = 0; i < KMP.length; i++) if (KMP[i][0].test(vi)) return vi.replace(KMP[i][0], KMP[i][1]);
    return vi;
  }
  function L(vi, en) { return state.lang === "en" ? en : (state.lang === "km" ? kmL(vi) : vi); }
  (function fillEn(o) {
    if (!o || typeof o !== "object") return;
    if (Array.isArray(o)) { o.forEach(fillEn); return; }
    // Artwork variants already contain exact image paths and captions.
    if (o.vi && o.vi.img && o.en && o.en.img && o.km && o.km.img) return;
    if ("vi" in o && "en" in o) {
      if (typeof o.vi === "string") o.km = KM[o.vi] || o.vi;
      else if (Array.isArray(o.vi)) o.km = o.vi.map(function (x) { return KM[x] || x; });
      else if (o.vi && typeof o.vi === "object") { o.km = {}; Object.keys(o.vi).forEach(function (k) { var v = o.vi[k]; o.km[k] = typeof v === "string" ? (KM[v] || v) : v; }); }
      if (typeof o.vi === "string") o.en = EN[o.vi] || (o.en && o.en !== o.vi ? o.en : o.vi);
      else if (Array.isArray(o.vi)) { var own = Array.isArray(o.en) ? o.en : []; o.en = o.vi.map(function (x, i) { return EN[x] || (own[i] && own[i] !== x ? own[i] : x); }); }
      else if (o.vi && typeof o.vi === "object") Object.keys(o.vi).forEach(function (k) {
        var v = o.vi[k];
        if (typeof v === "string" && EN[v]) o.en[k] = EN[v];
      });
      return;
    }
    Object.keys(o).forEach(function (k) { fillEn(o[k]); });
  })(DATA);

  DATA.i18n.km = Object.assign({}, DATA.i18n.vi, window.PULSE_KM_UI || {});
  // Bài có bản tiếng Khmer: 3 điều cần nhớ trên thẻ bài cũng hiện tiếng Khmer
  (function () {
    var G = window.PULSE_GDSK_KM || {};
    (DATA.gdsk && DATA.gdsk.topics || []).forEach(function (tp) {
      var k = G[tp.slug]; if (!k || !k.remember) return;
      (tp.points || []).forEach(function (p, i) { if (k.remember[i] && !KM[p]) KM[p] = k.remember[i]; });
      if (tp.article && tp.article.remember) tp.article.remember.forEach(function (p, i) { if (k.remember[i] && !KM[p]) KM[p] = k.remember[i]; });
    });
  })();
  function t(key) { return DATA.i18n[state.lang][key]; }

  function el(tag, props, children) {
    var node = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      if (k === "text") node.textContent = props[k];
      else if (k === "style") node.setAttribute("style", props[k]);
      else if (k === "class") node.className = props[k];
      else node.setAttribute(k, props[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  function formatDate(day) {
    var p = String(day).split("-");
    return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : day;
  }

  var BOLT = '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z"/></svg>';

  function matches(query, texts) {
    if (!query) return true;
    var q = query.toLowerCase();
    return texts.some(function (s) { return s.toLowerCase().indexOf(q) !== -1; });
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    document.title = t("pageTitle");
    document.querySelector('meta[name="description"]').setAttribute("content", t("metaDescription"));
    document.querySelectorAll("[data-i18n]").forEach(function (n) { n.textContent = t(n.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (n) { n.setAttribute("placeholder", t(n.getAttribute("data-i18n-placeholder"))); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (n) { n.setAttribute("aria-label", t(n.getAttribute("data-i18n-aria"))); });
    document.querySelectorAll("[data-en]").forEach(function (n) {
      if (n.dataset.vi == null) n.dataset.vi = n.innerHTML;
      var en = n.getAttribute("data-en");
      n.innerHTML = state.lang === "en" ? en : (state.lang === "km" ? (n.getAttribute("data-km") || KMS[en] || n.dataset.vi) : n.dataset.vi);
    });
    ["aria-label", "alt", "placeholder"].forEach(function (a) {
      document.querySelectorAll("[data-en-" + a + "]").forEach(function (n) {
        var k = "vi" + a.replace("-", "");
        if (n.dataset[k] == null) n.dataset[k] = n.getAttribute(a);
        var ea = n.getAttribute("data-en-" + a);
        n.setAttribute(a, state.lang === "en" ? ea : (state.lang === "km" ? (n.getAttribute("data-km-" + a) || KMS[ea] || n.dataset[k]) : n.dataset[k]));
      });
    });
    // Select communication artwork and the matching A4 file in the current language.
    ["src", "href"].forEach(function (key) {
      document.querySelectorAll("[data-comm-km-" + key + "], [data-comm-en-" + key + "]").forEach(function (n) {
        var base = "data-comm-base-" + key;
        if (!n.hasAttribute(base)) n.setAttribute(base, n.getAttribute(key));
        var next = n.getAttribute("data-comm-" + state.lang + "-" + key) || n.getAttribute(base);
        if (next !== n.getAttribute(key)) n.setAttribute(key, next);
      });
    });
    document.querySelectorAll(".comm-toggle").forEach(updateCommToggleLabel);
    var lb = $("lang-btn");
    lb.value = state.lang;
    lb.setAttribute("aria-label", "Ngôn ngữ / Language / ភាសា");
    lb.setAttribute("title", lb.getAttribute("aria-label"));
    var kn = $("km-note");
    if (kn) { kn.hidden = state.lang !== "km"; kn.textContent = KM.__kmNote || ""; }
  }

  function renderTabs() {
    var box = $("tabs");
    box.textContent = "";
    ["ALL"].concat(Object.keys(DATA.categories)).forEach(function (key) {
      var color = key === "ALL" ? "#0b4f9c" : DATA.categories[key].color;
      var label = key === "ALL" ? t("allTab") : DATA.categories[key].label[state.lang];
      var b = el("button", { class: "tab", type: "button", style: "--c:" + color, "aria-pressed": String(state.category === key), text: label });
      b.addEventListener("click", function () { state.category = key; renderTabs(); renderNews(); });
      box.appendChild(b);
    });
  }

  var newsAll = false;
  function renderNews() {
    var disclosure=$("nt-discover-news"); if(disclosure&&!disclosure.open)return;
    var list = $("news-list");
    list.textContent = "";
    var shown = DATA.news.filter(function (n) {
      return (state.category === "ALL" || n.category === state.category) &&
        matches(state.query, [n.title[state.lang], n.summary[state.lang]]);
    });
    var nb = window.innerWidth < 640 ? 3 : 4;
    var lim = (newsAll || state.query) ? shown.length : nb;
    shown.slice(0, lim).forEach(function (n) { list.appendChild(newsCard(n)); });
    $("news-empty").hidden = shown.length > 0;
    var nm = $("news-more");
    if (nm) { nm.hidden = shown.length <= nb || !!state.query; nm.textContent = newsAll ? L("Thu gọn", "Show less") : L("Xem thêm " + (shown.length - nb) + " tin", "Show " + (shown.length - nb) + " more"); }
  }

  // Small editorial illustrations, paired with the topic of each news card.
  var NEWS_ART = {
    heart: '<path fill="#ff8d75" d="M32 51 13 34c-14-14 4-27 15-17l4 4 4-4c11-10 29 3 15 17Z"/><path fill="#ffb39f" d="M15 27c0-9 11-13 17-6l-4-4c-7-6-16-2-16 7 0 4 2 7 5 10-2-3-2-5-2-7Z"/><path d="M18 32h8l4-7 4 13 4-6h8" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    chat: '<path fill="#82dafa" d="M30 28h17a9 9 0 0 1 9 9v5a9 9 0 0 1-9 9h-3l-8 5v-5h-6a8 8 0 0 1-8-8v-7a8 8 0 0 1 8-8Z"/><path fill="#f7fdff" d="M17 13h22a9 9 0 0 1 9 9v8a9 9 0 0 1-9 9H24l-9 6v-7a9 9 0 0 1-7-9v-7a9 9 0 0 1 9-9Z"/><path d="M24 23c1-5 10-5 10 0 0 3-5 4-5 7m0 4h.01" fill="none" stroke="#1b64ae" stroke-width="3" stroke-linecap="round"/>',
    book: '<path fill="#a8c5ff" d="M9 19h46v30H39l-7 4-7-4H9Z"/><path fill="#fff" d="M12 14c8-3 15-2 20 4v31c-6-5-13-6-20-4Zm40 0c-8-3-15-2-20 4v31c6-5 13-6 20-4Z"/><path d="M18 22c4-1 6 0 9 2m-9 5c4-1 6 0 9 2m10-7c3-2 5-3 9-2m-9 9c3-2 5-3 9-2" fill="none" stroke="#7252ba" stroke-width="2" stroke-linecap="round"/>',
    activity: '<rect x="11" y="15" width="42" height="31" rx="7" fill="#e9fbff"/><path d="M17 31h8l4-8 6 14 4-6h8" fill="none" stroke="#177bbc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path fill="#88d9fb" d="M27 46h10v5h8v3H19v-3h8Z"/>',
    vaccine: '<path d="m37 11 15 15m-6-12-7 7m-6-4 14 14M20 44l-7 7" stroke="#ecfeff" fill="none" stroke-width="4" stroke-linecap="round"/><path fill="#91eadb" d="m19 34 14-14 12 12-14 14a5 5 0 0 1-7 0l-5-5a5 5 0 0 1 0-7Z"/><path d="m31 24 5 5m-10 0 5 5m-10 0 5 5" stroke="#166b70" fill="none" stroke-width="2.3" stroke-linecap="round"/>',
    drop: '<path fill="#ff8ea2" d="M32 10C25 20 16 28 16 38a16 16 0 0 0 32 0c0-10-9-18-16-28Z"/><path d="M23 36c-1 6 2 10 7 11" fill="none" stroke="#ffe9ed" stroke-width="3" stroke-linecap="round"/><path d="M39 31v12m-6-6h12" fill="none" stroke="white" stroke-width="3" stroke-linecap="round"/>',
    award: '<path fill="#93e3c3" d="m20 31-5 24 11-5 6 5 5-22Zm24 0 5 24-11-5-6 5-5-22Z"/><circle cx="32" cy="27" r="17" fill="#ffd778"/><circle cx="32" cy="27" r="12" fill="#fff1b9"/><path d="m26 27 4 4 8-9" fill="none" stroke="#178164" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  function newsArtKey(n) {
    var byUrl = { "#/hoidap": "chat", "#/daotao": "book", "#/khoa/tc": "vaccine", "#/khoa/tnt": "drop" };
    var byCategory = { SUCKHOE: "heart", HOATDONG: "activity", DAOTAO: "book", CHATLUONG: "award" };
    return byUrl[n.url] || byCategory[n.category] || "activity";
  }
  function newsIllustration(key) {
    return '<svg class="news-illustration" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle cx="32" cy="32" r="27" fill="#fff" opacity=".13"/><path d="M52 10v8m-4-4h8M11 46v6m-3-3h6" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".65"/>' + NEWS_ART[key] + '</svg>';
  }
  function newsCard(n) {
      var cat = DATA.categories[n.category];
      var thumb = el("div", { class: "news-thumb", "aria-hidden": "true" });
      var artKey = newsArtKey(n);
      thumb.innerHTML = newsIllustration(artKey);
      var photoCell = ({ heart: 0, chat: 1, book: 2, activity: 3, vaccine: 4, drop: 5, award: 6 })[artKey];
      if (n.url === "#/khoa/yhct") photoCell = 7;
      var photo = el("img", {
        class: "news-photo", src: "news-photo-grid.webp", alt: "", width: "768", height: "768",
        decoding: "async", loading: "lazy",
        style: "--photo-x:" + (-(photoCell % 3) * 100) + "%;--photo-y:" + (-Math.floor(photoCell / 3) * 100) + "%"
      });
      photo.addEventListener("load", function () { thumb.title = L("Ảnh minh họa tạo bằng AI", "AI-generated illustrative image"); }, { once: true });
      photo.addEventListener("error", function () { photo.remove(); }, { once: true });
      thumb.appendChild(photo);
      var body = el("div", { class: "news-body" }, [
        el("div", { class: "news-meta" }, [
          el("span", { class: "tag", text: cat.label[state.lang] }),
          n.date ? el("time", { class: "news-time", datetime: n.date, text: formatDate(n.date) }) : null,
        ]),
        el("div", { class: "news-title", text: n.title[state.lang] }),
        el("div", { class: "news-summary", text: n.summary[state.lang] }),
      ]);
      var card = n.url
        ? (n.url.charAt(0) === "#" ? el("a", { class: "news-card", href: n.url, style: "--c:" + cat.color }, [thumb, body]) : el("a", { class: "news-card", href: n.url, target: "_blank", rel: "noopener noreferrer", style: "--c:" + cat.color }, [thumb, body]))
        : el("article", { class: "news-card", style: "--c:" + cat.color }, [thumb, body]);
      return card;
  }

  function latestNews() {
    return DATA.news.reduce(function (best, n) { return !best || (n.date || "") > (best.date || "") ? n : best; }, null);
  }

  function renderHot() {
    var n = latestNews();
    $("hot-title").textContent = n ? n.title[state.lang] : "";
    var link = $("hot-link");
    var url = (n && n.url) || "#news-section";
    link.setAttribute("href", url);
    if (/^https:\/\//.test(url)) { link.setAttribute("target", "_blank"); link.setAttribute("rel", "noopener noreferrer"); }
    else { link.removeAttribute("target"); link.removeAttribute("rel"); }
  }

  function money(v) {
    if (typeof v === "string") return v;
    var txt = v < 1 ? v.toFixed(2) : String(v);
    return "$" + (state.lang === "vi" ? txt.replace(".", ",") : txt);
  }

  function renderPricing() {
    var body = $("price-body");
    if (!body) return;
    body.textContent = "";
    (DATA.pricing || []).forEach(function (r) {
      var src = r.url ? el("a", { href: r.url, target: "_blank", rel: "noopener noreferrer", class: "price-src", text: t("priceSource") }) : null;
      var noteCell = el("td", { class: "price-note" }, [r.note ? document.createTextNode(r.note[state.lang] + (src ? " · " : "")) : null, src]);
      body.appendChild(el("tr", {}, [
        el("th", { scope: "row" }, [document.createTextNode(tr(r.model)), el("span", { class: "maker-sm", text: tr(r.maker) })]),
        el("td", { class: "col-maker", text: tr(r.maker) }),
        el("td", { class: "num", "data-label": t("priceIn"), text: money(r.input) }),
        el("td", { class: "num", "data-label": t("priceOut"), text: money(r.output) }),
        t("priceNoteCol") ? noteCell : null,
      ]));
    });
    var noteHead = document.querySelector(".price-table thead th:last-child");
    if (noteHead) noteHead.hidden = !t("priceNoteCol");
    $("price-note").textContent = t("priceNote") + " " + formatDate(DATA.pricingUpdated) + ".";
  }

  function renderNotices() {
    var list = $("notice-list");
    list.textContent = "";
    (DATA.notices || []).forEach(function (x) {
      list.appendChild(el("li", {}, [
        el("time", { class: "news-time", datetime: x.date, text: formatDate(x.date) }),
        el("p", { text: x.text[state.lang] }),
      ]));
    });
  }


  // ---- Tin, thông báo từ Google Sheet (Ban biên tập) ----
  function parseCSV(text) {
    var rows = [], row = [], f = "", q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c === '"') q = true;
      else if (c === ",") { row.push(f); f = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(f); rows.push(row); row = []; f = ""; }
      else f += c;
    }
    if (f || row.length) { row.push(f); rows.push(row); }
    return rows;
  }
  function plain(s) { return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().trim(); }
  function newsTitleKey(s) { return plain(s).replace(/[^a-z0-9]+/g, " ").trim(); }
  function sheetDate(s) {
    s = String(s || "").trim();
    var m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s);
    if (m) return m[1] + "-" + ("0" + m[2]).slice(-2) + "-" + ("0" + m[3]).slice(-2);
    m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(s);
    if (!m) return "";
    var a = +m[1], b = +m[2], d = a, mo = b;
    if (b > 12 && a <= 12) { d = b; mo = a; }
    if (mo < 1 || mo > 12 || d < 1 || d > 31) return "";
    return m[3] + "-" + ("0" + mo).slice(-2) + "-" + ("0" + d).slice(-2);
  }
  function safeUrl(u) { u = String(u || "").trim(); return /^(https:\/\/|#\/)/.test(u) ? u : ""; }
  function loadSheetNews() {
    var id = (window.PULSE_CONFIG || {}).newsSheetId;
    if (!id || !window.fetch) return;
    fetch("https://docs.google.com/spreadsheets/d/" + encodeURIComponent(id) + "/gviz/tq?tqx=out:csv&headers=1", { credentials: "omit" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (txt) {
        var rows = parseCSV(txt).slice(1), catByLabel = {}, addN = [], addT = [];
        Object.keys(DATA.categories).forEach(function (k) { catByLabel[plain(DATA.categories[k].label.vi)] = k; });
        var arch = DATA.newsArchive || {}, seen = Object.create(null), seenNotices = Object.create(null);
        DATA.news.concat(arch.news || []).forEach(function (n) { seen[newsTitleKey(n.title.vi)] = 1; });
        (DATA.notices || []).concat(arch.notices || []).forEach(function (n) { seenNotices[newsTitleKey(n.text.vi)] = 1; });
        rows.sort(function (a, b) { return sheetDate(b[0]).localeCompare(sheetDate(a[0])); }).forEach(function (r) {
          if (plain(r[6]) !== "da duyet") return;
          var date = sheetDate(r[0]), title = String(r[3] || "").trim(), key = newsTitleKey(title);
          if (!date || !key) return;
          if (plain(r[1]) === "thong bao") {
            if (seenNotices[key]) return;
            seenNotices[key] = 1;
            addT.push({ date: date, text: { vi: title, en: EN[title] || title, km: KM[title] || title } });
            return;
          }
          if (seen[key]) return;
          seen[key] = 1;
          var sum = String(r[4] || "").trim();
          addN.push({ category: catByLabel[plain(r[2])] || "HOATDONG", title: { vi: title, en: EN[title] || title, km: KM[title] || title }, summary: { vi: sum, en: EN[sum] || sum, km: KM[sum] || sum }, url: safeUrl(r[5]), date: date });
        });
        if (!addN.length && !addT.length) return;
        var byDate = function (a, b) { return (b.date || "").localeCompare(a.date || ""); };
        DATA.news = addN.concat(DATA.news).sort(byDate);
        siteSearchIndex=null; if (siteQuery) renderSiteSearch();
        DATA.notices = addT.concat(DATA.notices || []).sort(byDate);
        renderNews(); renderNotices(); renderHot(); renderTopics();
      })
      .catch(function () { /* giữ nội dung sẵn có */ });
  }

  function renderTopics() {
    [["topic-list", true], ["footer-topics", false]].forEach(function (cfg) {
      var list = $(cfg[0]);
      list.textContent = "";
      Object.keys(DATA.categories).forEach(function (key) {
        var cat = DATA.categories[key];
        var count = DATA.news.filter(function (n) { return n.category === key; }).length;
        var a = el("a", { href: "#/topic/" + key.toLowerCase(), style: "--c:" + cat.color }, [
          cfg[1] ? el("span", { class: "topic-dot" }) : null,
          el("span", { class: "topic-name", text: cat.label[state.lang] }),
          cfg[1] ? el("span", { class: "topic-count", text: count + " " + t("topicStories") }) : null,
        ]);
        list.appendChild(el("li", {}, [a]));
      });
    });
  }

  // Mục lục GDSK theo khoa: một bài có thể nằm trong mục lục nhiều khoa (DATA.mucluc[mã khoa]).
  function unitCodeOf(name) {
    var c = null;
    (DATA.departments || []).forEach(function (g) { g.units.forEach(function (u) { if (u.name === name) c = u.page; }); });
    return c;
  }
  function mucluc(name) { var c = unitCodeOf(name); return (c && DATA.mucluc && DATA.mucluc[c]) || null; }
  function topicBySlug(sl) { return DATA.gdsk.topics.filter(function (x) { return x.slug === sl; })[0]; }
  function unitTopics(name) {
    var m = mucluc(name), out = [], seen = {};
    if (m) m.items.forEach(function (it) { var tp = topicBySlug(it.slug); if (tp && !seen[tp.slug]) { seen[tp.slug] = 1; out.push(tp); } });
    DATA.gdsk.topics.forEach(function (tp) { if (tp.khoa === name && !seen[tp.slug]) { seen[tp.slug] = 1; out.push(tp); } });
    return out;
  }
  function inUnit(tp, name) { return unitTopics(name).indexOf(tp) >= 0; }
  function unitsOfTopic(tp) {
    var res = [];
    (DATA.departments || []).forEach(function (g) { g.units.forEach(function (u) {
      if (u.name !== tp.khoa && DATA.mucluc && DATA.mucluc[u.page] && DATA.mucluc[u.page].items.some(function (it) { return it.slug === tp.slug; })) res.push(u);
    }); });
    return res;
  }
  var gdskGroup = "all", gdskAll = false; var gdskKhoa = "all"; var gdskQ = "";
  function fold(s) { return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d"); }
  function foldMatch(q, texts) {
    if (!q) return 1;
    if (/[\u1780-\u17ff]/.test(q)) {
      var cleanKm = function (s) {
        return String(s || "").toLowerCase().normalize("NFC").replace(/[\u200b-\u200d\u2060\ufeff]/g, "")
          .replace(/ទើបនឹងកើត/g, "ទើបកើត");
      };
      var queryKm = cleanKm(q).trim().split(/\s+/).filter(Boolean);
      var fieldsKm = texts.map(cleanKm);
      return queryKm.filter(function (w) {
        return fieldsKm.some(function (s) { return s.indexOf(w) !== -1; });
      }).length;
    }
    var raw = texts.join(" ").toLowerCase(), tokR = raw.split(/[^\p{L}\p{N}]+/u), tokF = fold(raw).split(/[^a-z0-9]+/);
    return q.toLowerCase().split(/\s+/).filter(Boolean).filter(function (w) {
      var toks = fold(w) === w ? tokF : tokR;
      return toks.some(function (t) { return w.length <= 3 ? t === w : t.indexOf(w) === 0; });
    }).length;
  }
  // Brief, patient-facing descriptions; unit membership comes from DATA.departments.
  var careRoleInfo = {
    "ĐD": ["Điều dưỡng", "Theo dõi và chăm sóc người bệnh; hướng dẫn người bệnh và gia đình trong thời gian điều trị và khi ra viện.", "Monitor and care for patients, and guide patients and families during treatment and at discharge.", "តាមដាន និងថែទាំអ្នកជំងឺ ព្រមទាំងណែនាំអ្នកជំងឺ និងក្រុមគ្រួសារអំឡុងពេលព្យាបាល និងពេលចេញពីមន្ទីរពេទ្យ។"],
    "HS": ["Hộ sinh", "Theo dõi chuyển dạ, chăm sóc mẹ và trẻ sơ sinh; tư vấn chăm sóc sau sinh và nuôi con bằng sữa mẹ.", "Monitor labor, care for mothers and newborns, and offer guidance on postnatal care and breastfeeding.", "តាមដានការឈឺពោះសម្រាល ថែទាំម្តាយ និងទារកទើបកើត ព្រមទាំងផ្តល់ដំបូន្មានអំពីការថែទាំក្រោយសម្រាល និងការបំបៅដោះកូន។"],
    "KTY": ["Kỹ thuật y", "Thực hiện các kỹ thuật y tế theo chuyên môn của từng đơn vị, như xét nghiệm, chẩn đoán hình ảnh hoặc phục hồi chức năng.", "Perform medical procedures appropriate to the unit, such as laboratory tests, diagnostic imaging or rehabilitation.", "អនុវត្តបច្ចេកទេសវេជ្ជសាស្ត្រតាមជំនាញរបស់ផ្នែកនីមួយៗ ដូចជា ការធ្វើតេស្តមន្ទីរពិសោធន៍ ការថតរូបភាពរោគវិនិច្ឆ័យ ឬការស្តារនីតិសម្បទា។"]
  };
  function unitCareRoles(unit) {
    var codes = (unit.roles || []).filter(function (code) { return Object.prototype.hasOwnProperty.call(careRoleInfo, code); });
    if (!codes.length) return null;
    var title = state.lang === "km" ? "តួនាទីវិជ្ជាជីវៈ" : L("Vai trò chuyên môn", "Care team roles");
    return el("section", { class: "unit-care-roles" }, [
      el("h4", { text: title }),
      el("ul", { class: "role-items" }, codes.map(function (code) {
        var role = careRoleInfo[code];
        var desc = role[state.lang === "en" ? 2 : state.lang === "km" ? 3 : 1];
        if (code === "KTY" && unit.page === "yhct") desc = chooseCopy(
          "Thực hiện các thủ thuật theo chỉ định của bác sĩ, lượng giá chức năng của từng người bệnh và hướng dẫn các bài tập phục hồi chức năng tại nhà.",
          "Carries out procedures as ordered by the doctor, assesses each patient's functional abilities and teaches rehabilitation exercises to do at home.",
          "អនុវត្តនីតិវិធីតាមវេជ្ជបញ្ជា វាយតម្លៃសមត្ថភាពមុខងាររបស់អ្នកជំងឺម្នាក់ៗ និងណែនាំលំហាត់ស្តារនីតិសម្បទាដែលអាចធ្វើនៅផ្ទះ។"
        );
        var lab = window.PULSE_LAB_UPDATE;
        if (lab && code === "KTY" && unit.page === "xet-nghiem") desc = labText(lab.copy[0]);
        return el("li", {}, [el("strong", { text: tr(role[0]) + ": " }), document.createTextNode(desc)]);
      }))
    ]);
  }
  var unitLeadTitles = {
    "Trưởng phòng Điều dưỡng": ["Head of Nursing", "ប្រធានការិយាល័យគិលានុបដ្ឋាក"],
    "Tổ trưởng Tổ Tiêm chủng": ["Vaccination Team Lead", "ប្រធានក្រុមចាក់វ៉ាក់សាំង"],
    "Điều dưỡng trưởng": ["Head nurse", "ប្រធានគិលានុបដ្ឋាក"],
    "Kỹ thuật viên trưởng": ["Lead technician", "ប្រធានអ្នកបច្ចេកទេស"],
    "Người phụ trách": ["Person in charge", "អ្នកទទួលខុសត្រូវ"],
    "Hộ sinh trưởng": ["Head midwife", "ប្រធានឆ្មប"],
    "Kỹ thuật y trưởng": ["Head medical technologist", "ប្រធានអ្នកបច្ចេកទេសវេជ្ជសាស្ត្រ"]
  };
  function unitLeadContacts(code, rich) {
    var facts = rich && rich.facts ? rich.facts.slice() : [];
    var fallback = DATA.unitFacts && DATA.unitFacts[code];
    if (fallback && fallback.head) facts.push(fallback.head);
    if (fallback && fallback.clinicalHead) facts.push(fallback.clinicalHead);
    var seen = {}, rows = [];
    facts.forEach(function (fact) {
      var title = fact[0] === "KTY trưởng" ? "Kỹ thuật y trưởng" : fact[0];
      if (code === "dieu-duong" && title === "Trưởng phòng") title = "Trưởng phòng Điều dưỡng";
      if (code === "tc" && (title === "Tổ trưởng" || title === "Trưởng tổ")) title = "Tổ trưởng Tổ Tiêm chủng";
      if (!Object.prototype.hasOwnProperty.call(unitLeadTitles, title) || !fact[1] || seen[title]) return;
      seen[title] = true;
      var labels = unitLeadTitles[title];
      var label = state.lang === "km" ? labels[1] : L(title, labels[0]);
      var detail = el("dd", { text: fact[1] });
      // Only show a contact explicitly published for this person, never the unit or hospital switchboard.
      var phone = typeof fact[2] === "string" ? fact[2].trim() : "";
      var digits = phone.replace(/[ .()-]/g, "");
      if (/^(?:0\d{9,10}|\+84\d{8,10})$/.test(digits)) {
        detail.appendChild(document.createTextNode(" · "));
        detail.appendChild(el("a", { href: "tel:" + digits, text: phone }));
      }
      rows.push(el("dt", { text: label }), detail);
    });
    if (rows.length) return el("dl", { class: "khoa-facts unit-lead-contacts" }, rows);
    var note = state.lang === "km" ? "មិនទាន់មានឈ្មោះអ្នកទទួលខុសត្រូវសម្រាប់ផ្នែកនេះទេ។" : L("Trang chưa có tên người phụ trách chuyên môn của đơn vị này.", "The clinical lead for this unit is not listed yet.");
    return el("p", { class: "unit-lead-missing", text: note });
  }
  // Approved department slogans: preserve their original Vietnamese wording.
  var gdskUnitSlogans = {
    "noi-tq": "Người bệnh người thân - ân cần phục vụ",
    "tc": "Tiêm chủng dự phòng - Sức khoẻ cá nhân - Cộng đồng vững mạnh",
    "ptgmhs": "Vô trùng tuyệt đối - sai sót gần không",
    "noi-th": "Chăm sóc tận tình - hết mình phục vụ",
    "nhi": "Sức khoẻ của trẻ - Vui vẻ mẹ cha - Thầy thuốc làm tròn - Kiện toàn cho trẻ",
    "ngoai-tq": "Kỹ thuật chuyên sâu - Giúp mau lành bệnh",
    "tnt": "Tận Tâm - chu đáo - An toàn - Hiệu quả",
    "cap-cuu": "nhanh chóng kịp thời - tận lực tận tâm",
    "truyen-nhiem": "Phòng Chống bệnh lây - chung tay trách nhiệm",
    "ngoai-ct": "Phục hồi chấn thương - Tăng cường hạnh phúc",
    "cdha": "Kỹ thuật tiên tiến - chính xác - kịp thời",
    "yhct": "Trí Tuệ Mồ Hôi - Phục Hồi Sức Khoẻ",
    "phu-san": "Mẹ tròn con vuông - an tâm vượt cạn",
    "dinh-duong": "Dinh dưỡng hợp lý, nâng cao điều trị"
  };
  var unitSloganLocales = {
  "noi-tq": [
    "Serving patients and their families with kindness",
    "បម្រើអ្នកជំងឺ និងក្រុមគ្រួសារដោយយកចិត្តទុកដាក់"
  ],
  "tc": [
    "Vaccination protects individuals and strengthens communities",
    "ការចាក់វ៉ាក់សាំងការពារសុខភាពបុគ្គល និងពង្រឹងសុខភាពសហគមន៍"
  ],
  "ptgmhs": [
    "Strict sterility - striving for near-zero errors",
    "រក្សាភាពគ្មានមេរោគយ៉ាងតឹងរ៉ឹង - ខិតខំកាត់បន្ថយកំហុសឱ្យជិតសូន្យ"
  ],
  "noi-th": [
    "Attentive care - wholeheartedly serving our patients",
    "ថែទាំដោយយកចិត្តទុកដាក់ - បម្រើអ្នកជំងឺអស់ពីចិត្ត"
  ],
  "nhi": [
    "Healthy children, happy parents - a dedicated team helping children thrive",
    "កុមារមានសុខភាពល្អ ឪពុកម្តាយរីករាយ - ក្រុមគ្រូពេទ្យខិតខំដើម្បីឱ្យកុមារលូតលាស់បានល្អ"
  ],
  "ngoai-tq": [
    "Specialist surgical techniques to support faster recovery",
    "បច្ចេកទេសវះកាត់ឯកទេស ជួយឱ្យអ្នកជំងឺឆាប់ជាសះស្បើយ"
  ],
  "tnt": [
    "Dedication - attentiveness - safety - effectiveness",
    "ការប្តេជ្ញាចិត្ត - ការយកចិត្តទុកដាក់ - សុវត្ថិភាព - ប្រសិទ្ធភាព"
  ],
  "cap-cuu": [
    "Prompt response - wholehearted care",
    "ឆ្លើយតបឆាប់រហ័ស និងទាន់ពេល - ថែទាំអស់ពីកម្លាំងកាយចិត្ត"
  ],
  "truyen-nhiem": [
    "Preventing infections - a shared responsibility",
    "រួមគ្នាបង្ការជំងឺឆ្លង - ចែករំលែកការទទួលខុសត្រូវ"
  ],
  "ngoai-ct": [
    "Recovering from injury - improving quality of life",
    "ស្តារសុខភាពក្រោយរបួស - លើកកម្ពស់គុណភាពជីវិត"
  ],
  "cdha": [
    "Advanced techniques - accurate and timely",
    "បច្ចេកទេសទំនើប - ត្រឹមត្រូវ - ទាន់ពេល"
  ],
  "yhct": [
    "Knowledge and hard work - restoring health",
    "ចំណេះដឹង និងការខិតខំប្រឹងប្រែង - ស្តារសុខភាពឡើងវិញ"
  ],
  "phu-san": [
    "A healthy mother and baby - peace of mind through childbirth",
    "ម្តាយនិងទារកមានសុខភាពល្អ - មានទំនុកចិត្តពេលសម្រាលកូន"
  ],
  "dinh-duong": [
    "Good nutrition supports better treatment",
    "អាហារូបត្ថម្ភសមស្រប ជួយលើកកម្ពស់ប្រសិទ្ធភាពនៃការព្យាបាល"
  ]
};
  function gdskUnitSlogan(code) {
    if (!Object.prototype.hasOwnProperty.call(gdskUnitSlogans, code)) return null;
    var translated = unitSloganLocales[code];
    return el("p", {
      class: "unit-slogan",
      lang: state.lang,
      style: "white-space: pre-line; overflow-wrap: anywhere; border-inline-start: 4px solid var(--brand, #0b4f9c); padding: .45rem .8rem; font-weight: 700; line-height: 1.5;",
      text: chooseCopy(gdskUnitSlogans[code], translated[0], translated[1])
    });
  }
  function unitStaffRows(code, rich) {
    var fallback = DATA.unitFacts && DATA.unitFacts[code];
    var all = rich && rich.facts ? rich.facts : [];
    var exact = all.filter(function (f) { return /^Nhân (lực|sự)$/.test(f[0]) && f[1]; });
    var details = all.filter(function (f) { return /^Nhân (lực|sự) /.test(f[0]) && f[1]; });
    var staff = chooseCopy("Nhân lực", "Staffing", "បុគ្គលិក");
    var rows = exact.length ? [[staff, tr(exact[0][1])]] : (fallback && fallback.nhanluc ? [[staff, (fallback.nhanlucI18n && fallback.nhanlucI18n[state.lang]) || tr(fallback.nhanluc)]] : []);
    details.forEach(function (f) {
      var label = f[0] === "Nhân lực chuyên khoa Mắt" ? chooseCopy(f[0], "Eye specialty staffing", "បុគ្គលិកផ្នែកភ្នែក") : tr(f[0]);
      rows.push([label, tr(f[1])]);
    });
    return rows.length ? rows : [[staff, chooseCopy("Chưa có số liệu", "Figures not yet available", "មិនទាន់មានទិន្នន័យ")]];
  }
  function unitStaffSummary(code, rich) {
    return el("dl", { class: "khoa-facts unit-staff-summary" }, [].concat.apply([], unitStaffRows(code, rich).map(function (r) {
      return [el("dt", { text: r[0] }), el("dd", { text: r[1] })];
    })));
  }
  function gdskUnitExcluded(code) { return code === "qlcl" || code === "bhyt"; }
  function renderGdsk() {
    var disclosure=$("nt-discover-health"); if(disclosure&&!disclosure.open)return;
    var box = $("gdsk-list"), tabs = $("gdsk-tabs");
    if (!box || !DATA.gdsk) return;
    var G = DATA.gdsk.groups;
    tabs.textContent = "";
    [["all", L("Tất cả", "All"), "#0b4f9c"]].concat(Object.keys(G).map(function (k) { return [k, tr(G[k].label), G[k].color]; })).forEach(function (x) {
      var b = el("button", { class: "tab", style: "--c:" + x[2], type: "button", "aria-pressed": String(gdskGroup === x[0]), text: x[1] });
      b.addEventListener("click", function () { gdskGroup = x[0]; gdskAll = false; renderGdsk(); });
      tabs.appendChild(b);
    });
    var kt = $("gdsk-khoa");
    if (kt) {
      kt.textContent = "";
      var units = ["Phòng Điều dưỡng"];
      (DATA.departments || []).forEach(function (g) {
        if (["lamsang", "canlamsang", "bophan", "to"].indexOf(g.group) >= 0) g.units.forEach(function (u) {
          if (!gdskUnitExcluded(u.page)) units.push(u.name);
        });
      });
      var cnt = {};
      units.forEach(function (u) { cnt[u] = unitTopics(u).length; });
      var sel = el("select", { id: "gdsk-khoa-select", class: "khoa-select" });
      sel.appendChild(el("option", { value: "all", text: L("Tất cả khoa, bộ phận (" + DATA.gdsk.topics.length + " bài)", "All departments (" + DATA.gdsk.topics.length + ")") }));
      units.forEach(function (u) {
        var n = cnt[u] || 0;
        var o = el("option", { value: u, text: tr(u) + (n ? " (" + n + ")" : L(" – sẽ bổ sung", " – coming soon")) });
        if (gdskKhoa === u) o.selected = true;
        sel.appendChild(o);
      });
      sel.addEventListener("change", function () { gdskKhoa = sel.value; gdskAll = false; renderGdsk(); var s2 = $("gdsk-khoa-select"); if (s2) s2.focus(); });
      kt.appendChild(el("label", { class: "khoa-filter-label", for: "gdsk-khoa-select", text: L("Theo khoa, bộ phận:", "By department:") }));
      kt.appendChild(sel);
      if (gdskKhoa === "all") {
        var hint = state.lang === "km" ? "ជ្រើសរើសផ្នែកមួយ ដើម្បីមើលឈ្មោះអ្នកទទួលខុសត្រូវ ប្រសិនបើមាន។" : L("Chọn một đơn vị để xem tên người phụ trách (nếu có).", "Select a unit to see its clinical lead, if listed.");
        kt.appendChild(el("p", { class: "unit-lead-hint", text: hint }));
      }
    }
    var info = $("gdsk-unit-info");
    if (info) {
      info.textContent = "";
      var code = gdskKhoa === "all" ? null : unitCodeOf(gdskKhoa);
      var hit = code ? unitByCode(code) : null;
      info.hidden = !hit;
      if (hit) {
        var rich = DATA.khoa && DATA.khoa[code];
        info.appendChild(el("section", { class: "page-section unit-card" }, [
          el("p", { class: "unit-card-kicker", text: L("Thông tin đơn vị", "Unit information") }),
          el("h3", {}, [el("a", { href: "#/khoa/" + code, text: tr(hit.u.name) })]),
          gdskUnitSlogan(code),
          unitLeadContacts(code, rich),
          unitStaffSummary(code, rich),
          el("p", { text: tr((rich && rich.intro) || hit.u.desc) }),
          unitCareRoles(hit.u),
        ]));
        var videos = unitReelSection(code, "h3");
        if (videos) info.appendChild(videos);
      }
    }
    box.textContent = "";
    var best = 0, scored = DATA.gdsk.topics.filter(function (tp) {
      return (gdskGroup === "all" || tp.group === gdskGroup) && (gdskKhoa === "all" || inUnit(tp, gdskKhoa)) && matches(state.query, [tr(tp.title)].concat(tp.points.map(tr)));
    }).map(function (tp) {
      var art = tp.article || {};
      var sc = foldMatch(gdskQ, [tr(tp.title), tp.khoa || "", art.heading || "", art.lead || "", tr(G[tp.group].label)].concat(tp.points.map(tr)).concat((art.sections || []).map(function (s) { return s.h; })));
      if (sc > best) best = sc;
      return [tp, sc];
    });
    var list = scored.filter(function (x) { return x[1] > 0 && x[1] === best; }).map(function (x) { return x[0]; });
    if (gdskKhoa !== "all") { var ord = unitTopics(gdskKhoa); list.sort(function (a, b) { return ord.indexOf(a) - ord.indexOf(b); }); }
    else list = list.filter(function (tp) { return tp.poster; }).concat(list.filter(function (tp) { return !tp.poster; }));
    var cntEl = $("gdsk-count");
    if (cntEl) cntEl.textContent = (gdskQ || gdskGroup !== "all" || gdskKhoa !== "all") ? (list.length ? L("Có " + list.length + " bài phù hợp.", list.length + " matching articles.") : L("Chưa có bài phù hợp. Thử từ khác, hoặc gọi tổng đài 0296 3562 357 để được hướng dẫn.", "No matching article. Try another word or call 0296 3562 357.")) : L("Có " + list.length + " bài. Chọn nhóm chủ đề hoặc khoa bên dưới.", list.length + " articles. Pick a topic group or department below.");
    if (!list.length && gdskKhoa !== "all") {
      box.appendChild(el("p", { class: "gdsk-empty", text: (state.lang === "km" ? "មិនទាន់មានអត្ថបទអប់រំសុខភាពសម្រាប់ " + tr(gdskKhoa) + " ទេ។ សូមជ្រើសគ្រប់ផ្នែក ដើម្បីមើលអត្ថបទដែលមាន។" : L("Bài truyền thông của " + gdskKhoa + " sẽ được bổ sung sau. Chọn \"Tất cả khoa, bộ phận\" để xem các bài hiện có.", "Articles from this department are coming soon.")) }));
    }
    var base = window.innerWidth < 640 ? 6 : 8;
    var limit = (gdskAll || state.query || gdskQ) ? list.length : base;
    box.className = "gdsk-grid gdsk-pgrid";
    list.slice(0, limit).forEach(function (tp) {
      var g = G[tp.group];
      var a = el("a", { class: "gdsk-pcard", href: "#/gdsk/" + tp.slug, style: "--c:" + g.color, "aria-label": L("Đọc bài ", "Read ") + tr(tp.title) });
      if (tp.poster) {
        var thumb = choosePoster(tp.poster, true, tp.slug);
        var full = choosePoster(tp.poster, false, tp.slug);
        var display = ntPosterSmallLabel[thumb.img.split("?")[0]] ? thumb :
          (ntPosterSmallLabel[full.img.split("?")[0]] ? full : thumb);
        a.appendChild(el("span", { class: "gdsk-pimg nt-poster-preview" }, [posterEducationLabel(),posterImagePart(display,{width:"440",height:"622"})]));
      } else {
        var ph = el("span", { class: "gdsk-pimg gdsk-pph" }, [el("span", { class: "gdsk-pph-ico" }), el("span", { class: "gdsk-pph-t", text: tr(tp.title) }), el("span", { class: "gdsk-pph-s", text: L("Poster đang cập nhật", "Poster coming soon") })]);
        ph.firstChild.innerHTML = gIcon(tp.icon, 44);
        a.appendChild(ph);
      }
      a.appendChild(el("span", { class: "gdsk-ptag", text: tr(g.label) }));
      a.appendChild(el("span", { class: "gdsk-ptitle", text: tr(tp.title) }));
      if (tp.khoa) a.appendChild(el("span", { class: "gdsk-pkhoa", text: tr(tp.khoa) }));
      a.appendChild(el("span", { class: "gdsk-pread", text: L("Đọc bài →", "Read →") }));
      box.appendChild(a);
    });
    var more = $("gdsk-more");
    if (more) { more.hidden = list.length <= base || !!state.query || !!gdskQ; more.textContent = gdskAll ? L("Thu gọn", "Show less") : L("Xem thêm " + (list.length - base) + " chủ đề", "Show " + (list.length - base) + " more topics"); }
  }

  var roleKey = "dd";
  var roleCards = [["dd", "🩺", ["Điều dưỡng", "Nursing", "គិលានុបដ្ឋាក"], ["Ai giúp tôi trong thời gian nằm viện?", "Who helps me during my hospital stay?", "តើនរណាជួយខ្ញុំពេលសម្រាកនៅមន្ទីរពេទ្យ?"], [["Đánh giá nhu cầu, lập kế hoạch chăm sóc và theo dõi diễn biến của người bệnh.", "Assess care needs, plan nursing care and monitor the patient's condition.", "វាយតម្លៃតម្រូវការថែទាំ រៀបចំផែនការថែទាំ និងតាមដានស្ថានភាពអ្នកជំងឺ។"], ["Thực hiện y lệnh trong phạm vi chuyên môn và báo bác sĩ khi có dấu hiệu bất thường.", "Carry out medical orders within their scope of practice and report changes to the doctor.", "អនុវត្តវេជ្ជបញ្ជាក្នុងដែនសមត្ថកិច្ច និងជូនដំណឹងដល់វេជ្ជបណ្ឌិតពេលមានសញ្ញាមិនប្រក្រតី។"], ["Hướng dẫn người bệnh và gia đình cách tự chăm sóc trước khi ra viện.", "Show patients and families how to manage care at home before discharge.", "ណែនាំអ្នកជំងឺ និងក្រុមគ្រួសារអំពីការថែទាំនៅផ្ទះមុនចេញពីមន្ទីរពេទ្យ។"]]], ["hs", "👶", ["Hộ sinh", "Midwifery", "ឆ្មប"], ["Ai đồng hành với mẹ và bé khi sinh?", "Who supports mother and baby around birth?", "តើនរណាជួយម្តាយ និងទារកពេលសម្រាល?"], [["Theo dõi thai phụ khi chuyển dạ, nhận biết dấu hiệu bất thường và phối hợp với bác sĩ.", "Monitor women in labor, recognize warning signs and work with doctors.", "តាមដានស្ត្រីពេលឈឺពោះសម្រាល សម្គាល់សញ្ញាមិនប្រក្រតី និងសហការជាមួយវេជ្ជបណ្ឌិត។"], ["Chăm sóc mẹ và trẻ sơ sinh trong và sau sinh, theo phạm vi chuyên môn.", "Care for mothers and newborns during and after birth, within their scope of practice.", "ថែទាំម្តាយ និងទារកទើបនឹងកើតក្នុងពេល និងក្រោយសម្រាល តាមដែនសមត្ថកិច្ច។"], ["Hỗ trợ cho trẻ bú mẹ và hướng dẫn gia đình chăm sóc trẻ sơ sinh.", "Support breastfeeding and show families how to care for their newborn.", "ជួយដល់ការបំបៅដោះម្តាយ និងណែនាំគ្រួសារអំពីការថែទាំទារកទើបនឹងកើត។"]]], ["kty", "🔬", ["Kỹ thuật y", "Medical technologists", "អ្នកបច្ចេកទេសវេជ្ជសាស្ត្រ"], ["Ai giúp tôi chuẩn bị khi làm xét nghiệm hay chụp phim?", "Who helps me prepare for a test or scan?", "តើនរណាជួយខ្ញុំត្រៀមមុនធ្វើតេស្ត ឬថតរូបវេជ្ជសាស្ត្រ?"], [["Hướng dẫn người bệnh chuẩn bị và thực hiện kỹ thuật theo chỉ định, tùy chuyên ngành.", "Help patients prepare and perform ordered procedures in their specialty.", "ណែនាំអ្នកជំងឺឱ្យត្រៀមខ្លួន និងអនុវត្តបច្ចេកទេសតាមការណែនាំរបស់វេជ្ជបណ្ឌិត និងតាមជំនាញ។"], ["Thực hiện công việc chuyên ngành như xét nghiệm, chẩn đoán hình ảnh, thăm dò chức năng hoặc phục hồi chức năng.", "Work in specialties such as laboratory testing, medical imaging, functional testing or rehabilitation.", "បំពេញការងារតាមជំនាញ ដូចជា តេស្តមន្ទីរពិសោធន៍ ការថតរូបវេជ្ជសាស្ត្រ ការធ្វើតេស្តមុខងារ ឬការស្តារនីតិសម្បទា។"], ["Kiểm tra chất lượng kỹ thuật và sử dụng thiết bị an toàn.", "Check technical quality and operate equipment safely.", "ត្រួតពិនិត្យគុណភាពបច្ចេកទេស និងប្រើឧបករណ៍ដោយសុវត្ថិភាព។"]]], ["phong", "📋", ["Phòng Điều dưỡng", "Nursing Department", "ផ្នែកគិលានុបដ្ឋាក"], ["Ai tổ chức và theo dõi công tác điều dưỡng toàn viện?", "Who coordinates nursing care across the hospital?", "តើនរណាសម្របសម្រួលការថែទាំទូទាំងមន្ទីរពេទ្យ?"], [["Tham mưu và phối hợp với các khoa xây dựng kế hoạch, quy trình chăm sóc và bố trí nhân lực.", "Advise hospital leaders and work with units on care plans, procedures and staffing.", "ផ្តល់យោបល់ដល់ថ្នាក់ដឹកនាំ និងសហការជាមួយផ្នែកនានា ដើម្បីរៀបចំផែនការ នីតិវិធីថែទាំ និងបុគ្គលិក។"], ["Hướng dẫn, giám sát thực hành chăm sóc; phối hợp đào tạo và đánh giá năng lực.", "Guide and monitor care practices, and coordinate training and competency assessment.", "ណែនាំ និងតាមដានការអនុវត្តការថែទាំ ព្រមទាំងសម្របសម្រួលការបណ្តុះបណ្តាល និងវាយតម្លៃសមត្ថភាព។"], ["Phối hợp cải tiến chất lượng, nghiên cứu khoa học điều dưỡng và giáo dục sức khỏe.", "Support quality improvement, nursing research and health education.", "សហការកែលម្អគុណភាព ស្រាវជ្រាវផ្នែកគិលានុបដ្ឋាក និងអប់រំសុខភាព។"]]], ["chung", "🤝", ["Hoạt động chung", "Working together", "ការងាររួម"], ["Các nhóm phối hợp thế nào để chăm sóc an toàn?", "How do the teams work together to keep patients safe?", "តើក្រុមទាំងនេះសហការគ្នាយ៉ាងដូចម្តេចដើម្បីថែទាំដោយសុវត្ថិភាព?"], [["Xác nhận đúng người bệnh và tuân thủ vệ sinh tay, kiểm soát nhiễm khuẩn.", "Confirm patient identity and follow hand hygiene and infection prevention practices.", "ផ្ទៀងផ្ទាត់អត្តសញ្ញាណអ្នកជំងឺ និងអនុវត្តអនាម័យដៃ និងការបង្ការការឆ្លង។"], ["Bàn giao thông tin rõ ràng khi đổi ca hoặc chuyển khoa; báo cáo nguy cơ và sự cố theo quy định.", "Share clear information at shift handover or transfer, and report safety risks and incidents as required.", "ប្រគល់ព័ត៌មានឱ្យច្បាស់ពេលប្តូរវេន ឬផ្ទេរផ្នែក និងរាយការណ៍ហានិភ័យ និងហេតុការណ៍តាមបទប្បញ្ញត្តិ។"], ["Giải thích việc chăm sóc, lắng nghe phản hồi và cùng cải tiến chất lượng.", "Explain care, listen to feedback and work together to improve quality.", "ពន្យល់ពីការថែទាំ ស្តាប់មតិយោបល់ និងសហការកែលម្អគុណភាព។"]]]];
  function renderRoles(focusTab) {
    var disclosure=$("nt-discover-roles"); if(disclosure&&!disclosure.open)return;
    var box = $("roles-list");
    if (!box) return;
    box.textContent = "";
    var lang = { vi: 0, en: 1, km: 2 }[state.lang] || 0;
    var searching = !!state.query;
    var tabs = el("div", { class: "tabs seg-tabs", role: "group",
      "aria-label": ["Chọn nhóm nhiệm vụ", "Choose a role", "ជ្រើសរើសតួនាទី"][lang] });
    roleCards.forEach(function (r) {
      var b = el("button", { class: "tab", type: "button", style: "--c:#0b4f9c",
        "aria-pressed": String(!searching && roleKey === r[0]), text: r[2][lang] });
      b.addEventListener("click", function () { roleKey = r[0]; renderRoles(true); });
      tabs.appendChild(b);
    });
    box.appendChild(tabs);
    roleCards.forEach(function (r) {
      var items = r[4].map(function (i) { return i[lang]; });
      if (searching ? !matches(state.query, [r[2][lang], r[3][lang]].concat(items)) : r[0] !== roleKey) return;
      var icon = el("span", { class: "role-story-icon", "aria-hidden": "true", text: r[1] });
      var header = el("div", { class: "role-story-head" }, [icon, el("h3", { class: "role-title", text: r[3][lang] })]);
      var card = el("div", { class: "role-card role-story" }, [header,
        el("ul", { class: "role-items" }, items.map(function (it) { return el("li", { text: it }); }))]);
      if (r[0] === "phong") card.appendChild(el("a", { class: "link-accent", href: "#/khoa/dieu-duong",
        text: ["Xem Phòng Điều dưỡng →", "Visit the Nursing Department →", "មើលផ្នែកគិលានុបដ្ឋាក →"][lang] }));
      box.appendChild(card);
    });
    if (focusTab === true) {
      var active = tabs.querySelector('[aria-pressed="true"]');
      if (active) active.focus({ preventScroll: true });
    }
  }

  var deptGroup = null;
  function renderDepts() {
    var box = $("dept-list");
    if (!box || !DATA.departments) return;
    var groups = DATA.departments.filter(function (g) { return g.group !== "phong"; });
    box.textContent = "";
    var total = 0;
    groups.forEach(function (g) { if (g.group !== "phong" && g.group !== "to") total += g.units.length; });
    var c = $("dept-count"); if (c) c.textContent = total;
    var searching = !!state.query;
    if (!groups.some(function (g) { return g.group === deptGroup; })) deptGroup = groups.length ? groups[0].group : null;
    var tabs = el("div", { class: "tabs seg-tabs", role: "group", "aria-label": L("Nhóm đơn vị", "Unit group") });
    groups.forEach(function (g) {
      var b = el("button", { class: "tab", type: "button", style: "--c:#0b4f9c", "aria-pressed": String(!searching && deptGroup === g.group), text: tr(g.groupLabel) + " (" + g.units.length + ")" });
      b.addEventListener("click", function () { deptGroup = g.group; renderDepts(); });
      tabs.appendChild(b);
    });
    box.appendChild(tabs);
    var grid = el("div", { class: "dept-grid" });
    groups.forEach(function (g) {
      if (!searching && g.group !== deptGroup) return;
      g.units.filter(function (u) { return matches(state.query, [tr(u.name), tr(u.desc)]); }).forEach(function (u) {
        var card = el("button", { class: "dept-card dept-" + g.group, type: "button", "aria-expanded": "false" }, [
          el("span", { class: "dept-name", text: tr(u.name) }),
          (u.roles && u.roles.length) ? el("span", { class: "dept-roles" }, u.roles.map(function (r) { return el("span", { class: "role-tag", text: tr(r) }); })) : null,
          el("span", { class: "dept-desc", text: tr(u.desc) }),
        ]);
        if (u.page) {
          card = el("a", { class: "dept-card dept-" + g.group + " dept-has-page", href: "#/khoa/" + u.page }, [
            el("span", { class: "dept-name", text: tr(u.name) }),
            (u.roles && u.roles.length) ? el("span", { class: "dept-roles" }, u.roles.map(function (r) { return el("span", { class: "role-tag", text: tr(r) }); })) : null,
          ]);
        } else {
          card.addEventListener("click", function () { card.setAttribute("aria-expanded", String(card.getAttribute("aria-expanded") !== "true")); });
        }
        grid.appendChild(card);
      });
    });
    box.appendChild(grid);
    box.appendChild(el("p", { class: "dept-hint", text: L("Bấm vào từng đơn vị để xem trang giới thiệu và bài giáo dục sức khỏe của đơn vị.", "Tap a unit to see its introduction and health education articles.") }));
  }

  function renderTools() {
    var list = $("tools-list");
    list.textContent = "";
    var shown = DATA.tools.filter(function (tool) {
      return matches(state.query, [tr(tool.name), tool.description[state.lang]]);
    });
    shown.forEach(function (tool) {
      var card = el("button", { class: "tool-card", type: "button" }, [
        el("div", { class: "tool-card-top" }, [
          (function () { var sw = el("div", { class: "tool-swatch" }); if (tool.icon) sw.innerHTML = '<svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + tool.icon + '</svg>'; else sw.setAttribute("style", "background:" + tool.gradient); return sw; })(),
          tool.tag ? el("span", { class: "tool-tag", style: "--c:" + tool.tag.color, text: tool.tag[state.lang] }) : null,
        ]),
        el("div", { class: "tool-name", text: tr(tool.name) }),
        el("div", { class: "tool-desc", text: tool.description[state.lang] }),
      ]);
      card.addEventListener("click", function () { openTool(tool.id); });
      list.appendChild(card);
    });
    $("tools-empty").hidden = shown.length > 0;
  }

  var dialog = $("tool-dialog");

  function fillDialog() {
    var tool = DATA.tools.find(function (x) { return x.id === state.toolId; });
    if (!tool) return;
    var dsw = $("dlg-swatch");
    if (tool.icon) { dsw.removeAttribute("style"); dsw.innerHTML = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + tool.icon + '</svg>'; }
    else dsw.setAttribute("style", "background:" + tool.gradient);
    $("dlg-name").textContent = tr(tool.name);
    $("dlg-desc").textContent = tool.description[state.lang];
    $("dlg-detail").textContent = tool.detail[state.lang];
    var tag = $("dlg-tag");
    tag.hidden = !tool.tag;
    if (tool.tag) { tag.textContent = tool.tag[state.lang]; tag.setAttribute("style", "--c:" + tool.tag.color); }
    var visit = $("dlg-visit");
    visit.hidden = !tool.url;
    if (tool.url) visit.setAttribute("href", tool.url);
  }

  function openTool(id) {
    state.toolId = id;
    fillDialog();
    if (typeof dialog.showModal === "function") dialog.showModal(); else dialog.setAttribute("open", "");
  }
  function closeTool() {
    state.toolId = null;
    if (typeof dialog.close === "function") dialog.close(); else dialog.removeAttribute("open");
  }
  $("dlg-x").addEventListener("click", closeTool);
  $("dlg-close").addEventListener("click", closeTool);
  dialog.addEventListener("click", function (e) { if (e.target === dialog) closeTool(); });
  dialog.addEventListener("close", function () { state.toolId = null; });

  // Search
  var panel = $("search-panel"), searchBtn = $("search-btn"), searchInput = $("search-input");
  function setSearch(open) {
    panel.hidden = !open;
    searchBtn.setAttribute("aria-expanded", String(open));
    if (open) searchInput.focus();
    else { searchInput.value = ""; state.query = ""; renderNews(); renderTools(); renderDepts(); renderRoles(); renderGdsk(); }
  }
  searchBtn.addEventListener("click", function () { showSiteSearch(); });
  $("search-close").addEventListener("click", function () { setSearch(false); });
  searchInput.addEventListener("input", function () { state.query = searchInput.value.trim(); renderNews(); renderTools(); renderDepts(); renderRoles(); renderGdsk(); });
  searchInput.addEventListener("keydown", function (e) { if (e.key === "Escape") setSearch(false); });

  // Theme (sáng mặc định)
  $("theme-btn").addEventListener("click", function () {
    var dark = document.documentElement.getAttribute("data-theme") !== "dark";
    if (dark) document.documentElement.setAttribute("data-theme", "dark"); else document.documentElement.removeAttribute("data-theme");
    document.querySelector('meta[name="theme-color"]').setAttribute("content", dark ? "#0a0a10" : "#f6f7fb");
    try { localStorage.setItem("pulse-theme", dark ? "dark" : "light"); } catch (e) {}
  });

  // Language
  $("lang-btn").addEventListener("change", function () {
    state.lang = this.value === "en" || this.value === "km" ? this.value : "vi";
    try { localStorage.setItem("pulse-lang", state.lang); } catch (e) {}
    renderAll();
    if (state.toolId) fillDialog();
    resetMessage();
  });

  // Subscribe
  var form = $("subscribe-form"), message = $("form-message"), submit = $("subscribe-submit");
  var lastMessage = null;
  function showMessage(kind, key) {
    lastMessage = { kind: kind, key: key };
    message.className = "form-message " + kind;
    message.textContent = t(key);
  }
  function resetMessage() { if (lastMessage) showMessage(lastMessage.kind, lastMessage.key); }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var email = $("email-input").value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showMessage("error", "errorInvalid");
    if (!CONFIG.subscribeEndpoint) return showMessage("error", "errorNotConfigured");

    submit.disabled = true;
    submit.textContent = t("sending");
    var body = new FormData();
    body.append("email", email);
    fetch(CONFIG.subscribeEndpoint, { method: "POST", body: body, headers: { Accept: "application/json" } })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        form.hidden = true;
        $("microcopy").hidden = true;
        showMessage("success", "subscribedMsg");
      })
      .catch(function () { showMessage("error", "errorFailed"); })
      .then(function () { submit.disabled = false; submit.textContent = t("getDigestBtn"); });
  });

  // Contact link
  var contact = $("contact-link");
  var contactTop = $("contact-top");
  if (CONFIG.contactEmail) { contact.setAttribute("href", "mailto:" + CONFIG.contactEmail); contactTop.setAttribute("href", "mailto:" + CONFIG.contactEmail); }
  else { contact.hidden = true; contactTop.hidden = true; }

  var studioLink = $("studio-link");
  if (CONFIG.studioUrl) { studioLink.setAttribute("href", CONFIG.studioUrl); studioLink.hidden = false; }

  // Open the full list as well as resetting filters.
  $("view-all").addEventListener("click", function () {
    state.category = "ALL";
    newsAll = true;
    if (!panel.hidden) setSearch(false);
    renderTabs(); renderNews(); renderTools();
  });

  // Sub-pages (#/about, #/guides, #/privacy, #/terms)
  var PAGE_RE = /^#\/(about|guides|privacy|terms|nguoibenh|daotao|daotao-hanh-nghe|hoidap|tuyendung|cai-tien-chat-luong|nghien-cuu-khoa-hoc)$/;
  var GDSK_RE = /^#\/gdsk\/([a-z0-9-]+)(?:\?khoa=([a-z0-9-]+))?$/;
  var TOPIC_RE = /^#\/topic\/([a-z]+)$/;
  var KHOA_RE = /^#\/khoa\/([a-z0-9-]+)(?:\?muc-luc)?$/;
  var PK_RE = /^#\/phong-kham\/([a-z0-9-]+)$/;
  var TT_RE = /^#\/truyenthong\/([a-z0-9-]+)$/;
  function khoaSlug(name) {
    return name.replace(/^(Khoa|Bộ phận|Tổ|Phòng)\s+/, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
  function khoaFromSlug(sl) {
    if (sl === "phong-dieu-duong" || sl === "dieu-duong") return "Phòng Điều dưỡng";
    var hit = null;
    DATA.gdsk.topics.forEach(function (t) { if (t.khoa && khoaSlug(t.khoa) === sl) hit = t.khoa; });
    return hit;
  }
  function unitBy(fn) {
    var hit = null;
    (DATA.departments || []).forEach(function (g) { g.units.forEach(function (u) { if (!hit && fn(u)) hit = { u: u, g: g }; }); });
    return hit;
  }
  function unitByCode(code) { return unitBy(function (u) { return u.page === code; }); }
  function unitByName(name) { return name ? unitBy(function (u) { return u.name === name; }) : null; }
  var GDSK_HOME_RE = /^#\/gdsk\/?$/;
  var homeView = $("home-view"), pageView = $("page-view");

  function currentPage() {
    if (location.hash === "#/nguoibenh/chuan-bi" || location.hash === "#/nguoibenh/bhyt") return "nguoibenh";
    var m = PAGE_RE.exec(location.hash);
    if (m) return m[1];
    var tm = TOPIC_RE.exec(location.hash);
    if (tm && DATA.categories[tm[1].toUpperCase()]) return "topic:" + tm[1].toUpperCase();
    var gm = GDSK_RE.exec(location.hash);
    if (gm && DATA.gdsk.topics.some(function (x) { return x.slug === gm[1]; })) return "gdsk:" + gm[1];
    if (gm && gdskViSupplement.some(function (x) { return x.slug === gm[1]; })) return "gdsk-vi-only";
    if (/^#\/chon-phong-kham\/?$/.test(location.hash) && DATA.trolyPK) return "chonpk";
    if (/^#\/reel\/?$/.test(location.hash)) return "reel";
    var pm = PK_RE.exec(location.hash);
    if (pm && DATA.phongkham && DATA.phongkham.items.some(function (x) { return x.slug === pm[1]; })) return "pk:" + pm[1];
    var km = KHOA_RE.exec(location.hash);
    return km && ((DATA.khoa && DATA.khoa[km[1]]) || unitByCode(km[1])) ? "khoa:" + km[1] : null;
  }

  function renderTopicPage(key) {
    var cat = DATA.categories[key];
    pageView.textContent = "";
    pageView.classList.remove("art-v2");
    pageView.appendChild(el("a", { class: "back-link", href: "#top", text: t("backHome") }));
    pageView.appendChild(el("span", { class: "tag", style: "--c:" + cat.color, text: t("topicHeading") }));
    pageView.appendChild(el("h1", { class: "page-title", text: cat.label[state.lang] }));
    if (cat.intro) pageView.appendChild(el("p", { class: "page-intro", text: cat.intro[state.lang] }));
    var list = el("div", { class: "news-list page-news" });
    DATA.news.filter(function (n) { return n.category === key; }).forEach(function (n) { list.appendChild(newsCard(n)); });
    pageView.appendChild(list);
    document.title = cat.label[state.lang] + L(" — Điều dưỡng BV Nhật Tân", " — Nhat Tan Hospital Nursing");
  }

  function unitGdskList(name) { return unitTopics(name); }
  var enUnitProfiles = {"cap-cuu":{"Điều dưỡng Khoa Cấp cứu – Hồi sức tích cực và Chống độc thực hiện, phối hợp và tổ chức chăm sóc, theo dõi, hỗ trợ điều trị người bệnh cấp cứu, bảo đảm người bệnh được chăm sóc kịp thời, liên tục, toàn diện và an toàn.":"The Emergency, Intensive Care and Toxicology nursing team provides and coordinates timely, continuous and comprehensive care, monitoring and treatment support for emergency patients.","Chức năng, nhiệm vụ của điều dưỡng":"Nursing roles and responsibilities","Thực hiện, phối hợp và tổ chức chăm sóc, theo dõi, hỗ trợ điều trị người bệnh cấp cứu kịp thời, liên tục, toàn diện và an toàn.":"Provide and coordinate timely, continuous and comprehensive emergency care, monitoring and treatment support.","Phối hợp với bác sĩ và các bộ phận liên quan trong tiếp nhận, phân loại, cấp cứu, điều trị và chăm sóc người bệnh, góp phần nâng cao chất lượng khám chữa bệnh tại bệnh viện.":"Work with doctors and other units on patient reception, triage, emergency treatment and ongoing care.","Kỹ thuật nổi bật":"Selected clinical services","Phối hợp với bác sĩ cấp cứu ngưng tuần hoàn, suy hô hấp, sốc phản vệ, sốc nhiễm trùng và các tình trạng nguy kịch khác.":"Assist doctors in treating cardiac arrest, respiratory failure, anaphylaxis, septic shock and other critical conditions.","Ép tim ngoài lồng ngực, bóp bóng, hỗ trợ kiểm soát đường thở theo phân công và phạm vi chuyên môn.":"Provide chest compressions and bag-mask ventilation and assist with airway management within assigned duties and scope of practice.","Chăm sóc người bệnh thở máy, mở khí quản, đặt sonde Blakemore, catheter tĩnh mạch trung tâm.":"Care for patients on ventilators or with tracheostomies, Blakemore tubes or central venous catheters.","Hướng dẫn người nhà phối hợp chăm sóc và phòng ngừa biến chứng.":"Show families how to help with care and prevent complications.","Tư vấn, giáo dục sức khỏe cho người bệnh, người nhà về các bệnh hô hấp, tuần hoàn, tiêu hóa.":"Offer patients and families health education on respiratory, circulatory and digestive conditions.","Thành tích":"Achievements","Giải Nhì Hội thi “Lắng nghe thấu cảm – Giao tiếp sẻ san”.":"Second prize in the “Listening with Empathy, Communicating with Care” competition.","Giải Ba Hội thi “70 năm tự hào chiến sĩ áo trắng”.":"Third prize in the “Proud of 70 Years in White Coats” competition.","Điều dưỡng hướng dẫn người bệnh, người nhà đọc tờ bướm giáo dục sức khỏe":"A nurse explains a health education leaflet to a patient and family.","Theo dõi người bệnh thở máy, monitor liên tục":"Continuous monitoring for patients on ventilators","Chăm sóc đường thở cho người bệnh thở máy":"Airway care for patients on ventilators","Hút đờm, chăm sóc ống nội khí quản":"Suction and endotracheal tube care","Điều dưỡng phối hợp bác sĩ thực hiện thủ thuật vô khuẩn":"A nurse assists a doctor during an aseptic procedure.","Chúc người bệnh sớm hồi phục. Mong người bệnh và thân nhân phối hợp tốt với nhân viên y tế trong quá trình điều trị.":"We wish you a swift recovery and thank you and your family for working with your care team."},"noi-tq":{"Khám, điều trị và chăm sóc nội trú người bệnh nội khoa; chăm sóc toàn diện theo phân cấp chăm sóc, phối hợp cùng gia đình và tư vấn dinh dưỡng, phòng bệnh.":"We assess, treat and care for medical inpatients, tailoring care to their needs, working with families and offering advice on nutrition and prevention.","Khám, điều trị, chăm sóc người bệnh nội trú.":"Assess, treat and care for inpatients.","Chăm sóc toàn diện theo phân cấp chăm sóc, phối hợp với gia đình trong chăm sóc người bệnh.":"Provide comprehensive care according to each patient's level of need, in partnership with families.","Tư vấn dinh dưỡng, phòng bệnh cho người bệnh.":"Offer patients advice on nutrition and disease prevention.","Kỹ thuật nổi bật":"Selected clinical services","Khí dung, hút đàm, thở oxy, theo dõi monitor, bơm tiêm điện.":"Nebuliser treatment, suction, oxygen therapy, bedside monitoring and syringe pumps.","Đặt và chăm sóc đường truyền tĩnh mạch ngoại vi.":"Insert and care for peripheral IV lines.","Theo dõi, chăm sóc người bệnh tai biến mạch máu não, người bệnh hạn chế đi lại.":"Monitor and care for patients after stroke and those with reduced mobility.","Đánh giá nguy cơ té ngã khi người bệnh nhập khoa; hướng dẫn người nhà kéo thanh chắn giường.":"Assess fall risk at admission and teach families how to use bed rails safely.","Bàn giao người bệnh giữa các ca theo ISBAR, tại giường bệnh.":"Handover at the bedside between shifts using ISBAR.","Làm việc theo đội chăm sóc, mỗi đội phụ trách một nhóm buồng bệnh.":"Care teams each cover a group of patient rooms.","Chủ đề: chăm sóc bệnh tăng huyết áp, đái tháo đường, suy thận mạn, suy tim, viêm phổi.":"Topics include care for high blood pressure, diabetes, chronic kidney disease, heart failure and pneumonia.","Hình thức: nói chuyện giáo dục sức khỏe hằng tuần tại khoa, tờ bướm.":"Weekly ward health talks and leaflets.","Năm 2025: Tập thể lao động tiên tiến (Giám đốc bệnh viện khen thưởng).":"In 2025, the hospital director recognised the department with an Advanced Work Team award.","Năm 2025: 01 điều dưỡng đạt giải Nhì Hội thi tay nghề cấp bệnh viện.":"In 2025, one nurse won second prize in the hospital's clinical skills competition.","Tập thể điều dưỡng Khoa Nội tổng quát":"General Internal Medicine nursing team","Điều dưỡng đo dấu hiệu sinh tồn cho người bệnh":"A nurse checks a patient's vital signs.","Điều dưỡng tư vấn sức khỏe cho người bệnh":"A nurse offers health advice.","Điều dưỡng vỗ lưng cho người bệnh":"A nurse provides chest physiotherapy using back percussion.","Điều dưỡng cho người bệnh khí dung":"A nurse gives nebuliser treatment.","Điều dưỡng đo điện tim cho người bệnh":"A nurse records an electrocardiogram (ECG).","Điều dưỡng thực hiện thuốc cho người bệnh":"A nurse gives a patient their medicine.","Máy đo điện tim kết nối mạng nội bộ":"ECG machine connected to the hospital's internal network","Điều dưỡng Khoa Nội tổng quát luôn tận tâm chăm sóc, đồng hành và lắng nghe. Kính chúc quý cô chú mau chóng hồi phục sức khỏe, an tâm điều trị.":"Our nurses are here to listen, support and care for you. We wish you a smooth recovery."},"noi-th":{"Tiếp nhận, khám, điều trị và chăm sóc người bệnh mắc các bệnh lý đường tiêu hóa, gan mật và tụy; theo dõi sát, phát hiện và xử trí kịp thời diễn biến bất thường.":"We assess, treat and care for patients with digestive, liver, biliary and pancreatic conditions. We monitor patients closely and respond promptly to changes in their condition.","Tiếp nhận, khám, điều trị và chăm sóc người bệnh mắc các bệnh lý đường tiêu hóa, gan mật và tụy.":"Receive, assess, treat and care for patients with digestive, liver, biliary and pancreatic conditions.","Theo dõi, phát hiện và xử trí kịp thời các diễn biến bất thường, hạn chế biến chứng trong quá trình điều trị.":"Monitor changes in patients' condition and respond promptly to reduce complications during treatment.","Chăm sóc toàn diện, bảo đảm an toàn, nâng cao chất lượng điều trị và sự hài lòng của người bệnh.":"Provide comprehensive care with a focus on safety, quality of treatment and patient experience.","Kỹ thuật nổi bật":"Selected clinical services","Tiêm truyền, sử dụng thuốc, truyền dịch, lấy máu xét nghiệm và theo dõi dấu hiệu sinh tồn.":"Injections, medication administration, IV fluids, blood sampling and vital-sign monitoring.","Chăm sóc người bệnh xuất huyết tiêu hóa, xơ gan, viêm gan, viêm tụy, viêm loét dạ dày – tá tràng và các bệnh lý tiêu hóa khác.":"Care for people with gastrointestinal bleeding, cirrhosis, hepatitis, pancreatitis, stomach or duodenal ulcers and other digestive conditions.","Chuẩn bị người bệnh trước và chăm sóc sau nội soi tiêu hóa, siêu âm và các cận lâm sàng liên quan.":"Prepare and care for patients before and after gastrointestinal endoscopy, ultrasound and related tests.","Theo dõi sát người bệnh, đặc biệt các trường hợp xuất huyết tiêu hóa và bệnh lý gan mật nặng.":"Monitor patients closely, especially those with gastrointestinal bleeding or serious liver and biliary disease.","Phòng ngừa té ngã, phòng loét tì đè, kiểm soát nhiễm khuẩn và an toàn trong sử dụng thuốc.":"Prevent falls and pressure injuries, control infection and promote safe use of medicines.","Bàn giao người bệnh theo ISBAR, bảo đảm thông tin liên tục, chính xác giữa hai tua trực.":"Use ISBAR to hand over accurate and complete patient information between shifts.","Chế độ ăn uống hợp lý, ăn chín uống sôi, vệ sinh an toàn thực phẩm, hạn chế thực phẩm gây kích ứng đường tiêu hóa.":"Discuss balanced meals, thoroughly cooked food and boiled drinking water, food safety and avoiding foods that trigger digestive symptoms.","Hạn chế rượu bia, thuốc lá; tuân thủ điều trị và tái khám đúng hẹn.":"Advise patients to limit alcohol and tobacco use, follow their treatment plan and attend follow-up appointments.","Tư vấn trực tiếp tại giường bệnh, kết hợp tờ rơi, poster.":"Provide bedside advice, supported by leaflets and posters.","Thành tích":"Achievements","Giải nhì Hội thi \"70 năm tự hào chiến sĩ áo trắng\" do Bệnh viện tổ chức (tháng 3/2025).":"Second prize in the hospital's “Proud of 70 Years in White Coats” competition (March 2025).","Giải khuyến khích Hội thi \"Chẩn đoán chính xác - Điều trị an toàn - Giao tiếp giỏi giang\" (tháng 11/2024).":"Commendation in the “Accurate Diagnosis, Safe Treatment, Skilled Communication” competition (November 2024).","Tập thể đoàn kết, hoàn thành tốt nhiệm vụ chuyên môn; cá nhân tích cực thi đua, thực hiện tốt quy tắc ứng xử.":"The team works together to carry out its duties and follows professional standards of conduct.","Sáng kiến, cải tiến":"Improvement initiatives","Phòng bệnh có màn che giữa hai giường, bảo đảm riêng tư khi thăm khám, làm thủ thuật và vệ sinh cá nhân.":"Curtains between beds provide privacy during examinations, procedures and personal care.","Tăng cường áp dụng bảng kiểm an toàn người bệnh.":"Expand the use of patient safety checklists.","Tập thể điều dưỡng Khoa Nội tiêu hóa":"Gastroenterology nursing team","Điều dưỡng hỗ trợ người bệnh vận động, di chuyển an toàn":"A nurse helps a patient move safely.","Điều dưỡng đo huyết áp, theo dõi dấu hiệu sinh tồn tại giường":"A nurse checks blood pressure and other vital signs at the bedside.","Tư vấn giáo dục sức khỏe kèm tờ rơi":"Health education with a leaflet","Giải nhì Hội thi \"70 năm tự hào chiến sĩ áo trắng\" (03/2025)":"Second prize in “Proud of 70 Years in White Coats” (March 2025)","Giải khuyến khích Hội thi \"Chẩn đoán chính xác - Điều trị an toàn - Giao tiếp giỏi giang\" (11/2024)":"Commendation in “Accurate Diagnosis, Safe Treatment, Skilled Communication” (November 2024)","Sức khỏe của người bệnh là sự quan tâm và trách nhiệm của chúng tôi. Rất mong người bệnh và thân nhân phối hợp, tuân thủ hướng dẫn điều trị để phục hồi tốt nhất.":"Your health is our responsibility. Please work with your care team and follow their treatment advice to support your recovery."},"nhi":{"Tiếp nhận khám, cấp cứu và điều trị các bệnh cho trẻ dưới 16 tuổi. Khoa được xây mới khang trang, đầy đủ tiện nghi, thiết bị hiện đại và sẵn sàng cấp cứu 24/24.":"The department assesses, treats and provides emergency care for children under 16. Our newly built department is equipped for care and ready to respond to emergencies 24 hours a day.","Bệnh lý thường gặp được khám, điều trị":"Common conditions we assess and treat","Hô hấp: viêm họng, viêm amidan, viêm phổi, hen (suyễn), viêm phế quản.":"Respiratory: pharyngitis, tonsillitis, pneumonia, asthma and bronchitis.","Tiêu hóa: rối loạn tiêu hóa, nhiễm trùng đường ruột, hội chứng lỵ.":"Digestive: digestive disorders, intestinal infections and dysentery.","Truyền nhiễm: sốt xuất huyết, quai bị, sởi, thủy đậu, viêm gan, tay chân miệng.":"Infectious: dengue, mumps, measles, chickenpox, hepatitis and hand, foot and mouth disease.","Thận, tiết niệu: nhiễm trùng đường tiểu, viêm cầu thận cấp, hội chứng thận hư.":"Kidney and urinary: urinary tract infections, acute glomerulonephritis and nephrotic syndrome.","Sơ sinh: non tháng, suy hô hấp, viêm phổi, vàng da sơ sinh; chăm sóc trẻ bằng phương pháp Kangaroo.":"Newborn care: prematurity, respiratory distress, pneumonia and jaundice, including kangaroo care.","Chuyển hóa, nội tiết, dinh dưỡng: suy dinh dưỡng, còi xương, thiếu canxi; phát hiện sớm bệnh về máu.":"Metabolic, endocrine and nutritional care: malnutrition, rickets and low calcium; early detection of blood disorders.","Tim mạch: tăng huyết áp ở trẻ, thấp khớp cấp, tim bẩm sinh.":"Cardiac: childhood high blood pressure, acute rheumatic fever and congenital heart disease.","Khám sức khỏe, theo dõi định kỳ theo nhu cầu.":"Health checks and follow-up as needed.","Kỹ thuật nổi bật":"Selected clinical services","Chăm sóc trẻ sơ sinh và chiếu đèn điều trị vàng da.":"Newborn care and phototherapy for jaundice.","Thiết lập đường truyền tĩnh mạch khó ở trẻ em, ứng dụng thang điểm DIVA.":"Establish IV access in children with difficult veins using the DIVA score.","Theo dõi, đánh giá và phòng ngừa thoát mạch khi truyền dịch ở trẻ.":"Monitor, assess and help prevent IV extravasation in children.","Sử dụng, theo dõi máy truyền dịch, bơm tiêm điện.":"Operate and monitor infusion pumps and syringe pumps.","Khí dung, thở oxy, theo dõi SpO2 qua monitor.":"Nebuliser treatment, oxygen therapy and oxygen saturation monitoring.","Chăm sóc người bệnh toàn diện, phối hợp chặt chẽ giữa bác sĩ, điều dưỡng và người nhà.":"Provide comprehensive care with close coordination between doctors, nurses and families.","Theo dõi sát dấu hiệu sinh tồn, diễn biến bệnh, phát hiện sớm dấu hiệu bất thường, chú trọng trẻ sơ sinh, trẻ bệnh nặng.":"Monitor vital signs and changes in condition, paying particular attention to newborns and critically ill children.","An toàn dùng thuốc theo nguyên tắc 5 đúng; khuyến khích người nhà cùng kiểm tra thông tin thuốc trước khi điều dưỡng thực hiện.":"Follow the five rights of medication administration; encourage families to check medicine information with the nurse.","Theo dõi vị trí catheter tĩnh mạch ngoại vi, phát hiện sớm thoát mạch, thấm dịch, viêm tĩnh mạch.":"Monitor peripheral IV sites for early signs of extravasation, infiltration or phlebitis.","Bàn giao người bệnh theo SBAR.":"Use SBAR when handing over patient care.","Bệnh thường gặp ở trẻ: viêm phổi, sốt xuất huyết, tay chân miệng, vàng da sơ sinh, nhiễm trùng đường ruột, viêm thanh khí quản.":"Common topics include pneumonia, dengue, hand, foot and mouth disease, newborn jaundice, intestinal infection and croup.","Tư vấn trực tiếp tại giường, hướng dẫn khi nhập viện và ra viện; tờ rơi, poster và tài liệu truyền thông.":"Offer bedside advice, admission and discharge guidance, leaflets, posters and other education materials.","Sáng kiến, cải tiến":"Improvement initiatives","Chuẩn hóa kiểm tra xe tiêm, tủ thuốc trực, tủ dụng cụ, tủ cấp cứu ngưng tim – ngưng thở và trang thiết bị.":"Standardise checks of injection trolleys, ward medicine and supply cabinets, resuscitation equipment and other equipment.","Ứng dụng mã QR trong quản lý, kiểm tra và bàn giao trang thiết bị.":"Use QR codes to track, check and hand over equipment.","Xây dựng bộ công cụ theo dõi, đánh giá thoát mạch ngoại vi ở trẻ em (Pediatric PIV Infiltration).":"Develop a tool to monitor and assess peripheral IV infiltration in children.","Đào tạo kỹ thuật thiết lập đường truyền tĩnh mạch khó ở trẻ, ứng dụng thang điểm DIVA; chuẩn hóa bàn giao theo SBAR.":"Train staff in difficult IV access using DIVA and standardise handovers using SBAR.","Tập thể Khoa Nhi":"Paediatrics team","Điều dưỡng Khoa Nhi":"Paediatric nurses","Không gian Khoa Nhi xây mới":"The new Paediatrics department","Điều dưỡng chăm sóc trẻ sơ sinh":"A nurse cares for a newborn.","Chiếu đèn điều trị vàng da sơ sinh":"Phototherapy for newborn jaundice","Mỗi em bé là một niềm hi vọng, mỗi nụ cười của trẻ là động lực để chúng tôi không ngừng nỗ lực. Khoa Nhi – Tận tâm chăm sóc – An toàn điều trị – Trọn vẹn yêu thương.":"Every child gives us hope, and every smile inspires us to keep improving. Paediatrics: compassionate care, safe treatment and kindness for every child."},"phu-san":{"Khám, chẩn đoán, điều trị bệnh lý sản khoa và phụ khoa; quản lý thai kỳ, đỡ đẻ, phẫu thuật sản phụ khoa và chăm sóc sức khỏe bà mẹ, trẻ sơ sinh trước, trong và sau sinh.":"We assess, diagnose and treat obstetric and gynaecological conditions, monitor pregnancies, provide birth and surgical care, and care for mothers and newborns before, during and after birth.","Khám, chẩn đoán, điều trị các bệnh lý sản khoa và phụ khoa.":"Assess, diagnose and treat obstetric and gynaecological conditions.","Quản lý, theo dõi thai kỳ và chăm sóc sức khỏe phụ nữ mang thai.":"Manage and monitor pregnancy and support the health of pregnant patients.","Đỡ đẻ, phẫu thuật sản phụ khoa và các thủ thuật chuyên môn theo quy định.":"Provide birth care and obstetric and gynaecological procedures within the department's scope.","Chăm sóc sức khỏe bà mẹ và trẻ sơ sinh trước, trong và sau sinh.":"Care for mothers and newborns before, during and after birth.","Tư vấn sức khỏe sinh sản, kế hoạch hóa gia đình, phòng ngừa bệnh phụ khoa.":"Advise on reproductive health, family planning and prevention of gynaecological conditions.","Kỹ thuật, dịch vụ nổi bật của hộ sinh":"Selected midwifery services","Khám, theo dõi thai kỳ, theo dõi chuyển dạ, đỡ đẻ thường và chăm sóc thiết yếu bà mẹ, trẻ sơ sinh.":"Antenatal checks, monitoring during pregnancy and labour, vaginal birth and essential care for mothers and newborns.","Chăm sóc sản phụ sau sinh, chăm sóc vết may tầng sinh môn.":"Postnatal care, including care of perineal stitches.","Chăm sóc trẻ sơ sinh: tắm bé, giữ ấm, chăm sóc rốn, hỗ trợ bé bú mẹ.":"Newborn care: bathing, keeping babies warm, umbilical cord care and breastfeeding support.","Tư vấn nuôi con bằng sữa mẹ, hướng dẫn tư thế bú và cách cho bé bú.":"Breastfeeding advice, including positioning and helping the baby latch.","Đánh giá nguy cơ té ngã cho thai phụ, người bệnh khi nhập khoa; hướng dẫn người nhà kéo thanh chắn giường, điều chỉnh độ cao, khóa bánh xe.":"Assess fall risk for pregnant patients and others at admission. Teach families how to use bed rails, adjust bed height and lock the wheels.","Bàn giao người bệnh giữa các ca theo ISBAR, tại giường bệnh.":"Handover at the bedside between shifts using ISBAR.","Làm việc theo đội chăm sóc, mỗi đội phụ trách một nhóm buồng bệnh.":"Care teams each cover a group of patient rooms.","Chủ đề: nuôi con bằng sữa mẹ, xử trí trẻ sặc sữa, cho bé bú đúng cách, chăm sóc sau sinh, sau mổ lấy thai, kế hoạch hóa gia đình.":"Topics include breastfeeding, what to do if a baby chokes on milk, effective feeding, recovery after vaginal or caesarean birth and family planning.","Hình thức: nói chuyện giáo dục sức khỏe hằng tuần tại khoa, tờ bướm, poster có mã QR.":"Weekly ward health talks, leaflets and posters with QR codes.","Năm 2025: 01 hộ sinh đạt giải Nhất Hội thi “Rung chuông vàng” bệnh viện.":"In 2025, one midwife won first prize in the hospital's “Ring the Golden Bell” quiz.","Sáng kiến bảng kiểm theo dõi sản phụ trong 24 giờ sau sinh.":"A checklist to monitor mothers during the first 24 hours after birth.","Nâng cao tỷ lệ bú mẹ trong giờ đầu sau sinh.":"Improve the rate of breastfeeding in the first hour after birth.","Tập thể Khoa Phụ sản":"Obstetrics and Gynaecology team","Chăm sóc thiết yếu bà mẹ và trẻ sơ sinh sau mổ":"Essential care for mother and newborn after surgery","Hộ sinh hướng dẫn mẹ cho bé bú":"A midwife helps a mother breastfeed.","Khám thai, theo dõi tim thai bằng monitor":"Antenatal checks and fetal heart-rate monitoring","Lấy mẫu máu gót chân cho bé":"Taking a heel-prick blood sample from a newborn","Massage cho bé":"Baby massage","Tắm bé":"Bathing a newborn","Theo dõi cơn gò chuyển dạ":"Monitoring contractions during labour","Người nhà đồng hành – Nhân viên y tế chia sẻ – Mẹ và bé an toàn. Mỗi em bé chào đời khỏe mạnh là niềm hạnh phúc của gia đình và niềm tự hào của nhân viên y tế.":"Families and care teams work together for the safety of mothers and babies. Every healthy birth brings joy to the family and pride to the care team."},"cdha":{"Thực hiện các kỹ thuật chẩn đoán hình ảnh và thăm dò chức năng hỗ trợ bác sĩ chẩn đoán, theo dõi bệnh; điều dưỡng, kỹ thuật y tiếp đón, chuẩn bị, theo dõi và hỗ trợ người bệnh suốt quá trình thực hiện kỹ thuật.":"Diagnostic imaging and functional testing help doctors diagnose and monitor conditions. Nurses and medical technologists welcome, prepare, monitor and support patients throughout.","Thực hiện kỹ thuật chẩn đoán hình ảnh và thăm dò chức năng hỗ trợ chẩn đoán, theo dõi bệnh.":"Use diagnostic imaging and functional tests to help diagnose and monitor conditions.","Tiếp đón, hướng dẫn, chuẩn bị người bệnh trước kỹ thuật; phối hợp bác sĩ và theo dõi người bệnh sau thủ thuật.":"Welcome, advise and prepare patients before procedures, assist doctors and monitor patients afterwards.","Quản lý, vận hành, bảo quản trang thiết bị; tuân thủ kiểm soát nhiễm khuẩn, an toàn bức xạ và an toàn người bệnh.":"Operate and maintain equipment and follow infection-control, radiation safety and patient safety procedures.","Phối hợp các khoa, phòng để khám, chẩn đoán và điều trị nhanh chóng, chính xác.":"Work with other units to support timely, accurate assessment, diagnosis and treatment.","Kỹ thuật nổi bật":"Selected clinical services","Chẩn đoán hình ảnh: X-quang thường quy, chụp đường mật qua Kehr, chụp tử cung – vòi trứng (HSG), CT-scanner răng toàn hàm, đo loãng xương bằng máy DEXA, siêu âm.":"Imaging: routine X-rays, T-tube cholangiography, hysterosalpingography (HSG), full-jaw dental CT, DXA bone density scanning and ultrasound.","Thăm dò chức năng: điện tim, holter điện tim, đo chức năng hô hấp, điện cơ, điện não, lưu huyết não, nội soi tiêu hóa.":"Functional tests: ECG, Holter ECG, lung function tests, electromyography, electroencephalography, cerebral rheoencephalography and gastrointestinal endoscopy.","Chăm sóc, hỗ trợ đặc biệt cho người cao tuổi, trẻ em, người hạn chế vận động.":"Offer additional support to older people, children and patients with limited mobility.","Kiểm tra, đối chiếu thông tin người bệnh, chỉ định và điều kiện an toàn trước khi thực hiện; hỏi tình trạng mang thai, tiền sử dị ứng, yếu tố nguy cơ khi dùng thuốc cản quang.":"Before testing, verify the patient's details, the request and safety requirements. Ask about pregnancy, allergies and risk factors when contrast may be used.","Hướng dẫn tư thế, giải thích quy trình để người bệnh an tâm, hợp tác.":"Explain the test and help patients get into the right position.","Theo dõi người bệnh trong và sau kỹ thuật, phát hiện sớm dấu hiệu bất thường, phòng ngừa sự cố y khoa.":"Monitor patients during and after the procedure, identify problems early and help prevent incidents.","Bàn giao, trao đổi thông tin giữa nhân viên đầy đủ, chính xác.":"Give clear, accurate handovers and share relevant information with colleagues.","Hướng dẫn chuẩn bị trước kỹ thuật: nhịn ăn khi có chỉ định, trang phục phù hợp, tháo bỏ vật dụng kim loại.":"Give preparation instructions, including fasting only when requested, suitable clothing and removing metal items as directed.","Báo cho nhân viên y tế nếu đang mang thai hoặc nghi ngờ mang thai trước khi chụp có tia X.":"Tell staff before an X-ray if you are pregnant or could be pregnant.","Hướng dẫn theo dõi sức khỏe sau kỹ thuật, báo ngay khi có dấu hiệu bất thường.":"Explain what to watch for after the procedure and when to alert staff.","Tư vấn trực tiếp tại khu tiếp đón, tờ rơi và tài liệu truyền thông.":"Offer guidance at reception, supported by leaflets and other education materials.","Giải Ba thực hiện 5S năm 2026.":"Third prize for implementing 5S in 2026.","Cải tiến quy trình tiếp đón, hướng dẫn và chuẩn bị người bệnh, rút ngắn thời gian chờ.":"Improve reception, guidance and preparation to reduce waiting times.","Tập thể Khoa Chẩn đoán hình ảnh – Thăm dò chức năng":"Diagnostic Imaging and Functional Testing team","Siêu âm":"Ultrasound","Chuẩn bị người bệnh chụp cắt lớp vi tính":"Preparing a patient for a CT scan","Hướng dẫn tư thế người bệnh trước khi chụp":"Helping the patient into position before imaging","Phối hợp thực hiện nội soi tiêu hóa":"Assisting with gastrointestinal endoscopy","Thực hiện kỹ thuật thăm dò chức năng":"Carrying out functional testing","Chụp X-quang: hướng dẫn tư thế cho người bệnh":"X-ray: helping the patient into position","Ghi điện cơ, điện não":"Recording electromyography and electroencephalography","Lấy người bệnh làm trung tâm, đội ngũ điều dưỡng và kỹ thuật y luôn tận tâm, đồng hành cùng người bệnh trong từng bước thăm khám, hướng đến an toàn, chính xác, nhanh chóng.":"Our nurses and medical technologists support patients at each step and aim for safe, accurate and timely care."},"kham-benh":{"“Ân cần tiếp đón – Phục vụ tận tình – An tâm điều trị”. Khoa Khám bệnh là đầu mối tiếp đón, tổ chức khám bệnh, tư vấn và kết nối người bệnh với các chuyên khoa, cận lâm sàng trong bệnh viện.":"“A warm welcome, attentive service and peace of mind.” The Outpatient Department welcomes patients, coordinates visits, offers guidance and connects patients with specialist clinics and diagnostic services.","Khám bảo hiểm y tế, khám theo yêu cầu và khám thu phí.":"Health insurance consultations, on-request consultations and self-pay visits.","Khám và cấp giấy chứng nhận sức khỏe: lái xe, xin việc, định kỳ, bổ sung hồ sơ.":"Health checks and certificates for driving, employment, routine checks and supporting documents.","Buồng khám nhiều chuyên khoa: nội, ngoại, phụ sản, nhi, mắt, tai – mũi – họng, răng – hàm – mặt, da liễu, sức khỏe tâm thần, y học cổ truyền, phục hồi chức năng, tư vấn dinh dưỡng, hiếm muộn.":"Clinics include internal medicine, surgery, obstetrics and gynaecology, paediatrics, eye care, ENT, dentistry, dermatology, mental health, traditional medicine, rehabilitation, nutrition and fertility.","Phối hợp các khoa, phòng hướng dẫn người bệnh làm xét nghiệm, chẩn đoán hình ảnh và dịch vụ cần thiết.":"Work with other units to guide patients to laboratory tests, imaging and other services they need.","Điều dưỡng tại Tổ Nhận bệnh":"Nurses at Patient Registration","Tiếp đón, hướng dẫn và hỗ trợ thủ tục đăng ký khám.":"Welcome patients and help them register for a consultation.","Kiểm tra, đối chiếu thông tin hành chính; hướng dẫn đến đúng buồng khám.":"Check registration details and direct patients to the right room.","Điều phối người bệnh trong lúc chờ khám, hạn chế ùn tắc, giảm thời gian chờ.":"Help manage queues and reduce waiting times.","Điều dưỡng tại buồng khám":"Nurses in consultation rooms","Hỗ trợ người bệnh trước, trong và sau khi khám; đo dấu hiệu sinh tồn.":"Support patients before, during and after a consultation, and check vital signs.","Hỗ trợ bác sĩ khám bệnh, thực hiện y lệnh và kỹ thuật điều dưỡng trong phạm vi chuyên môn.":"Assist doctors with consultations and carry out orders and nursing procedures within their scope of practice.","Hướng dẫn làm xét nghiệm, chẩn đoán hình ảnh, thủ thuật và cận lâm sàng.":"Guide patients to laboratory tests, imaging, procedures and other tests.","Tư vấn chăm sóc sức khỏe, sử dụng thuốc và thực hiện chỉ định sau khám.":"Advise patients on care, medicines and next steps after their visit.","Định hướng hoạt động":"Our priorities","Lấy người bệnh làm trung tâm; cải tiến quy trình tiếp đón và khám bệnh, xây dựng phong cách phục vụ chuyên nghiệp, thân thiện và trách nhiệm.":"Put patients first, improve registration and consultation processes and provide professional, friendly and responsible service.","Tập thể điều dưỡng Khoa Khám bệnh":"Outpatient nursing team","Điều dưỡng Tổ Nhận bệnh tại khu nhận bệnh":"Nurses at the Patient Registration desk"},"lien-ck":{"Chăm sóc người bệnh các chuyên khoa Mắt, Tai mũi họng, Răng hàm mặt. Điều dưỡng phối hợp bác sĩ trong khám, đo, chuẩn bị và chăm sóc người bệnh trước, trong và sau phẫu thuật, thủ thuật.":"We care for patients in ophthalmology, ENT and dentistry. Nurses assist doctors with examinations and measurements and provide care before, during and after surgery and procedures.","Chuyên khoa Mắt: hoạt động của điều dưỡng":"Ophthalmology: nursing services","Đo khúc xạ tự động, đo sinh trắc nhãn cầu (tính công suất thủy tinh thể nhân tạo) trước mổ.":"Perform automated refraction and preoperative ocular biometry to help determine intraocular lens power.","Chăm sóc, vệ sinh mắt và thực hiện thủ thuật chăm sóc mắt theo y lệnh.":"Provide eye care and hygiene and carry out eye care procedures as ordered.","Phụ giúp bác sĩ trong phẫu thuật mắt, chuẩn bị dụng cụ vô khuẩn.":"Prepare sterile instruments and assist doctors during eye surgery.","Hướng dẫn người bệnh chăm sóc sau mổ đục thủy tinh thể và lịch tái khám.":"Explain care after cataract surgery and the follow-up schedule.","Chuyên khoa Răng hàm mặt: bệnh thường gặp năm 2026":"Dentistry: common conditions in 2026","Áp xe quanh chân răng, áp xe quanh chóp răng.":"Abscesses around a tooth root or at its tip.","Viêm quanh răng (nha chu), viêm lợi (nướu) cấp tính.":"Periodontitis and acute gingivitis.","Hội chứng mọc răng (răng khôn mọc lệch, mọc ngầm).":"Tooth eruption problems, including misaligned or impacted wisdom teeth.","Viêm niêm mạc miệng (loét miệng).":"Inflammation or ulcers of the lining of the mouth.","Viêm tủy răng, sâu răng.":"Inflammation of the dental pulp and tooth decay.","Nang nguồn gốc răng.":"Odontogenic cysts.","Loạn năng khớp thái dương hàm.":"Temporomandibular joint disorders.","Phẫu thuật mắt dưới kính hiển vi":"Eye surgery under a microscope","Điều dưỡng đo khúc xạ tự động cho người bệnh":"A nurse performs automated refraction.","Đo sinh trắc nhãn cầu trước mổ đục thủy tinh thể":"Measuring the eye before cataract surgery","Điều dưỡng chăm sóc, vệ sinh mắt cho người bệnh":"A nurse provides eye care and hygiene.","Điều dưỡng thực hiện thủ thuật chăm sóc mắt":"A nurse carries out an eye care procedure.","Điều dưỡng chăm sóc mắt cho người bệnh":"A nurse cares for a patient's eyes.","Điều dưỡng phụ giúp bác sĩ phẫu thuật mắt":"A nurse assists a doctor during eye surgery."},"truyen-nhiem":{"Điều trị các bệnh lý nhiễm trùng, truyền nhiễm và chẩn đoán, điều trị, quản lý bệnh lao; chú trọng phát hiện sớm, đánh giá mức độ nặng, điều trị phù hợp và hạn chế biến chứng.":"We treat infectious and communicable diseases and diagnose, treat and manage tuberculosis. We focus on early detection, assessing severity, providing suitable treatment and reducing complications.","Điều trị các bệnh lý nhiễm trùng, truyền nhiễm; chẩn đoán, điều trị và quản lý bệnh lao.":"Treat infectious and communicable diseases and diagnose, treat and manage tuberculosis.","Tiếp nhận người bệnh từ thường gặp đến phức tạp; phát hiện sớm, đánh giá mức độ nặng, điều trị phù hợp và hạn chế biến chứng.":"Care for patients with both common and complex infections, with early recognition and treatment tailored to severity.","Tư vấn người bệnh tuân thủ điều trị, phòng ngừa lây nhiễm, bảo vệ sức khỏe bản thân và cộng đồng.":"Help patients follow treatment and reduce the risk of passing on infections.","Kỹ thuật nổi bật":"Selected clinical services","Phụ bác sĩ rút dịch màng phổi, rút dịch màng bụng, chọc dò tủy sống.":"Assist doctors with pleural fluid drainage, abdominal fluid drainage and lumbar puncture.","Truyền dịch bằng máy đếm giọt trong cấp cứu người bệnh sốt xuất huyết nặng.":"Use an infusion pump to deliver prescribed fluids in emergencies involving severe dengue.","Hút đàm và sử dụng các phương tiện hỗ trợ hô hấp.":"Provide suction and use respiratory support equipment as appropriate.","Chăm sóc người bệnh hướng tới toàn diện.":"Provide comprehensive patient care.","Tư vấn, giáo dục sức khỏe phòng ngừa lây nhiễm.":"Educate patients on preventing the spread of infections.","Thường xuyên cập nhật kiến thức chuyên môn.":"Keep clinical knowledge up to date.","Sáng kiến, cải tiến":"Improvement initiatives","Truyền thông giáo dục sức khỏe qua mã QR.":"Make health education accessible through QR codes.","Tập thể điều dưỡng Khoa Truyền nhiễm":"Infectious Diseases nursing team","Điều dưỡng phụ bác sĩ thực hiện thủ thuật chọc dò theo chỉ định":"A nurse assists a doctor during a prescribed procedure to collect or drain fluid.","Điều dưỡng chuẩn bị, kiểm tra dịch chọc dò":"A nurse prepares and checks collected fluid.","Theo dõi truyền dịch bằng máy kiểm soát tốc độ theo chỉ định":"Monitoring a prescribed infusion with a rate-controlled pump","Tư vấn giáo dục sức khỏe, phòng ngừa lây nhiễm cho người bệnh":"Giving a patient advice on preventing the spread of infection","Sinh hoạt chuyên môn, cập nhật kiến thức tại khoa":"Department teaching and clinical updates","Đội ngũ Khoa Truyền nhiễm trực 24/24":"Our Infectious Diseases team is on duty 24 hours a day.","Phòng chống bệnh lây, chung tay trách nhiệm.":"Preventing the spread of infection is everyone's responsibility."},"clinic":{"Danh sách phòng khám theo chuyên khoa tại Khoa Khám bệnh. Mỗi phòng khám có mã QR dẫn đến thông tin phòng khám và các bài giáo dục sức khỏe phù hợp.":"A directory of specialty clinics in the Outpatient Department. Each clinic has a QR code linking to clinic information and related health education.","Khám lần đầu hoặc muốn đổi sang phòng khám khác: gọi tổng đài 0296 3562 357 hoặc hỏi Tổ Nhận bệnh để được tư vấn chọn phòng khám (chuyên khoa) phù hợp.":"For your first visit, or to change specialty clinics, call the switchboard on 0296 3562 357 or ask Patient Registration for help choosing a clinic.","Tái khám: chọn lại đúng phòng khám (chuyên khoa) đã khám lần trước, mang theo giấy hẹn tái khám, đơn thuốc và kết quả cũ.":"For a follow-up visit, return to the same specialty clinic and bring your appointment slip, prescriptions and previous test results.","Mang theo căn cước công dân, thẻ BHYT (hoặc ứng dụng VNeID) khi đến khám.":"Bring your citizen ID and health insurance card, or your linked VNeID app.","Sáng 7g00 – 11g00 · Chiều 13g00 – 17g00 (khung 1 giờ)":"Morning 07:00–11:00; afternoon 13:00–17:00 (one-hour slots)","Phòng khám Nội tổng quát":"General Internal Medicine Clinic","Phòng khám Viêm gan":"Hepatitis Clinic","Phòng khám Nội tiết":"Endocrinology Clinic","Phòng khám Nội tiêu hóa":"Gastroenterology Clinic","Phòng khám Cơ xương khớp":"Musculoskeletal Clinic","Phòng khám Ngoại tổng quát":"General Surgery Clinic","Phòng khám Ngoại tiết niệu":"Urology Clinic","Phòng khám Ngoại chấn thương":"Orthopaedic Trauma Clinic","Phòng khám Sản phụ khoa":"Obstetrics and Gynaecology Clinic","Phòng khám Nhi khoa":"Paediatrics Clinic","Phòng khám Mắt":"Eye Clinic","Phòng khám Tai – Mũi – Họng":"Ear, Nose and Throat Clinic","Phòng khám Răng – Hàm – Mặt":"Dental and Maxillofacial Clinic","Phòng khám Da liễu":"Dermatology Clinic","Phòng khám Hiếm muộn":"Fertility Clinic","Tiêm chủng":"Vaccination","Phòng khám sức khỏe":"Health Check Clinic","Phòng khám Lão học":"Geriatrics Clinic","CC & CN: đo chiều cao và cân nặng trước khi vào phòng.":"CC & CN: have your height and weight measured before entering the room.","Khu A":"Building A","BK Nội tổng quát 1 + Cấp cứu tổng hợp":"General Internal Medicine 1 and General Emergency Consultation Room","BK Lão khoa":"Geriatrics Consultation Room","BK Nội tiết 2":"Endocrinology Consultation Room 2","BK Tăng huyết áp":"Hypertension Consultation Room","BK Nội tiết":"Endocrinology Consultation Room","BK Tim mạch":"Cardiology Consultation Room","BK Ngoại ung bướu":"Surgical Oncology Consultation Room","BK Ngoại niệu – nam khoa (7g00 – 15g30 thứ Bảy hằng tuần)":"Urology and Andrology Consultation Room (07:00–15:30 every Saturday)","BK Ngoại tổng quát":"General Surgery Consultation Room","BK Ngoại chấn thương":"Orthopaedic Trauma Consultation Room","Buồng tiểu phẫu":"Minor Procedure Room","BK Nội theo yêu cầu 3":"On-request Internal Medicine Consultation Room 3","BK Hô hấp":"Respiratory Medicine Consultation Room","BK Nội tổng quát 3":"General Internal Medicine Consultation Room 3","BK Sức khỏe tâm thần":"Mental Health Consultation Room","BK Nội tổng quát 2":"General Internal Medicine Consultation Room 2","BK Nội tổng quát 5":"General Internal Medicine Consultation Room 5","BK Nội tổng quát 4":"General Internal Medicine Consultation Room 4","BK Nội tổng quát":"General Internal Medicine Consultation Room","BK Nhi 1":"Paediatrics Consultation Room 1","BK Nhi 2":"Paediatrics Consultation Room 2","BK Viêm gan":"Hepatitis Consultation Room","BK Nội tiêu hóa":"Gastroenterology Consultation Room","BK Da liễu 3":"Dermatology Consultation Room 3","BK Da liễu 2":"Dermatology Consultation Room 2","BK Da liễu 1":"Dermatology Consultation Room 1","Dinh dưỡng":"Nutrition","Khu B":"Building B","Hô hấp ký (chức năng hô hấp), Holter huyết áp, phế thân ký, dao động xung ký (IOS) có thuốc, FeNO (giờ hành chính, làm thông trưa). Cần đo CC & CN và có kết quả chụp X-quang trước":"Spirometry, ambulatory blood pressure monitoring, body plethysmography, impulse oscillometry with medication and FeNO testing (office hours, including the lunch period). Have your height and weight measured and bring your X-ray results first.","X-quang (7g00 – 10g30 và 13g00 – 15g30, thứ Hai đến thứ Sáu)":"X-ray (07:00–10:30 and 13:00–15:30, Monday to Friday)","X-quang, CT, MRI, đo loãng xương (cần đo CC & CN)":"X-ray, CT, MRI and bone density scanning (height and weight measurement required)","Siêu âm":"Ultrasound","Điện cơ, điện não, lưu huyết não (cần đo CC & CN), thần kinh thực vật, huyết áp tứ chi, test tetany, đánh giá thương tổn bàn chân đái tháo đường (làm thông trưa đến 17g00)":"Electromyography, electroencephalography and cerebral rheoencephalography (height and weight measurement required); autonomic testing, four-limb blood pressure, tetany testing and diabetic foot assessment (open during lunch until 17:00).","Siêu âm theo yêu cầu":"On-request ultrasound","BK Mắt 2":"Eye Consultation Room 2","BK Mắt 1":"Eye Consultation Room 1","Điện tim":"Electrocardiography (ECG)","BK Răng – Hàm – Mặt":"Dental and Maxillofacial Consultation Room","Nội soi Tai – Mũi – Họng":"Ear, nose and throat endoscopy","BK Tai – Mũi – Họng":"Ear, Nose and Throat Consultation Room","Nội soi tiêu hóa":"Gastrointestinal endoscopy","BK Nội theo yêu cầu 2":"On-request Internal Medicine Consultation Room 2","BK Nội theo yêu cầu 1":"On-request Internal Medicine Consultation Room 1","Xét nghiệm":"Laboratory tests","Khám thai":"Antenatal clinic","Khám phụ khoa; xét nghiệm Liqui-Prep, Pap smear, GBS":"Gynaecology; Liqui-Prep, Pap smear and group B streptococcus (GBS) tests","Hiếm muộn":"Fertility","Khám sức khỏe":"Health checks"}};
  function unitProfileText(code, s) {
    var advice = unitAdvice(s); if (advice) return advice;
    if (code === "noi-tq") {
      if (s === "Cải tiến: đặt điện thoại gọi điều dưỡng tại phòng bệnh.") return chooseCopy("Buồng bệnh từ 2 giường trở lên có một điện thoại nội bộ dùng chung, không đặt ở đầu giường. Nếu buồng chưa có điện thoại, hãy nhờ người nhà hoặc người gần đó báo nhân viên trực. Nếu chóng mặt hoặc đi không vững, đừng tự xuống giường để tìm điện thoại.", "Patient rooms with two or more beds have one shared internal phone. It is not at the bedside. If your room does not yet have a phone, ask a family member or someone nearby to alert the staff on duty. If you feel dizzy or unsteady, do not get out of bed to look for the phone.", "បន្ទប់អ្នកជំងឺដែលមានគ្រែចាប់ពី ២ ឡើងទៅ មានទូរសព្ទខាងក្នុងប្រើរួមមួយគ្រឿង មិនដាក់នៅក្បែរក្បាលគ្រែទេ។ បើបន្ទប់មិនទាន់មានទូរសព្ទ សូមឱ្យសាច់ញាតិ ឬអ្នកនៅក្បែរជួយជូនដំណឹងដល់បុគ្គលិកប្រចាំការ។ បើអ្នកវិលមុខ ឬឈរមិននឹង កុំចុះពីគ្រែដោយខ្លួនឯងដើម្បីទៅរកទូរសព្ទ។");
      if (s === "Điện thoại gọi nhân viên đặt tại phòng bệnh") return chooseCopy("Điện thoại nội bộ dùng chung trong buồng bệnh", "Shared internal phone in a patient room", "ទូរសព្ទខាងក្នុងប្រើរួមក្នុងបន្ទប់អ្នកជំងឺ");
    }
    var local = enUnitProfiles[code]; return state.lang === "en" && local && Object.prototype.hasOwnProperty.call(local, s) ? local[s] : tr(s);
  }
  function outpatientKm(s) { return state.lang === "km" ? tr(s) : state.lang === "en" && Object.prototype.hasOwnProperty.call(enUnitProfiles.clinic, s) ? enUnitProfiles.clinic[s] : s; }
  function pkGuide() {
    var P = DATA.phongkham;
    return el("section", { class: "page-section pk-guide" }, [
      el("h2", { text: L("Hướng dẫn khi đi khám", "Visiting the clinic") }),
      el("ul", {}, P.huongdan.map(function (x) { return telify(el("li"), outpatientKm(x)); })),
      el("p", { class: "unit-guide-hint", text: L("Giờ khám: ", "Hours: ") + outpatientKm(P.gio) }),
    ].filter(Boolean));
  }
  function pkList() {
    var P = DATA.phongkham;
    return el("section", { class: "page-section pk-list-sec" }, [
      el("h2", { text: L("Phòng khám chuyên khoa (" + P.items.length + ")", "Specialty clinics") }),
      el("p", { class: "unit-guide-hint", text: outpatientKm(P.intro) }),
      el("ul", { class: "pk-list" }, P.items.map(function (x) {
        return el("li", { class: "pk-li" }, [el("a", { href: "#/phong-kham/" + x.slug }, [el("span", { class: "pk-name", text: outpatientKm(x.name) })])]);
      })),
    ]);
  }
  // Danh sách buồng khám, cận lâm sàng theo số phòng (Khu A, Khu B), có ô tìm nhanh.
  function bkList() {
    var B = DATA.buongkham;
    var sec = el("section", { class: "page-section bk-sec" }, [
      el("h2", { text: L("Danh sách buồng khám, cận lâm sàng", "Clinic and test rooms") }),
      el("p", { class: "unit-guide-hint", text: L("BK: buồng khám. ", "BK: consultation room. ") + outpatientKm(B.note) })]);
    sec.appendChild(el("p", { class: "bk-all" }, [document.createTextNode(L("Mọi người bệnh nên đọc: ", "For every patient: ")),
      el("a", { href: "#/gdsk/cac-buoc-di-kham-benh", text: L("Các bước đi khám bệnh", "Steps for an outpatient visit") }), document.createTextNode(" · "),
      el("a", { href: "#/gdsk/an-toan-nguoi-benh", text: L("An toàn người bệnh", "Patient safety") })]));
    var q = el("input", { type: "search", class: "bk-search", placeholder: chooseCopy("Tìm phòng hoặc bệnh: nhi, siêu âm, gout…", "Search rooms…", "ស្វែងរកលេខបន្ទប់ ឈ្មោះបន្ទប់ ឬជំងឺ"), "aria-label": L("Tìm buồng khám", "Search rooms") });
    sec.appendChild(q);
    var groups = B.khu.map(function (k) {
      var lis = k.rooms.map(function (r) {
        var tps = (r[2] || []).map(function (sl) { return DATA.gdsk.topics.filter(function (t) { return t.slug === sl; })[0]; }).filter(Boolean);
        var body = [el("span", { class: "bk-name", text: outpatientKm(r[1]) })];
        if (tps.length) body.push(el("details", { class: "bk-gdsk" }, [el("summary", { text: L("Bài giáo dục sức khỏe (" + tps.length + ")", "Health education (" + tps.length + ")") }),
          el("ul", {}, tps.map(function (t) { return el("li", {}, [el("a", { href: "#/gdsk/" + t.slug, text: clinicTopicTitle(t) })]); }))]));
        var li = el("li", {}, [el("span", { class: "bk-code", text: r[0] }), el("div", { class: "bk-body" }, body)]);
        li._t = (r[0] + " " + r[1] + (state.lang !== "vi" ? " " + outpatientKm(r[1]) : "") + " " + tps.map(clinicTopicTitle).join(" ")).toLowerCase(); return li; });
      var g = el("div", { class: "bk-khu" }, [el("h3", { text: outpatientKm(k.name) }), el("ul", { class: "bk-list" }, lis)]); g._lis = lis; return g;
    });
    groups.forEach(function (g) { sec.appendChild(g); });
    var none = el("p", { class: "bk-none", text: L("Không tìm thấy phòng phù hợp. Gọi 0296 3562 357 để được hướng dẫn.", "No match. Call 0296 3562 357.") }); none.hidden = true; sec.appendChild(none);
    q.addEventListener("input", function () {
      var v = q.value.trim().toLowerCase(), any = false;
      groups.forEach(function (g) { var c = 0; g._lis.forEach(function (li) { var ok = !v || li._t.indexOf(v) >= 0; li.hidden = !ok; if (ok) c++; }); g.hidden = !c; if (c) any = true; });
      none.hidden = any;
    });
    return sec;
  }
  function renderPhongKham(slug) {
    var P = DATA.phongkham, x = P.items.filter(function (i) { return i.slug === slug; })[0];
    pageView.textContent = ""; pageView.classList.remove("art-v2");
    pageView.appendChild(el("a", { class: "back-link", href: "#/khoa/kham-benh", text: L("← Khoa Khám bệnh", "← Outpatient department") }));
    pageView.appendChild(el("span", { class: "tag", style: "--c:#0b4f9c", text: L("Phòng khám", "Clinic") }));
    pageView.appendChild(el("h1", { class: "page-title", text: outpatientKm(x.name) }));
    pageView.appendChild(el("p", { class: "page-intro", text: L("Thuộc Khoa Khám bệnh, Bệnh viện Đa khoa Nhật Tân. Giờ khám: ", "Outpatient department, Nhat Tan General Hospital. Hours: ") + outpatientKm(P.gio) + "." }));
    pageView.appendChild(pkGuide());
    var tps = x.topics.map(function (s) { return DATA.gdsk.topics.filter(function (t) { return t.slug === s; })[0]; }).filter(Boolean);
    pageView.appendChild(el("section", { class: "page-section unit-gdsk" }, [el("h2", { text: L("Bài giáo dục sức khỏe nên đọc", "Health education articles") }),
      el("ol", { class: "unit-gdsk-list unit-gdsk-ol" }, tps.map(function (t, i) { return el("li", {}, [el("a", { href: "#/gdsk/" + t.slug, text: (i + 1) + ". " + clinicTopicTitle(t) })]); }))]));
    var hit = unitByCode(x.khoa);
    if (hit && x.khoa !== "kham-benh") pageView.appendChild(el("p", { class: "unit-also" }, [document.createTextNode(L("Điều trị nội trú liên quan: ", "Related inpatient department: ")), el("a", { href: "#/khoa/" + x.khoa, text: tr(hit.u.name) })]));
    pageView.appendChild(el("section", { class: "page-section khoa-qr" }, [el("h2", { text: L("Mã QR của phòng khám", "Clinic QR code") }),
      el("img", { src: "img/qr/pk-" + x.slug + ".png?v=20261130a", alt: L("Mã QR ", "QR code ") + outpatientKm(x.name), loading: "lazy", width: "280" }),
      el("p", { class: "qr-phone" }, [document.createTextNode(L("Không quét được mã? Gọi ", "Can't scan? Call ")), el("a", { href: "tel:02963562357", text: "0296 3562 357" }), document.createTextNode(L(" (tổng đài 24/24)", " (24/7 switchboard)"))]),
      el("p", { text: L("Dán tại cửa phòng khám; người bệnh quét để xem thông tin phòng khám và đọc bài giáo dục sức khỏe.", "Posted at the clinic door.") })]));
    document.title = outpatientKm(x.name) + L(" — Điều dưỡng BV Nhật Tân", " — Nhat Tan Hospital Nursing");
  }

  // Trợ lý gợi ý chọn phòng khám: chạy trong trình duyệt, không lưu, không gửi dữ liệu.
  function renderChonPK() {
    var R = DATA.trolyPK, P = DATA.phongkham, st = { lan: null, tuoi: null, gioi: null, rf: {}, sy: {} };
    function pkBy(s) { return P.items.filter(function (i) { return i.slug === s; })[0]; }
    pageView.textContent = ""; pageView.classList.remove("art-v2");
    pageView.appendChild(el("a", { class: "back-link", href: "#/khoa/kham-benh", text: L("← Khoa Khám bệnh", "← Outpatient department") }));
    pageView.appendChild(el("span", { class: "tag", style: "--c:#0b4f9c", text: L("Trợ lý chọn phòng khám", "Clinic helper") }));
    pageView.appendChild(el("h1", { class: "page-title", text: L("Gợi ý chọn phòng khám", "Which clinic should I visit?") }));
    pageView.appendChild(el("p", { class: "page-intro", text: L("Trả lời vài câu hỏi ngắn để xem gợi ý phòng khám phù hợp.", "Answer a few questions to get a clinic suggestion.") }));
    var box = el("div", { class: "cpk" }); pageView.appendChild(box);
    pageView.appendChild(el("p", { class: "cpk-note", text: R.note }));
    function chips(name, opts, multi, store, key) {
      return el("div", { class: "cpk-chips", role: multi ? "group" : "radiogroup" }, opts.map(function (o) {
        var on = multi ? !!store[o.v] : st[key] === o.v;
        var b = el("button", { type: "button", class: "cpk-chip" + (on ? " on" : ""), "aria-pressed": on ? "true" : "false", text: o.t });
        b.addEventListener("click", function () { if (multi) { store[o.v] = !store[o.v]; } else { st[key] = o.v; } draw(); });
        return b;
      }));
    }
    function step(n, title, body) { return el("section", { class: "page-section cpk-step" }, [el("h2", { text: n + ". " + title }), body]); }
    function card(x, why) {
      return el("li", { class: "cpk-res" }, [el("strong", { text: outpatientKm(x.name) }), why ? el("span", { class: "cpk-why", text: why }) : null,
        el("span", { class: "cpk-act" }, [el("a", { href: "#/phong-kham/" + x.slug, text: L("Xem phòng khám", "Clinic page") })])].filter(Boolean));
    }
    function draw() {
      box.textContent = "";
      box.appendChild(step(1, L("Bạn khám lần nào?", "Visit type"), chips("lan", [{ v: "dau", t: L("Khám lần đầu hoặc muốn đổi phòng khám", "First visit / change clinic") }, { v: "tai", t: L("Tái khám", "Follow-up") }], false, null, "lan")));
      if (!st.lan) return;
      if (st.lan === "tai") {
        box.appendChild(step(2, L("Chọn lại phòng khám cũ", "Choose your previous clinic"), el("div", {}, [
          el("p", { class: "unit-guide-hint", text: L("Tái khám: chọn đúng phòng khám đã khám lần trước, mang theo giấy hẹn, đơn thuốc và kết quả cũ.", "Choose the clinic you visited last time.") }),
          el("ul", { class: "cpk-list" }, P.items.map(function (x) { return card(x); }))])));
        return;
      }
      box.appendChild(step(2, L("Bạn có dấu hiệu nào dưới đây không?", "Any of these warning signs?"), el("div", {}, [
        chips("rf", R.redflags.map(function (t, i) { return { v: i, t: t }; }), true, st.rf),
        chips("rf0", [{ v: "khong", t: L("Không có dấu hiệu nào", "None of these") }], false, null, "rfNone")])));
      var anyRF = Object.keys(st.rf).some(function (k) { return st.rf[k]; });
      if (anyRF) {
        box.appendChild(el("div", { class: "cpk-alert", role: "alert" }, [el("strong", { text: chooseCopy("Dấu hiệu cấp cứu: gọi 115 ngay", "Emergency warning signs: call 115 now", "សញ្ញាសង្គ្រោះបន្ទាន់៖ ហៅលេខ 115 ភ្លាមៗ") }),
          el("p", { text: chooseCopy("Không chờ đặt lịch khám. Làm theo hướng dẫn của nhân viên cấp cứu.", "Do not wait to book an appointment. Follow the emergency dispatcher's instructions.", "កុំរង់ចាំកក់ពេលពិនិត្យ។ សូមធ្វើតាមការណែនាំរបស់បុគ្គលិកសង្គ្រោះបន្ទាន់។") }),
          el("a", { class: "tel-inline", href: "tel:115", text: chooseCopy("Gọi cấp cứu 115", "Call 115 for medical emergencies", "ហៅលេខសង្គ្រោះបន្ទាន់ 115") }),
          el("p", { text: chooseCopy("Khoa Cấp cứu Bệnh viện Đa khoa Nhật Tân tiếp nhận 24/24.", "The Emergency Department at Nhat Tan General Hospital is open 24/7.", "ផ្នែកសង្គ្រោះបន្ទាន់នៃមន្ទីរពេទ្យទូទៅ ញ៉ាត់តឹន បើកទទួលអ្នកជំងឺ ២៤ ម៉ោង។") })]));
        return;
      }
      if (st.rfNone !== "khong") return;
      box.appendChild(step(3, L("Người đi khám là", "The patient is"), el("div", {}, [
        chips("tuoi", [{ v: "tre", t: L("Trẻ em dưới 16 tuổi", "Child under 16") }, { v: "lon", t: L("Người lớn", "Adult") }], false, null, "tuoi"),
        chips("gioi", [{ v: "nam", t: L("Nam", "Male") }, { v: "nu", t: L("Nữ", "Female") }], false, null, "gioi")])));
      if (!st.tuoi || !st.gioi) return;
      var syms = R.symptoms.filter(function (s) { return (!s.sex || s.sex === st.gioi) && (!s.age || s.age === st.tuoi) && !(st.tuoi === "tre" && (s.id === "thai" || s.id === "hiem-muon")); });
      box.appendChild(step(4, L("Lý do đi khám chính (chọn một hoặc vài mục)", "Main reason (choose one or more)"), chips("sy", syms.map(function (s) { return { v: s.id, t: s.t }; }), true, st.sy)));
      var picked = syms.filter(function (s) { return st.sy[s.id]; });
      if (!picked.length) return;
      var score = {}, why = {};
      picked.forEach(function (s) { s.pk.forEach(function (p, i) {
        var q = p;
        if (st.tuoi === "tre" && R.childKeep.indexOf(p) < 0) q = "nhi-khoa";
        score[q] = (score[q] || 0) + (i ? 1 : 2); (why[q] = why[q] || []).indexOf(s.t) < 0 && why[q].push(s.t);
      }); });
      var res = Object.keys(score).sort(function (a, b) { return score[b] - score[a]; }).map(pkBy).filter(Boolean).slice(0, 3);
      var rsec = step(5, L("Phòng khám gợi ý cho bạn", "Suggested clinics"), el("div", {}, [
        el("ul", { class: "cpk-list" }, res.map(function (x, i) { var c = card(x, L("Phù hợp với: ", "Matches: ") + why[x.slug].join("; ")); if (!i) c.insertBefore(el("span", { class: "cpk-best", text: L("Phù hợp nhất", "Best match") }), c.firstChild); return c; })),
        telify(el("p", { class: "unit-guide-hint" }), L("Chưa chắc chắn? Gọi 0296 3562 357 hoặc hỏi Tổ Nhận bệnh để được tư vấn chọn phòng khám.", "Not sure? Call 0296 3562 357 for advice.")),
        el("p", { class: "unit-guide-hint", text: L("Giờ khám: ", "Hours: ") + outpatientKm(P.gio) + L(". Mang theo căn cước công dân, thẻ BHYT hoặc VNeID.", ". Bring your ID and health insurance card.") })]));
      rsec.classList.add("cpk-result-sec"); box.appendChild(rsec);
      if (!st.shown) { st.shown = 1; setTimeout(function () { rsec.scrollIntoView({ behavior: "smooth", block: "start" }); }, 50); }
    }
    draw();
    document.title = L("Gợi ý chọn phòng khám — Điều dưỡng BV Nhật Tân", "Clinic helper — Nhat Tan Hospital Nursing");
  }
  var currentKhoa = null;
  function renderKhoaPage(key) {
    var hit = unitByCode(key);
    var k = DATA.khoa && DATA.khoa[key];
    if (!k) {
      renderUnitPage(hit);
      var videos = unitReelSection(key, "h2");
      if (videos) pageView.appendChild(videos);
      unitExtras(hit, key);
      return;
    }
    currentKhoa = key; renderRichKhoa(k);
    if (key === "kham-benh" && DATA.phongkham) {
      var vsec = pageView.querySelector(".unit-reels");
      var ref = vsec ? vsec.nextSibling : null;
      pageView.insertBefore(pkGuide(), ref); pageView.insertBefore(pkList(), ref); if (DATA.buongkham) pageView.insertBefore(bkList(), ref);
    }
    unitExtras(hit || { u: { name: k.name, page: key } }, key);
    document.title = tr(k.name) + L(" — Điều dưỡng BV Nhật Tân", " — Nhat Tan Hospital Nursing");
  }
  // Khung "Thông tin đơn vị" thống nhất cho mọi khoa, phòng, bộ phận: người phụ trách, vị trí, giường bệnh (đơn vị có giường), nhân lực, hoạt động, tổng đài.
  var BED_UNITS = ["cap-cuu", "noi-tq", "noi-th", "truyen-nhiem", "nhi", "phu-san", "ngoai-tq", "ngoai-ct", "ptgmhs"];
  var PEND = function () { return L("Đang cập nhật", "Being updated"); };
  function stdFacts(code, grp, facts) {
    var X = (DATA.unitFacts && DATA.unitFacts[code]) || {};
    var rest = facts.filter(function (f) { return !/^Nhân (lực|sự)(?:$| )/.test(f[0]); }).map(function (f) { return [tr(f[0]), tr(f[1])]; });
    function take(re) { for (var i = 0; i < rest.length; i++) if (re.test(rest[i][0])) return rest.splice(i, 1)[0]; return null; }
    var out = [];
    var head = take(/trưởng|Trưởng/);
    var defHead = grp === "Phòng chức năng" ? L("Trưởng phòng", "Head") : grp === "Tổ chuyên trách" ? L("Tổ trưởng", "Team leader") : L("Điều dưỡng trưởng", "Head nurse");
    out.push(head || (X.head ? [state.lang === "km" ? tr(X.head[0]) : X.head[0], X.head[1]] : [defHead, PEND()]));
    if (X.clinicalHead) {
      var chTitle = X.clinicalHead[0], labels = unitLeadTitles[chTitle];
      out.push([labels ? (state.lang === "km" ? labels[1] : L(chTitle, labels[0])) : chTitle, X.clinicalHead[1]]);
    }
    var loc = X.vitri;
    if (loc && typeof loc === "object") loc = loc["label-" + state.lang] || loc["label-vi"];
    out.push(take(/^Vị trí/) || [L("Vị trí", "Location"), loc || PEND()]);
    if (BED_UNITS.indexOf(code) >= 0) out.push(take(/^Giường/) || [L("Giường bệnh", "Beds"), (state.lang === "km" ? tr(X.giuong) : X.giuong) || PEND()]);
    unitStaffRows(code, { facts: facts }).forEach(function (row) { out.push(row); });
    var hd = take(/^(Hoạt động|Giờ làm việc|Giờ hành chính|Cấp cứu|Ca lọc máu)/);
    if (!hd && code === "kham-benh" && DATA.phongkham) hd = [L("Giờ khám", "Clinic hours"), outpatientKm(DATA.phongkham.gio)];
    out.push(hd || (X.hoatdong ? (state.lang === "km" ? X.hoatdong.map(tr) : [X.hoatdong[0], X.hoatdong[1]]) : [L("Hoạt động", "Hours"), PEND()]));
    var tong = take(/^Tổng đài bệnh viện 24\/24$|^Hospital switchboard 24\/7$|^លេខទំនាក់ទំនងមន្ទីរពេទ្យ ២៤ ម៉ោង$/);
    rest.forEach(function (f) { if (!/^(Thuộc|Nhóm đơn vị)$/.test(f[0])) out.push(f); });
    out.push(tong || [L("Tổng đài bệnh viện 24/24", "Hospital switchboard 24/7"), "0296 3562 357"]);
    if ((code === "ngoai-tq" || code === "ngoai-ct") && state.lang === "km") {
      var surgicalFacts = window.PULSE_KM_SURGERY_SCOPE || {};
      return out.map(function (row) { return row.map(function (value) { return surgicalFacts[value] || value; }); });
    }
    if (code === "truyen-nhiem" && state.lang === "km") {
      var inf = window.PULSE_INFECTIOUS_KM_FACTS || {};
      return out.map(function (row) { return row.map(function (value) { return inf[value] || value; }); });
    }
    if (code === "noi-tq" && state.lang === "km") {
      var gen = window.PULSE_GENERAL_KM_FACTS || {};
      return out.map(function (row) { return row.map(function (value) { return gen[value] || value; }); });
    }
    if (code === "cdha" && state.lang === "km") {
      var cdha = window.PULSE_CDHA_KM_FACTS || {};
      return out.map(function (row) { return row.map(function (value) { return cdha[value] || value; }); });
    }
    if (code === "noi-th" && state.lang === "km") { var gi=window.PULSE_GI_KM_FACTS||{}; return out.map(function(row){return row.map(function(value){return gi[value]||value;});}); }
    if (code === "phu-san" && state.lang === "km") {
      var ob = window.PULSE_OB_KM_FACTS || {};
      return out.map(function (row) { return row.map(function (value) { return ob[value] || value; }); });
    }
    if (code === "tnt" && state.lang === "km") {
      var tnt = window.PULSE_TNT_KM_FACTS || {};
      return out.map(function (row) { return row.map(function (value) { return tnt[value] || value; }); });
    }
    if (code === "nhi" && state.lang === "km") {
      var nhi = window.PULSE_NHI_KM_FACTS || {};
      return out.map(function (row) { return row.map(function (value) { return nhi[value] || value; }); });
    }
    return out;
  }
  var enUnitDetails = {"Tổ trưởng":"Team leader","Kỹ thuật y trưởng":"Lead medical technologist","Điều dưỡng trưởng":"Head nurse","Giường bệnh":"Beds","Hộ sinh trưởng":"Head midwife","Trưởng phòng":"Head of department","Trưởng khoa":"Head of department","Người phụ trách":"Person in charge","Cấp cứu":"Emergency care","Liên hệ công việc":"Work enquiries","Giờ hành chính":"Office hours","Giờ làm việc":"Working hours","Hoạt động":"Operating hours","Buồng khám":"Consultation rooms","Buồng khám Mắt":"Eye clinic","Tiếp nhận cấp cứu 24/24 giờ":"Emergency patients accepted 24 hours a day","24/24 giờ":"24 hours a day","Khám ngoại trú BHYT":"Outpatient consultations under health insurance","Tầng 3, Khu B":"Floor 3, Building B","Lầu 2, Khu B":"Floor 2, Building B","Tầng 1, Khu A":"Floor 1, Building A","Tầng 1, Khu B":"Floor 1, Building B","Tầng trệt, Khu B":"Ground floor, Building B","Tầng trệt, Khu C":"Ground floor, Building C","Mặt tiền đường Phan Đình Phùng":"Entrance on Phan Đình Phùng Street","46 buồng khám, trong đó 06 buồng khám theo yêu cầu":"46 consultation rooms, including 6 for on-request appointments","11 người khối điều dưỡng":"11 nursing division staff","17 người khối điều dưỡng":"17 nursing division staff","12 người khối điều dưỡng":"12 nursing division staff","16 điều dưỡng: 5 đại học, 11 cao đẳng":"16 nurses: 5 with university qualifications and 11 with college qualifications","08 điều dưỡng: 3 đại học, 4 cao đẳng, 1 trung cấp":"8 nurses: 3 with university qualifications, 4 with college qualifications and 1 with an intermediate qualification","15 điều dưỡng: 2 đại học, 13 cao đẳng":"15 nurses: 2 with university qualifications and 13 with college qualifications","20 hộ sinh: 5 đại học, 14 cao đẳng, 1 trung cấp":"20 midwives: 5 with university qualifications, 14 with college qualifications and 1 with an intermediate qualification","20 người: 14 điều dưỡng, 6 kỹ thuật y":"20 staff: 14 nurses and 6 medical technologists","55 người: 12 bác sĩ, 36 điều dưỡng, 04 dược sĩ, 03 nhân viên khác":"55 staff: 12 doctors, 36 nurses, 4 pharmacists and 3 other staff","11 điều dưỡng, trong đó 5 điều dưỡng chuyên khoa Mắt; 2 kỹ thuật y khúc xạ":"11 nurses, including 5 ophthalmic nurses; 2 refraction technologists","08 điều dưỡng: 2 đại học, 6 cao đẳng":"8 nurses: 2 with university qualifications and 6 with college qualifications","02 người":"2 staff","05 điều dưỡng":"5 nurses","06 điều dưỡng":"6 nurses","15 người":"15 staff","22 dược sĩ":"22 pharmacists","Thứ Hai – Thứ Sáu: 7g00 – 11g00, 13g00 – 17g00; Thứ Bảy: 7g00 – 11g00; Chủ nhật: khám thu phí":"Monday to Friday 07:00–11:00 and 13:00–17:00; Saturday 07:00–11:00; Sunday self-pay consultations","Thứ Hai – Thứ Sáu: 7g00 – 11g00, 13g00 – 17g00; trực 24/24 tất cả các ngày":"Monday to Friday 07:00–11:00 and 13:00–17:00; on duty 24 hours a day, every day","Thứ Hai – Thứ Sáu: 7g00 – 17g00; Thứ Bảy: 7g00 – 11g00. Trực 24/24 tất cả các ngày":"Monday to Friday 07:00–17:00; Saturday 07:00–11:00. On duty 24 hours a day, every day","Thứ Hai – Thứ Sáu: 7g00 – 11g00, 13g00 – 17g00; Thứ Bảy: 7g00 – 11g00; nghỉ chiều Thứ Bảy và Chủ nhật":"Monday to Friday 07:00–11:00 and 13:00–17:00; Saturday 07:00–11:00; closed Saturday afternoon and Sunday","Thứ Hai – Thứ Sáu: 7g00 – 11g00, 13g00 – 17g00; Thứ Bảy: 7g00 – 11g00":"Monday to Friday 07:00–11:00 and 13:00–17:00; Saturday 07:00–11:00","Sắp theo danh sách 10 bệnh thường gặp năm 2026 do khoa cung cấp; bài dùng chung là bài của khoa khác có liên quan.":"Ordered by the 10 most common conditions listed by the unit for 2026. Shared articles come from other relevant departments.","Sắp xếp theo các tình trạng thường gặp tại Khoa Cấp cứu trước. Bài dùng chung là bài của khoa khác, được đưa vào mục lục này vì người bệnh hay vào cấp cứu với tình trạng đó.":"Common Emergency Department presentations are listed first. The index also includes relevant articles from other departments.","Suy thận mạn giai đoạn cuối: bảo vệ đường vào mạch máu":"End-stage kidney disease: protecting vascular access","Thứ 2; kèm hạ huyết áp trong chạy thận":"Second most common; includes low blood pressure during dialysis","Đái tháo đường type 2":"Type 2 diabetes","Tăng kali, hạ canxi, dư dịch, táo bón, thiếu máu":"High potassium, low calcium, fluid overload, constipation and anaemia","Thuốc huyết áp, sắt, tạo máu, chống ngứa":"Medicines for blood pressure, iron replacement, red blood cell production and itching","Thoát vị đĩa đệm, thoái hóa cột sống, sau gãy xương, liệt dây VII":"Herniated discs, degenerative spine conditions, recovery after fractures and facial nerve palsy","Liệt nửa người do tai biến mạch máu não":"One-sided paralysis after stroke","Gãy cổ xương đùi, xương cánh tay, đầu dưới xương quay":"Hip, upper-arm and distal radius fractures","Người cao tuổi, sau gãy xương, liệt nửa người":"Older adults, recovery after fractures and one-sided paralysis","Viêm phổi: nhiều nhất tại khoa năm 2026":"Pneumonia: the department's most common condition in 2026","Chóng mặt (thứ 2): phòng té ngã":"Dizziness (second most common): preventing falls","Nhiễm trùng tiết niệu, nhiễm trùng huyết":"Urinary tract infections and sepsis","Thứ 4 trong 10 bệnh thường gặp":"Fourth in the list of 10 common conditions","Thứ 6 trong 10 bệnh thường gặp":"Sixth in the list of 10 common conditions","Viêm phổi, viêm phế quản phổi: nhiều nhất tại khoa năm 2026":"Pneumonia and bronchopneumonia: the department's most common conditions in 2026","Thứ 2 trong 10 bệnh thường gặp":"Second in the list of 10 common conditions","Thứ 3 trong 10 bệnh thường gặp":"Third in the list of 10 common conditions","Nhiễm virus":"Viral infections","Nhiễm khuẩn tiết niệu, đường ruột, nhiễm trùng huyết":"Urinary and intestinal infections and sepsis","Kỹ thuật tiên tiến - chính xác - kịp thời":"Advanced technology - accurate and timely"};
  var enClinicTitles = {"Sa sút trí tuệ ở người cao tuổi: nhận biết sớm":"Dementia in older adults: recognising early signs","Loãng xương: phòng gãy xương":"Osteoporosis: preventing fractures","Bệnh tuyến giáp: bướu cổ, cường giáp, suy giáp":"Thyroid disease: goitre, overactive and underactive thyroid","Hạ đường huyết: nhận biết và xử trí":"Low blood sugar: recognising signs and responding","Rối loạn mỡ máu":"Abnormal blood lipids","Suy tim: theo dõi tại nhà":"Heart failure: monitoring at home","Tầm soát sớm ung thư vú":"Breast cancer screening","Tầm soát sớm ung thư đại trực tràng":"Colorectal cancer screening","Phì đại tuyến tiền liệt":"Enlarged prostate","Viêm ruột thừa: dấu hiệu cần đến viện ngay":"Appendicitis: when to go to hospital","Thoát vị bẹn":"Inguinal hernia","Sơ cứu gãy xương, bong gân":"First aid for fractures and sprains","Chăm sóc vết thương nhỏ và ngày cắt chỉ":"Minor wound care and stitch removal","Viêm phổi":"Pneumonia","Trầm cảm, lo âu: nhận biết và tìm hỗ trợ":"Depression and anxiety: recognising signs and finding support","Mất ngủ: ngủ đủ, ngủ ngon":"Insomnia: getting enough sleep","Sốt ở trẻ em: xử trí tại nhà":"Fever in children: care at home","Tiêu chảy cấp ở trẻ: bù nước bằng ORS":"Acute diarrhoea in children: oral rehydration","Viêm loét dạ dày, trào ngược dạ dày – thực quản":"Peptic ulcers and acid reflux","Nấm da":"Fungal skin infections","Mụn trứng cá":"Acne","Zona thần kinh (giời leo)":"Shingles","Thừa cân, béo phì":"Overweight and obesity","Chuẩn bị đo chức năng hô hấp, FENO":"Preparing for lung function and FeNO tests","Chuẩn bị chụp CT, MRI":"Preparing for CT or MRI","Chuẩn bị đo điện não, điện cơ":"Preparing for EEG or EMG","Chăm sóc sau mổ mộng thịt":"Care after pterygium surgery","Chuẩn bị đo điện tim, Holter":"Preparing for ECG or Holter monitoring","Chuẩn bị nội soi dạ dày, đại tràng":"Preparing for gastroscopy or colonoscopy","Tầm soát ung thư cổ tử cung (Pap smear)":"Cervical cancer screening (Pap test)","Hiếm muộn: khi nào nên đi khám":"Fertility problems: when to seek advice"};
  function enUnitDetail(s) { if (state.lang !== "en") return s; return enUnitDetails[s] || String(s).replace(/^(\d+) giường kế hoạch(?: \/ (\d+) giường thực kê)?$/, function (_,planned,current){ return Number(planned) + " planned beds" + (current ? " / " + Number(current) + " beds in use" : ""); }); }
  function clinicTopicTitle(t) { var name=tr(t.title); return state.lang === "en" && name === t.title ? enClinicTitles[name] || name : name; }
  function factsSection(out) {
    if (state.lang === "en") out=out.map(function(f){return f.map(enUnitDetail);});
    return el("section", { class: "page-section" }, [el("h2", { text: L("Thông tin đơn vị", "Unit information") }), el("dl", { class: "khoa-facts" }, [].concat.apply([], out.map(function (f) { return [el("dt", { text: f[0] }), telify(el("dd", f[1] === PEND() ? { class: "fact-pend" } : {}), f[1])]; })))]);
  }
  function renderUnitPage(hit) {
    var u = hit.u, g = hit.g;
    pageView.textContent = "";
    pageView.classList.remove("art-v2");
    pageView.appendChild(el("a", { class: "back-link", href: "#dept-section", text: L("← Truyền thông", "← Health communication") }));
    pageView.appendChild(el("div", { class: "unit-head" }, [
      hospitalLogo(),
      el("span", { class: "tag", style: "--c:#0b4f9c", text: tr(g.groupLabel) }),
    ]));
    pageView.appendChild(el("h1", { class: "page-title", text: tr(u.name) }));
    pageView.appendChild(el("p", { class: "page-intro", text: tr(u.desc) }));
    var slogan = gdskUnitSlogan(u.page);
    if (slogan) pageView.appendChild(slogan);
    var facts = [
      [L("Thuộc", "Part of"), L("Bệnh viện Đa khoa Nhật Tân", "Nhat Tan General Hospital")],
      [L("Nhóm đơn vị", "Unit group"), tr(g.groupLabel)],
    ];
    facts.push([L("Tổng đài bệnh viện 24/24", "Hospital switchboard 24/7"), "0296 3562 357"]);
    facts.push([L("Liên hệ công việc", "Work enquiries"), "0296 3562 678"]);
    pageView.appendChild(factsSection(stdFacts(u.page, tr(g.groupLabel), facts)));
    if (u.page === "dieu-duong" && DATA.pages.about) {
      var ab = kmAboutPage(DATA.pages.about);
      ab.sections.slice(0, 1).forEach(function (s) {
        pageView.appendChild(el("section", { class: "page-section" }, [
          el("h2", { text: s.h[state.lang] }),
          s.items ? el("ul", {}, s.items[state.lang].map(function (txt) { return el("li", { text: txt }); })) : el("p", { text: s.p ? s.p[state.lang] : "" }),
          el("p", {}, [el("a", { class: "unit-more", href: "#/about", text: L("Xem đầy đủ phần giới thiệu Phòng Điều dưỡng →", "Read the full Nursing Department introduction →") })]),
        ]));
      });
    }
    document.title = tr(u.name) + L(" — Điều dưỡng BV Nhật Tân", " — Nhat Tan Hospital Nursing");
  }
  var kmPatientGuide = {"guide":{"intro":"ព័ត៌មានសម្រាប់អ្នកជំងឺ និងក្រុមគ្រួសារ ពេលមកពិនិត្យ សម្រាកព្យាបាល និងចេញពីមន្ទីរពេទ្យពហុព្យាបាល Nhật Tân។ បើមានចំណុចមិនច្បាស់ សូមសួរគិលានុបដ្ឋាកនៃផ្នែក។","sections":[{"h":"ពេលមកពិនិត្យ ឬចូលសម្រាកព្យាបាល","items":["សូមយកអត្តសញ្ញាណប័ណ្ណប្រជាពលរដ្ឋ ឬអត្តសញ្ញាណអេឡិចត្រូនិក បណ្ណធានារ៉ាប់រងសុខភាព លិខិតបញ្ជូន (បើមាន) សៀវភៅពិនិត្យសុខភាព និងថ្នាំដែលកំពុងប្រើ។","ប្រាប់បុគ្គលិកសុខាភិបាលអំពីប្រវត្តិអាលែកស៊ីនឹងថ្នាំ ឬអាហារ និងជំងឺដែលកំពុងព្យាបាល។","អ្នកជំងឺសម្រាកព្យាបាលក្នុងមន្ទីរពេទ្យត្រូវពាក់ខ្សែដៃសម្គាល់អត្តសញ្ញាណ។ សូមពាក់រហូតដល់ចេញពីមន្ទីរពេទ្យ និងកុំដោះដោយខ្លួនឯង។","គិលានុបដ្ឋាកនឹងណែនាំបន្ទប់អ្នកជំងឺ បទបញ្ជាផ្នែក និងវិធីទាក់ទងបុគ្គលិកសុខាភិបាលពេលត្រូវការ។"]},{"h":"អំឡុងពេលសម្រាកព្យាបាល","items":["មុនផ្ដល់ថ្នាំ ឬធ្វើនីតិវិធី បុគ្គលិកសុខាភិបាលនឹងសួរឈ្មោះពេញ ឆ្នាំកំណើត និងផ្ទៀងផ្ទាត់ខ្សែដៃសម្គាល់អត្តសញ្ញាណ។ សូមអ្នកជំងឺ ឬក្រុមគ្រួសារឆ្លើយឱ្យបានច្បាស់។","កុំប្រើថ្នាំបន្ថែមដែលយកមកពីក្រៅដោយខ្លួនឯង។ សូមបង្ហាញថ្នាំដែលកំពុងប្រើដល់គិលានុបដ្ឋាក។","លាងដៃមុនញ៉ាំអាហារ ក្រោយប្រើបង្គន់ និងមុននិងក្រោយថែទាំអ្នកជំងឺ។","ដើម្បីបង្ការការដួល សូមសួរគិលានុបដ្ឋាកពីរបៀបប្រើរបាំងគ្រែ ពាក់ស្បែកជើងមិនរអិល និងបើកភ្លើងពេលដើរពេលយប់។ បើវិលមុខ ឬដើរមិននឹងនរ កុំក្រោកដោយខ្លួនឯង។ សូមឱ្យអ្នកនៅក្បែរប្រើទូរសព្ទខាងក្នុងបន្ទប់តាមការណែនាំរបស់ផ្នែក បើមាន។ បើគ្មាន សូមឱ្យពួកគាត់ជូនដំណឹងដល់បុគ្គលិកប្រចាំការភ្លាមៗ។","អ្នកថែទាំអាចស្នាក់នៅតាមការណែនាំរបស់ផ្នែក។ សូមរក្សាភាពស្ងប់ស្ងាត់ កុំជក់បារីក្នុងមន្ទីរពេទ្យ និងថែរក្សាទ្រព្យសម្បត្តិផ្ទាល់ខ្លួន។","ប្រាប់គិលានុបដ្ឋាកភ្លាមៗ បើអ្នកជំងឺកាន់តែខ្សោយ ពិបាកដកដង្ហើម ឈឺកាន់តែខ្លាំង ហូរឈាម ក្តៅខ្លួនខ្លាំង ឬមានការប្រែប្រួលខុសធម្មតា។"]},{"h":"បទបញ្ជាតាមផ្នែក","items":["ពាក់ខ្សែដៃសម្គាល់អត្តសញ្ញាណរហូតដល់ចេញពីមន្ទីរពេទ្យ និងកុំដោះដោយខ្លួនឯង។ ពាក់សម្លៀកបំពាក់មន្ទីរពេទ្យ បើមានផ្ដល់ជូន។","អនុវត្តតាមការណែនាំរបស់ផ្នែកអំពីចំនួនអ្នកថែទាំដែលអាចស្នាក់នៅ។ ចូលសួរសុខទុក្ខតាមម៉ោងដែលផ្នែកបានប្រកាស និងកុំចូលពេលពេទ្យកំពុងពិនិត្យ ឬធ្វើនីតិវិធី។ ជៀសវាងនាំកុមារតូចចូលផ្នែក។","ហាមជក់បារី រួមទាំងបារីអេឡិចត្រូនិក ផឹកស្រាបៀរ ឬស្រា និងលេងល្បែងស៊ីសង។ កុំនាំអាវុធ សារធាតុងាយឆេះ ឬងាយផ្ទុះចូលមន្ទីរពេទ្យ។","រក្សាសណ្តាប់ធ្នាប់ និងអនាម័យរួម។ ចោលសំរាមក្នុងធុងតាមពណ៌។ កុំចម្អិនអាហារ ឬហាលសម្លៀកបំពាក់ក្នុងបន្ទប់អ្នកជំងឺ និងតាមច្រករបៀង។","កុំចេញពីផ្នែក ឬមន្ទីរពេទ្យដោយមិនបានជូនដំណឹង។ បើត្រូវចេញទៅកន្លែងណា សូមប្រាប់គិលានុបដ្ឋាកនៃផ្នែក។","កុំប្រើថ្នាំដែលយកមកពីក្រៅដោយខ្លួនឯង និងកុំកែអត្រាបញ្ចូលសារធាតុរាវតាមសរសៃឈាម ម៉ាស៊ីនជំនួយដង្ហើម ឬម៉ាស៊ីនតាមដាន។","ថែរក្សាទ្រព្យសម្បត្តិផ្ទាល់ខ្លួន និងទ្រព្យសម្បត្តិមន្ទីរពេទ្យ។ សូមសន្សំសំចៃទឹក និងអគ្គិសនី។","គោរពបុគ្គលិកសុខាភិបាល និងអ្នកជំងឺដទៃ។ ផ្តល់មតិទៅគិលានុបដ្ឋាកប្រធានផ្នែក ប្រអប់មតិយោបល់ ឬលេខទំនាក់ទំនងមន្ទីរពេទ្យ 0296 3562 357។"]},{"h":"អត្ថប្រយោជន៍ធានារ៉ាប់រងសុខភាព","items":["ពេលមកពិនិត្យ ឬចូលសម្រាកព្យាបាល សូមយកបណ្ណធានារ៉ាប់រងសុខភាព ឬប្រើអត្តសញ្ញាណប័ណ្ណ ឬកម្មវិធី VNeID ដែលមានព័ត៌មានធានារ៉ាប់រងសុខភាព។ យកលិខិតបញ្ជូន ឬបណ្ណណាត់ពិនិត្យឡើងវិញ បើមាន។","តាមប្រភេទសិទ្ធិរបស់អ្នក មូលនិធិជាទូទៅរ៉ាប់រង 80%, 95% ឬ 100% នៃចំណាយដែលមានសិទ្ធិ។ សួរបុគ្គលិកថាចំណាយណាខ្លះត្រូវបានរ៉ាប់រង និងផ្នែកណាដែលអ្នកត្រូវបង់។","ក្នុងករណីសង្គ្រោះបន្ទាន់ សូមទៅកន្លែងព្យាបាលសមស្របដែលនៅជិតបំផុត។ សិទ្ធិធានារ៉ាប់រងអនុវត្តតាមបទប្បញ្ញត្តិ។ ក្រោយទទួលការសង្គ្រោះ សូមឱ្យសាច់ញាតិបង្ហាញបណ្ណ និងឯកសារដល់ផ្នែកឱ្យបានឆាប់។","បើអ្នកបានចូលរួមធានារ៉ាប់រងសុខភាពយ៉ាងតិច ៥ ឆ្នាំជាប់គ្នា ហើយចំនួនប្រាក់ដែលអ្នកត្រូវចូលរួមបង់សម្រាប់សេវាដែលមានសិទ្ធិក្នុងឆ្នាំនោះ លើស ៦ ដងនៃចំនួនប្រាក់យោងតាមច្បាប់ មូលនិធិអាចរ៉ាប់រង ១០០% នៃចំណាយដែលមានសិទ្ធិសម្រាប់ការពិនិត្យ និងព្យាបាលលើកបន្ទាប់ដែលបំពេញលក្ខខណ្ឌក្នុងឆ្នាំនោះ។ សូមរក្សាបង្កាន់ដៃ និងសួរបុគ្គលិកធានារ៉ាប់រងសុខភាពរបស់មន្ទីរពេទ្យ ដើម្បីបញ្ជាក់សិទ្ធិ។","ធានារ៉ាប់រងសុខភាពមិនរ៉ាប់រងថ្នាំ សម្ភារៈ ឬសេវាទាំងអស់ទេ។ សេវាតាមសំណើពិសេស ការពិនិត្យសុខភាពទូទៅ និងការចាក់វ៉ាក់សាំងបង្ការដោយបង់ថ្លៃ អាចមិនត្រូវបានរ៉ាប់រង។ សួរបុគ្គលិកមុនបង់ប្រាក់។","បើបណ្ណផុតកំណត់ ព័ត៌មានមិនត្រឹមត្រូវ ឬមិនមានបណ្ណ សូមប្រាប់បុគ្គលិកពេលធ្វើបែបបទ។ បើមានសំណួរអំពីថ្លៃចំណាយ សូមសួរផ្នែកធានារ៉ាប់រងសុខភាព ឬផ្នែកហិរញ្ញវត្ថុ និងគណនេយ្យ មុនទូទាត់ពេលចេញពីមន្ទីរពេទ្យ។"]},{"h":"សិទ្ធិ និងកាតព្វកិច្ចរបស់អ្នកជំងឺ","items":["មានសិទ្ធិទទួលការគោរព និងការរក្សាការសម្ងាត់នៃព័ត៌មានសុខភាព និងជីវិតឯកជន តាមច្បាប់ពិនិត្យ និងព្យាបាលជំងឺលេខ 15/2023/QH15។","មានសិទ្ធិទទួលព័ត៌មានអំពីស្ថានភាពជំងឺ វិធីព្យាបាល និងថ្លៃចំណាយ។ ក្រោយទទួលការពន្យល់ អាចជ្រើសរើស យល់ព្រម ឬបដិសេធបាន។","មានសិទ្ធិផ្ដល់មតិ និងលើកបញ្ហាអំពីគុណភាពនៃការពិនិត្យ ការព្យាបាល និងការថែទាំ។","ផ្តល់ព័ត៌មានសុខភាពដោយស្មោះត្រង់ អនុវត្តតាមការណែនាំព្យាបាល និងបទបញ្ជាមន្ទីរពេទ្យ គោរពបុគ្គលិកសុខាភិបាល និងទូទាត់ថ្លៃចំណាយតាមបទប្បញ្ញត្តិ។"]},{"h":"ពេលចេញពីមន្ទីរពេទ្យ","items":["ទទួលលិខិតចេញពីមន្ទីរពេទ្យ វេជ្ជបញ្ជា និងបណ្ណណាត់ពិនិត្យឡើងវិញ។ សួរបន្ថែម បើមិនច្បាស់ពីរបៀបប្រើថ្នាំ។","គិលានុបដ្ឋាកនឹងណែនាំអំពីរបបអាហារ ចលនា ការថែទាំរបួស និងបំពង់ពេទ្យ (បើមាន) នៅផ្ទះ។","បើឃើញសញ្ញាធ្ងន់ធ្ងរដែលបានណែនាំ សូមទៅផ្នែកសង្គ្រោះបន្ទាន់ដែលនៅជិតបំផុត។ ក្នុងករណីត្រូវការសង្គ្រោះបន្ទាន់ផ្នែកវេជ្ជសាស្ត្រ សូមហៅលេខ 115។ ផ្នែកសង្គ្រោះបន្ទាន់នៃមន្ទីរពេទ្យពហុព្យាបាល ញ៉ាត់តឹន ទទួលអ្នកជំងឺ ២៤ ម៉ោងក្នុងមួយថ្ងៃ។ លេខទូរសព្ទកណ្ដាលរបស់មន្ទីរពេទ្យសម្រាប់សួរព័ត៌មានគឺ 0296 3562 357។","ទៅពិនិត្យឡើងវិញតាមការណាត់ និងយកលិខិតចេញពីមន្ទីរពេទ្យ វេជ្ជបញ្ជា និងសៀវភៅពិនិត្យសុខភាព។"]},{"h":"មតិយោបល់អំពីការថែទាំ","items":["ផ្ដល់មតិដោយផ្ទាល់ដល់គិលានុបដ្ឋាកប្រធានផ្នែក តាមប្រអប់មតិយោបល់នៅផ្នែក ឬទាក់ទងផ្នែកគិលានុបដ្ឋាក (មើលផ្នែកទំនាក់ទំនង)។"]}]},"common":{"noiquy":{"h":"បទបញ្ជាតាមផ្នែក","intro":"បទបញ្ជាទូទៅសម្រាប់ផ្នែក និងអង្គភាពទាំងអស់នៃមន្ទីរពេទ្យពហុព្យាបាល ញ៉ាត់តឹន។ បទបញ្ជាលម្អិតត្រូវបានបិទផ្សាយនៅតាមផ្នែក។ គិលានុបដ្ឋាកនឹងពន្យល់ពេលអ្នកចូលសម្រាក។","items":["ពាក់ខ្សែដៃសម្គាល់អត្តសញ្ញាណរហូតដល់ចេញពីមន្ទីរពេទ្យ និងកុំដោះដោយខ្លួនឯង។ ពាក់សម្លៀកបំពាក់មន្ទីរពេទ្យ បើមានផ្ដល់ជូន។","អនុវត្តតាមការណែនាំរបស់ផ្នែកអំពីចំនួនអ្នកថែទាំដែលអាចស្នាក់នៅ។ ចូលសួរសុខទុក្ខតាមម៉ោងដែលផ្នែកបានប្រកាស និងកុំចូលពេលពេទ្យកំពុងពិនិត្យ ឬធ្វើនីតិវិធី។ ជៀសវាងនាំកុមារតូចចូលផ្នែក។","ហាមជក់បារី រួមទាំងបារីអេឡិចត្រូនិក ផឹកស្រាបៀរ ឬស្រា និងលេងល្បែងស៊ីសង។ កុំនាំអាវុធ សារធាតុងាយឆេះ ឬងាយផ្ទុះចូលមន្ទីរពេទ្យ។","រក្សាសណ្តាប់ធ្នាប់ និងអនាម័យរួម។ ចោលសំរាមក្នុងធុងតាមពណ៌។ កុំចម្អិនអាហារ ឬហាលសម្លៀកបំពាក់ក្នុងបន្ទប់អ្នកជំងឺ និងតាមច្រករបៀង។","កុំចេញពីផ្នែក ឬមន្ទីរពេទ្យដោយមិនបានជូនដំណឹង។ បើត្រូវចេញទៅកន្លែងណា សូមប្រាប់គិលានុបដ្ឋាកនៃផ្នែក។","កុំប្រើថ្នាំដែលយកមកពីក្រៅដោយខ្លួនឯង និងកុំកែអត្រាបញ្ចូលសារធាតុរាវតាមសរសៃឈាម ម៉ាស៊ីនជំនួយដង្ហើម ឬម៉ាស៊ីនតាមដាន។","ថែរក្សាទ្រព្យសម្បត្តិផ្ទាល់ខ្លួន និងទ្រព្យសម្បត្តិមន្ទីរពេទ្យ។ សូមសន្សំសំចៃទឹក និងអគ្គិសនី។","គោរពបុគ្គលិកសុខាភិបាល និងអ្នកជំងឺដទៃ។ ផ្តល់មតិទៅគិលានុបដ្ឋាកប្រធានផ្នែក ប្រអប់មតិយោបល់ ឬលេខទំនាក់ទំនងមន្ទីរពេទ្យ 0296 3562 357។"]},"bhyt":{"h":"អត្ថប្រយោជន៍ធានារ៉ាប់រងសុខភាព","intro":"ព័ត៌មានទូទៅសម្រាប់ឱ្យអ្នកជំងឺត្រៀមខ្លួន។ នៅពេលបំពេញបែបបទ បុគ្គលិកទទួលភ្ញៀវ និងក្រុមធានារ៉ាប់រងសុខភាពនឹងពន្យល់ពីកម្រិតរ៉ាប់រងសម្រាប់អ្នកម្នាក់ៗ។","items":["ពេលមកពិនិត្យ ឬចូលសម្រាកព្យាបាល សូមយកបណ្ណធានារ៉ាប់រងសុខភាព ឬប្រើអត្តសញ្ញាណប័ណ្ណ ឬកម្មវិធី VNeID ដែលមានព័ត៌មានធានារ៉ាប់រងសុខភាព។ យកលិខិតបញ្ជូន ឬបណ្ណណាត់ពិនិត្យឡើងវិញ បើមាន។","តាមប្រភេទសិទ្ធិរបស់អ្នក មូលនិធិជាទូទៅរ៉ាប់រង 80%, 95% ឬ 100% នៃចំណាយដែលមានសិទ្ធិ។ សួរបុគ្គលិកថាចំណាយណាខ្លះត្រូវបានរ៉ាប់រង និងផ្នែកណាដែលអ្នកត្រូវបង់។","ក្នុងករណីសង្គ្រោះបន្ទាន់ សូមទៅកន្លែងព្យាបាលសមស្របដែលនៅជិតបំផុត។ សិទ្ធិធានារ៉ាប់រងអនុវត្តតាមបទប្បញ្ញត្តិ។ ក្រោយទទួលការសង្គ្រោះ សូមឱ្យសាច់ញាតិបង្ហាញបណ្ណ និងឯកសារដល់ផ្នែកឱ្យបានឆាប់។","បើអ្នកបានចូលរួមធានារ៉ាប់រងសុខភាពយ៉ាងតិច ៥ ឆ្នាំជាប់គ្នា ហើយចំនួនប្រាក់ដែលអ្នកត្រូវចូលរួមបង់សម្រាប់សេវាដែលមានសិទ្ធិក្នុងឆ្នាំនោះ លើស ៦ ដងនៃចំនួនប្រាក់យោងតាមច្បាប់ មូលនិធិអាចរ៉ាប់រង ១០០% នៃចំណាយដែលមានសិទ្ធិសម្រាប់ការពិនិត្យ និងព្យាបាលលើកបន្ទាប់ដែលបំពេញលក្ខខណ្ឌក្នុងឆ្នាំនោះ។ សូមរក្សាបង្កាន់ដៃ និងសួរបុគ្គលិកធានារ៉ាប់រងសុខភាពរបស់មន្ទីរពេទ្យ ដើម្បីបញ្ជាក់សិទ្ធិ។","ធានារ៉ាប់រងសុខភាពមិនរ៉ាប់រងថ្នាំ សម្ភារៈ ឬសេវាទាំងអស់ទេ។ សេវាតាមសំណើពិសេស ការពិនិត្យសុខភាពទូទៅ និងការចាក់វ៉ាក់សាំងបង្ការដោយបង់ថ្លៃ អាចមិនត្រូវបានរ៉ាប់រង។ សួរបុគ្គលិកមុនបង់ប្រាក់។","បើបណ្ណផុតកំណត់ ព័ត៌មានមិនត្រឹមត្រូវ ឬមិនមានបណ្ណ សូមប្រាប់បុគ្គលិកពេលធ្វើបែបបទ។ បើមានសំណួរអំពីថ្លៃចំណាយ សូមសួរផ្នែកធានារ៉ាប់រងសុខភាព ឬផ្នែកហិរញ្ញវត្ថុ និងគណនេយ្យ មុនទូទាត់ពេលចេញពីមន្ទីរពេទ្យ។"]},"nhapvien":{"h":"ការប្រឹក្សាពេលចូលសម្រាកព្យាបាល","intro":"","items":["សូមយកអត្តសញ្ញាណប័ណ្ណប្រជាពលរដ្ឋ ឬអត្តសញ្ញាណអេឡិចត្រូនិក បណ្ណធានារ៉ាប់រងសុខភាព លិខិតបញ្ជូន (បើមាន) សៀវភៅពិនិត្យសុខភាព និងថ្នាំដែលកំពុងប្រើ។","ប្រាប់បុគ្គលិកសុខាភិបាលអំពីប្រវត្តិអាលែកស៊ីនឹងថ្នាំ ឬអាហារ និងជំងឺដែលកំពុងព្យាបាល។","អ្នកជំងឺសម្រាកព្យាបាលក្នុងមន្ទីរពេទ្យត្រូវពាក់ខ្សែដៃសម្គាល់អត្តសញ្ញាណ។ សូមពាក់រហូតដល់ចេញពីមន្ទីរពេទ្យ និងកុំដោះដោយខ្លួនឯង។","គិលានុបដ្ឋាកនឹងណែនាំបន្ទប់អ្នកជំងឺ បទបញ្ជាផ្នែក និងវិធីទាក់ទងបុគ្គលិកសុខាភិបាលពេលត្រូវការ។","គិលានុបដ្ឋាកសាកសួរ និងកត់ត្រាស្ថានភាពបច្ចុប្បន្ន ហានិភ័យនៃការដួល ដំបៅដោយសម្ពាធ និងស្ថានភាពអាហារូបត្ថម្ភ ដើម្បីរៀបចំផែនការថែទាំ។","អ្នកជំងឺ និងក្រុមគ្រួសារនឹងទទួលការពន្យល់អំពីជំងឺ ការធ្វើតេស្ត នីតិវិធីដែលគ្រោងធ្វើ និងថ្លៃចំណាយ។ សូមសួរបន្ថែមពេលមានចំណុចមិនច្បាស់។"]},"namvien":{"h":"ការប្រឹក្សាអំឡុងពេលសម្រាកព្យាបាល","intro":"","items":["មុនផ្ដល់ថ្នាំ ឬធ្វើនីតិវិធី បុគ្គលិកសុខាភិបាលនឹងសួរឈ្មោះពេញ ឆ្នាំកំណើត និងផ្ទៀងផ្ទាត់ខ្សែដៃសម្គាល់អត្តសញ្ញាណ។ សូមអ្នកជំងឺ ឬក្រុមគ្រួសារឆ្លើយឱ្យបានច្បាស់។","កុំប្រើថ្នាំបន្ថែមដែលយកមកពីក្រៅដោយខ្លួនឯង។ សូមបង្ហាញថ្នាំដែលកំពុងប្រើដល់គិលានុបដ្ឋាក។","លាងដៃមុនញ៉ាំអាហារ ក្រោយប្រើបង្គន់ និងមុននិងក្រោយថែទាំអ្នកជំងឺ។","ដើម្បីបង្ការការដួល សូមសួរគិលានុបដ្ឋាកពីរបៀបប្រើរបាំងគ្រែ ពាក់ស្បែកជើងមិនរអិល និងបើកភ្លើងពេលដើរពេលយប់។ បើវិលមុខ ឬដើរមិននឹងនរ កុំក្រោកដោយខ្លួនឯង។ សូមឱ្យអ្នកនៅក្បែរប្រើទូរសព្ទខាងក្នុងបន្ទប់តាមការណែនាំរបស់ផ្នែក បើមាន។ បើគ្មាន សូមឱ្យពួកគាត់ជូនដំណឹងដល់បុគ្គលិកប្រចាំការភ្លាមៗ។","អ្នកថែទាំអាចស្នាក់នៅតាមការណែនាំរបស់ផ្នែក។ សូមរក្សាភាពស្ងប់ស្ងាត់ កុំជក់បារីក្នុងមន្ទីរពេទ្យ និងថែរក្សាទ្រព្យសម្បត្តិផ្ទាល់ខ្លួន។","ប្រាប់គិលានុបដ្ឋាកភ្លាមៗ បើអ្នកជំងឺកាន់តែខ្សោយ ពិបាកដកដង្ហើម ឈឺកាន់តែខ្លាំង ហូរឈាម ក្តៅខ្លួនខ្លាំង ឬមានការប្រែប្រួលខុសធម្មតា។"]},"ravien":{"h":"ការប្រឹក្សាពេលចេញពីមន្ទីរពេទ្យ","intro":"","items":["ទទួលលិខិតចេញពីមន្ទីរពេទ្យ វេជ្ជបញ្ជា និងបណ្ណណាត់ពិនិត្យឡើងវិញ។ សួរបន្ថែម បើមិនច្បាស់ពីរបៀបប្រើថ្នាំ។","គិលានុបដ្ឋាកនឹងណែនាំអំពីរបបអាហារ ចលនា ការថែទាំរបួស និងបំពង់ពេទ្យ (បើមាន) នៅផ្ទះ។","បើឃើញសញ្ញាធ្ងន់ធ្ងរដែលបានណែនាំ សូមទៅផ្នែកសង្គ្រោះបន្ទាន់ដែលនៅជិតបំផុត។ ក្នុងករណីត្រូវការសង្គ្រោះបន្ទាន់ផ្នែកវេជ្ជសាស្ត្រ សូមហៅលេខ 115។ ផ្នែកសង្គ្រោះបន្ទាន់នៃមន្ទីរពេទ្យពហុព្យាបាល ញ៉ាត់តឹន ទទួលអ្នកជំងឺ ២៤ ម៉ោងក្នុងមួយថ្ងៃ។ លេខទូរសព្ទកណ្ដាលរបស់មន្ទីរពេទ្យសម្រាប់សួរព័ត៌មានគឺ 0296 3562 357។","ទៅពិនិត្យឡើងវិញតាមការណាត់ និងយកលិខិតចេញពីមន្ទីរពេទ្យ វេជ្ជបញ្ជា និងសៀវភៅពិនិត្យសុខភាព។","សូមសួរឱ្យច្បាស់ថាថ្នាំណាត្រូវប្រើបន្ត និងថ្នាំណាត្រូវឈប់ប្រើ។ យកបញ្ជីថ្នាំទៅជាមួយពេលពិនិត្យឡើងវិញ ឬពេលទៅពិនិត្យនៅកន្លែងផ្សេង។","សូមទូទាត់ថ្លៃព្យាបាល និងទទួលយកឯកសារ និងបណ្ណធានារ៉ាប់រងសុខភាពវិញ មុនពេលចាកចេញពីមន្ទីរពេទ្យ។"]}}};
  var enUnitGuide = {"common":{"noiquy":{"h":"Ward rules","items":["Keep your patient identification wristband on throughout your hospital stay. Wear hospital clothing if it is provided.","Follow the ward’s instructions on how many caregivers may stay. Visit during the ward’s posted visiting hours, not during examinations or procedures. Avoid bringing young children onto the ward.","Do not smoke or vape, drink alcohol or gamble. Do not bring weapons, flammable materials or explosives into the hospital.","Keep shared spaces quiet and clean. Use the correct colour-coded waste bins. Do not cook or hang laundry in patient rooms or corridors.","Do not leave the ward or hospital without telling the ward nurse.","Do not take medicines brought from outside without checking with staff. Do not adjust IV infusions, ventilators or monitors yourself.","Look after your belongings and hospital property, and use water and electricity responsibly.","Respect staff and other patients. Share concerns with the ward head nurse, use a feedback box, or call the hospital switchboard at 0296 3562 357."],"intro":"These rules apply across Nhat Tan General Hospital. Ward-specific rules are posted locally and the nurse will explain them when you arrive."},"nhapvien":{"h":"On admission","items":["Bring your ID card or e-ID, health insurance card, referral letter (if any), medical record book and the medicines you are taking.","Tell staff about any drug or food allergies and conditions you are being treated for.","Inpatients wear an identification wristband; keep it on for your whole stay.","The nurse will show you the room, ward rules and how to call staff.","The nurse assesses your condition, risk of falls or pressure injuries, and nutritional needs to plan your care.","Ask the team about your condition, proposed tests or procedures, and costs if anything is unclear."]},"namvien":{"h":"During your stay","items":["Before medicines or procedures, staff will ask your name and year of birth and check your wristband; please answer clearly.","Do not take medicines brought from outside on your own; hand them to the nurse.","Wash hands before eating, after using the toilet, and before and after caring for a patient.","Ask the nurse how to use the bed rails, wear non-slip footwear and turn on a light at night. If dizzy or unsteady, do not get up on your own. Ask someone nearby to use the shared room phone, if available, or to notify the staff on duty. The phone is not at the bedside.","Family members stay according to ward guidance; keep quiet, no smoking in the hospital; look after your belongings.","Tell the nurse at once if the patient feels worse, is short of breath, in more pain, bleeding, has a high fever or any unusual change."]},"ravien":{"h":"Discharge guidance","items":["Collect the discharge paper, prescription and follow-up appointment; ask again if unsure how to take medicines.","The nurse explains diet, activity and care of wounds or tubes at home.","If serious warning signs appear, seek emergency care immediately. Outside hospital, call 115 for a medical emergency. The hospital switchboard, 0296 3562 357, is for general enquiries.","Return for follow-up on time with your discharge paper, prescription and record book.","Check which medicines to continue or stop. Bring a current medicine list to follow-up visits.","Settle any hospital charges and collect your documents and health insurance card before leaving."]}},"specific":{"kham-benh":["Take a queue number and register at reception. Ask staff about priority arrangements.","If admission is needed, staff will direct you to the receiving ward."],"cap-cuu":["Please wait in the designated area so staff can provide emergency care. Tell the team about medical conditions, medicines and allergies.","Patients are assessed by urgency. Those with the most serious needs are treated first."],"noi-tq":["If you have high blood pressure or diabetes, bring your home records and current medicines, and follow the ward dietary instructions."],"noi-th":["If booked for endoscopy, follow your team’s exact instructions about food and drink. Tell staff immediately if you pass black stools or vomit blood."],"truyen-nhiem":["Wear a mask as instructed, clean your hands when entering and leaving, and follow visiting restrictions. Avoid bringing young children or frail older people into the ward.","Follow the nurse’s instructions about isolation areas."],"nhi":["A parent or caregiver should stay with the child. Ask staff how to use the bed rails safely. Do not let children play with IV lines or electrical outlets.","Tell staff immediately if the child has a high fever, seizure, unusual sleepiness, poor feeding or fast breathing."],"phu-san":["Staff support early skin-to-skin contact and feeding as appropriate. Report heavy bleeding, worsening abdominal pain or fever in the mother, or poor feeding or increasing jaundice in the baby.","Clean your hands before holding the baby and follow visiting limits."],"ngoai-tq":["Follow the exact fasting instructions for surgery. Remove jewellery, dentures and nail polish as instructed.","Move as advised after surgery. Keep the wound clean and dry according to your instructions; report worsening pain, drainage or fever."],"ngoai-ct":["Keep the splint or cast in the instructed position. Report numbness, cold or blue skin, swelling or worsening pain right away.","Do only the movement exercises prescribed by your team."],"ptgmhs":["Wait in the operating theatre waiting area. Staff will tell you when the patient has reached recovery.","Follow the preoperative food and drink instructions and report allergies or past problems with anaesthesia."],"lien-ck":["Follow the instructions for eye drops, mouth rinsing or ear, nose and throat care after your procedure. Do not rub the eye or pick at the wound."],"yhct":["Follow your rehabilitation appointment and exercise plan. Tell staff immediately about dizziness, worsening pain or a burning feeling during heat or electrical treatment."],"tnt":["Attend scheduled dialysis. Keep the fistula area clean and do not let anyone take blood pressure or blood samples from that arm, or carry heavy loads with it.","Follow the fluid, salt and potassium advice from your team. Record your weight between treatments."],"tc":["Bring your vaccination record and report previous allergic reactions or problems after a vaccination.","Stay for at least 30 minutes of observation after vaccination, as staff direct."],"xet-nghiem":["Fast only if you were told to, and follow the instructions for collecting urine or stool samples."],"cdha":["Tell staff if you are pregnant or might be pregnant before an X-ray or CT scan. Follow the preparation instructions for your particular ultrasound."],"duoc":["Check the name and quantity of the medicine when you receive it. Ask how to take it and before adding any other medicine."],"ksnk":["Clean your hands, wear a mask as advised if you have a cough or fever, and use the correct colour-coded waste bins."],"dinh-duong":["Follow the prescribed diet. Check with staff before bringing in food for a patient on a special diet."],"dieu-duong":["For questions or feedback about nursing care, speak to the ward head nurse or contact the Nursing Department during office hours."]},"rich":{"cap-cuu":["Follow the hospital team’s instructions about food, daily activities and treatment.","Wear hospital patient clothing as provided.","Only one caregiver may stay at each bed.","Caregivers must use ward clothing and footwear as instructed.","Keep the room quiet and put waste in the correct bins.","Caregiver handover: 11 am to 1 pm and 5 pm to 7 pm, subject to ward confirmation.","Do not sit or lie on patient beds, bring folding beds into rooms or hang hammocks in corridors.","No smoking. Do not bring personal electrical appliances into the room.","Look after your belongings.","Thank you for following these ward rules."],"yhct":["Rehabilitation consultations: room A29. Traditional Medicine consultations: room A34.","If you need another course of treatment, visit the appropriate consultation room for advice.","Patients who are weak or have difficulty walking can ask for registration help and should bring someone to accompany them.","Follow the order set by the rehabilitation team and the home exercise plan they give you.","Keep the gym quiet and clean. Do not smoke, film or take photos.","Caregivers should not sit on treatment beds or equipment.","Do not move equipment or adjust machines. Ask staff for help.","Look after your belongings.","Treatment hours: Monday to Friday, 07:00–17:00 (including lunchtime); Saturday, 07:00–11:00; closed on Sunday.","Thank you for following these rules."]},"refs":"References: Law on Medical Examination and Treatment No. 15/2023/QH15; Ministry of Health Circular No. 31/2021/TT-BYT on nursing activities in hospitals; hospital ward guidance.","held":{"bhyt":"Leave identical pending insurance review.","cap_cuu":"Check caregiver swap hours and clothing instructions with the ward before release.","yhct":"Department review received 21 December 2026; use shared insurance and payment guidance.","xet_nghiem":"Special lab copy already uses its own English overlay and remains unchanged."}};
  var sharedBHYT = {"vi":{"h":"Quyền lợi bảo hiểm y tế","items":["Khi đi khám hoặc nhập viện, mang giấy tờ thể hiện thông tin BHYT còn hiệu lực: thẻ BHYT hoặc căn cước hoặc tài khoản VNeID mức 2 đã tích hợp thông tin BHYT. Mang theo giấy chuyển cơ sở khám bệnh, chữa bệnh hoặc giấy hẹn khám lại nếu có.","Mức quỹ BHYT chi trả tùy nhóm đối tượng, phạm vi được hưởng và trường hợp khám, chữa bệnh. Hỏi nhân viên tiếp đón về mức hưởng và các khoản cần tự trả.","Khi cấp cứu, người bệnh có thể đến bất kỳ cơ sở khám bệnh, chữa bệnh nào. Không chờ đủ giấy tờ mới đi cấp cứu. Bổ sung thông tin BHYT theo hướng dẫn của cơ sở trước khi kết thúc đợt điều trị.","Người tham gia BHYT từ đủ 5 năm liên tục có thể được hưởng 100% chi phí trong phạm vi BHYT khi số tiền cùng chi trả trong năm của các lần khám, chữa bệnh thuộc diện tính theo quy định vượt 6 lần mức tham chiếu. Nhờ nhân viên kiểm tra điều kiện áp dụng; không phải mọi khoản tự trả đều tính vào ngưỡng này.","Các khoản ngoài phạm vi BHYT không được quỹ chi trả.","Nếu thông tin BHYT bị sai, hết hiệu lực hoặc chưa tra cứu được, đến quầy tiếp nhận hoặc đăng ký để được kiểm tra, hỗ trợ. Hỏi rõ khoản BHYT thanh toán và khoản tự trả trước khi thanh toán.","Hỏi nhân viên về khoản tạm ứng (nếu áp dụng), cách xác nhận dịch vụ đã thực hiện và thủ tục thanh toán khi kết thúc đợt điều trị. Nếu không thể xác nhận theo hướng dẫn, báo nhân viên để được hỗ trợ."],"links":[["Luật BHYT, Điều 22","https://vanban.chinhphu.vn/?classid=1&docid=212479&pageid=27160&typegroupid=3"],["Nghị định 188/2025/NĐ-CP, Điều 18 và 37","https://vanban.chinhphu.vn/?classid=1&docid=214515&pageid=27160"],["BHXH Việt Nam: quyền lợi sau 5 năm liên tục","https://baohiemxahoi.gov.vn/tintuc/Pages/cai-cach-chinh-sach-bhxh.aspx?CateID=0&ItemID=27248"]],"intro":"Hướng dẫn chung. Nhân viên tiếp đón có thể giúp anh/chị kiểm tra quyền lợi cho lượt khám, chữa bệnh."},"en":{"h":"Health insurance benefits in Vietnam","items":["When coming for a visit or admission, bring proof of valid Vietnamese health insurance (BHYT): your insurance card, citizen ID with linked insurance details, or level-2 VNeID account with linked insurance details. Bring your referral or follow-up appointment slip if you have one.","What the insurance fund pays depends on your eligibility category, the services covered and the circumstances of the visit. Ask reception staff to explain your coverage and what you may need to pay.","In an emergency, you may seek care at any healthcare facility. Do not delay emergency care to collect documents. Follow the facility’s instructions for providing insurance details before the episode of care ends.","If you have been enrolled for at least five consecutive years, the fund may cover 100% of eligible costs once your qualifying co-payments for the year exceed six times the statutory reference amount. Ask staff to check your eligibility. Not every out-of-pocket payment counts toward this threshold.","The fund does not cover costs outside the scope of health insurance.","If your insurance details are incorrect, expired or cannot be retrieved, go to the reception or registration desk for help checking them. Ask what insurance covers and what you need to pay before settling your bill.","Ask staff about any applicable advance payment, how to confirm the services received, and how to settle your bill at the end of treatment. If you cannot confirm the services as instructed, ask staff for assistance."],"links":[["Health Insurance Law, Article 22","https://vanban.chinhphu.vn/?classid=1&docid=212479&pageid=27160&typegroupid=3"],["Decree 188/2025/NĐ-CP, Articles 18 and 37","https://vanban.chinhphu.vn/?classid=1&docid=214515&pageid=27160"],["Vietnam Social Security: five-year coverage","https://baohiemxahoi.gov.vn/tintuc/Pages/cai-cach-chinh-sach-bhxh.aspx?CateID=0&ItemID=27248"]],"intro":"General guidance. Reception staff can help check your coverage for this visit."},"km":{"h":"សិទ្ធិទទួលបានការធានារ៉ាប់រងសុខភាពនៅវៀតណាម","items":["ពេលមកពិនិត្យ ឬចូលសម្រាកព្យាបាល សូមយកឯកសារបញ្ជាក់ថាការធានារ៉ាប់រងសុខភាពវៀតណាម (BHYT) នៅមានសុពលភាព៖ បណ្ណធានារ៉ាប់រង អត្តសញ្ញាណបណ្ណ ឬគណនី VNeID កម្រិត ២ ដែលបានភ្ជាប់ព័ត៌មានធានារ៉ាប់រង។ បើមាន សូមយកលិខិតបញ្ជូនទៅមណ្ឌលព្យាបាលផ្សេង ឬលិខិតណាត់ពិនិត្យឡើងវិញមកផង។","ចំនួនប្រាក់ដែលមូលនិធិធានារ៉ាប់រងចេញថ្លៃ អាស្រ័យលើក្រុមអ្នកទទួលសិទ្ធិ សេវាដែលមានការធានា និងករណីពិនិត្យព្យាបាល។ សូមសួរបុគ្គលិកទទួលអ្នកជំងឺអំពីចំណែកដែលមូលនិធិបង់ និងចំណែកដែលត្រូវបង់ដោយខ្លួនឯង។","ក្នុងករណីសង្គ្រោះបន្ទាន់ អ្នកអាចទៅទទួលការព្យាបាលនៅមណ្ឌលសុខាភិបាលណាមួយ។ កុំរង់ចាំឯកសារគ្រប់សិនទើបទៅសង្គ្រោះ។ សូមបំពេញព័ត៌មានធានារ៉ាប់រងតាមការណែនាំរបស់មណ្ឌល មុនបញ្ចប់វគ្គព្យាបាល។","បើអ្នកបានចូលរួមក្នុងការធានារ៉ាប់រងយ៉ាងតិច ៥ ឆ្នាំជាប់គ្នា មូលនិធិអាចបង់ ១០០% នៃថ្លៃព្យាបាលដែលស្ថិតក្នុងវិសាលភាពធានា នៅពេលចំណែកដែលអ្នកបានរួមបង់ក្នុងឆ្នាំ និងដែលអាចរាប់តាមបទប្បញ្ញត្តិ លើស ៦ ដងនៃចំនួនប្រាក់យោង។ សូមឱ្យបុគ្គលិកពិនិត្យលក្ខខណ្ឌ។ មិនមែនប្រាក់ទាំងអស់ដែលអ្នកបង់ដោយខ្លួនឯងត្រូវបានរាប់ទេ។","មូលនិធិមិនបង់ថ្លៃដែលនៅក្រៅវិសាលភាពធានារ៉ាប់រងសុខភាពទេ។","បើព័ត៌មានធានារ៉ាប់រងមិនត្រឹមត្រូវ អស់សុពលភាព ឬរកមិនឃើញ សូមទៅបញ្ជរទទួលអ្នកជំងឺ ឬបញ្ជរចុះឈ្មោះ ដើម្បីទទួលជំនួយពិនិត្យព័ត៌មាន។ មុនបង់ប្រាក់ សូមសួរថាតើមូលនិធិបង់ចំណែកណា ហើយអ្នកត្រូវបង់ចំណែកណា។","សូមសួរបុគ្គលិកអំពីប្រាក់កក់ជាមុន (បើមាន) របៀបបញ្ជាក់សេវាដែលបានទទួល និងនីតិវិធីទូទាត់ថ្លៃព្យាបាលនៅពេលបញ្ចប់វគ្គព្យាបាល។ បើមិនអាចបញ្ជាក់តាមការណែនាំបាន សូមស្នើសុំជំនួយពីបុគ្គលិក។"],"links":[["ច្បាប់ស្តីពីការធានារ៉ាប់រងសុខភាព មាត្រា 22","https://vanban.chinhphu.vn/?classid=1&docid=212479&pageid=27160&typegroupid=3"],["អនុក្រឹត្យលេខ 188/2025/NĐ-CP មាត្រា 18 និង 37","https://vanban.chinhphu.vn/?classid=1&docid=214515&pageid=27160"],["បេឡាជាតិសន្តិសុខសង្គមវៀតណាម៖ សិទ្ធិក្រោយ ៥ ឆ្នាំជាប់គ្នា","https://baohiemxahoi.gov.vn/tintuc/Pages/cai-cach-chinh-sach-bhxh.aspx?CateID=0&ItemID=27248"]],"intro":"នេះជាការណែនាំទូទៅ។ បុគ្គលិកទទួលអ្នកជំងឺអាចជួយពិនិត្យសិទ្ធិធានារ៉ាប់រងរបស់អ្នកសម្រាប់ការពិនិត្យព្យាបាលលើកនេះ។"}};
  function renderBhytSources(copy) {
    return el("p", {class:"art-meta", "data-bhyt-sources":""}, [document.createTextNode(chooseCopy("Nguồn: ", "Sources: ", "ប្រភព៖ "))].concat(copy.links.flatMap(function (ref, i) {
      return (i ? [document.createTextNode(" · ")] : []).concat([el("a",{href:ref[1],target:"_blank",rel:"noopener noreferrer",text:ref[0]})]);
    })));
  }
  function unitGuide(hit) {
    var H = DATA.huongdan; if (!H || !hit || !hit.u) return;
    var code = hit.u.page, grp = hit.g ? hit.g.group : "";
    var inList = function (arr) { return arr.indexOf(grp) >= 0 || arr.indexOf(grp + ":" + code) >= 0; };
    var keys = inList(H.show.all) ? ["noiquy", "bhyt", "nhapvien", "namvien", "ravien"] : inList(H.show.basic) ? ["noiquy", "bhyt"] : inList(H.show.bhyt) ? ["bhyt"] : [];
    if (!keys.length) return;
    var rich = DATA.khoa && DATA.khoa[code];
    var sec = el("section", { class: "page-section unit-guide" }, [
      el("h2", { text: L("Hướng dẫn người bệnh và người nhà", "Guidance for patients and families") }),
      el("p", { class: "unit-guide-hint", text: L("Bấm vào từng mục để xem.", "Tap each item to open.") }),
    ]);
    keys.forEach(function (k, idx) {
      var blk = H[k];
      var items = (k === "noiquy" && rich && rich.noiquy) ? rich.noiquy : blk.items;
      var local = state.lang === "km" ? kmPatientGuide.common[k] : state.lang === "en" ? enUnitGuide.common[k] : null;
      var special = k === "noiquy" && rich && rich.noiquy;
      if (local && !special) items = local.items;
      if (state.lang === "en" && special && enUnitGuide.rich[code]) items = enUnitGuide.rich[code];
      if (k === "bhyt") {
        var copy = sharedBHYT[state.lang];
        sec.appendChild(el("details", {class:"unit-guide-item", "data-shared-bhyt":""}, [
          el("summary",{text:copy.h}), el("p",{text:copy.intro}),
          el("ul",{},copy.items.map(function (p){return el("li",{text:p});})), renderBhytSources(copy)
        ]));
        return;
      }
      var body = [];
      var intro = (k === "noiquy" && rich && rich.noiquy) ? (state.lang === "km" && code === "yhct" ? kmL("Nội quy của ") + tr(hit.u.name) + "។" : L("Nội quy của " + tr(hit.u.name) + ".", "")) : blk.intro;
      if (local && !special && local.intro) intro = local.intro;
      if (intro) body.push(el("p", { text: state.lang === "km" ? tr(intro) : intro }));
      body.push(el("ul", {}, items.map(function (x) { return telify(el("li"), state.lang === "km" ? tr(x) : x); })));
      if (k === "noiquy" && H.rieng[code]) {
        body.push(el("p", { class: "unit-guide-sub", text: state.lang === "km" ? kmL("Lưu ý riêng tại ") + tr(hit.u.name) : L("Lưu ý riêng tại " + tr(hit.u.name), "Unit-specific notes") }));
        body.push(el("ul", {}, (code === "xet-nghiem" && window.PULSE_LAB_UPDATE ? [labText(window.PULSE_LAB_UPDATE.copy[6])] : H.rieng[code]).map(function (x, i) { return telify(el("li"), state.lang === "km" ? tr(x) : state.lang === "en" && !(code === "xet-nghiem" && window.PULSE_LAB_UPDATE) ? enUnitGuide.specific[code][i] : x); })));
      }
      if (blk.refs) body.push(el("p", { class: "art-meta", text: L("Căn cứ: ", "Basis: ") + blk.refs.join(" ") }));
      var d = el("details", { class: "unit-guide-item" }, [el("summary", { text: local ? local.h : blk.h })].concat(body));
      if (idx === 0) d.open = false;
      sec.appendChild(d);
    });
    sec.appendChild(el("p", { class: "art-meta", text: state.lang === "en" ? enUnitGuide.refs : L("Căn cứ chung: ", "General basis: ") + H.refs.join(" ") }));
    pageView.appendChild(sec);
  }
  function labText(v) { return chooseCopy(v[0], v[1], v[2]); }
  var tocDescriptionLocales = {"Méo miệng, yếu tay chân, nói khó: đến bệnh viện ngay, càng sớm càng tốt.":{"en":"Sudden facial droop, arm or leg weakness, or trouble speaking: call 115 immediately, even if symptoms go away.","km":"បើមុខវៀច ដៃឬជើងខ្សោយ ឬនិយាយពិបាកភ្លាមៗ សូមទូរស័ព្ទទៅលេខ 115 ភ្លាម ទោះបីរោគសញ្ញាបាត់ទៅវិញក៏ដោយ។","vi":"Méo miệng, yếu tay chân hoặc nói khó đột ngột: gọi 115 ngay, kể cả khi triệu chứng đã hết."},"Huyết áp tăng cao đột ngột, đau đầu, chóng mặt, đau ngực.":{"en":"A sudden rise in blood pressure, headache, dizziness, or chest pain.","km":"សម្ពាធឈាមឡើងខ្ពស់ភ្លាមៗ ឈឺក្បាល វិលមុខ ឬឈឺទ្រូង។"},"Cơn hen cấp: khó thở, khò khè, nói không thành câu.":{"en":"Acute asthma attack: shortness of breath, wheezing, or being unable to speak in full sentences.","km":"ពេលជំងឺហឺតរើឡើងភ្លាមៗ៖ ពិបាកដកដង្ហើម ដង្ហើមឮសូរហួច ឬនិយាយមិនបានពេញមួយប្រយោគ។"},"Đợt cấp COPD: khó thở tăng, ho nhiều đờm đục.":{"en":"COPD flare-up: worsening shortness of breath and coughing up more cloudy mucus.","km":"ពេលជំងឺស្ទះសួតរ៉ាំរ៉ៃ (COPD) រើឡើង៖ កាន់តែពិបាកដកដង្ហើម និងក្អកមានស្លេស្មល្អក់ច្រើនជាងមុន។"},"Dấu hiệu cảnh báo: đau bụng, nôn nhiều, chảy máu, lừ đừ.":{"en":"Warning signs: abdominal pain, repeated vomiting, bleeding, or unusual drowsiness.","km":"សញ្ញាព្រមាន៖ ឈឺពោះ ក្អួតច្រើនដង ហូរឈាម ឬសន្លឹមខុសធម្មតា។"},"Hạ đường huyết: run tay, vã mồ hôi; cách xử trí ban đầu và khi nào cần đến viện.":{"en":"Low blood sugar: shaky hands and heavy sweating. What to do first and when to go to hospital.","km":"ជាតិស្ករក្នុងឈាមទាប៖ ដៃញ័រ និងបែកញើសច្រើន។ ស្វែងយល់ពីអ្វីដែលត្រូវធ្វើដំបូង និងពេលណាត្រូវទៅមន្ទីរពេទ្យ។"},"Trẻ giật mình, sốt cao khó hạ, đi loạng choạng.":{"en":"In children: sudden startling, a high fever that is hard to bring down, or unsteady walking.","km":"កុមារភ្ញាក់កន្ត្រាក់ ក្តៅខ្លួនខ្លាំងពិបាកបញ្ចុះកម្តៅ ឬដើរទ្រេតទ្រោត។"},"Sơ cứu đúng trong 20 phút đầu, không bôi kem đánh răng, nước mắm.":{"en":"Give proper first aid in the first 20 minutes. Do not apply toothpaste or fish sauce.","km":"សង្គ្រោះបឋមឱ្យបានត្រឹមត្រូវក្នុង ២០ នាទីដំបូង។ កុំលាបថ្នាំដុសធ្មេញ ឬទឹកត្រី។"},"Viêm phổi: nhiều nhất tại khoa năm 2026":{"km":"ជំងឺរលាកសួត៖ ជាជំងឺដែលជួបញឹកញាប់បំផុតនៅក្នុងផ្នែកនេះក្នុងឆ្នាំ ២០២៦។"},"Chóng mặt (thứ 2): phòng té ngã":{"km":"វិលមុខ (លំដាប់ទី ២)៖ ការពារការដួល។"},"Nhiễm trùng tiết niệu, nhiễm trùng huyết":{"km":"ការឆ្លងមេរោគផ្លូវទឹកនោម និងការឆ្លងមេរោគក្នុងឈាម។"},"Thứ 4 trong 10 bệnh thường gặp":{"km":"លំដាប់ទី ៤ ក្នុងចំណោមជំងឺដែលជួបញឹកញាប់ទាំង ១០។"},"Thứ 6 trong 10 bệnh thường gặp":{"km":"លំដាប់ទី ៦ ក្នុងចំណោមជំងឺដែលជួបញឹកញាប់ទាំង ១០។"},"Nhồi máu não (thứ 7)":{"en":"Ischaemic stroke (7th most common).","km":"ជំងឺដាច់សរសៃឈាមខួរក្បាលដោយសារស្ទះសរសៃឈាម (លំដាប់ទី ៧)។"},"Thiếu máu mạn, suy tim":{"en":"Chronic anaemia and heart failure.","km":"ភាពស្លេកស្លាំងរ៉ាំរ៉ៃ និងជំងឺខ្សោយបេះដូង។"},"Viêm phổi, viêm phế quản phổi: nhiều nhất tại khoa năm 2026":{"km":"ជំងឺរលាកសួត និងជំងឺរលាកទងសួតនិងសួត៖ ជាជំងឺដែលជួបញឹកញាប់បំផុតនៅក្នុងផ្នែកនេះក្នុងឆ្នាំ ២០២៦។"},"Thứ 2 trong 10 bệnh thường gặp":{"km":"លំដាប់ទី ២ ក្នុងចំណោមជំងឺដែលជួបញឹកញាប់ទាំង ១០។"},"Thứ 3 trong 10 bệnh thường gặp":{"km":"លំដាប់ទី ៣ ក្នុងចំណោមជំងឺដែលជួបញឹកញាប់ទាំង ១០។"},"Nhiễm virus":{"km":"ការឆ្លងវីរុស។"},"Nhiễm khuẩn tiết niệu, đường ruột, nhiễm trùng huyết":{"km":"ការឆ្លងបាក់តេរីនៅផ្លូវទឹកនោម និងពោះវៀន ព្រមទាំងការឆ្លងមេរោគក្នុងឈាម។"},"Phòng lây nhiễm quai bị, thủy đậu, tiêu chảy":{"en":"Preventing the spread of mumps, chickenpox, and diarrhoeal illness.","km":"ការពារការរីករាលដាលនៃជំងឺស្រឡទែន ជំងឺអុតស្វាយ និងជំងឺរាគ។"},"Suy thận mạn giai đoạn cuối: bảo vệ đường vào mạch máu":{"km":"ជំងឺខ្សោយតម្រងនោមរ៉ាំរ៉ៃដំណាក់កាលចុងក្រោយ៖ ថែរក្សាកន្លែងចូលសរសៃឈាមសម្រាប់លាងឈាម។"},"Thứ 2; kèm hạ huyết áp trong chạy thận":{"km":"លំដាប់ទី ២។ រួមទាំងសម្ពាធឈាមធ្លាក់ចុះអំឡុងពេលលាងឈាម។"},"Đái tháo đường type 2":{"km":"ជំងឺទឹកនោមផ្អែមប្រភេទទី ២។"},"Tăng kali, hạ canxi, dư dịch, táo bón, thiếu máu":{"km":"ប៉ូតាស្យូមខ្ពស់ កាល់ស្យូមទាប សារធាតុរាវលើស ទល់លាមក និងភាពស្លេកស្លាំង។"},"Thuốc huyết áp, sắt, tạo máu, chống ngứa":{"km":"ថ្នាំសម្ពាធឈាម ថ្នាំបន្ថែមជាតិដែក ថ្នាំជួយបង្កើតកោសិកាឈាម និងថ្នាំបំបាត់រមាស់។"}};
  function unitExtras(hit, key) {
    var lab = window.PULSE_LAB_UPDATE;
    if (lab && hit && hit.u && hit.u.page === "xet-nghiem") {
      var c = lab.copy;
      var roles = unitCareRoles(hit.u);
      if (roles) pageView.appendChild(roles);
      pageView.appendChild(el("section", {class:"page-section",id:"lab-visit"}, [
        el("h2",{text:labText(c[1])}),
        el("p",{text:labText(c[2])}),
        el("p",{text:labText(c[3])}),
        el("p",{},[el("a",{href:"#/gdsk/"+lab.slug,text:labText(c[4])})])
      ]));
    }
    unitGuide(hit);
    var name = hit && hit.u ? hit.u.name : "";
    var list = unitGdskList(name), ml = mucluc(name);
    var why = {}; if (ml) ml.items.forEach(function (it) { why[it.slug] = it.why; });
    var sec = el("section", { class: "page-section unit-gdsk", id: "unit-gdsk-index", tabindex: "-1" }, [el("h2", { text: ml ? L("Mục lục bài giáo dục sức khỏe của " + (/^Khoa /.test(name) ? "khoa" : "đơn vị"), "Health education index") : L("Bài giáo dục sức khỏe của đơn vị", "Health education articles from this unit") })]);
    if (ml) sec.appendChild(el("p", { class: "unit-guide-hint", text: (state.lang === "km" ? tr(ml.intro) : enUnitDetail(ml.intro)) || L("Sắp xếp theo bệnh, tình trạng thường gặp tại đơn vị trước. Bài dùng chung là bài của khoa khác, được đưa vào vì liên quan đến người bệnh của đơn vị.", "Ordered by the conditions most common in this unit. Shared articles come from other departments.") }));
    if (list.length) {
      sec.appendChild(el(ml ? "ol" : "ul", { class: "unit-gdsk-list" + (ml ? " unit-gdsk-ol" : "") }, list.map(function (tp, i) {
        var g = DATA.gdsk.groups[tp.group] || { color: "#0b4f9c" };
        var txt = el("span", { class: "unit-gdsk-txt" }, [el("span", { class: "unit-gdsk-title", text: (ml ? (i + 1) + ". " : "") + tr(tp.title) })]);
        if (why[tp.slug]) txt.appendChild(el("span", { class: "unit-gdsk-why", text: (tocDescriptionLocales[why[tp.slug]] || {})[state.lang] || (state.lang === "km" ? tr(why[tp.slug]) : enUnitDetail(why[tp.slug])) }));
        if (ml && tp.khoa && tp.khoa !== name) txt.appendChild(el("span", { class: "unit-gdsk-shared", text: state.lang === "km" ? kmL("Bài dùng chung · ") + tr(tp.khoa) : L("Bài dùng chung · " + tp.khoa, "Shared · " + tr(tp.khoa)) }));
        var a = el("a", { href: unitArticleHref(tp.slug, key), style: "--c:" + g.color }, [el("span", { class: "unit-gdsk-ico" }), txt]);
        a.firstChild.innerHTML = gIcon(tp.icon, 22);
        return el("li", {}, [a]);
      })));
    } else {
      sec.appendChild(el("p", { text: L("Bài truyền thông của đơn vị sẽ được bổ sung.", "Articles from this unit are coming soon.") }));
    }
    sec.appendChild(el("p", {}, [el("a", { class: "unit-more", href: "#/gdsk", text: L("Xem toàn bộ Góc giáo dục sức khỏe →", "Browse the whole health education corner →") })]));
    pageView.appendChild(sec);
    pageView.appendChild(el("section", { class: "page-section gdsk-qr" }, [
      el("h2", { text: L("Mã QR của đơn vị", "QR code for this unit") }),
      el("img", { src: "img/qr/don-vi-" + key + ".png?v=20261130a", alt: L("Mã QR mở trang ", "QR code opening the page ") + tr(name), width: "180", height: "180" }),
      el("p", { class: "qr-phone" }, [document.createTextNode(L("Không quét được mã? Gọi ", "Can't scan? Call ")), el("a", { href: "tel:02963562357", text: "0296 3562 357" }), document.createTextNode(L(" (tổng đài 24/24)", " (24/7 switchboard)"))]),
      el("p", { text: L("Quét mã để mở trang giới thiệu này trên điện thoại.", "Scan to open this introduction page on your phone.") }),
    ]));
  }
  // Reel về bệnh nào thì có nút dẫn về bài GDSK đó để đọc tiếp (bỏ qua bài đang mở).
  function reelTopics(vd, skip) {
    var k = String(vd.src).split("?")[0];
    return DATA.gdsk.topics.filter(function (t) {
      return t.slug !== skip && t.video && [].concat(t.video).some(function (x) { return String(x.src).split("?")[0] === k; });
    });
  }
  var subtitledEducationReels = new Set(["reel-phong-te-nga-dien-thoai-noi-bo.mp4", "video/gdsk/reel-an-toan-nguoi-benh.mp4", "video/gdsk/reel-an-toan-tiem-chung.mp4", "video/gdsk/reel-cac-buoc-di-kham-benh.mp4", "video/gdsk/reel-cap-cuu-ngung-tim-trong-benh-vien.mp4", "video/gdsk/reel-cum-mua.mp4", "video/gdsk/reel-dinh-duong-cho-nguoi-benh.mp4", "video/gdsk/reel-dung-thuoc-an-toan.mp4", "video/gdsk/reel-giam-muoi.mp4", "video/gdsk/reel-nao-mo-cau.mp4", "video/gdsk/reel-phong-loet-ti-de.mp4", "video/gdsk/reel-rsv-cum-o-tre.mp4", "video/gdsk/reel-rua-tay-dung-cach.mp4", "video/gdsk/reel-sau-mo-duc-thuy-tinh-the.mp4", "video/gdsk/reel-sau-mo-mong-thit.mp4", "video/gdsk/reel-so-cuu-ngung-tim-cong-dong.mp4", "video/gdsk/reel-theo-doi-30-phut-sau-tiem.mp4", "reel-khoa-kham-benh-da-sua.mp4", "video/gdsk/reel-hoc-di-vat-tre-em-20261216-vi.mp4", "video/gdsk/reel-phuong-cham-giao-tiep.mp4", "video/khoa/cap-cuu.mp4", "video/khoa/cdha.mp4", "video/khoa/lien-ck-mat.mp4", "video/khoa/ngoai-ct.mp4", "video/khoa/ngoai-tq.mp4", "video/khoa/nhi.mp4", "video/khoa/noi-th.mp4", "video/khoa/noi-tq.mp4", "video/khoa/phu-san.mp4", "video/khoa/ptgmhs.mp4", "video/khoa/tc.mp4", "video/khoa/tnt.mp4", "video/khoa/truyen-nhiem.mp4", "video/khoa/yhct.mp4"]);
  var reelEnglishTitles = {
  "reel-khoa-kham-benh-da-sua.mp4": "Introducing the Outpatient Department",
  "video/khoa/cap-cuu.mp4": "Introducing Emergency, Intensive Care and Toxicology",
  "video/khoa/noi-tq.mp4": "Introducing General Internal Medicine",
  "video/khoa/noi-th.mp4": "Introducing Gastroenterology",
  "video/khoa/truyen-nhiem.mp4": "Introducing Infectious Diseases",
  "video/khoa/nhi.mp4": "Introducing Paediatrics",
  "video/khoa/phu-san.mp4": "Introducing Obstetrics and Gynaecology",
  "video/khoa/ngoai-tq.mp4": "Introducing General Surgery",
  "video/khoa/ngoai-ct.mp4": "Introducing Trauma Surgery",
  "video/khoa/ptgmhs.mp4": "Introducing Surgery and Anaesthesiology",
  "video/khoa/lien-ck-mat.mp4": "Introducing the Eye Clinic",
  "video/khoa/yhct.mp4": "Introducing Traditional Medicine and Rehabilitation (about 1 minute)",
  "video/khoa/cdha.mp4": "Introducing Diagnostic Imaging and Functional Testing",
  "video/khoa/tnt.mp4": "Introducing the Haemodialysis Unit",
  "video/khoa/tc.mp4": "Introducing the Vaccination Unit",
  "video/gdsk/reel-an-toan-nguoi-benh.mp4": "Patient safety: five small actions",
  "video/gdsk/reel-nao-mo-cau.mp4": "Meningococcal disease",
  "video/gdsk/reel-cum-mua.mp4": "Seasonal influenza",
  "video/gdsk/reel-rsv-cum-o-tre.mp4": "RSV and influenza in children as seasons change",
  "video/gdsk/reel-an-toan-tiem-chung.mp4": "Vaccination safety and opening hours",
  "video/gdsk/reel-theo-doi-30-phut-sau-tiem.mp4": "Observation for 30 minutes after vaccination",
  "video/gdsk/reel-rua-tay-dung-cach.mp4": "How to wash your hands properly",
  "reel-phong-te-nga-dien-thoai-noi-bo.mp4": "Preventing falls during a hospital stay",
  "video/gdsk/reel-dung-thuoc-an-toan.mp4": "Using medicines safely",
  "video/gdsk/reel-phong-loet-ti-de.mp4": "Preventing pressure injuries",
  "video/gdsk/reel-giam-muoi.mp4": "Video: Today's meal, a little less salty (20 seconds, under 5 g of salt a day; AI illustrations; source WHO)",
  "video/gdsk/reel-dinh-duong-cho-nguoi-benh.mp4": "Nutrition for patients",
  "video/gdsk/reel-sau-mo-duc-thuy-tinh-the.mp4": "Eye care after cataract surgery (about 1 minute)",
  "video/gdsk/reel-sau-mo-mong-thit.mp4": "Eye care after pterygium surgery",
  "video/gdsk/reel-cac-buoc-di-kham-benh.mp4": "How to attend an outpatient appointment",
  "video/gdsk/reel-so-cuu-ngung-tim-cong-dong.mp4": "First aid for cardiac arrest in the community",
  "video/gdsk/reel-cap-cuu-ngung-tim-trong-benh-vien.mp4": "In-hospital cardiac arrest response (for healthcare professionals)",
  "video/gdsk/reel-phuong-cham-giao-tiep.mp4": "Video: Communication principles: SBAR and AIDET",
  "video/gdsk/reel-hoc-di-vat-tre-em-20261216-vi.mp4": "Choking in children",
  "video/khoa/kham-benh.mp4": "Introducing the Outpatient Department"
};
  var reelKhmerTitles = {
  "video/khoa/noi-th.mp4": "វីដេអូណែនាំផ្នែកជំងឺប្រព័ន្ធរំលាយអាហារ"
};
  var reelReferenceSources = {
  "reel-an-toan-nguoi-benh.mp4": [
    [
      "https://www.who.int/campaigns/world-patient-safety-day/world-patient-safety-day-2024/practical-advice-for-stakeholders",
      "WHO: Hướng dẫn thực hành an toàn người bệnh",
      "WHO: Practical advice on patient safety",
      "WHO៖ ការណែនាំអំពីសុវត្ថិភាពអ្នកជំងឺ"
    ]
  ],
  "reel-nao-mo-cau.mp4": [
    [
      "https://www.cdc.gov/meningococcal/symptoms/",
      "CDC: Dấu hiệu bệnh do não mô cầu",
      "CDC: Meningococcal disease symptoms",
      "CDC៖ រោគសញ្ញានៃជំងឺមេនីងហ្គោកុក"
    ]
  ],
  "reel-cum-mua.mp4": [
    [
      "https://www.who.int/news-room/fact-sheets/detail/influenza-(seasonal)",
      "WHO: Cúm mùa",
      "WHO: Seasonal influenza",
      "WHO៖ ជំងឺផ្តាសាយតាមរដូវ"
    ]
  ],
  "reel-rsv-cum-o-tre.mp4": [
    [
      "https://www.cdc.gov/rsv/infants-young-children/index.html",
      "CDC: RSV ở trẻ sơ sinh và trẻ nhỏ",
      "CDC: RSV in infants and young children",
      "CDC៖ RSV នៅទារក និងកុមារតូច"
    ],
    [
      "https://www.who.int/news-room/fact-sheets/detail/influenza-(seasonal)",
      "WHO: Cúm mùa",
      "WHO: Seasonal influenza",
      "WHO៖ ជំងឺផ្តាសាយតាមរដូវ"
    ]
  ],
  "reel-an-toan-tiem-chung.mp4": [
    [
      "https://www.who.int/news-room/questions-and-answers/item/vaccines-and-immunization-vaccine-safety",
      "WHO: An toàn vắc xin",
      "WHO: Vaccine safety",
      "WHO៖ សុវត្ថិភាពវ៉ាក់សាំង"
    ]
  ],
  "reel-theo-doi-30-phut-sau-tiem.mp4": [
    [
      "https://bvdkbaclieu.gov.vn/upload/1000079/20260613/760_Thong-tu-13-2026-TT-BYT_92335354fb.pdf#page=6",
      "Bộ Y tế: Thông tư 13/2026/TT-BYT, Điều 12 (theo dõi sau tiêm)",
      "Vietnam Ministry of Health: Circular 13/2026/TT-BYT, Article 12 (post-vaccination observation)",
      "ក្រសួងសុខាភិបាលវៀតណាម៖ សារាចរលេខ 13/2026/TT-BYT មាត្រា ១២ (តាមដានក្រោយចាក់វ៉ាក់សាំង)"
    ]
  ],
  "reel-rua-tay-dung-cach.mp4": [
    ["https://syt.dongnai.gov.vn/vi/van-ban/detail/Huong-dan-thuc-hanh-ve-sinh-tay-trong-cac-co-so-kham-benh-chua-benh-735/","3916/QĐ-BYT · Bộ Y tế (2017): Hướng dẫn thực hành vệ sinh tay trong các cơ sở khám bệnh, chữa bệnh.","3916/QĐ-BYT · Viet Nam Ministry of Health (2017): Hand hygiene in healthcare facilities.","3916/QĐ-BYT · ក្រសួងសុខាភិបាលវៀតណាម (2017)៖ សេចក្តីណែនាំអំពីអនាម័យដៃក្នុងមូលដ្ឋានសុខាភិបាល។"],
    [
      "https://www.who.int/publications/i/item/9789241597906",
      "WHO: Vệ sinh tay trong chăm sóc y tế",
      "WHO: Hand hygiene in health care",
      "WHO៖ អនាម័យដៃក្នុងការថែទាំសុខភាព"
    ]
  ],
  "reel-phong-te-nga-dien-thoai-noi-bo.mp4": [
    [
      "https://www.guysandstthomas.nhs.uk/health-information/falls-awareness-and-safety-while-staying-hospital",
      "NHS: Phòng té ngã khi nằm viện",
      "NHS: Falls prevention during a hospital stay",
      "NHS៖ ការបង្ការការដួលពេលសម្រាកនៅមន្ទីរពេទ្យ"
    ]
  ],
  "reel-dung-thuoc-an-toan.mp4": [
    [
      "https://www.who.int/publications/i/item/WHO-HIS-SDS-2019.4",
      "WHO: 5 thời điểm cần lưu ý để dùng thuốc an toàn",
      "WHO: 5 Moments for Medication Safety",
      "WHO៖ ៥ ពេលសំខាន់សម្រាប់ការប្រើថ្នាំដោយសុវត្ថិភាព"
    ]
  ],
  "reel-phong-loet-ti-de.mp4": [
    [
      "https://www.internationalguideline.com/repositioning",
      "Hướng dẫn quốc tế: Đổi tư thế để phòng tổn thương do tì đè",
      "International Guideline: Repositioning to prevent pressure injuries",
      "គោលការណ៍ណែនាំអន្តរជាតិ៖ ការផ្លាស់ប្តូរឥរិយាបថដើម្បីបង្ការរបួសដោយសម្ពាធ"
    ]
  ],
  "reel-giam-muoi.mp4": [
    [
      "https://www.who.int/news-room/fact-sheets/detail/healthy-diet",
      "WHO: Chế độ ăn lành mạnh",
      "WHO: Healthy diet",
      "WHO៖ របបអាហារដែលល្អសម្រាប់សុខភាព"
    ],
    [
      "https://www.who.int/news-room/fact-sheets/detail/sodium-reduction",
      "WHO: Giảm lượng natri",
      "WHO: Sodium reduction",
      "WHO៖ ការកាត់បន្ថយជាតិសូដ្យូម"
    ]
  ],
  "reel-dinh-duong-cho-nguoi-benh.mp4": [
    [
      "https://www.nice.org.uk/guidance/cg32/chapter/Recommendations",
      "NICE: Hỗ trợ dinh dưỡng cho người lớn",
      "NICE: Nutrition support for adults",
      "NICE៖ ការគាំទ្រអាហារូបត្ថម្ភសម្រាប់មនុស្សពេញវ័យ"
    ]
  ],
  "reel-sau-mo-duc-thuy-tinh-the.mp4": [
    [
      "https://www.nhs.uk/tests-and-treatments/cataract-surgery/",
      "NHS: Phẫu thuật đục thủy tinh thể và chăm sóc sau mổ",
      "NHS: Cataract surgery and recovery",
      "NHS៖ ការវះកាត់ភ្នែកឡើងបាយ និងការថែទាំក្រោយវះកាត់"
    ]
  ],
  "reel-sau-mo-mong-thit.mp4": [
    [
      "https://www.leedsth.nhs.uk/patients/resources/pterygium-surgery-post-operative-advice/",
      "Leeds Teaching Hospitals NHS: Chăm sóc sau mổ mộng thịt",
      "Leeds Teaching Hospitals NHS: Pterygium surgery aftercare",
      "Leeds Teaching Hospitals NHS៖ ការថែទាំក្រោយវះកាត់សាច់ដុះលើភ្នែក"
    ]
  ],
  "reel-cac-buoc-di-kham-benh.mp4": [
    [
      "#/gdsk/cac-buoc-di-kham-benh",
      "Bệnh viện Đa khoa Nhật Tân: Các bước đi khám bệnh",
      "Nhat Tan General Hospital: Steps for an outpatient visit",
      "មន្ទីរពេទ្យពហុព្យាបាល ញ៉ាត់តឹន៖ ជំហាននៃការមកពិនិត្យជំងឺ"
    ],
    [
      "https://bvyhoccotruyenhatinh.vn/images/vanban/QD1313BYT%20%281%29.pdf",
      "Bộ Y tế: Quy trình khám bệnh (Quyết định 1313/QĐ-BYT)",
      "Vietnam Ministry of Health: Outpatient examination process (Decision 1313/QĐ-BYT)",
      "ក្រសួងសុខាភិបាលវៀតណាម៖ ដំណើរការពិនិត្យជំងឺ (សេចក្តីសម្រេចលេខ 1313/QĐ-BYT)"
    ]
  ],
  "reel-so-cuu-ngung-tim-cong-dong.mp4": [
    [
      "https://cpr.heart.org/en/resources/what-is-cpr",
      "AHA: Hồi sức tim phổi ngoài cộng đồng",
      "AHA: CPR for the public",
      "AHA៖ ការសង្គ្រោះបេះដូង និងសួតក្នុងសហគមន៍"
    ]
  ],
  "reel-cap-cuu-ngung-tim-trong-benh-vien.mp4": [
    [
      "https://cpr.heart.org/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-BLS-Adult-Healthcare-250701.pdf#page=1",
      "AHA (2025): Lưu đồ hồi sức cơ bản người lớn dành cho nhân viên y tế",
      "AHA (2025): Adult BLS algorithm for healthcare professionals",
      "AHA (2025)៖ គំនូសតាងការសង្គ្រោះមូលដ្ឋានមនុស្សពេញវ័យសម្រាប់បុគ្គលិកសុខាភិបាល"
    ],
    [
      "https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-advanced-life-support-guidelines",
      "Hội đồng Hồi sức Vương quốc Anh (2025): Hồi sức nâng cao và quy trình ngừng tim trong bệnh viện",
      "Resuscitation Council UK (2025): Adult advanced life support and in-hospital cardiac arrest",
      "Resuscitation Council UK (2025)៖ ការសង្គ្រោះកម្រិតខ្ពស់ និងការគាំងបេះដូងក្នុងមន្ទីរពេទ្យ"
    ]
  ],
  "reel-phuong-cham-giao-tiep.mp4": [
    [
      "https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/sbar.html",
      "AHRQ TeamSTEPPS: Công cụ bàn giao SBAR",
      "AHRQ TeamSTEPPS: SBAR communication tool",
      "AHRQ TeamSTEPPS៖ ឧបករណ៍ទំនាក់ទំនង SBAR"
    ],
    [
      "https://www.sharp.com/about/sharp-experience/aidet",
      "Sharp HealthCare: Giao tiếp theo AIDET",
      "Sharp HealthCare: AIDET communication",
      "Sharp HealthCare៖ ការទំនាក់ទំនងតាម AIDET"
    ]
  ],
  "reel-hoc-di-vat-tre-em-20261216-vi.mp4": [
    [
      "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/pediatric-basic-life-support",
      "AHA/AAP (2025): Hóc dị vật ở trẻ em (mục 6.3)",
      "AHA/AAP (2025): Foreign-body airway obstruction in children (section 6.3)",
      "AHA/AAP (2025)៖ ការស្ទះផ្លូវដង្ហើមដោយវត្ថុបរទេសនៅកុមារ (ផ្នែក ៦.៣)"
    ],
    [
      "https://www.nhs.uk/baby/first-aid-and-safety/first-aid/how-to-stop-a-child-from-choking/",
      "NHS: Sơ cứu trẻ bị hóc dị vật",
      "NHS: First aid for a choking child",
      "NHS៖ ការសង្គ្រោះបឋមកុមារដែលស្លាក់វត្ថុ"
    ]
  ]
};
  function reelReferences(reelPath) {
    var key = reelPath.indexOf("video/gdsk/") === 0 ? reelPath.slice("video/gdsk/".length) : reelPath;
    if (!Object.prototype.hasOwnProperty.call(reelReferenceSources, key)) return null;
    var links = reelReferenceSources[key].map(function (r) {
      var attrs = {href:r[0], text:chooseCopy(r[1], r[2], r[3])};
      if (r[0].indexOf("https://") === 0) Object.assign(attrs, {target:"_blank", rel:"noopener noreferrer"});
      return el("li", {}, [el("a", attrs)]);
    });
    return el("details", {class:"reel-sources"}, [
      el("summary", {text:chooseCopy("Nguồn tham khảo", "References", "ឯកសារយោង")}),
      el("ul", {}, links)
    ]);
  }
  function reelFigure(vd, skip) {
    var v = el("video", { controls: "", playsinline: "", preload: "none", poster: vd.poster || "", src: vd.src });
    var reelPath = String(vd.src || "").split("?")[0];
    var title = state.lang === "en" ? (reelEnglishTitles[reelPath] || tr(vd.caption)) : state.lang === "km" ? (reelKhmerTitles[reelPath] || tr(vd.caption)) : vd.caption;
    v.setAttribute("aria-label", title);
    if (subtitledEducationReels.has(reelPath)) {
      var stem = reelPath.split("/").pop().replace(/\.mp4$/, "");
      [["en", "English"], ["km", "ខ្មែរ"]].forEach(function (pair) {
        var attrs = { kind: "subtitles", srclang: pair[0], label: pair[1], src: "video/gdsk/subtitles/" + stem + "." + pair[0] + ".vtt?v=20261215" };
        if (state.lang === pair[0]) attrs.default = "";
        v.appendChild(el("track", attrs));
      });
    }
    var kids = [v, el("figcaption", { text: title })];
    if (state.lang !== "vi" && subtitledEducationReels.has(reelPath)) {
      kids.push(el("p", { class: "reel-language-note", text: chooseCopy("", "Vietnamese audio · English subtitles", "សំឡេងជាភាសាវៀតណាម · អក្សររត់ជាភាសាខ្មែរ") }));
    }
    if (vd.homeCommunication) kids.push(el("a", { class: "reel-read-btn", href: "#comm-section", text: chooseCopy("Xem phương châm giao tiếp →", "See communication principles →", "មើលគោលការណ៍ទំនាក់ទំនង →") }));
    var refs = reelReferences(reelPath);
    if (refs) kids.push(refs);
    var tps = reelTopics(vd, skip);
    if (tps.length) kids.push(el("div", { class: "reel-read" }, tps.map(function (t) { return el("a", { class: "reel-read-btn", href: "#/gdsk/" + t.slug, text: chooseCopy("Đọc tiếp bài: ", "Read the article: ", "អានអត្ថបទ៖ ") + tr(t.title) + " →" }); })));
    return el("figure", { class: "reel" }, kids);
  }

  // Mục Reel: gom mọi reel trên web, mỗi reel có đường dẫn về khoa, bộ phận (và bài GDSK nếu có).
  function collectReels() {
    var map = {}, order = [];
    function key(src) { return String(src).split("?")[0]; }
    function add(vd, code, topic) {
      if (!vd || !vd.src) return;
      var k = key(vd.src);
      if (!map[k]) { map[k] = { vd: vd, units: [], topics: [] }; order.push(k); }
      var r = map[k];
      if (code && r.units.indexOf(code) < 0 && unitByCode(code)) r.units.push(code);
      if (topic && r.topics.indexOf(topic) < 0) r.topics.push(topic);
    }
    (DATA.departments || []).forEach(function (g) { g.units.forEach(function (u) {
      var c = u.page; if (!c) return;
      if (DATA.khoa && DATA.khoa[c] && DATA.khoa[c].video) [].concat(DATA.khoa[c].video).forEach(function (vd) { add(vd, c); });
      if (DATA.unitVideo && DATA.unitVideo[c]) [].concat(DATA.unitVideo[c]).forEach(function (vd) { add(vd, c); });
    }); });
    DATA.gdsk.topics.forEach(function (t) {
      if (!t.video) return;
      var hit = unitByName(t.khoa) || (khoaFromSlug(khoaSlug(t.khoa || "")) === "Phòng Điều dưỡng" ? unitByCode("dieu-duong") : null);
      [].concat(t.video).forEach(function (vd) { add(vd, hit ? hit.u.page : null, t); });
    });
    (DATA.gdsk.standaloneReels || []).forEach(function (vd) {
      if (!vd || !vd.src) return;
      add(vd, vd.unit, null);
      map[key(vd.src)].isEducation = true;
    });
    return order.map(function (k) { return map[k]; });
  }
  // One catalog for the Reel hub and each unit. Shared articles do not
  // change the owning unit of their videos.
  function unitReelSection(code, headingTag) {
    if (!code || gdskUnitExcluded(code)) return null;
    var reels = collectReels().filter(function (r) { return r.units.indexOf(code) >= 0; });
    if (!reels.length) return null;
    return el("section", { class: "page-section reel-sec unit-reels", "data-unit": code }, [
      el(headingTag, { text: chooseCopy("Reel của đơn vị", "Reels from this unit", "វីដេអូខ្លីរបស់ផ្នែកនេះ") }),
      el("div", { class: "reel-grid" }, reels.map(function (r) { return reelFigure(r.vd); }))
    ]);
  }
  function chooseCopy(vi, en, km) {
    return state.lang === "km" ? km : L(vi, en);
  }
  function returnToReelList() {
    var h = $("reel-list-title");
    if (!h) return;
    h.focus({ preventScroll: true });
    h.scrollIntoView({ block: "start" });
  }
  function reelChooseButton(cls) {
    var b = el("button", { type: "button", class: cls, text: chooseCopy("Xem Reel khác", "Browse more reels", "មើលវីដេអូខ្លីផ្សេងទៀត") });
    b.addEventListener("click", returnToReelList);
    return b;
  }
  function chooserNav(reelPage) {
    var label = chooseCopy("Chọn nội dung khác", "Browse more content", "ជ្រើសរើសមាតិកាផ្សេងទៀត");
    var article = el("a", { class: "view-choices-link" + (reelPage ? "" : " view-choices-primary"), href: "#gdsk-section", text: chooseCopy("Xem bài khác", "Browse more articles", "មើលអត្ថបទផ្សេងទៀត") });
    var reels = reelPage ? reelChooseButton("view-choices-link view-choices-primary") : el("a", { class: "view-choices-link", href: "#/reel", text: chooseCopy("Xem Reel khác", "Browse more reels", "មើលវីដេអូខ្លីផ្សេងទៀត") });
    return el("nav", { class: "view-choices", "aria-label": label }, reelPage ? [reels, article] : [article, reels]);
  }
  function renderReelPage() {
    pageView.textContent = ""; pageView.classList.remove("art-v2");
    pageView.appendChild(el("a", { class: "back-link", href: "#top", text: L("← Về trang chủ", "← Back to home") }));
    pageView.appendChild(el("h1", { class: "page-title", id: "reel-list-title", tabindex: "-1", text: chooseCopy("Reel", "Reels", "វីដេអូខ្លី") }));
    pageView.appendChild(chooserNav(true));
    var R = collectReels();
    pageView.appendChild(el("p", { class: "page-intro", text: chooseCopy(R.length + " video ngắn giới thiệu khoa, bộ phận và giáo dục sức khỏe. Bấm tên khoa, bộ phận dưới mỗi video để xem trang của khoa, bộ phận đó.", R.length + " short videos. Tap the department name under each video to open its page.", "មានវីដេអូខ្លី " + R.length + " ស្ដីពីផ្នែកនានា និងការអប់រំសុខភាព។ ចុចឈ្មោះផ្នែកក្រោមវីដេអូ ដើម្បីបើកទំព័ររបស់ផ្នែកនោះ។") }));
    function card(r) {
      var links = r.units.map(function (c) { var h = unitByCode(c); return el("a", { class: "reel-unit", href: "#/khoa/" + c, text: tr(h.u.name) + " →" }); });
      var fig = reelFigure(r.vd);
      fig.appendChild(el("div", { class: "reel-links" }, links.concat([reelChooseButton("reel-unit reel-choose-button")])));
      return fig;
    }
    var A = R.filter(function (r) { return !r.topics.length && !r.isEducation; }), B = R.filter(function (r) { return r.topics.length || r.isEducation; });
    [[L("Reel giới thiệu khoa, bộ phận", "Department intro reels"), A], [L("Reel giáo dục sức khỏe", "Health education reels"), B]].forEach(function (g) {
      if (!g[1].length) return;
      pageView.appendChild(el("section", { class: "page-section reel-sec" }, [el("h2", { text: g[0] + " (" + g[1].length + ")" }), el("div", { class: "reel-grid" }, g[1].map(card))]));
    });
    pageView.appendChild(chooserNav(true));
    document.title = "Reel" + L(" — Điều dưỡng BV Nhật Tân", " — Nhat Tan Hospital Nursing");
  }
  function renderImagingRoles() {
    var roles = [
      [
        "Kỹ thuật viên siêu âm",
        "Chuẩn bị người bệnh, vận hành máy siêu âm theo chỉ định và phối hợp với bác sĩ ghi nhận hình ảnh phục vụ chẩn đoán.",
        "Ultrasound technologist",
        "Prepares patients, operates ultrasound equipment as ordered and works with the doctor to capture images for diagnosis.",
        "អ្នកបច្ចេកទេសអ៊ុលត្រាសោន",
        "រៀបចំអ្នកជំងឺ ប្រើម៉ាស៊ីនអ៊ុលត្រាសោនតាមវេជ្ជបញ្ជា និងសហការជាមួយវេជ្ជបណ្ឌិតក្នុងការថតរូបភាពសម្រាប់ការធ្វើរោគវិនិច្ឆ័យ។"
      ],
      [
        "Kỹ thuật viên y hình ảnh",
        "Chuẩn bị người bệnh, vận hành thiết bị X-quang, CT, MRI và các thiết bị chẩn đoán hình ảnh theo phân công. Tuân thủ yêu cầu an toàn bức xạ khi áp dụng và hỗ trợ bác sĩ trong quá trình thực hiện.",
        "Medical imaging technologist",
        "Prepares patients and operates X-ray, CT, MRI and other imaging equipment as assigned. Follows radiation safety requirements where applicable and assists the doctor during imaging.",
        "អ្នកបច្ចេកទេសរូបភាពវេជ្ជសាស្ត្រ",
        "រៀបចំអ្នកជំងឺ និងប្រើឧបករណ៍ថតកាំរស្មីអ៊ិច CT MRI និងឧបករណ៍ថតរូបភាពផ្សេងទៀតតាមការចាត់តាំង។ អនុវត្តវិធានសុវត្ថិភាពវិទ្យុសកម្មនៅពេលពាក់ព័ន្ធ និងជួយវេជ្ជបណ្ឌិតក្នុងពេលថត។"
      ],
      [
        "Kỹ thuật viên nội soi tiêu hóa",
        "Chuẩn bị người bệnh, dụng cụ và hệ thống nội soi theo chỉ định; hỗ trợ bác sĩ trong quá trình nội soi, theo dõi người bệnh và xử lý dụng cụ theo quy định.",
        "Gastrointestinal endoscopy technician",
        "Prepares the patient, instruments and endoscopy system as directed; assists the doctor during endoscopy, monitors the patient and reprocesses instruments according to procedure.",
        "អ្នកបច្ចេកទេសឆ្លុះប្រព័ន្ធរំលាយអាហារ",
        "រៀបចំអ្នកជំងឺ ឧបករណ៍ និងប្រព័ន្ធឆ្លុះតាមការណែនាំ ជួយវេជ្ជបណ្ឌិតក្នុងពេលឆ្លុះ តាមដានអ្នកជំងឺ និងសម្អាតនិងសម្លាប់មេរោគលើឧបករណ៍តាមនីតិវិធី។"
      ],
      [
        "Kỹ thuật viên đo hô hấp ký",
        "Thực hiện phép đo theo chỉ định, hướng dẫn người bệnh phối hợp, kiểm tra chất lượng kết quả đo và hỗ trợ bác sĩ đánh giá chức năng hô hấp.",
        "Spirometry technician",
        "Performs the test as ordered, coaches patients during testing, checks measurement quality and supports the doctor’s assessment of lung function.",
        "អ្នកបច្ចេកទេសវាស់មុខងារសួត",
        "ធ្វើតេស្តតាមវេជ្ជបញ្ជា ណែនាំអ្នកជំងឺឱ្យសហការពេលធ្វើតេស្ត ពិនិត្យគុណភាពលទ្ធផល និងជួយវេជ្ជបណ្ឌិតវាយតម្លៃមុខងារសួត។"
      ],
      [
        "Kỹ thuật viên đo điện cơ – điện não",
        "Chuẩn bị người bệnh, vận hành thiết bị, ghi tín hiệu điện sinh học và kiểm tra chất lượng bản ghi để bác sĩ phân tích, đánh giá.",
        "EMG and EEG technician",
        "Prepares patients, operates the equipment, records electrical signals and checks recording quality for the doctor to interpret.",
        "អ្នកបច្ចេកទេសវាស់សញ្ញាអគ្គិសនីសាច់ដុំ និងខួរក្បាល",
        "រៀបចំអ្នកជំងឺ ប្រើឧបករណ៍ កត់ត្រាសញ្ញាអគ្គិសនី និងត្រួតពិនិត្យគុណភាពនៃការកត់ត្រាសម្រាប់វេជ្ជបណ្ឌិតវិភាគ និងវាយតម្លៃ។"
      ]
    ];
    return el("section", { class: "page-section", id: "cdha-vai-tro" }, [
      el("h2", { text: chooseCopy("Vai trò chuyên môn", "Professional roles", "តួនាទីវិជ្ជាជីវៈ") }),
      el("ul", {}, roles.map(function (r) {
        return el("li", {}, [
          el("strong", { text: chooseCopy(r[0], r[2], r[4]) }),
          document.createTextNode(": " + chooseCopy(r[1], r[3], r[5]))
        ]);
      }))
    ]);
  }
  function renderRichKhoa(k) {
    var unitText = function (s) { return unitProfileText(k.page || currentKhoa, s); };
    pageView.textContent = "";
    pageView.classList.remove("art-v2");
    pageView.appendChild(el("a", { class: "back-link", href: "#dept-section", text: L("← Truyền thông", "← Health communication") }));
    pageView.appendChild(el("span", { class: "tag", style: "--c:#0b4f9c", text: L("Trang khoa", "Department page") }));
    pageView.appendChild(el("h1", { class: "page-title", text: tr(k.name) }));
    pageView.appendChild(el("p", { class: "page-intro", text: unitText(k.intro) }));
    var profileCode = k.page || currentKhoa;
    var slogan = gdskUnitSlogan(profileCode);
    if (slogan) pageView.appendChild(slogan);
    if (k.photos && k.photos[0]) {
      pageView.appendChild(el("figure", { class: "khoa-hero" }, [
        el("img", { src: k.photos[0][0], alt: unitText(k.photos[0][1]), loading: "eager" }),
        el("figcaption", { text: unitText(k.photos[0][1]) }),
      ]));
    }
    var videos = unitReelSection(k.page || currentKhoa, "h2");
    if (videos) pageView.appendChild(videos);
    var kh = unitByCode(k.page || currentKhoa); pageView.appendChild(factsSection(stdFacts(k.page || currentKhoa, kh && kh.g ? tr(kh.g.groupLabel) : "", k.facts)));
    if (profileCode === "cdha") pageView.appendChild(renderImagingRoles());
    k.sections.forEach(function (s) {
      pageView.appendChild(el("section", { class: "page-section" }, [
        el("h2", { text: unitText(s.h) }),
        el("ul", {}, s.items.map(function (txt) { return el("li", { text: unitText(txt) }); })),
      ]));
    });
    if (k.photos && k.photos.length > 1) {
      pageView.appendChild(el("section", { class: "page-section" }, [
        el("h2", { text: L("Hình ảnh hoạt động", "Photos") }),
        el("div", { class: "khoa-gallery" }, k.photos.slice(1).map(function (p) {
          return el("figure", {}, [el("img", { src: p[0], alt: unitText(p[1]), loading: "lazy" }), el("figcaption", { text: unitText(p[1]) })]);
        })),
      ]));
    }
    if (k.qr) {
      pageView.appendChild(el("section", { class: "page-section khoa-qr" }, [
        el("h2", { text: tr(k.qr.title) }),
        (function () {
          var qi = el("img", { src: k.qr.img, alt: L("Mã QR Zalo ", "Zalo QR code ") + tr(k.name), loading: "lazy", width: "320" });
          return k.qr.href ? el("a", { href: k.qr.href, target: "_blank", rel: "noopener", "aria-label": tr(k.qr.btn || "Mở trang đăng ký") }, [qi]) : qi;
        })(),
        el("p", { text: tr(k.qr.text) }),
        k.qr.href ? el("a", { class: "btn-primary qr-blink", href: k.qr.href, target: "_blank", rel: "noopener", text: tr(k.qr.btn || "Mở trang đăng ký") }) : null,
      ].filter(Boolean)));
    }
    if (k.message) pageView.appendChild(el("blockquote", { class: "khoa-message", text: unitText(k.message) }));
    document.title = tr(k.name) + L(" — Điều dưỡng BV Nhật Tân", " — Nhat Tan Hospital Nursing");
  }

  var GDSK_ICONS = {"hand": "<path d=\"M18 11V6a2 2 0 0 0-4 0v5\"/><path d=\"M14 10V4a2 2 0 0 0-4 0v6\"/><path d=\"M10 10.5V6a2 2 0 0 0-4 0v8\"/><path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\"/>", "walk": "<path d=\"M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z\"/><path d=\"M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z\"/><path d=\"M16 17h4\"/><path d=\"M4 13h4\"/>", "pill": "<path d=\"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z\"/><path d=\"m8.5 8.5 7 7\"/>", "bed": "<path d=\"M2 4v16\"/><path d=\"M2 8h18a2 2 0 0 1 2 2v10\"/><path d=\"M2 17h20\"/><path d=\"M6 8v9\"/>", "pulse": "<path d=\"M22 12h-4l-3 9L9 3l-3 9H2\"/>", "drop": "<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z\"/>", "wind": "<path d=\"M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2\"/><path d=\"M9.6 4.6A2 2 0 1 1 11 8H2\"/><path d=\"M12.6 19.4A2 2 0 1 0 14 16H2\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 6v6l4 2\"/>", "apple": "<path d=\"M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z\"/><path d=\"M10 2c1 .5 2 2 2 5\"/>", "bug": "<path d=\"m8 2 1.88 1.88\"/><path d=\"M14.12 3.88 16 2\"/><path d=\"M9 7.13v-1a3 3 0 1 1 6 0v1\"/><path d=\"M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6\"/><path d=\"M12 20v-9\"/><path d=\"M6.53 9C4.6 8.8 3 7.1 3 5\"/><path d=\"M6 13H2\"/><path d=\"M3 21c0-2.1 1.7-3.9 3.8-4\"/><path d=\"M20.97 5c0 2.1-1.6 3.8-3.5 4\"/><path d=\"M22 13h-4\"/><path d=\"M17.2 17c2.1.1 3.8 1.9 3.8 4\"/>", "baby": "<path d=\"M9 12h.01\"/><path d=\"M15 12h.01\"/><path d=\"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5\"/><path d=\"M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1\"/>", "heart": "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\"/>", "eye": "<path d=\"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "thermo": "<path d=\"M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z\"/>", "clip": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\"/><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><path d=\"m9 14 2 2 4-4\"/>", "flame": "<path d=\"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z\"/>", "bandage": "<path d=\"M10 10.01h.01\"/><path d=\"M10 14.01h.01\"/><path d=\"M14 10.01h.01\"/><path d=\"M14 14.01h.01\"/><path d=\"M18 6v12\"/><path d=\"M6 6v12\"/><rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"2\"/>", "shield": "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"/><path d=\"m9 12 2 2 4-4\"/>", "steth": "<path d=\"M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3\"/><path d=\"M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4\"/><circle cx=\"20\" cy=\"10\" r=\"2\"/>", "flask": "<path d=\"M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5V2\"/><path d=\"M8.5 2h7\"/><path d=\"M14.5 16h-5\"/>", "scan": "<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "syringe": "<path d=\"m18 2 4 4\"/><path d=\"m17 7 3-3\"/><path d=\"M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5\"/><path d=\"m9 11 4 4\"/><path d=\"m5 19-3 3\"/><path d=\"m14 4 6 6\"/>", "alert": "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>", "star": "<path d=\"M11.5 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9z\"/>"};
  function gIcon(k, sz) { return '<svg width="' + (sz || 24) + '" height="' + (sz || 24) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (GDSK_ICONS[k] || GDSK_ICONS.heart) + '</svg>'; }

  function fillCite(node, text) {
    String(text).split(/(\[\d+\])/).forEach(function (part) {
      var m = /^\[(\d+)\]$/.exec(part);
      if (m) { var a = el("a", { class: "cite", href: "javascript:void(0)", text: part, "aria-label": chooseCopy("Xem nguồn ", "View source ", "មើលប្រភពឯកសារ ") + m[1] }); a.addEventListener("click", function () { var t = document.getElementById("ref-" + m[1]); if (t) { var d = t.closest("details"); if (d) d.open = true; t.scrollIntoView({ behavior: "smooth", block: "center" }); } }); node.appendChild(a); }
      else if (part) node.appendChild(document.createTextNode(part));
    });
    return node;
  }
  function telify(node, text) {
    String(text).split(/(0296 3562 \d{3})/).forEach(function (part) {
      if (/^0296 3562 \d{3}$/.test(part)) node.appendChild(el("a", { class: "tel-inline", href: "tel:" + part.replace(/ /g, ""), text: part }));
      else if (part) fillCite(node, part);
    });
    return node;
  }
  function artBlocks(box, blocks) {
    blocks.forEach(function (b) {
      if (b.sub) box.appendChild(el("h3", { class: "art-sub", text: b.sub }));
      else if (b.p) box.appendChild(telify(el("p"), b.p));
      else if (b.items) box.appendChild(el(b.ordered ? "ol" : "ul", { class: b.ordered ? "art-steps" : "" }, b.items.map(function (s) { return telify(el("li"), s); })));
      else if (b.note) { var nt = el("p", { class: "art-note" }); nt.innerHTML = gIcon("alert", 22); nt.appendChild(telify(el("span"), b.note)); box.appendChild(nt); }
      else if (b.fig) {
        var f = el("figure", { class: "art-fig" + (b.fig.small ? " art-fig-sm" : "") }, [
          el("img", { src: b.fig.img, alt: b.fig.alt || b.fig.cap, loading: "lazy" }),
          fillCite(el("figcaption"), b.fig.cap),
        ]);
        box.appendChild(f);
      }
    });
  }
  var afterVaccination = {"vi":{"urgent":"Cần cấp cứu ngay","signs":"Trẻ khó thở, tím tái, sưng môi hoặc họng, co giật hoặc khó đánh thức.","onsite":"Còn ở điểm tiêm: báo nhân viên y tế ngay.","offsite":"Đã rời điểm tiêm: gọi 115 ngay.","ed":"Khoa Cấp cứu Bệnh viện Đa khoa Nhật Tân tiếp nhận 24/24.","switchboard":"Tổng đài bệnh viện","ref":"Bộ Y tế: Thông tư 13/2026/TT-BYT, Điều 12 khoản 2 điểm c.","province":"Cổng thông tin tỉnh An Giang: Đầu số cấp cứu y tế 115.","reminder":"Ở lại điểm tiêm ít nhất 30 phút; theo dõi tại nhà ít nhất 24 giờ.","prompt":"Nếu trẻ sốt cao, quấy khóc kéo dài hoặc phát ban, liên hệ cơ sở y tế ngay để được đánh giá.","footer":"Hướng dẫn này không thay thế chỉ định của bác sĩ.","refs":[{"org":"","t":"Bộ Y tế: Thông tư 13/2026/TT-BYT, Điều 12 khoản 2 điểm c.","url":"https://bvdkbaclieu.gov.vn/upload/1000079/20260613/760_Thong-tu-13-2026-TT-BYT_92335354fb.pdf#page=6"},{"org":"WHO","t":"WHO: An toàn vắc xin","url":"https://www.who.int/news-room/questions-and-answers/item/vaccines-and-immunization-vaccine-safety"},{"org":"","t":"Cổng thông tin tỉnh An Giang: Đầu số cấp cứu y tế 115.","url":"https://angiang.gov.vn/vi/dau-so-115-tiep-nhan-va-cap-cuu-khan-cap-ve-y-te-tai-nan-o-an-giang"}],"contact":"Tổng đài bệnh viện: 0296 3562 357."},"en":{"urgent":"Get emergency help","signs":"Trouble breathing, blue lips or skin, swelling of the lips or throat, seizures, or being hard to wake.","onsite":"Still at the clinic? Alert staff immediately.","offsite":"Already left? Call 115 immediately.","ed":"The Emergency Department at Nhat Tan General Hospital is open 24/7.","switchboard":"Hospital switchboard","ref":"Vietnam Ministry of Health: Circular 13/2026/TT-BYT, Article 12(2)(c).","province":"An Giang Province: 115 medical emergency number.","reminder":"Stay at the vaccination site for at least 30 minutes. Watch your child at home for at least 24 hours.","prompt":"Seek prompt assessment from a healthcare facility if your child develops a high fever, cries for a prolonged period or develops a rash.","footer":"This guidance does not replace your doctor's advice.","refs":[{"org":"","t":"Vietnam Ministry of Health: Circular 13/2026/TT-BYT, Article 12(2)(c).","url":"https://bvdkbaclieu.gov.vn/upload/1000079/20260613/760_Thong-tu-13-2026-TT-BYT_92335354fb.pdf#page=6"},{"org":"WHO","t":"WHO: Vaccine safety","url":"https://www.who.int/news-room/questions-and-answers/item/vaccines-and-immunization-vaccine-safety"},{"org":"","t":"An Giang Province: 115 medical emergency number.","url":"https://angiang.gov.vn/vi/dau-so-115-tiep-nhan-va-cap-cuu-khan-cap-ve-y-te-tai-nan-o-an-giang"}],"contact":"Hospital switchboard: 0296 3562 357."},"km":{"urgent":"ត្រូវសង្គ្រោះបន្ទាន់","signs":"កុមារពិបាកដកដង្ហើម បបូរមាត់ឬស្បែកឡើងខៀវ ហើមបបូរមាត់ឬបំពង់ក ប្រកាច់ ឬពិបាកដាស់ឱ្យភ្ញាក់។","onsite":"បើនៅកន្លែងចាក់ សូមប្រាប់បុគ្គលិកសុខាភិបាលភ្លាមៗ។","offsite":"បើបានចាកចេញពីកន្លែងចាក់ សូមទូរសព្ទទៅលេខ 115 ភ្លាមៗ។","ed":"ផ្នែកសង្គ្រោះបន្ទាន់នៃមន្ទីរពេទ្យពហុព្យាបាល ញ៉ាត់តឹន ទទួលអ្នកជំងឺ 24 ម៉ោងក្នុងមួយថ្ងៃ។","switchboard":"លេខទូរសព្ទមន្ទីរពេទ្យ","ref":"ក្រសួងសុខាភិបាលវៀតណាម៖ សារាចរលេខ 13/2026/TT-BYT មាត្រា 12(2)(c)។","province":"ខេត្តអានយ៉ាង៖ លេខសង្គ្រោះបន្ទាន់ផ្នែកវេជ្ជសាស្ត្រ 115។","reminder":"នៅកន្លែងចាក់វ៉ាក់សាំងយ៉ាងតិច 30 នាទី ហើយតាមដាននៅផ្ទះយ៉ាងតិច 24 ម៉ោង។","prompt":"បើកុមារក្តៅខ្លួនខ្លាំង យំយូរមិនឈប់ ឬមានកន្ទួល សូមទាក់ទងមណ្ឌលសុខាភិបាលភ្លាមៗ ដើម្បីទទួលការវាយតម្លៃ។","footer":"ការណែនាំនេះមិនជំនួសការណែនាំរបស់វេជ្ជបណ្ឌិតទេ។","refs":[{"org":"","t":"ក្រសួងសុខាភិបាលវៀតណាម៖ សារាចរលេខ 13/2026/TT-BYT មាត្រា 12(2)(c)។","url":"https://bvdkbaclieu.gov.vn/upload/1000079/20260613/760_Thong-tu-13-2026-TT-BYT_92335354fb.pdf#page=6"},{"org":"WHO","t":"WHO៖ សុវត្ថិភាពវ៉ាក់សាំង","url":"https://www.who.int/news-room/questions-and-answers/item/vaccines-and-immunization-vaccine-safety"},{"org":"","t":"ខេត្តអានយ៉ាង៖ លេខសង្គ្រោះបន្ទាន់ផ្នែកវេជ្ជសាស្ត្រ 115។","url":"https://angiang.gov.vn/vi/dau-so-115-tiep-nhan-va-cap-cuu-khan-cap-ve-y-te-tai-nan-o-an-giang"}],"contact":"លេខទូរសព្ទមន្ទីរពេទ្យ: 0296 3562 357."}};
  var viPosterA4Dec15 = {"nam-da":["002-nam-da.webp","Nấm da"],"tay-chan-mieng-o-tre":["003-tay-chan-mieng-o-tre.webp","Tay chân miệng ở trẻ"],"chuan-bi-truoc-mo":["004-chuan-bi-truoc-mo.webp","Chuẩn bị trước phẫu thuật"],"ngo-doc-ruou-thuc-pham":["005-ngo-doc-ruou-thuc-pham.webp","Ngộ độc rượu và thực phẩm"],"roi-loan-mo-mau":["006-roi-loan-mo-mau.webp","Rối loạn mỡ máu"],"tam-soat-som-ung-thu-dai-truc-trang":["007-tam-soat-som-ung-thu-dai-truc-trang.webp","Tầm soát sớm ung thư đại trực tràng"],"phi-dai-tuyen-tien-liet":["008-phi-dai-tuyen-tien-liet.webp","Phì đại tuyến tiền liệt"],"thoat-vi-ben":["009-thoat-vi-ben.webp","Thoát vị bẹn"],"chuan-bi-chup-ct-mri":["010-chuan-bi-chup-ct-mri.webp","Chuẩn bị chụp CT, MRI"],"chuan-bi-do-dien-nao-dien-co":["011-chuan-bi-do-dien-nao-dien-co.webp","Chuẩn bị đo điện não, điện cơ"],"chuan-bi-do-dien-tim-holter":["012-chuan-bi-do-dien-tim-holter.webp","Chuẩn bị đo điện tim, Holter"],"chuan-bi-noi-soi-da-day-dai-trang":["013-chuan-bi-noi-soi-da-day-dai-trang.webp","Chuẩn bị nội soi dạ dày, đại tràng"],"tam-soat-ung-thu-co-tu-cung-pap-smear":["014-tam-soat-ung-thu-co-tu-cung-pap-smear.webp","Tầm soát ung thư cổ tử cung (Pap smear)"],"dau-lung-tap-luyen-an-toan":["015-dau-lung-tap-luyen-an-toan.webp","Đau lưng: vận động và tập luyện an toàn"],"ha-canxi-mau":["016-ha-canxi-mau.webp","Hạ canxi máu ở người bệnh thận: khi nào cần báo?"],"phu-phoi-va-qua-tai-dich":["017-phu-phoi-va-qua-tai-dich.webp","Nghi phù phổi cấp: nhận biết khó thở nguy hiểm"],"suy-than-man-va-chay-than":["018-suy-than-man-va-chay-than.webp","Suy thận mạn giai đoạn cuối: chăm sóc giữa các buổi chạy thận"],"tao-bon-khi-chay-than":["019-tao-bon-khi-chay-than.webp","Táo bón khi chạy thận: chăm sóc an toàn tại nhà"],"nhiem-trung-huyet":["020-nhiem-trung-huyet.webp","Nghi nhiễm trùng huyết: nhận biết dấu hiệu cấp cứu"],"te-quanh-mieng-co-quap-tay-chan":["021-te-quanh-mieng-co-quap-tay-chan.webp","Tê quanh miệng, co quắp tay chân: Không tự bổ sung canxi"],"xet-nghiem-ure-tang":["022-xet-nghiem-ure-tang.webp","Xét nghiệm urê tăng: Vì sao cần xem cùng chức năng thận?"],"benh-ghe":["023-benh-ghe.webp","Bệnh ghẻ: nhận biết và tránh lây lại"],"viem-da-mu":["024-viem-da-mu.webp","Da nổi mủ: chăm sóc ban đầu và dấu hiệu cần đi khám"],"may-day":["025-may-day.webp","Mày đay: khi nào cần gọi 115?"],"san-ngua":["026-san-ngua.webp","Nốt sẩn ngứa: làm dịu da và theo dõi dấu hiệu bất thường"],"viem-da-tiep-xuc-di-ung":["027-viem-da-tiep-xuc-di-ung.webp","Viêm da tiếp xúc dị ứng: tìm thứ da không chịu được"],"vay-nen":["028-vay-nen.webp","Vảy nến: chăm sóc da và nhận biết dấu hiệu ở khớp"],"dau-bung-thay-doi-di-tieu":["029-dau-bung-thay-doi-di-tieu.webp","Đau bụng và thay đổi thói quen đi tiêu: Khi nào nên đi khám?"],"chan-rang-con-sot":["030-chan-rang-con-sot.webp","Chân răng còn sót: cần đánh giá gì?"],"chap-leo-mat":["031-chap-leo-mat.webp","Chắp và lẹo mắt: chăm sóc mí mắt đúng cách"],"glocom":["032-glocom.webp","Glôcôm: nhận biết dấu hiệu cấp cứu và bảo vệ thị lực"],"kho-mat":["033-kho-mat.webp","Khô mắt: chăm sóc hằng ngày và dấu hiệu cần khám"],"loet-mieng":["034-loet-mieng.webp","Loét miệng: chăm sóc và dấu hiệu cần kiểm tra"],"nang-nguon-goc-rang":["035-nang-nguon-goc-rang.webp","Nang nguồn gốc răng: vì sao cần khám và theo dõi?"],"loan-nang-khop-thai-duong-ham":["036-loan-nang-khop-thai-duong-ham.webp","Rối loạn khớp thái dương hàm: nhận biết và giảm quá tải"],"tre-moc-rang":["037-tre-moc-rang.webp","Trẻ mọc răng: giúp bé dễ chịu an toàn"],"viem-loet-giac-mac":["038-viem-loet-giac-mac.webp","Viêm loét giác mạc: nhận biết sớm để bảo vệ thị lực"],"viem-loi-va-nha-chu":["039-viem-loi-va-nha-chu.webp","Viêm lợi và viêm nha chu: giữ răng từ việc chăm sóc lợi"],"viem-mui-di-ung":["040-viem-mui-di-ung.webp","Viêm mũi dị ứng: nhận biết và chăm sóc"],"viem-tai-giua-cap":["041-viem-tai-giua-cap.webp","Viêm tai giữa cấp: chăm sóc và dấu hiệu cần khám ở trẻ"],"viem-tai-ngoai":["042-viem-tai-ngoai.webp","Viêm tai ngoài: chăm sóc an toàn và khi cần khám"],"viem-thanh-quan-cap":["043-viem-thanh-quan-cap.webp","Viêm thanh quản cấp: chăm sóc giọng và dấu hiệu cảnh báo"],"viem-tuy-rang":["044-viem-tuy-rang.webp","Viêm tủy răng: đừng đợi đến khi mặt sưng"],"ap-xe-rang":["045-ap-xe-rang.webp","Áp xe răng: khi nào cần khám ngay?"],"duc-bao-sau-the-thuy-tinh":["046-duc-bao-sau-the-thuy-tinh.webp","Đục bao sau thể thủy tinh: vì sao mắt có thể mờ lại sau mổ?"],"chan-thuong-dau":["047-chan-thuong-dau.webp","Chấn thương đầu: dấu hiệu cần cấp cứu và cách theo dõi"],"gay-xuong-suon":["048-gay-xuong-suon.webp","Gãy xương sườn: thở, vận động và theo dõi sau chấn thương ngực"],"gay-xuong-don":["049-gay-xuong-don.webp","Gãy xương đòn: cần làm gì sau khi ngã hoặc va đập vai?"],"gay-dau-tren-xuong-chay":["050-gay-dau-tren-xuong-chay.webp","Gãy đầu trên xương chày: nhận biết và bảo vệ chân bị thương"],"hoi-chung-ong-co-tay":["051-hoi-chung-ong-co-tay.webp","Hội chứng ống cổ tay: tê về đêm và khi nào cần kiểm tra"],"ap-xe-da-va-nhot":["052-ap-xe-da-va-nhot.webp","Áp xe da và nhọt: chăm sóc và khi nào cần đi khám"],"benh-tri":["053-benh-tri.webp","Bệnh trĩ: giảm táo bón và nhận biết lúc cần khám"],"hep-bao-quy-dau":["054-hep-bao-quy-dau.webp","Hẹp bao quy đầu: khi nào theo dõi, khi nào đi khám?"],"ro-hau-mon":["055-ro-hau-mon.webp","Rò hậu môn: đừng bỏ qua chỗ rỉ dịch tái đi tái lại"],"soi-va-viem-tui-mat":["056-soi-va-viem-tui-mat.webp","Sỏi túi mật và viêm túi mật cấp: không chờ khi đau kéo dài"],"ap-xe-hau-mon":["057-ap-xe-hau-mon.webp","Áp xe quanh hậu môn: đau, sưng hoặc sốt cần khám sớm"],"nhiem-trung-ho-hap-o-tre":["058-nhiem-trung-ho-hap-o-tre.webp","Nhiễm trùng hô hấp cấp ở trẻ: khi nào cần đi khám?"],"nhiem-trung-so-sinh":["059-nhiem-trung-so-sinh.webp","Nhiễm trùng sơ sinh: nhận biết dấu hiệu cần đi viện ngay"],"sot-co-giat-o-tre":["060-sot-co-giat-o-tre.webp","Trẻ sốt co giật: người chăm sóc cần làm gì?"],"vang-da-so-sinh":["061-vang-da-so-sinh.webp","Vàng da sơ sinh: dấu hiệu cha mẹ cần báo sớm"],"viem-da-day-ruot-cap-nguoi-lon":["062-viem-da-day-ruot-cap-nguoi-lon.webp","Viêm dạ dày - ruột cấp ở người lớn: bù nước và biết lúc cần đi viện"],"viem-loet-dai-trang":["063-viem-loet-dai-trang.webp","Viêm loét đại tràng: theo dõi triệu chứng và dùng thuốc đúng kế hoạch"],"viem-tuy-cap":["064-viem-tuy-cap.webp","Viêm tụy cấp: nhận biết đau bụng cần đi viện"],"xuat-huyet-tieu-hoa-tren":["065-xuat-huyet-tieu-hoa-tren.webp","Xuất huyết tiêu hóa trên: nhận biết và đi cấp cứu kịp thời"],"benh-tim-thieu-mau-cuc-bo":["066-benh-tim-thieu-mau-cuc-bo.webp","Bệnh tim thiếu máu cục bộ: nhận biết cơn đau thắt ngực"],"chong-mat":["067-chong-mat.webp","Chóng mặt: tránh té ngã và nhận biết dấu hiệu đột quỵ"],"nhiem-trung-tiet-nieu":["068-nhiem-trung-tiet-nieu.webp","Nhiễm trùng đường tiết niệu: khi nào cần đi khám?"],"thieu-mau-man":["069-thieu-mau-man.webp","Thiếu máu kéo dài: khi nào cần khám và vì sao không nên tự uống sắt?"],"cham-soc-sau-sinh-thuong":["070-cham-soc-sau-sinh-thuong.webp","Chăm sóc mẹ sau sinh thường tại nhà"],"non-nghen-khi-mang-thai":["071-non-nghen-khi-mang-thai.webp","Nôn nghén khi mang thai: chăm sóc và dấu hiệu mất nước"],"ra-mau-som-va-say-thai":["072-ra-mau-som-va-say-thai.webp","Ra máu đầu thai kỳ: xử trí an toàn khi chưa rõ nguyên nhân"],"thai-ngoai-tu-cung":["073-thai-ngoai-tu-cung.webp","Thai ngoài tử cung: nhận biết dấu hiệu cần cấp cứu"],"u-nang-buong-trung":["074-u-nang-buong-trung.webp","U nang buồng trứng: khi nào cần theo dõi hoặc đi khám?"],"dau-thai-con-cao-cuoi-thai-ky":["075-dau-thai-con-cao-cuoi-thai-ky.webp","Đầu thai còn cao cuối thai kỳ: Khi nào cần liên hệ khoa Phụ sản?"],"nao-mo-cau":["076-nao-mo-cau.webp","Bệnh não mô cầu"],"cum":["077-cum.webp","Cúm mùa"],"lao-mang-phoi":["078-lao-mang-phoi.webp","Lao màng phổi: dấu hiệu cần khám và cách theo dõi điều trị"],"nghi-nhiem-vi-rut-duong-ho-hap":["079-nghi-nhiem-vi-rut-duong-ho-hap.webp","Nghi nhiễm vi-rút đường hô hấp: Theo dõi gì sau khi khám?"],"chuan-bi-lay-mau-xet-nghiem":["080-chuan-bi-lay-mau-xet-nghiem.webp","Chuẩn bị trước khi lấy máu xét nghiệm"],"phuc-hoi-sau-gay-co-xuong-dui":["081-phuc-hoi-sau-gay-co-xuong-dui.webp","Phục hồi sau gãy cổ xương đùi: chuẩn bị tập đi an toàn tại nhà"],"phuc-hoi-sau-gay-xuong-canh-tay":["082-phuc-hoi-sau-gay-xuong-canh-tay.webp","Phục hồi sau gãy thân xương cánh tay: theo dõi bàn tay và tập an toàn"],"phuc-hoi-sau-gay-dau-duoi-xuong-quay":["083-phuc-hoi-sau-gay-dau-duoi-xuong-quay.webp","Phục hồi sau gãy đầu dưới xương quay: chăm sóc tay và tập đúng giai đoạn"],"phuc-hoi-sau-tai-tao-day-chang-cheo-truoc":["084-phuc-hoi-sau-tai-tao-day-chang-cheo-truoc.webp","Phục hồi sau tái tạo dây chằng chéo trước: tập đúng và theo dõi biến chứng"],"thoai-hoa-cot-song-co":["085-thoai-hoa-cot-song-co.webp","Thoái hóa cột sống cổ: cách sinh hoạt và dấu hiệu cần đi khám"],"phong-loet-ti-de":["086-phong-loet-ti-de.webp","Phòng loét tì đè"],"phong-te-nga-khi-nam-vien":["087-phong-te-nga-khi-nam-vien.webp","Phòng té ngã khi nằm viện"],"theo-doi-tre-sau-tiem-chung":["088-theo-doi-tre-sau-tiem-chung.webp","Theo dõi trẻ sau tiêm chủng"]};
  var viPosterA4Set74 = {"rua-tay-dung-cach":["001-rua-tay-dung-cach.webp","Rửa tay đúng cách"],"dung-thuoc-an-toan":["002-dung-thuoc-an-toan.webp","Dùng thuốc an toàn"],"tang-huyet-ap":["003-tang-huyet-ap.webp","Tăng huyết áp"],"dai-thao-duong":["004-dai-thao-duong.webp","Đái tháo đường"],"hen-phe-quan":["006-hen-phe-quan.webp","Hen phế quản"],"nhan-biet-som-dot-quy":["007-nhan-biet-som-dot-quy.webp","Nhận biết sớm đột quỵ"],"dinh-duong-cho-nguoi-benh":["008-dinh-duong-cho-nguoi-benh.webp","Dinh dưỡng cho người bệnh"],"sot-xuat-huyet":["009-sot-xuat-huyet.webp","Sốt xuất huyết"],"lao-phoi":["010-lao-phoi.webp","Lao phổi"],"nuoi-con-bang-sua-me":["011-nuoi-con-bang-sua-me.webp","Nuôi con bằng sữa mẹ"],"viem-ket-mac":["012-viem-ket-mac.webp","Viêm kết mạc (đau mắt đỏ)"],"duc-thuy-tinh-the":["013-duc-thuy-tinh-the.webp","Đục thủy tinh thể"],"mong-thit":["014-mong-thit.webp","Chăm sóc sau mổ mộng thịt"],"tat-khuc-xa":["015-tat-khuc-xa.webp","Tật khúc xạ ở trẻ em"],"viem-gan-b":["016-viem-gan-b.webp","Viêm gan B"],"copd":["017-copd.webp","Bệnh phổi tắc nghẽn mạn tính (COPD)"],"viem-phe-quan":["018-viem-phe-quan.webp","Viêm phế quản cấp"],"soi":["019-soi.webp","Bệnh sởi"],"cac-buoc-di-kham-benh":["020-cac-buoc-di-kham-benh.webp","Các bước đi khám bệnh"],"so-cuu-bong":["021-so-cuu-bong.webp","Sơ cứu bỏng"],"cham-soc-vet-mo-tai-nha":["022-cham-soc-vet-mo-tai-nha.webp","Chăm sóc vết mổ tại nhà"],"cham-soc-bo-bot":["023-cham-soc-bo-bot.webp","Chăm sóc bó bột, nẹp"],"tap-van-dong-tai-nha":["024-tap-van-dong-tai-nha.webp","Tập vận động phục hồi tại nhà"],"dau-hieu-nguy-hiem-khi-mang-thai":["025-dau-hieu-nguy-hiem-khi-mang-thai.webp","Dấu hiệu nguy hiểm khi mang thai"],"chuan-bi-sieu-am-chup-phim":["026-chuan-bi-sieu-am-chup-phim.webp","Chuẩn bị trước khi siêu âm, chụp phim"],"dung-khang-sinh-dung-cach":["027-dung-khang-sinh-dung-cach.webp","Dùng kháng sinh đúng cách"],"cham-soc-cau-noi-fav":["028-cham-soc-cau-noi-fav.webp","Chăm sóc cầu nối động tĩnh mạch (FAV)"],"nhoi-mau-co-tim":["029-nhoi-mau-co-tim.webp","Nhồi máu cơ tim: nhận biết sớm"],"ngung-tim-ep-tim":["030-ngung-tim-ep-tim.webp","Ngừng tim ở người lớn ngoài cộng đồng"],"ran-can":["031-ran-can.webp","Rắn cắn: sơ cứu đúng"],"phan-ve":["032-phan-ve.webp","Phản vệ: dị ứng nặng, xử trí khẩn"],"ngo-doc-thuoc-tru-sau":["033-ngo-doc-thuoc-tru-sau.webp","Ngộ độc thuốc trừ sâu"],"ha-huyet-ap-khi-chay-than":["034-ha-huyet-ap-khi-chay-than.webp","Tụt huyết áp khi chạy thận"],"tang-kali-mau":["035-tang-kali-mau.webp","Kali máu cao ở người bệnh thận"],"ngua-o-nguoi-chay-than":["036-ngua-o-nguoi-chay-than.webp","Ngứa da ở người chạy thận"],"quai-bi":["037-quai-bi.webp","Quai bị"],"thuy-dau":["038-thuy-dau.webp","Thủy đậu"],"thoat-vi-dia-dem":["039-thoat-vi-dia-dem.webp","Thoát vị đĩa đệm cột sống thắt lưng"],"liet-mat-ngoai-bien":["040-liet-mat-ngoai-bien.webp","Liệt mặt ngoại biên (liệt dây VII)"],"gout":["041-gout.webp","Bệnh gout"],"thoai-hoa-khop-goi":["042-thoai-hoa-khop-goi.webp","Thoái hóa khớp gối"],"soi-tiet-nieu":["043-soi-tiet-nieu.webp","Sỏi tiết niệu"],"cham-soc-rang-mieng":["044-cham-soc-rang-mieng.webp","Chăm sóc răng miệng, phòng sâu răng"],"sau-nho-rang":["045-sau-nho-rang.webp","Chăm sóc sau nhổ răng"],"viem-mui-xoang":["046-viem-mui-xoang.webp","Viêm mũi xoang"],"viem-hong-amidan":["047-viem-hong-amidan.webp","Viêm họng, viêm amidan"],"viem-da-co-dia":["048-viem-da-co-dia.webp","Viêm da cơ địa (chàm)"],"chuan-bi-mang-thai":["049-chuan-bi-mang-thai.webp","Chuẩn bị trước khi mang thai"],"tiem-chung-dung-lich":["050-tiem-chung-dung-lich.webp","Tiêm chủng đầy đủ, đúng lịch"],"an-toan-nguoi-benh":["051-an-toan-nguoi-benh.webp","An toàn người bệnh: 5 việc nhỏ cùng tham gia"],"sa-sut-tri-tue-o-nguoi-cao-tuoi-nhan-biet-som":["052-sa-sut-tri-tue-o-nguoi-cao-tuoi-nhan-biet-som.webp","Sa sút trí tuệ ở người cao tuổi: nhận biết sớm"],"loang-xuong-phong-gay-xuong":["053-loang-xuong-phong-gay-xuong.webp","Loãng xương: phòng gãy xương"],"benh-tuyen-giap-buou-co-cuong-giap-suy-giap":["054-benh-tuyen-giap-buou-co-cuong-giap-suy-giap.webp","Bệnh tuyến giáp: bướu cổ, cường giáp, suy giáp"],"ha-duong-huyet-nhan-biet-va-xu-tri":["055-ha-duong-huyet-nhan-biet-va-xu-tri.webp","Hạ đường huyết: nhận biết và xử trí"],"suy-tim-theo-doi-tai-nha":["056-suy-tim-theo-doi-tai-nha.webp","Suy tim: theo dõi tại nhà"],"tam-soat-som-ung-thu-vu":["057-tam-soat-som-ung-thu-vu.webp","Tầm soát sớm ung thư vú"],"viem-ruot-thua-dau-hieu-can-den-vien-ngay":["058-viem-ruot-thua-dau-hieu-can-den-vien-ngay.webp","Viêm ruột thừa: dấu hiệu cần đến viện ngay"],"so-cuu-gay-xuong-bong-gan":["059-so-cuu-gay-xuong-bong-gan.webp","Sơ cứu gãy xương, bong gân"],"cham-soc-vet-thuong-nho-va-ngay-cat-chi":["060-cham-soc-vet-thuong-nho-va-ngay-cat-chi.webp","Chăm sóc vết thương nhỏ và ngày cắt chỉ"],"viem-phoi":["061-viem-phoi.webp","Viêm phổi"],"tram-cam-lo-au-nhan-biet-va-tim-ho-tro":["062-tram-cam-lo-au-nhan-biet-va-tim-ho-tro.webp","Trầm cảm, lo âu: nhận biết và tìm hỗ trợ"],"mat-ngu-ngu-du-ngu-ngon":["063-mat-ngu-ngu-du-ngu-ngon.webp","Mất ngủ: ngủ đủ, ngủ ngon"],"sot-o-tre-em-xu-tri-tai-nha":["064-sot-o-tre-em-xu-tri-tai-nha.webp","Sốt ở trẻ em: xử trí tại nhà"],"tieu-chay-cap-o-tre-bu-nuoc-bang-ors":["065-tieu-chay-cap-o-tre-bu-nuoc-bang-ors.webp","Tiêu chảy cấp ở trẻ: bù nước bằng ORS"],"viem-loet-da-day-trao-nguoc-da-day-thuc-quan":["066-viem-loet-da-day-trao-nguoc-da-day-thuc-quan.webp","Viêm loét dạ dày, trào ngược dạ dày – thực quản"],"mun-trung-ca":["067-mun-trung-ca.webp","Mụn trứng cá"],"zona-than-kinh-gioi-leo":["068-zona-than-kinh-gioi-leo.webp","Zona thần kinh (giời leo)"],"thua-can-beo-phi":["069-thua-can-beo-phi.webp","Thừa cân, béo phì"],"chuan-bi-do-chuc-nang-ho-hap-feno":["070-chuan-bi-do-chuc-nang-ho-hap-feno.webp","Chuẩn bị đo chức năng hô hấp, FENO"],"hiem-muon-khi-nao-nen-di-kham":["071-hiem-muon-khi-nao-nen-di-kham.webp","Hiếm muộn: khi nào nên đi khám"],"viem-quanh-khop-vai":["072-viem-quanh-khop-vai.webp","Viêm quanh khớp vai: chăm sóc và tập phục hồi"],"phuc-hoi-sau-dot-quy-tai-nha":["073-phuc-hoi-sau-dot-quy-tai-nha.webp","Phục hồi sau đột quỵ tại nhà"],"phong-te-nga-nguoi-cao-tuoi-tai-nha":["074-phong-te-nga-nguoi-cao-tuoi-tai-nha.webp","Phòng té ngã cho người cao tuổi tại nhà"]};
  var viPosterA4Set74Extra = {"img/gdsk/poster-tiem-insulin-bang-but.jpg":["005-tiem-insulin-bang-but.webp","Tiêm insulin dưới da bằng bút tiêm"]};
  var firstIllustratedEnKm = {"chuan-bi-lay-mau-xet-nghiem":{"en":["en-chuan-bi-lay-mau-xet-nghiem.webp","Poster: Preparing for a blood test"],"km":["km-chuan-bi-lay-mau-xet-nghiem.webp","ផ្ទាំងព័ត៌មាន៖ ត្រៀមមុនពេលយកឈាមពិនិត្យ"]},"theo-doi-tre-sau-tiem-chung":{"en":["en-theo-doi-tre-sau-tiem-chung.webp","Poster: After your child’s vaccination"],"km":["km-theo-doi-tre-sau-tiem-chung.webp","ផ្ទាំងព័ត៌មាន៖ ការតាមដានកុមារក្រោយចាក់វ៉ាក់សាំង"]},"phong-loet-ti-de":{"en":["en-phong-loet-ti-de.webp","Poster: Preventing pressure injuries"],"km":["km-phong-loet-ti-de.webp","ផ្ទាំងព័ត៌មាន៖ ការពារដំបៅដោយសារសម្ពាធ"]},"vang-da-so-sinh":{"en":["en-vang-da-so-sinh.webp","Poster: Newborn jaundice: signs parents should report early"],"km":["km-vang-da-so-sinh.webp","ផ្ទាំងព័ត៌មាន៖ ជំងឺខាន់លឿងនៅទារកទើបកើត៖ សញ្ញាដែលឪពុកម្តាយគួរប្រាប់ឱ្យបានឆាប់"]},"nhiem-trung-so-sinh":{"en":["en-nhiem-trung-so-sinh.webp","Poster: Newborn infection: recognise the signs that need immediate care"],"km":["km-nhiem-trung-so-sinh.webp","ផ្ទាំងព័ត៌មាន៖ ការឆ្លងមេរោគនៅទារកទើបកើត៖ សញ្ញាដែលត្រូវនាំទៅមន្ទីរពេទ្យភ្លាមៗ"]}};
  var secondIllustratedEnKm = {"kho-mat":{"en":["en-kho-mat.webp","Poster: Dry eyes"],"km":["km-kho-mat.webp","ផ្ទាំងព័ត៌មាន៖ ភ្នែកស្ងួត"]},"chap-leo-mat":{"en":["en-chap-leo-mat.webp","Poster: Chalazion and stye"],"km":["km-chap-leo-mat.webp","ផ្ទាំងព័ត៌មាន៖ ដុំពក និងបូសលើត្របកភ្នែក"]},"viem-mui-di-ung":{"en":["en-viem-mui-di-ung.webp","Poster: Allergic rhinitis"],"km":["km-viem-mui-di-ung.webp","ផ្ទាំងព័ត៌មាន៖ រលាកច្រមុះដោយសារអាលែកស៊ី"]},"loet-mieng":{"en":["en-loet-mieng.webp","Poster: Mouth ulcers"],"km":["km-loet-mieng.webp","ផ្ទាំងព័ត៌មាន៖ ដំបៅក្នុងមាត់"]},"cum":{"en":["en-cum.webp","Poster: Seasonal flu"],"km":["km-cum.webp","ផ្ទាំងព័ត៌មាន៖ ជំងឺផ្តាសាយធំតាមរដូវ"]}};
  var thirdIllustratedEnKm = {"may-day":{"en":["en-may-day.webp","Poster: Hives (urticaria)"],"km":["km-may-day.webp","ផ្ទាំងព័ត៌មាន៖ កន្ទាលត្រអាក"]},"benh-ghe":{"en":["en-benh-ghe.webp","Poster: Scabies: care and follow-up"],"km":["km-benh-ghe.webp","ផ្ទាំងព័ត៌មាន៖ ជំងឺកមរមាស់៖ ការថែទាំ និងតាមដាន"]},"viem-da-tiep-xuc-di-ung":{"en":["en-viem-da-tiep-xuc-di-ung.webp","Poster: Allergic contact dermatitis"],"km":["km-viem-da-tiep-xuc-di-ung.webp","ផ្ទាំងព័ត៌មាន៖ រលាកស្បែកដោយប៉ះសារធាតុបង្កអាលែកស៊ី"]},"vay-nen":{"en":["en-vay-nen.webp","Poster: Psoriasis: skin and joint care"],"km":["km-vay-nen.webp","ផ្ទាំងព័ត៌មាន៖ ជំងឺស្បែករបកស្រកា៖ ថែស្បែក និងសន្លាក់"]},"san-ngua":{"en":["en-san-ngua.webp","Poster: Itchy bumps: care and warning signs"],"km":["km-san-ngua.webp","ផ្ទាំងព័ត៌មាន៖ កន្ទួលរមាស់៖ ការថែទាំ និងសញ្ញាព្រមាន"]}};
  var fourthIllustratedEnKm = {"benh-tim-thieu-mau-cuc-bo":{"en":["en-benh-tim-thieu-mau-cuc-bo.webp","Poster: Angina and chest pain"],"km":["km-benh-tim-thieu-mau-cuc-bo.webp","ផ្ទាំងព័ត៌មាន៖ ការឈឺទ្រូងដោយសារខ្វះឈាមទៅបេះដូង"]},"chong-mat":{"en":["en-chong-mat.webp","Poster: Dizziness: stay safe and recognise stroke"],"km":["km-chong-mat.webp","ផ្ទាំងព័ត៌មាន៖ វិលមុខ៖ ការពារការដួល និងសម្គាល់ដាច់សរសៃឈាមខួរក្បាល"]},"nhiem-trung-tiet-nieu":{"en":["en-nhiem-trung-tiet-nieu.webp","Poster: Urinary tract infection: when to get help"],"km":["km-nhiem-trung-tiet-nieu.webp","ផ្ទាំងព័ត៌មាន៖ ការឆ្លងមេរោគផ្លូវទឹកនោម"]},"thieu-mau-man":{"en":["en-thieu-mau-man.webp","Poster: Persistent anaemia: find the cause"],"km":["km-thieu-mau-man.webp","ផ្ទាំងព័ត៌មាន៖ ភាពស្លេកស្លាំងយូរ៖ ស្វែងរកមូលហេតុ"]},"viem-da-day-ruot-cap-nguoi-lon":{"en":["en-viem-da-day-ruot-cap-nguoi-lon.webp","Poster: Gastroenteritis in adults"],"km":["km-viem-da-day-ruot-cap-nguoi-lon.webp","ផ្ទាំងព័ត៌មាន៖ រលាកក្រពះ និងពោះវៀនស្រួចស្រាវនៅមនុស្សពេញវ័យ"]}};
  var obstetricsIllustratedEnKm = {"cham-soc-sau-sinh-thuong":{"en":["en-cham-soc-sau-sinh-thuong.webp","Poster: Home care after a vaginal birth"],"km":["km-cham-soc-sau-sinh-thuong.webp","ផ្ទាំងព័ត៌មាន៖ ការថែទាំនៅផ្ទះក្រោយសម្រាលតាមទ្វារមាស"]},"non-nghen-khi-mang-thai":{"en":["en-non-nghen-khi-mang-thai.webp","Poster: Nausea and vomiting in pregnancy"],"km":["km-non-nghen-khi-mang-thai.webp","ផ្ទាំងព័ត៌មាន៖ ចង្អោរ និងក្អួតពេលមានផ្ទៃពោះ"]},"ra-mau-som-va-say-thai":{"en":["en-ra-mau-som-va-say-thai.webp","Poster: Bleeding in early pregnancy"],"km":["km-ra-mau-som-va-say-thai.webp","ផ្ទាំងព័ត៌មាន៖ ការហូរឈាមនៅដំណាក់កាលដំបូងនៃការមានផ្ទៃពោះ"]},"thai-ngoai-tu-cung":{"en":["en-thai-ngoai-tu-cung.webp","Poster: Ectopic pregnancy: warning signs"],"km":["km-thai-ngoai-tu-cung.webp","ផ្ទាំងព័ត៌មាន៖ ការមានផ្ទៃពោះក្រៅស្បូន៖ សញ្ញាព្រមាន"]},"u-nang-buong-trung":{"en":["en-u-nang-buong-trung.webp","Poster: Ovarian cyst: follow-up and warning signs"],"km":["km-u-nang-buong-trung.webp","ផ្ទាំងព័ត៌មាន៖ គីសក្រពេញអូវែ៖ ការតាមដាន និងសញ្ញាព្រមាន"]}};
  var rehabIllustratedEnKm = {"phuc-hoi-sau-gay-co-xuong-dui":{"en":["en-phuc-hoi-sau-gay-co-xuong-dui.webp","Poster: Recovery after a hip fracture"],"km":["km-phuc-hoi-sau-gay-co-xuong-dui.webp","ផ្ទាំងព័ត៌មាន៖ ការស្តារនីតិសម្បទាក្រោយបាក់ឆ្អឹងត្រគាក"]},"phuc-hoi-sau-gay-xuong-canh-tay":{"en":["en-phuc-hoi-sau-gay-xuong-canh-tay.webp","Poster: Recovery after an upper-arm shaft fracture"],"km":["km-phuc-hoi-sau-gay-xuong-canh-tay.webp","ផ្ទាំងព័ត៌មាន៖ ការស្តារនីតិសម្បទាក្រោយបាក់ឆ្អឹងដើមដៃ"]},"phuc-hoi-sau-gay-dau-duoi-xuong-quay":{"en":["en-phuc-hoi-sau-gay-dau-duoi-xuong-quay.webp","Poster: Recovery after a broken wrist"],"km":["km-phuc-hoi-sau-gay-dau-duoi-xuong-quay.webp","ផ្ទាំងព័ត៌មាន៖ ការស្តារនីតិសម្បទាក្រោយបាក់ឆ្អឹងកដៃ"]},"phuc-hoi-sau-tai-tao-day-chang-cheo-truoc":{"en":["en-phuc-hoi-sau-tai-tao-day-chang-cheo-truoc.webp","Poster: Recovery after ACL reconstruction"],"km":["km-phuc-hoi-sau-tai-tao-day-chang-cheo-truoc.webp","ផ្ទាំងព័ត៌មាន៖ ការស្តារនីតិសម្បទាក្រោយវះកាត់សរសៃចងជង្គង់ ACL"]},"thoai-hoa-cot-song-co":{"en":["en-thoai-hoa-cot-song-co.webp","Poster: Cervical spondylosis: neck care and warning signs"],"km":["km-thoai-hoa-cot-song-co.webp","ផ្ទាំងព័ត៌មាន៖ ការសឹកឆ្អឹងកងក៖ ការថែទាំ និងសញ្ញាព្រមាន"]}};
  var surgeryIllustratedEnKm = {"chan-thuong-dau":{"en":["en-chan-thuong-dau.webp","Poster: Head injury: what to watch for"],"km":["km-chan-thuong-dau.webp","ផ្ទាំងព័ត៌មាន៖ របួសក្បាល៖ អ្វីដែលត្រូវតាមដាន"]},"gay-xuong-suon":{"en":["en-gay-xuong-suon.webp","Poster: Broken ribs: breathing and recovery"],"km":["km-gay-xuong-suon.webp","ផ្ទាំងព័ត៌មាន៖ បាក់ឆ្អឹងជំនីរ៖ ការដកដង្ហើម និងការសះស្បើយ"]},"gay-xuong-don":{"en":["en-gay-xuong-don.webp","Poster: Broken collarbone: what to do"],"km":["km-gay-xuong-don.webp","ផ្ទាំងព័ត៌មាន៖ បាក់ឆ្អឹងដងកាំបិត៖ អ្វីដែលត្រូវធ្វើ"]},"hoi-chung-ong-co-tay":{"en":["en-hoi-chung-ong-co-tay.webp","Poster: Carpal tunnel syndrome"],"km":["km-hoi-chung-ong-co-tay.webp","ផ្ទាំងព័ត៌មាន៖ រោគសញ្ញាផ្លូវរូងកដៃ"]},"soi-va-viem-tui-mat":{"en":["en-soi-va-viem-tui-mat.webp","Poster: Gallstones and gallbladder inflammation"],"km":["km-soi-va-viem-tui-mat.webp","ផ្ទាំងព័ត៌មាន៖ គ្រួសក្នុងថង់ទឹកប្រមាត់ និងរលាកថង់ទឹកប្រមាត់"]}};
  var dentalIllustratedEnKm = {"viem-loi-va-nha-chu":{"en":["en-viem-loi-va-nha-chu.webp","Poster: Gingivitis and gum disease"],"km":["km-viem-loi-va-nha-chu.webp","ផ្ទាំងព័ត៌មាន៖ រលាកអញ្ចាញធ្មេញ និងជំងឺជាលិកាជុំវិញធ្មេញ"]},"ap-xe-rang":{"en":["en-ap-xe-rang.webp","Poster: Dental abscess: when to get help"],"km":["km-ap-xe-rang.webp","ផ្ទាំងព័ត៌មាន៖ អាប់សែធ្មេញ៖ ពេលណាត្រូវទៅពិនិត្យ"]},"viem-tuy-rang":{"en":["en-viem-tuy-rang.webp","Poster: Inflamed tooth pulp: do not wait for swelling"],"km":["km-viem-tuy-rang.webp","ផ្ទាំងព័ត៌មាន៖ រលាកបណ្តូលធ្មេញ៖ កុំរង់ចាំរហូតដល់មុខហើម"]},"tre-moc-rang":{"en":["en-tre-moc-rang.webp","Poster: Safe ways to soothe teething"],"km":["km-tre-moc-rang.webp","ផ្ទាំងព័ត៌មាន៖ វិធីបន្ថយការឈឺពេលទារកដុះធ្មេញ"]},"loan-nang-khop-thai-duong-ham":{"en":["en-loan-nang-khop-thai-duong-ham.webp","Poster: Jaw joint problems (TMD)"],"km":["km-loan-nang-khop-thai-duong-ham.webp","ផ្ទាំងព័ត៌មាន៖ បញ្ហាសន្លាក់ថ្គាម (TMD)"]}};
  var entEyeIllustratedEnKm = {"viem-tai-giua-cap":{"en":["en-viem-tai-giua-cap.webp","Poster: Middle ear infection in children"],"km":["km-viem-tai-giua-cap.webp","ផ្ទាំងព័ត៌មាន៖ រលាកត្រចៀកកណ្តាលនៅកុមារ"]},"viem-tai-ngoai":{"en":["en-viem-tai-ngoai.webp","Poster: Outer ear infection: safe care"],"km":["km-viem-tai-ngoai.webp","ផ្ទាំងព័ត៌មាន៖ រលាកត្រចៀកខាងក្រៅ៖ ការថែទាំដោយសុវត្ថិភាព"]},"viem-thanh-quan-cap":{"en":["en-viem-thanh-quan-cap.webp","Poster: Laryngitis: look after your voice"],"km":["km-viem-thanh-quan-cap.webp","ផ្ទាំងព័ត៌មាន៖ រលាកបំពង់សំឡេង៖ ការថែសំឡេង"]},"glocom":{"en":["en-glocom.webp","Poster: Glaucoma: protect your sight"],"km":["km-glocom.webp","ផ្ទាំងព័ត៌មាន៖ ជំងឺដក់ទឹកក្នុងភ្នែក៖ ការពារការមើលឃើញ"]},"viem-loet-giac-mac":{"en":["en-viem-loet-giac-mac.webp","Poster: Corneal ulcer: when to get urgent help"],"km":["km-viem-loet-giac-mac.webp","ផ្ទាំងព័ត៌មាន៖ ដំបៅកញ្ចក់ភ្នែក៖ ពេលណាត្រូវទៅពិនិត្យបន្ទាន់"]}};
  var giIllustratedEnKm = {"viem-loet-dai-trang":{"en":["en-viem-loet-dai-trang.webp","Poster: Ulcerative colitis: what to track"],"km":["km-viem-loet-dai-trang.webp","ផ្ទាំងព័ត៌មាន៖ រលាកពោះវៀនធំមានដំបៅ៖ អ្វីដែលត្រូវតាមដាន"]},"viem-tuy-cap":{"en":["en-viem-tuy-cap.webp","Poster: Acute pancreatitis: warning signs"],"km":["km-viem-tuy-cap.webp","ផ្ទាំងព័ត៌មាន៖ រលាកលំពែងស្រួចស្រាវ៖ សញ្ញាព្រមាន"]},"xuat-huyet-tieu-hoa-tren":{"en":["en-xuat-huyet-tieu-hoa-tren.webp","Poster: Bleeding from the upper digestive tract"],"km":["km-xuat-huyet-tieu-hoa-tren.webp","ផ្ទាំងព័ត៌មាន៖ ការហូរឈាមក្នុងផ្លូវរំលាយអាហារផ្នែកខាងលើ"]},"benh-tri":{"en":["en-benh-tri.webp","Poster: Haemorrhoids: care and warning signs"],"km":["km-benh-tri.webp","ផ្ទាំងព័ត៌មាន៖ ជំងឺឫសដូងបាត៖ ការថែទាំ និងសញ្ញាព្រមាន"]},"ro-hau-mon":{"en":["en-ro-hau-mon.webp","Poster: Anal fistula: do not ignore repeat drainage"],"km":["km-ro-hau-mon.webp","ផ្ទាំងព័ត៌មាន៖ រន្ធតភ្ជាប់ខុសធម្មតាជុំវិញរន្ធគូថ"]}};
  var paediatricIllustratedEnKm = {"nhiem-trung-ho-hap-o-tre":{"en":["en-nhiem-trung-ho-hap-o-tre.webp","Poster: Respiratory infections in children"],"km":["km-nhiem-trung-ho-hap-o-tre.webp","ផ្ទាំងព័ត៌មាន៖ ការឆ្លងមេរោគផ្លូវដង្ហើមស្រួចស្រាវនៅកុមារ"]},"sot-co-giat-o-tre":{"en":["en-sot-co-giat-o-tre.webp","Poster: Febrile seizures: what to do"],"km":["km-sot-co-giat-o-tre.webp","ផ្ទាំងព័ត៌មាន៖ ប្រកាច់ដោយសារក្តៅខ្លួន៖ អ្វីដែលត្រូវធ្វើ"]},"nao-mo-cau":{"en":["en-nao-mo-cau.webp","Poster: Meningococcal disease: act quickly"],"km":["km-nao-mo-cau.webp","ផ្ទាំងព័ត៌មាន៖ ជំងឺមេនីងហ្គោកុក៖ ត្រូវចាត់ការភ្លាមៗ"]},"lao-mang-phoi":{"en":["en-lao-mang-phoi.webp","Poster: Pleural tuberculosis: care and follow-up"],"km":["km-lao-mang-phoi.webp","ផ្ទាំងព័ត៌មាន៖ ជំងឺរបេងស្រោមសួត៖ ការថែទាំ និងតាមដាន"]},"nhiem-trung-huyet":{"en":["en-nhiem-trung-huyet.webp","Poster: Suspected sepsis: act immediately"],"km":["km-nhiem-trung-huyet.webp","ផ្ទាំងព័ត៌មាន៖ សង្ស័យការឆ្លងមេរោគធ្ងន់ទូទាំងរាងកាយ៖ ត្រូវចាត់ការភ្លាម"]}};
  var extraSurgeryIllustratedEnKm = {"gay-dau-tren-xuong-chay":{"en":["en-gay-dau-tren-xuong-chay.webp","Poster: Fracture near the top of the shinbone"],"km":["km-gay-dau-tren-xuong-chay.webp","ផ្ទាំងព័ត៌មាន៖ បាក់ឆ្អឹងស្មងជើងផ្នែកខាងលើ"]},"ap-xe-da-va-nhot":{"en":["en-ap-xe-da-va-nhot.webp","Poster: Skin abscesses and boils"],"km":["km-ap-xe-da-va-nhot.webp","ផ្ទាំងព័ត៌មាន៖ អាប់សែស្បែក និងបូស"]},"hep-bao-quy-dau":{"en":["en-hep-bao-quy-dau.webp","Poster: Tight foreskin: when to get checked"],"km":["km-hep-bao-quy-dau.webp","ផ្ទាំងព័ត៌មាន៖ ស្បែកគ្របក្បាលលិង្គតឹង៖ ពេលណាត្រូវពិនិត្យ"]},"ap-xe-hau-mon":{"en":["en-ap-xe-hau-mon.webp","Poster: Abscess near the anus: when to get help"],"km":["km-ap-xe-hau-mon.webp","ផ្ទាំងព័ត៌មាន៖ អាប់សែជិតរន្ធគូថ៖ ពេលណាត្រូវទៅពិនិត្យ"]}};
  var supplementalIllustratedEnKm = {"mong-thit":{"en":["en-mong-thit.webp","Poster: Care after pterygium surgery"],"km":["km-mong-thit.webp","ផ្ទាំងព័ត៌មាន៖ ការថែទាំក្រោយវះកាត់ដុះសាច់ក្នុងភ្នែក"]},"duc-bao-sau-the-thuy-tinh":{"en":["en-duc-bao-sau-the-thuy-tinh.webp","Poster: Cloudy vision after cataract surgery"],"km":["km-duc-bao-sau-the-thuy-tinh.webp","ផ្ទាំងព័ត៌មាន៖ មើលព្រិលក្រោយវះកាត់ភ្នែកឡើងបាយ"]},"chan-rang-con-sot":{"en":["en-chan-rang-con-sot.webp","Poster: Suspected retained tooth root"],"km":["km-chan-rang-con-sot.webp","ផ្ទាំងព័ត៌មាន៖ សង្ស័យមានឫសធ្មេញនៅសល់"]},"nang-nguon-goc-rang":{"en":["en-nang-nguon-goc-rang.webp","Poster: Cysts related to teeth"],"km":["km-nang-nguon-goc-rang.webp","ផ្ទាំងព័ត៌មាន៖ គីសដែលមានប្រភពពីធ្មេញ"]},"viem-da-mu":{"en":["en-viem-da-mu.webp","Poster: Pus-filled skin spots: what to do"],"km":["km-viem-da-mu.webp","ផ្ទាំងព័ត៌មាន៖ ស្បែកមានខ្ទុះ៖ អ្វីដែលត្រូវធ្វើ"]}};
  var chronicIllustratedEn = {"tang-huyet-ap":["en-tang-huyet-ap.webp","Poster: High blood pressure: daily care"],"dai-thao-duong":["en-dai-thao-duong.webp","Poster: Type 2 diabetes: daily care"],"thoai-hoa-khop-goi":["en-thoai-hoa-khop-goi.webp","Poster: Knee osteoarthritis: keeping active"],"sa-sut-tri-tue-o-nguoi-cao-tuoi-nhan-biet-som":["en-sa-sut-tri-tue-o-nguoi-cao-tuoi-nhan-biet-som.webp","Poster: Dementia: recognise changes early"],"thua-can-beo-phi":["en-thua-can-beo-phi.webp","Poster: Healthy weight: practical first steps"]};
  var finalIllustratedEnKm = {"ha-canxi-mau":{"en":["en-ha-canxi-mau.webp","Poster: Low calcium in kidney disease"],"km":["km-ha-canxi-mau.webp","ផ្ទាំងព័ត៌មាន៖ កាល់ស្យូមក្នុងឈាមទាបនៅអ្នកមានជំងឺតម្រងនោម"]},"phu-phoi-va-qua-tai-dich":{"en":["en-phu-phoi-va-qua-tai-dich.webp","Poster: Sudden breathlessness and fluid overload"],"km":["km-phu-phoi-va-qua-tai-dich.webp","ផ្ទាំងព័ត៌មាន៖ ពិបាកដកដង្ហើមភ្លាមៗ និងជាតិទឹកលើស"]},"suy-than-man-va-chay-than":{"en":["en-suy-than-man-va-chay-than.webp","Poster: Care between haemodialysis sessions"],"km":["km-suy-than-man-va-chay-than.webp","ផ្ទាំងព័ត៌មាន៖ ការថែទាំរវាងពេលលាងឈាម"]},"tao-bon-khi-chay-than":{"en":["en-tao-bon-khi-chay-than.webp","Poster: Constipation during haemodialysis"],"km":["km-tao-bon-khi-chay-than.webp","ផ្ទាំងព័ត៌មាន៖ ទល់លាមកពេលលាងឈាម"]},"chuan-bi-truoc-mo":{"en":["en-chuan-bi-truoc-mo.webp","Poster: Getting ready for surgery"]},"nuoi-con-bang-sua-me":{"en":["en-nuoi-con-bang-sua-me.webp","Poster: Breastfeeding your baby"]},"chuan-bi-sieu-am-chup-phim":{"en":["en-chuan-bi-sieu-am-chup-phim.webp","Poster: Before an ultrasound, X-ray or CT scan"]},"dung-khang-sinh-dung-cach":{"en":["en-dung-khang-sinh-dung-cach.webp","Poster: Using antibiotics safely"]},"tiem-chung-dung-lich":{"en":["en-tiem-chung-dung-lich.webp","Poster: Keep vaccinations on schedule"]},"tam-soat-som-ung-thu-vu":{"en":["en-tam-soat-som-ung-thu-vu.webp","Poster: Breast cancer screening"]},"tam-soat-som-ung-thu-dai-truc-trang":{"en":["en-tam-soat-som-ung-thu-dai-truc-trang.webp","Poster: Bowel cancer screening"]},"tam-soat-ung-thu-co-tu-cung-pap-smear":{"en":["en-tam-soat-ung-thu-co-tu-cung-pap-smear.webp","Poster: Cervical screening"]},"hiem-muon-khi-nao-nen-di-kham":{"en":["en-hiem-muon-khi-nao-nen-di-kham.webp","Poster: Trouble getting pregnant: when to seek help"]},"mat-ngu-ngu-du-ngu-ngon":{"en":["en-mat-ngu-ngu-du-ngu-ngon.webp","Poster: Insomnia: habits that can help"]},"tram-cam-lo-au-nhan-biet-va-tim-ho-tro":{"en":["en-tram-cam-lo-au-nhan-biet-va-tim-ho-tro.webp","Poster: Depression and anxiety: finding support"]},"zona-than-kinh-gioi-leo":{"en":["en-zona-than-kinh-gioi-leo.webp","Poster: Shingles: what to look for"]},"thoat-vi-ben":{"en":["en-thoat-vi-ben.webp","Poster: Inguinal hernia: a lump in the groin"]},"so-cuu-gay-xuong-bong-gan":{"en":["en-so-cuu-gay-xuong-bong-gan.webp","Poster: First aid for a suspected fracture or sprain"]},"cham-soc-vet-thuong-nho-va-ngay-cat-chi":{"en":["en-cham-soc-vet-thuong-nho-va-ngay-cat-chi.webp","Poster: Minor wound care and stitch removal"]},"ngo-doc-thuoc-tru-sau":{"en":["en-ngo-doc-thuoc-tru-sau.webp","Poster: Suspected pesticide poisoning"]},"ngo-doc-ruou-thuc-pham":{"en":["en-ngo-doc-ruou-thuc-pham.webp","Poster: Alcohol poisoning and food poisoning"]}};
  var hfmdIllustratedEnKm = {"en":["en-tay-chan-mieng-o-tre.webp","Poster: Hand, foot and mouth disease"],"km":["km-tay-chan-mieng-o-tre.webp","ផ្ទាំងព័ត៌មាន៖ ជំងឺដៃ ជើង និងមាត់"]};
  var skinWideIllustratedEnKm = {"nam-da":{"en":["en-nam-da.webp","Poster: Fungal skin infection"],"km":["km-nam-da.webp","ផ្ទាំងព័ត៌មាន៖ ការឆ្លងផ្សិតលើស្បែក"]},"mun-trung-ca":{"en":["en-mun-trung-ca.webp","Poster: Taking care of acne"],"km":["km-mun-trung-ca.webp","ផ្ទាំងព័ត៌មាន៖ ការថែទាំស្បែកដែលមានមុន"]}};
  var approvedPosterFolderDec17 = "img/gdsk/approved-en-km-20261217/";
  var approvedPosterLabelsDec17 = {"dau-bung-thay-doi-di-tieu":["Abdominal pain and changes in bowel habits","ឈឺពោះ និងទម្លាប់បន្ទោរបង់ប្រែប្រួល"],"dau-thai-con-cao-cuoi-thai-ky":["Baby’s head still high in late pregnancy","ក្បាលទារកនៅខ្ពស់នៅចុងគភ៌"],"nghi-nhiem-vi-rut-duong-ho-hap":["Suspected respiratory viral infection","សង្ស័យឆ្លងវីរុសផ្លូវដង្ហើម"],"te-quanh-mieng-co-quap-tay-chan":["Mouth tingling and hand or foot spasms","ស្ពឹកជុំវិញមាត់ និងកន្ត្រាក់ដៃឬជើង"],"xet-nghiem-ure-tang":["High blood urea","លទ្ធផលអ៊ុយរ៉េក្នុងឈាមខ្ពស់"],"nhan-biet-som-dot-quy":["Recognise a stroke early","សម្គាល់ជំងឺដាច់សរសៃឈាមខួរក្បាលឱ្យបានឆាប់"],"ngung-tim-ep-tim-trong-benh-vien":["Adult cardiac arrest in hospital (for trained healthcare staff)","ការសង្គ្រោះអ្នកជំងឺពេញវ័យដែលបេះដូងឈប់ក្នុងមន្ទីរពេទ្យ (សម្រាប់បុគ្គលិកសុខាភិបាល)"],"tang-huyet-ap":["High blood pressure","ជំងឺលើសសម្ពាធឈាម"],"tay-chan-mieng-o-tre":["Hand, foot and mouth disease in children","ជំងឺដៃ ជើង និងមាត់លើកុមារ"],"nam-da":["Fungal skin infection","ការឆ្លងផ្សិតលើស្បែក"],"ngung-tim-ep-tim":["Cardiac arrest and CPR outside hospital","ការគាំងបេះដូង និងការសង្គ្រោះដោយសង្កត់ទ្រូងនៅក្រៅមន្ទីរពេទ្យ"],"nhoi-mau-co-tim":["Recognizing a suspected heart attack","សម្គាល់សញ្ញាសង្ស័យគាំងបេះដូង"],"dung-thuoc-an-toan":["Using medicines safely","ការប្រើប្រាស់ថ្នាំដោយសុវត្ថិភាព"],"an-toan-nguoi-benh":["Patient safety","សុវត្ថិភាពអ្នកជំងឺ"],"chuan-bi-truoc-mo":["Preparing for surgery","ការត្រៀមខ្លួនមុនវះកាត់"],"hen-phe-quan":["Asthma","ជំងឺហឺត"],"dai-thao-duong":["Diabetes","ជំងឺទឹកនោមផ្អែម"],"viem-phoi":["Pneumonia","ជំងឺរលាកសួត"]};
  var standardizedPosterEnKmDec18 = {"ran-can":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-ran-can.webp","caption":"Poster: Snakebite: what to do"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-ran-can.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ពស់ចឹក៖ វិធីសង្គ្រោះបឋម"}},"ha-duong-huyet-nhan-biet-va-xu-tri":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-ha-duong-huyet-nhan-biet-va-xu-tri.webp","caption":"Poster: Low blood sugar: what to do"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-ha-duong-huyet-nhan-biet-va-xu-tri.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជាតិស្ករក្នុងឈាមទាប៖ សម្គាល់ និងដោះស្រាយ"}},"tang-kali-mau":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-tang-kali-mau.webp","caption":"Poster: High potassium in kidney disease"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-tang-kali-mau.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ប៉ូតាស្យូមខ្ពស់ក្នុងឈាមចំពោះអ្នកជំងឺតម្រងនោម"}},"ha-huyet-ap-khi-chay-than":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-ha-huyet-ap-khi-chay-than.webp","caption":"Poster: Low blood pressure during dialysis"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-ha-huyet-ap-khi-chay-than.webp","caption":"ផ្ទាំងព័ត៌មាន៖ សម្ពាធឈាមធ្លាក់ពេលលាងឈាម"}},"ngua-o-nguoi-chay-than":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-ngua-o-nguoi-chay-than.webp","caption":"Poster: Itching during haemodialysis"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-ngua-o-nguoi-chay-than.webp","caption":"ផ្ទាំងព័ត៌មាន៖ រមាស់ស្បែកចំពោះអ្នកលាងឈាម"}},"lao-phoi":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-lao-phoi.webp","caption":"Poster: Pulmonary tuberculosis"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-lao-phoi.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជំងឺរបេងសួត"}},"dau-hieu-nguy-hiem-khi-mang-thai":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-dau-hieu-nguy-hiem-khi-mang-thai.webp","caption":"Poster: Warning signs during pregnancy"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-dau-hieu-nguy-hiem-khi-mang-thai.webp","caption":"ផ្ទាំងព័ត៌មាន៖ សញ្ញាគ្រោះថ្នាក់អំឡុងពេលមានផ្ទៃពោះ"}},"dinh-duong-cho-nguoi-benh":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-dinh-duong-cho-nguoi-benh.webp","caption":"Poster: Nutrition for patients"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-dinh-duong-cho-nguoi-benh.webp","caption":"ផ្ទាំងព័ត៌មាន៖ អាហារូបត្ថម្ភសម្រាប់អ្នកជំងឺ"}},"nuoi-con-bang-sua-me":{"km":{"img":"img/gdsk/standardized-en-km-20261218/km-nuoi-con-bang-sua-me.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ការបំបៅកូនដោយទឹកដោះម្តាយ"}},"viem-ket-mac":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-viem-ket-mac.webp","caption":"Poster: Conjunctivitis (pink eye)"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-viem-ket-mac.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជំងឺរលាកស្រោមភ្នែក (ភ្នែកក្រហម)"}},"duc-thuy-tinh-the":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-duc-thuy-tinh-the.webp","caption":"Poster: Cataracts"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-duc-thuy-tinh-the.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជំងឺភ្នែកឡើងបាយ"}},"tat-khuc-xa":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-tat-khuc-xa.webp","caption":"Poster: Vision problems in children"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-tat-khuc-xa.webp","caption":"ផ្ទាំងព័ត៌មាន៖ បញ្ហាកំណុំរូបភាពក្នុងភ្នែករបស់កុមារ"}},"viem-gan-b":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-viem-gan-b.webp","caption":"Poster: Hepatitis B"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-viem-gan-b.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជំងឺរលាកថ្លើមប្រភេទ B"}},"copd":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-copd.webp","caption":"Poster: COPD: living well and staying safe"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-copd.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជំងឺស្ទះសួតរ៉ាំរ៉ៃ (COPD)"}},"viem-phe-quan":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-viem-phe-quan.webp","caption":"Poster: Acute bronchitis"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-viem-phe-quan.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជំងឺរលាកទងសួតស្រួចស្រាវ"}},"soi":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-soi.webp","caption":"Poster: Measles"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-soi.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជំងឺកញ្ជ្រឹល"}},"cham-soc-vet-mo-tai-nha":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-cham-soc-vet-mo-tai-nha.webp","caption":"Poster: Caring for your incision at home"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-cham-soc-vet-mo-tai-nha.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ការថែទាំមុខរបួសវះកាត់នៅផ្ទះ"}},"cham-soc-bo-bot":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-cham-soc-bo-bot.webp","caption":"Poster: Caring for a cast or splint"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-cham-soc-bo-bot.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ការថែទាំម្នាងសិលា ឬរណប"}},"tap-van-dong-tai-nha":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-tap-van-dong-tai-nha.webp","caption":"Poster: Rehabilitation exercises at home"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-tap-van-dong-tai-nha.webp","caption":"ផ្ទាំងព័ត៌មាន៖ លំហាត់ស្តារចលនានៅផ្ទះ"}},"chuan-bi-sieu-am-chup-phim":{"km":{"img":"img/gdsk/standardized-en-km-20261218/km-chuan-bi-sieu-am-chup-phim.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ការត្រៀមមុនអ៊ុលត្រាសោន និងថតរូបភាព"}},"dung-khang-sinh-dung-cach":{"km":{"img":"img/gdsk/standardized-en-km-20261218/km-dung-khang-sinh-dung-cach.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ការប្រើថ្នាំអង់ទីប៊ីយោទិចឱ្យត្រឹមត្រូវ"}},"ngo-doc-ruou-thuc-pham":{"km":{"img":"img/gdsk/standardized-en-km-20261218/km-ngo-doc-ruou-thuc-pham.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ការពុលស្រា និងអាហារ"}},"quai-bi":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-quai-bi.webp","caption":"Poster: Mumps"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-quai-bi.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជំងឺស្រឡទែន"}},"thuy-dau":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-thuy-dau.webp","caption":"Poster: Chickenpox"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-thuy-dau.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជំងឺអុតស្វាយ"}},"thoat-vi-dia-dem":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-thoat-vi-dia-dem.webp","caption":"Poster: Lumbar disc herniation"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-thoat-vi-dia-dem.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជំងឺលៀនឌីសឆ្អឹងខ្នងចង្កេះ"}},"liet-mat-ngoai-bien":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-liet-mat-ngoai-bien.webp","caption":"Poster: Facial weakness: act quickly"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-liet-mat-ngoai-bien.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ខ្សោយសាច់ដុំមុខ៖ ត្រូវធ្វើឱ្យបានឆាប់"}},"gout":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-gout.webp","caption":"Poster: Gout"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-gout.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជំងឺហ្គោត"}},"thoai-hoa-khop-goi":{"km":{"img":"img/gdsk/standardized-en-km-20261218/km-thoai-hoa-khop-goi.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជំងឺសឹកសន្លាក់ជង្គង់"}},"soi-tiet-nieu":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-soi-tiet-nieu.webp","caption":"Poster: Urinary stones"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-soi-tiet-nieu.webp","caption":"ផ្ទាំងព័ត៌មាន៖ គ្រួសក្នុងផ្លូវទឹកនោម"}},"cham-soc-rang-mieng":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-cham-soc-rang-mieng.webp","caption":"Poster: Dental care and cavity prevention"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-cham-soc-rang-mieng.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ការថែធ្មេញ និងការពារធ្មេញពុក"}},"sau-nho-rang":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-sau-nho-rang.webp","caption":"Poster: After a tooth extraction"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-sau-nho-rang.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ការថែទាំក្រោយដកធ្មេញ"}},"viem-mui-xoang":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-viem-mui-xoang.webp","caption":"Poster: Sinusitis"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-viem-mui-xoang.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជំងឺរលាកប្រហោងឆ្អឹងជុំវិញច្រមុះ"}},"viem-hong-amidan":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-viem-hong-amidan.webp","caption":"Poster: Sore throat and tonsillitis"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-viem-hong-amidan.webp","caption":"ផ្ទាំងព័ត៌មាន៖ រលាកបំពង់ក និងរលាកអាមីដាល់"}},"viem-da-co-dia":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-viem-da-co-dia.webp","caption":"Poster: Atopic eczema"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-viem-da-co-dia.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជំងឺត្រអកស្បែក"}},"chuan-bi-mang-thai":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-chuan-bi-mang-thai.webp","caption":"Poster: Preparing for pregnancy"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-chuan-bi-mang-thai.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ការត្រៀមមុនមានផ្ទៃពោះ"}},"tiem-chung-dung-lich":{"km":{"img":"img/gdsk/standardized-en-km-20261218/km-tiem-chung-dung-lich.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ចាក់វ៉ាក់សាំងឱ្យគ្រប់ និងទាន់ពេល"}},"sa-sut-tri-tue-o-nguoi-cao-tuoi-nhan-biet-som":{"km":{"img":"img/gdsk/standardized-en-km-20261218/km-sa-sut-tri-tue-o-nguoi-cao-tuoi-nhan-biet-som.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ការស្គាល់ជំងឺវង្វេងនៅមនុស្សចាស់ឱ្យបានឆាប់"}},"loang-xuong-phong-gay-xuong":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-loang-xuong-phong-gay-xuong.webp","caption":"Poster: Osteoporosis: preventing fractures"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-loang-xuong-phong-gay-xuong.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជំងឺពុកឆ្អឹង៖ ការពារការបាក់ឆ្អឹង"}},"benh-tuyen-giap-buou-co-cuong-giap-suy-giap":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-benh-tuyen-giap-buou-co-cuong-giap-suy-giap.webp","caption":"Poster: Thyroid conditions: signs to notice"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-benh-tuyen-giap-buou-co-cuong-giap-suy-giap.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជំងឺក្រពេញទីរ៉ូអ៊ីត៖ សញ្ញាដែលគួរសង្កេត"}},"suy-tim-theo-doi-tai-nha":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-suy-tim-theo-doi-tai-nha.webp","caption":"Poster: Heart failure: monitoring at home"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-suy-tim-theo-doi-tai-nha.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជំងឺខ្សោយបេះដូង៖ តាមដាននៅផ្ទះ"}},"roi-loan-mo-mau":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-roi-loan-mo-mau.webp","caption":"Poster: Cholesterol and triglycerides"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-roi-loan-mo-mau.webp","caption":"ផ្ទាំងព័ត៌មាន៖ កូឡេស្តេរ៉ុល និងទ្រីគ្លីសេរីតក្នុងឈាម"}},"tam-soat-som-ung-thu-vu":{"km":{"img":"img/gdsk/standardized-en-km-20261218/km-tam-soat-som-ung-thu-vu.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ការពិនិត្យរកមហារីកសុដន់ឱ្យបានឆាប់"}},"tam-soat-som-ung-thu-dai-truc-trang":{"km":{"img":"img/gdsk/standardized-en-km-20261218/km-tam-soat-som-ung-thu-dai-truc-trang.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ការពិនិត្យរកមហារីកពោះវៀនធំ និងចុងពោះវៀន"}},"phi-dai-tuyen-tien-liet":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-phi-dai-tuyen-tien-liet.webp","caption":"Poster: Enlarged prostate"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-phi-dai-tuyen-tien-liet.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ក្រពេញប្រូស្តាតរីកធំ"}},"viem-ruot-thua-dau-hieu-can-den-vien-ngay":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-viem-ruot-thua-dau-hieu-can-den-vien-ngay.webp","caption":"Poster: Appendicitis: warning signs"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-viem-ruot-thua-dau-hieu-can-den-vien-ngay.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជំងឺរលាកខ្នែងពោះវៀន៖ សញ្ញាគ្រោះថ្នាក់"}},"thoat-vi-ben":{"km":{"img":"img/gdsk/standardized-en-km-20261218/km-thoat-vi-ben.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជំងឺក្លនលូននៅក្រលៀន"}},"so-cuu-gay-xuong-bong-gan":{"km":{"img":"img/gdsk/standardized-en-km-20261218/km-so-cuu-gay-xuong-bong-gan.webp","caption":"ផ្ទាំងព័ត៌មាន៖ សង្គ្រោះបឋមពេលបាក់ឆ្អឹង ឬគ្រេច"}},"cham-soc-vet-thuong-nho-va-ngay-cat-chi":{"km":{"img":"img/gdsk/standardized-en-km-20261218/km-cham-soc-vet-thuong-nho-va-ngay-cat-chi.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ការថែរបួសតូច និងពេលដកថ្នេរ"}},"tram-cam-lo-au-nhan-biet-va-tim-ho-tro":{"km":{"img":"img/gdsk/standardized-en-km-20261218/km-tram-cam-lo-au-nhan-biet-va-tim-ho-tro.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជំងឺធ្លាក់ទឹកចិត្ត និងការថប់បារម្ភ"}},"mat-ngu-ngu-du-ngu-ngon":{"km":{"img":"img/gdsk/standardized-en-km-20261218/km-mat-ngu-ngu-du-ngu-ngon.webp","caption":"ផ្ទាំងព័ត៌មាន៖ គេងមិនលក់៖ របៀបកែលម្អការគេង"}},"sot-o-tre-em-xu-tri-tai-nha":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-sot-o-tre-em-xu-tri-tai-nha.webp","caption":"Poster: Fever in children: care at home"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-sot-o-tre-em-xu-tri-tai-nha.webp","caption":"ផ្ទាំងព័ត៌មាន៖ កុមារក្តៅខ្លួន៖ ការថែទាំនៅផ្ទះ"}},"tieu-chay-cap-o-tre-bu-nuoc-bang-ors":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-tieu-chay-cap-o-tre-bu-nuoc-bang-ors.webp","caption":"Poster: Diarrhea in children: using ORS"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-tieu-chay-cap-o-tre-bu-nuoc-bang-ors.webp","caption":"ផ្ទាំងព័ត៌មាន៖ កុមាររាគ៖ ការបំពេញជាតិទឹកដោយ ORS"}},"viem-loet-da-day-trao-nguoc-da-day-thuc-quan":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-viem-loet-da-day-trao-nguoc-da-day-thuc-quan.webp","caption":"Poster: Stomach ulcers and acid reflux"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-viem-loet-da-day-trao-nguoc-da-day-thuc-quan.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ដំបៅក្រពះ និងជំងឺច្រាលអាស៊ីត"}},"zona-than-kinh-gioi-leo":{"km":{"img":"img/gdsk/standardized-en-km-20261218/km-zona-than-kinh-gioi-leo.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ជំងឺរើម"}},"thua-can-beo-phi":{"km":{"img":"img/gdsk/standardized-en-km-20261218/km-thua-can-beo-phi.webp","caption":"ផ្ទាំងព័ត៌មាន៖ លើសទម្ងន់ និងធាត់"}},"chuan-bi-do-chuc-nang-ho-hap-feno":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-chuan-bi-do-chuc-nang-ho-hap-feno.webp","caption":"Poster: Lung function and FeNO tests"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-chuan-bi-do-chuc-nang-ho-hap-feno.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ការត្រៀមវាស់មុខងារសួត និង FeNO"}},"chuan-bi-chup-ct-mri":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-chuan-bi-chup-ct-mri.webp","caption":"Poster: Getting ready for CT or MRI"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-chuan-bi-chup-ct-mri.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ការត្រៀមមុនថត CT ឬ MRI"}},"chuan-bi-do-dien-nao-dien-co":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-chuan-bi-do-dien-nao-dien-co.webp","caption":"Poster: Getting ready for EEG or EMG"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-chuan-bi-do-dien-nao-dien-co.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ការត្រៀមមុនវាស់ EEG ឬ EMG"}},"chuan-bi-do-dien-tim-holter":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-chuan-bi-do-dien-tim-holter.webp","caption":"Poster: Getting ready for ECG or Holter"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-chuan-bi-do-dien-tim-holter.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ការត្រៀមមុនវាស់ ECG ឬពាក់ Holter"}},"chuan-bi-noi-soi-da-day-dai-trang":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-chuan-bi-noi-soi-da-day-dai-trang.webp","caption":"Poster: Getting ready for digestive endoscopy"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-chuan-bi-noi-soi-da-day-dai-trang.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ការត្រៀមមុនឆ្លុះក្រពះ ឬពោះវៀនធំ"}},"tam-soat-ung-thu-co-tu-cung-pap-smear":{"km":{"img":"img/gdsk/standardized-en-km-20261218/km-tam-soat-ung-thu-co-tu-cung-pap-smear.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ការពិនិត្យរកមហារីកមាត់ស្បូន"}},"hiem-muon-khi-nao-nen-di-kham":{"km":{"img":"img/gdsk/standardized-en-km-20261218/km-hiem-muon-khi-nao-nen-di-kham.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ពិបាកមានកូន៖ ពេលណាគួរទៅពិនិត្យ"}},"dau-lung-tap-luyen-an-toan":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-dau-lung-tap-luyen-an-toan.webp","caption":"Poster: Back pain: staying active safely"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-dau-lung-tap-luyen-an-toan.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ឈឺខ្នង៖ ធ្វើចលនាដោយសុវត្ថិភាព"}},"viem-quanh-khop-vai":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-viem-quanh-khop-vai.webp","caption":"Poster: Shoulder pain: care and exercise"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-viem-quanh-khop-vai.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ឈឺជុំវិញសន្លាក់ស្មា៖ ថែទាំ និងហាត់ប្រាណ"}},"phuc-hoi-sau-dot-quy-tai-nha":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-phuc-hoi-sau-dot-quy-tai-nha.webp","caption":"Poster: Stroke recovery at home"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-phuc-hoi-sau-dot-quy-tai-nha.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ការស្តារសុខភាពក្រោយដាច់សរសៃឈាមខួរក្បាល"}},"phong-te-nga-nguoi-cao-tuoi-tai-nha":{"en":{"img":"img/gdsk/standardized-en-km-20261218/en-phong-te-nga-nguoi-cao-tuoi-tai-nha.webp","caption":"Poster: Preventing falls at home"},"km":{"img":"img/gdsk/standardized-en-km-20261218/km-phong-te-nga-nguoi-cao-tuoi-tai-nha.webp","caption":"ផ្ទាំងព័ត៌មាន៖ ការពារមនុស្សចាស់ពីការដួលនៅផ្ទះ"}}};
  function choosePoster(source, thumb, topicSlug) {
    var standardizedLocale = state.lang === "en" || state.lang === "km";
    if (standardizedLocale && Object.prototype.hasOwnProperty.call(standardizedPosterEnKmDec18, topicSlug)) {
      var standardizedImage = standardizedPosterEnKmDec18[topicSlug][state.lang];
      if (standardizedImage) return standardizedImage;
    }
    if (topicSlug === "cham-soc-cau-noi-fav") {
      return {
        img: "img/gdsk/fav-reviewed-20261217/" + state.lang + "-cham-soc-cau-noi-fav.webp",
        caption: chooseCopy("Poster: Chăm sóc cầu nối động tĩnh mạch (FAV)", "Poster: Caring for a dialysis fistula (AVF)", "ផ្ទាំងព័ត៌មាន៖ ថែទាំសរសៃឈាមតភ្ជាប់សម្រាប់លាងឈាម")
      };
    }
    if (topicSlug === "so-cuu-bong") {
      return {
        img: "img/gdsk/burns-reviewed-20261217/" + state.lang + "-so-cuu-bong.webp",
        caption: chooseCopy("Poster: Sơ cứu bỏng do nhiệt", "Poster: First aid for thermal burns", "ផ្ទាំងព័ត៌មាន៖ សង្គ្រោះបឋមរបួសរលាកដោយកម្ដៅ")
      };
    }
    if (topicSlug === "phan-ve") {
      return {
        img: "img/gdsk/anaphylaxis-reviewed-20261217/" + state.lang + "-phan-ve.webp",
        caption: chooseCopy("Poster: Nghi phản vệ, gọi 115", "Poster: Suspected anaphylaxis, call 115", "ផ្ទាំងព័ត៌មាន៖ សង្ស័យប្រតិកម្មអាលែហ្ស៊ីធ្ងន់ ហៅ 115")
      };
    }
    if (topicSlug === "ngo-doc-thuoc-tru-sau") {
      return {
        img: "img/gdsk/pesticide-reviewed-20261217/" + state.lang + "-ngo-doc-thuoc-tru-sau.webp",
        caption: chooseCopy("Poster: Nghi ngộ độc thuốc trừ sâu", "Poster: Suspected pesticide poisoning", "ផ្ទាំងព័ត៌មាន៖ សង្ស័យពុលថ្នាំសម្លាប់សត្វល្អិត")
      };
    }
    if (topicSlug === "sot-xuat-huyet") {
      return {
        img: "img/gdsk/dengue-3848-20261217/" + state.lang + "-sot-xuat-huyet.webp",
        caption: chooseCopy("Poster: Sốt xuất huyết Dengue", "Poster: Dengue, watch for warning signs", "ផ្ទាំងព័ត៌មាន៖ ជំងឺគ្រុនឈាម និងសញ្ញាព្រមាន")
      };
    }
    if (state.lang === "en" || state.lang === "km") {
      var approvedKey = topicSlug;
      if (!approvedKey && source.img.split("?")[0] === "img/gdsk/info-cap-cuu-ngung-tim-trong-benh-vien.jpg") {
        approvedKey = "ngung-tim-ep-tim-trong-benh-vien";
      }
      if (Object.prototype.hasOwnProperty.call(approvedPosterLabelsDec17, approvedKey)) {
        var approvedLabel = approvedPosterLabelsDec17[approvedKey];
        return {
          img: approvedPosterFolderDec17 + state.lang + "-" + approvedKey + ".webp",
          caption: state.lang === "en" ? "Poster: " + approvedLabel[0] : "ផ្ទាំងព័ត៌មាន៖ " + approvedLabel[1]
        };
      }
    }
    if ((state.lang === "en" || state.lang === "km") && (topicSlug === "rua-tay-dung-cach" || topicSlug === "cac-buoc-di-kham-benh")) {
      var pilotPosterLabel = topicSlug === "rua-tay-dung-cach" ?
        chooseCopy("Poster: Rửa tay đúng cách", "Poster: How to wash your hands", "ផ្ទាំងព័ត៌មាន៖ លាងដៃឱ្យបានត្រឹមត្រូវ") :
        chooseCopy("Poster: Các bước đi khám bệnh", "Poster: Steps for an outpatient visit", "ផ្ទាំងព័ត៌មាន៖ ជំហាននៃការទៅពិនិត្យជំងឺ");
      return { img: "img/gdsk/pilot-illustrated-en-km-20261217/" + state.lang + "-" + topicSlug + ".webp", caption: pilotPosterLabel };
    }
    if (topicSlug === "nhoi-mau-co-tim" && (state.lang === "en" || state.lang === "km")) {
      return {
        img: "img/gdsk/heart-attack-illustrated-en-km-20261216/" + state.lang + "-nhoi-mau-co-tim.webp",
        caption: state.lang === "en" ? "Poster: Suspected heart attack" : "ផ្ទាំងព័ត៌មាន៖ សង្ស័យគាំងបេះដូង"
      };
    }
    if (topicSlug === "nhan-biet-som-dot-quy" && (state.lang === "en" || state.lang === "km")) {
      return {
        img: "img/gdsk/stroke-illustrated-en-km-20261216/" + state.lang + "-nhan-biet-som-dot-quy.webp",
        caption: state.lang === "en" ? "Poster: Recognise a stroke" : "ផ្ទាំងព័ត៌មាន៖ សម្គាល់ជំងឺដាច់សរសៃឈាមខួរក្បាល"
      };
    }
    if ((state.lang === "en" || state.lang === "km") && Object.prototype.hasOwnProperty.call(skinWideIllustratedEnKm, topicSlug)) {
      var skinWidePoster = skinWideIllustratedEnKm[topicSlug][state.lang];
      return { img: "img/gdsk/skin-wide-en-km-20261216/" + skinWidePoster[0], caption: skinWidePoster[1] };
    }
    if (topicSlug === "tay-chan-mieng-o-tre" && (state.lang === "en" || state.lang === "km")) {
      var hfmdPoster = hfmdIllustratedEnKm[state.lang];
      return { img: "img/gdsk/hfmd-illustrated-en-km-20261216/" + hfmdPoster[0], caption: hfmdPoster[1] };
    }
    if (Object.prototype.hasOwnProperty.call(finalIllustratedEnKm, topicSlug)) {
      var finalPoster = finalIllustratedEnKm[topicSlug][state.lang];
      if (finalPoster) return { img: "img/gdsk/illustrated-en-km-20261216-final/" + finalPoster[0], caption: finalPoster[1] };
    }
    if (state.lang === "en" && Object.prototype.hasOwnProperty.call(chronicIllustratedEn, topicSlug)) {
      var chronicPoster = chronicIllustratedEn[topicSlug];
      return { img: "img/gdsk/illustrated-en-20261215-chronic/" + chronicPoster[0], caption: chronicPoster[1] };
    }
    if ((state.lang === "en" || state.lang === "km") && Object.prototype.hasOwnProperty.call(supplementalIllustratedEnKm, topicSlug)) {
      var illustrated = supplementalIllustratedEnKm[topicSlug][state.lang];
      return { img: "img/gdsk/illustrated-en-km-20261215-eye-dental-skin/" + illustrated[0], caption: illustrated[1] };
    }
    if ((state.lang === "en" || state.lang === "km") && Object.prototype.hasOwnProperty.call(extraSurgeryIllustratedEnKm, topicSlug)) {
      var illustrated = extraSurgeryIllustratedEnKm[topicSlug][state.lang];
      return { img: "img/gdsk/illustrated-en-km-20261215-surgical-additions/" + illustrated[0], caption: illustrated[1] };
    }
    if ((state.lang === "en" || state.lang === "km") && Object.prototype.hasOwnProperty.call(paediatricIllustratedEnKm, topicSlug)) {
      var illustrated = paediatricIllustratedEnKm[topicSlug][state.lang];
      return { img: "img/gdsk/illustrated-en-km-20261215-paediatric-infection/" + illustrated[0], caption: illustrated[1] };
    }
    if ((state.lang === "en" || state.lang === "km") && Object.prototype.hasOwnProperty.call(giIllustratedEnKm, topicSlug)) {
      var illustrated = giIllustratedEnKm[topicSlug][state.lang];
      return { img: "img/gdsk/illustrated-en-km-20261215-digestive/" + illustrated[0], caption: illustrated[1] };
    }
    if ((state.lang === "en" || state.lang === "km") && Object.prototype.hasOwnProperty.call(entEyeIllustratedEnKm, topicSlug)) {
      var illustrated = entEyeIllustratedEnKm[topicSlug][state.lang];
      return { img: "img/gdsk/illustrated-en-km-20261215-ent-eye/" + illustrated[0], caption: illustrated[1] };
    }
    if ((state.lang === "en" || state.lang === "km") && Object.prototype.hasOwnProperty.call(dentalIllustratedEnKm, topicSlug)) {
      var illustrated = dentalIllustratedEnKm[topicSlug][state.lang];
      return { img: "img/gdsk/illustrated-en-km-20261215-dentistry/" + illustrated[0], caption: illustrated[1] };
    }
    if ((state.lang === "en" || state.lang === "km") && Object.prototype.hasOwnProperty.call(surgeryIllustratedEnKm, topicSlug)) {
      var illustrated = surgeryIllustratedEnKm[topicSlug][state.lang];
      return { img: "img/gdsk/illustrated-en-km-20261215-surgery/" + illustrated[0], caption: illustrated[1] };
    }
    if ((state.lang === "en" || state.lang === "km") && Object.prototype.hasOwnProperty.call(rehabIllustratedEnKm, topicSlug)) {
      var illustrated = rehabIllustratedEnKm[topicSlug][state.lang];
      return { img: "img/gdsk/illustrated-en-km-20261215-rehabilitation/" + illustrated[0], caption: illustrated[1] };
    }
    if ((state.lang === "en" || state.lang === "km") && Object.prototype.hasOwnProperty.call(obstetricsIllustratedEnKm, topicSlug)) {
      var illustrated = obstetricsIllustratedEnKm[topicSlug][state.lang];
      return { img: "img/gdsk/illustrated-en-km-20261215-obstetrics/" + illustrated[0], caption: illustrated[1] };
    }
    if ((state.lang === "en" || state.lang === "km") && Object.prototype.hasOwnProperty.call(fourthIllustratedEnKm, topicSlug)) {
      var illustrated = fourthIllustratedEnKm[topicSlug][state.lang];
      return { img: "img/gdsk/illustrated-en-km-20261215-internal-medicine/" + illustrated[0], caption: illustrated[1] };
    }
    if ((state.lang === "en" || state.lang === "km") && Object.prototype.hasOwnProperty.call(thirdIllustratedEnKm, topicSlug)) {
      var illustrated = thirdIllustratedEnKm[topicSlug][state.lang];
      return { img: "img/gdsk/illustrated-en-km-20261215-dermatology/" + illustrated[0], caption: illustrated[1] };
    }
    if ((state.lang === "en" || state.lang === "km") && Object.prototype.hasOwnProperty.call(secondIllustratedEnKm, topicSlug)) {
      var illustrated = secondIllustratedEnKm[topicSlug][state.lang];
      return { img: "img/gdsk/illustrated-en-km-20261215-next5/" + illustrated[0], caption: illustrated[1] };
    }
    if ((state.lang === "en" || state.lang === "km") && Object.prototype.hasOwnProperty.call(firstIllustratedEnKm, topicSlug)) {
      var illustrated = firstIllustratedEnKm[topicSlug][state.lang];
      return { img: "img/gdsk/illustrated-en-km-20261215-first5/" + illustrated[0], caption: illustrated[1] };
    }
    if (state.lang === "vi") {
      var oldSource = source.img.split("?")[0];
      var nextA4 = Object.prototype.hasOwnProperty.call(viPosterA4Set74, topicSlug) ? viPosterA4Set74[topicSlug] : (Object.prototype.hasOwnProperty.call(viPosterA4Set74Extra, oldSource) ? viPosterA4Set74Extra[oldSource] : null);
      if (nextA4) return { img: "img/gdsk/vi-a4-20261215-set74-detail/" + nextA4[0], caption: "Poster: " + nextA4[1] };
    }
    if (state.lang === "vi" && source.img.split("?")[0] === "img/gdsk/info-cap-cuu-ngung-tim-trong-benh-vien.jpg") {
      return { img: "img/gdsk/vi-a4-20261215-dot10/001-ngung-tim-ep-tim.webp", caption: "Poster: Cấp cứu ngừng tim trong bệnh viện (dành cho nhân viên y tế)" };
    }
    if (state.lang === "vi" && Object.prototype.hasOwnProperty.call(viPosterA4Dec15, topicSlug)) {
      var a4 = viPosterA4Dec15[topicSlug];
      return { img: "img/gdsk/vi-a4-20261215-set88-detail/" + a4[0], caption: "Poster: " + a4[1] };
    }
    if (source.img.split("?")[0] === "img/gdsk/poster-theo-doi-tre-sau-tiem-chung.jpg") {
      var vaccinationPoster = "img/gdsk/after-vax-20261214/"+state.lang+(thumb ? "-thumb" : "")+".webp";
      return {img:vaccinationPoster, caption:chooseCopy("Poster Theo dõi trẻ sau tiêm chủng","After-vaccination poster","ផ្ទាំងព័ត៌មានអំពីការតាមដានកុមារក្រោយចាក់វ៉ាក់សាំង")};
    }
    if ((state.lang === "en" || state.lang === "km") && (topicSlug === "phong-te-nga-khi-nam-vien" || source.img.split("?")[0] === "poster-phong-te-nga-dien-thoai-noi-bo.webp")) {
      return {img: "img/gdsk/fall-20261215-detail/" + state.lang + "-phong-te-nga-khi-nam-vien.webp", caption: state.lang === "en" ? "Poster: Preventing falls in hospital" : "ផ្ទាំងព័ត៌មាន៖ ការពារការដួលពេលសម្រាកនៅមន្ទីរពេទ្យ"};
    }
    var localized = source.localized && source.localized[state.lang];
    if (localized) return {img:thumb ? localized.thumb : localized.img,caption:localized.caption};
    var copies = window.PULSE_POSTERS_KM || {};
    var key = source.img.split("?")[0];
    var km = state.lang === "km" && Object.prototype.hasOwnProperty.call(copies, key) ? copies[key] : null;
    return { img: km ? (thumb ? km.thumb : km.img) : (thumb ? (source.thumb || source.img.replace("img/gdsk/", "img/gdsk/thumb/")) : source.img), caption: km ? km.caption : tr(source.caption) };
  }
  function posterEducationLabel() {
    return el("span", { class: "nt-poster-label", lang: state.lang, text: chooseCopy("Giáo dục sức khỏe", "Health education", "ការអប់រំសុខភាព") });
  }
  var ntPosterSmallLabel = {"img/gdsk/anaphylaxis-reviewed-20261217/en-phan-ve.webp":[80.081,4.447,16.048,1.368,"#122e4b"],"img/gdsk/anaphylaxis-reviewed-20261217/km-phan-ve.webp":[85.968,4.276,10.161,1.824,"#112e4b"],"img/gdsk/anaphylaxis-reviewed-20261217/vi-phan-ve.webp":[79.919,4.162,16.21,1.881,"#112e4b"],"img/gdsk/approved-en-km-20261217/en-an-toan-nguoi-benh.webp":[75.403,3.079,21.29,1.71,"#122f4b"],"img/gdsk/approved-en-km-20261217/en-chuan-bi-truoc-mo.webp":[75.403,3.079,21.29,1.71,"#122f4b"],"img/gdsk/approved-en-km-20261217/en-dai-thao-duong.webp":[75.403,3.079,21.29,1.71,"#122f4b"],"img/gdsk/approved-en-km-20261217/en-dau-bung-thay-doi-di-tieu.webp":[75.403,2.965,21.29,1.71,"#122e4b"],"img/gdsk/approved-en-km-20261217/en-dau-thai-con-cao-cuoi-thai-ky.webp":[75.403,2.965,21.29,1.71,"#122e4b"],"img/gdsk/approved-en-km-20261217/en-dung-thuoc-an-toan.webp":[75.403,3.079,21.29,1.71,"#122f4b"],"img/gdsk/approved-en-km-20261217/en-hen-phe-quan.webp":[75.403,3.079,21.29,1.71,"#122f4b"],"img/gdsk/approved-en-km-20261217/en-nam-da.webp":[75.403,3.079,21.29,1.71,"#122f4b"],"img/gdsk/approved-en-km-20261217/en-nghi-nhiem-vi-rut-duong-ho-hap.webp":[75.403,2.965,21.29,1.71,"#122e4b"],"img/gdsk/approved-en-km-20261217/en-ngung-tim-ep-tim.webp":[75.403,3.079,21.29,1.71,"#122f4b"],"img/gdsk/approved-en-km-20261217/en-nhan-biet-som-dot-quy.webp":[74.919,3.991,21.29,1.71,"#122f4b"],"img/gdsk/approved-en-km-20261217/en-nhoi-mau-co-tim.webp":[75.403,3.079,21.29,1.71,"#122f4b"],"img/gdsk/approved-en-km-20261217/en-tang-huyet-ap.webp":[75.403,3.079,21.29,1.71,"#122f4b"],"img/gdsk/approved-en-km-20261217/en-tay-chan-mieng-o-tre.webp":[75.403,3.079,21.29,1.71,"#122f4b"],"img/gdsk/approved-en-km-20261217/en-te-quanh-mieng-co-quap-tay-chan.webp":[75.403,2.965,21.29,1.71,"#122e4b"],"img/gdsk/approved-en-km-20261217/en-viem-phoi.webp":[75.403,3.079,21.29,1.71,"#122f4b"],"img/gdsk/approved-en-km-20261217/en-xet-nghiem-ure-tang.webp":[75.403,2.965,21.29,1.71,"#122e4b"],"img/gdsk/approved-en-km-20261217/km-an-toan-nguoi-benh.webp":[83.065,3.079,13.629,2.338,"#112e4b"],"img/gdsk/approved-en-km-20261217/km-chuan-bi-truoc-mo.webp":[83.065,3.079,13.629,2.338,"#112e4b"],"img/gdsk/approved-en-km-20261217/km-dai-thao-duong.webp":[83.065,3.079,13.629,2.338,"#112e4b"],"img/gdsk/approved-en-km-20261217/km-dau-bung-thay-doi-di-tieu.webp":[83.065,2.965,13.629,2.338,"#112e4b"],"img/gdsk/approved-en-km-20261217/km-dau-thai-con-cao-cuoi-thai-ky.webp":[83.065,2.965,13.629,2.338,"#112e4b"],"img/gdsk/approved-en-km-20261217/km-dung-thuoc-an-toan.webp":[83.065,3.079,13.629,2.338,"#112e4b"],"img/gdsk/approved-en-km-20261217/km-hen-phe-quan.webp":[83.065,3.079,13.629,2.338,"#112e4b"],"img/gdsk/approved-en-km-20261217/km-nam-da.webp":[83.065,3.079,13.629,2.338,"#112e4b"],"img/gdsk/approved-en-km-20261217/km-nghi-nhiem-vi-rut-duong-ho-hap.webp":[83.065,2.965,13.629,2.338,"#112e4b"],"img/gdsk/approved-en-km-20261217/km-ngung-tim-ep-tim.webp":[83.065,3.079,13.629,2.338,"#112e4b"],"img/gdsk/approved-en-km-20261217/km-nhan-biet-som-dot-quy.webp":[82.581,3.991,13.629,2.338,"#112e4b"],"img/gdsk/approved-en-km-20261217/km-nhoi-mau-co-tim.webp":[83.065,3.079,13.629,2.338,"#112e4b"],"img/gdsk/approved-en-km-20261217/km-tang-huyet-ap.webp":[83.065,3.079,13.629,2.338,"#112e4b"],"img/gdsk/approved-en-km-20261217/km-tay-chan-mieng-o-tre.webp":[83.065,3.079,13.629,2.338,"#112e4b"],"img/gdsk/approved-en-km-20261217/km-te-quanh-mieng-co-quap-tay-chan.webp":[83.065,2.965,13.629,2.338,"#112e4b"],"img/gdsk/approved-en-km-20261217/km-viem-phoi.webp":[83.065,3.079,13.629,2.338,"#112e4b"],"img/gdsk/approved-en-km-20261217/km-xet-nghiem-ure-tang.webp":[83.065,2.965,13.629,2.338,"#112e4b"],"img/gdsk/burns-reviewed-20261217/en-so-cuu-bong.webp":[80.081,4.048,16.048,1.368,"#122f4b"],"img/gdsk/burns-reviewed-20261217/km-so-cuu-bong.webp":[85.968,3.82,10.161,1.824,"#112e4b"],"img/gdsk/burns-reviewed-20261217/vi-so-cuu-bong.webp":[80.0,3.763,16.129,1.881,"#112e4b"],"img/gdsk/dengue-3848-20261217/en-sot-xuat-huyet.webp":[75.484,3.079,21.21,1.653,"#102e4a"],"img/gdsk/dengue-3848-20261217/km-sot-xuat-huyet.webp":[83.145,3.022,13.548,2.338,"#0e2e4a"],"img/gdsk/dengue-3848-20261217/vi-sot-xuat-huyet.webp":[74.355,2.794,22.419,2.166,"#0e2e4a"],"img/gdsk/fall-20261215-detail/en-phong-te-nga-khi-nam-vien.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/fall-20261215-detail/km-phong-te-nga-khi-nam-vien.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/fav-reviewed-20261217/en-cham-soc-cau-noi-fav.webp":[80.081,4.048,16.048,1.368,"#122f4b"],"img/gdsk/fav-reviewed-20261217/km-cham-soc-cau-noi-fav.webp":[85.968,3.82,10.161,1.824,"#112e4b"],"img/gdsk/fav-reviewed-20261217/vi-cham-soc-cau-noi-fav.webp":[80.0,3.763,16.129,1.881,"#112e4b"],"img/gdsk/illustrated-en-20261215-chronic/en-sa-sut-tri-tue-o-nguoi-cao-tuoi-nhan-biet-som.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-20261215-chronic/en-thoai-hoa-khop-goi.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-20261215-chronic/en-thua-can-beo-phi.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-dentistry/en-ap-xe-rang.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-dentistry/en-loan-nang-khop-thai-duong-ham.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-dentistry/en-tre-moc-rang.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-dentistry/en-viem-loi-va-nha-chu.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-dentistry/en-viem-tuy-rang.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-dentistry/km-ap-xe-rang.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-dentistry/km-loan-nang-khop-thai-duong-ham.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-dentistry/km-tre-moc-rang.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-dentistry/km-viem-loi-va-nha-chu.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-dentistry/km-viem-tuy-rang.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-dermatology/en-benh-ghe.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-dermatology/en-may-day.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-dermatology/en-san-ngua.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-dermatology/en-vay-nen.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-dermatology/en-viem-da-tiep-xuc-di-ung.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-dermatology/km-benh-ghe.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-dermatology/km-may-day.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-dermatology/km-san-ngua.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-dermatology/km-vay-nen.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-dermatology/km-viem-da-tiep-xuc-di-ung.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-digestive/en-benh-tri.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-digestive/en-ro-hau-mon.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-digestive/en-viem-loet-dai-trang.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-digestive/en-viem-tuy-cap.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-digestive/en-xuat-huyet-tieu-hoa-tren.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-digestive/km-benh-tri.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-digestive/km-ro-hau-mon.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-digestive/km-viem-loet-dai-trang.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-digestive/km-viem-tuy-cap.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-digestive/km-xuat-huyet-tieu-hoa-tren.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-ent-eye/en-glocom.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-ent-eye/en-viem-loet-giac-mac.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-ent-eye/en-viem-tai-giua-cap.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-ent-eye/en-viem-tai-ngoai.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-ent-eye/en-viem-thanh-quan-cap.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-ent-eye/km-glocom.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-ent-eye/km-viem-loet-giac-mac.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-ent-eye/km-viem-tai-giua-cap.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-ent-eye/km-viem-tai-ngoai.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-ent-eye/km-viem-thanh-quan-cap.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-eye-dental-skin/en-chan-rang-con-sot.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-eye-dental-skin/en-duc-bao-sau-the-thuy-tinh.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-eye-dental-skin/en-mong-thit.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-eye-dental-skin/en-nang-nguon-goc-rang.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-eye-dental-skin/en-viem-da-mu.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-eye-dental-skin/km-chan-rang-con-sot.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-eye-dental-skin/km-duc-bao-sau-the-thuy-tinh.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-eye-dental-skin/km-mong-thit.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-eye-dental-skin/km-nang-nguon-goc-rang.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-eye-dental-skin/km-viem-da-mu.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-first5/en-chuan-bi-lay-mau-xet-nghiem.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-first5/en-nhiem-trung-so-sinh.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-first5/en-phong-loet-ti-de.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-first5/en-theo-doi-tre-sau-tiem-chung.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-first5/en-vang-da-so-sinh.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-first5/km-chuan-bi-lay-mau-xet-nghiem.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-first5/km-nhiem-trung-so-sinh.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-first5/km-phong-loet-ti-de.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-first5/km-theo-doi-tre-sau-tiem-chung.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-first5/km-vang-da-so-sinh.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-internal-medicine/en-benh-tim-thieu-mau-cuc-bo.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-internal-medicine/en-chong-mat.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-internal-medicine/en-nhiem-trung-tiet-nieu.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-internal-medicine/en-thieu-mau-man.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-internal-medicine/en-viem-da-day-ruot-cap-nguoi-lon.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-internal-medicine/km-benh-tim-thieu-mau-cuc-bo.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-internal-medicine/km-chong-mat.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-internal-medicine/km-nhiem-trung-tiet-nieu.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-internal-medicine/km-thieu-mau-man.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-internal-medicine/km-viem-da-day-ruot-cap-nguoi-lon.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-next5/en-chap-leo-mat.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-next5/en-cum.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-next5/en-kho-mat.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-next5/en-loet-mieng.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-next5/en-viem-mui-di-ung.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-next5/km-chap-leo-mat.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-next5/km-cum.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-next5/km-kho-mat.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-next5/km-loet-mieng.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-next5/km-viem-mui-di-ung.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-obstetrics/en-cham-soc-sau-sinh-thuong.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-obstetrics/en-non-nghen-khi-mang-thai.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-obstetrics/en-ra-mau-som-va-say-thai.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-obstetrics/en-thai-ngoai-tu-cung.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-obstetrics/en-u-nang-buong-trung.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-obstetrics/km-cham-soc-sau-sinh-thuong.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-obstetrics/km-non-nghen-khi-mang-thai.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-obstetrics/km-ra-mau-som-va-say-thai.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-obstetrics/km-thai-ngoai-tu-cung.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-obstetrics/km-u-nang-buong-trung.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-paediatric-infection/en-lao-mang-phoi.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-paediatric-infection/en-nao-mo-cau.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-paediatric-infection/en-nhiem-trung-ho-hap-o-tre.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-paediatric-infection/en-nhiem-trung-huyet.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-paediatric-infection/en-sot-co-giat-o-tre.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-paediatric-infection/km-lao-mang-phoi.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-paediatric-infection/km-nao-mo-cau.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-paediatric-infection/km-nhiem-trung-ho-hap-o-tre.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-paediatric-infection/km-nhiem-trung-huyet.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-paediatric-infection/km-sot-co-giat-o-tre.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-rehabilitation/en-phuc-hoi-sau-gay-co-xuong-dui.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-rehabilitation/en-phuc-hoi-sau-gay-dau-duoi-xuong-quay.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-rehabilitation/en-phuc-hoi-sau-gay-xuong-canh-tay.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-rehabilitation/en-phuc-hoi-sau-tai-tao-day-chang-cheo-truoc.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-rehabilitation/en-thoai-hoa-cot-song-co.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-rehabilitation/km-phuc-hoi-sau-gay-co-xuong-dui.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-rehabilitation/km-phuc-hoi-sau-gay-dau-duoi-xuong-quay.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-rehabilitation/km-phuc-hoi-sau-gay-xuong-canh-tay.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-rehabilitation/km-phuc-hoi-sau-tai-tao-day-chang-cheo-truoc.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-rehabilitation/km-thoai-hoa-cot-song-co.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-surgery/en-chan-thuong-dau.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-surgery/en-gay-xuong-don.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-surgery/en-gay-xuong-suon.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-surgery/en-hoi-chung-ong-co-tay.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-surgery/en-soi-va-viem-tui-mat.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-surgery/km-chan-thuong-dau.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-surgery/km-gay-xuong-don.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-surgery/km-gay-xuong-suon.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-surgery/km-hoi-chung-ong-co-tay.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-surgery/km-soi-va-viem-tui-mat.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-surgical-additions/en-ap-xe-da-va-nhot.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-surgical-additions/en-ap-xe-hau-mon.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-surgical-additions/en-gay-dau-tren-xuong-chay.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-surgical-additions/en-hep-bao-quy-dau.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261215-surgical-additions/km-ap-xe-da-va-nhot.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-surgical-additions/km-ap-xe-hau-mon.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-surgical-additions/km-gay-dau-tren-xuong-chay.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261215-surgical-additions/km-hep-bao-quy-dau.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261216-final/en-cham-soc-vet-thuong-nho-va-ngay-cat-chi.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261216-final/en-chuan-bi-sieu-am-chup-phim.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261216-final/en-dung-khang-sinh-dung-cach.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261216-final/en-ha-canxi-mau.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261216-final/en-hiem-muon-khi-nao-nen-di-kham.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261216-final/en-mat-ngu-ngu-du-ngu-ngon.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261216-final/en-ngo-doc-ruou-thuc-pham.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261216-final/en-nuoi-con-bang-sua-me.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261216-final/en-phu-phoi-va-qua-tai-dich.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261216-final/en-so-cuu-gay-xuong-bong-gan.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261216-final/en-suy-than-man-va-chay-than.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261216-final/en-tam-soat-som-ung-thu-dai-truc-trang.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261216-final/en-tam-soat-som-ung-thu-vu.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261216-final/en-tam-soat-ung-thu-co-tu-cung-pap-smear.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261216-final/en-tao-bon-khi-chay-than.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261216-final/en-thoat-vi-ben.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261216-final/en-tiem-chung-dung-lich.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261216-final/en-tram-cam-lo-au-nhan-biet-va-tim-ho-tro.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261216-final/en-zona-than-kinh-gioi-leo.webp":[76.21,3.022,20.645,1.653,"#123050"],"img/gdsk/illustrated-en-km-20261216-final/km-ha-canxi-mau.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261216-final/km-phu-phoi-va-qua-tai-dich.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261216-final/km-suy-than-man-va-chay-than.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/illustrated-en-km-20261216-final/km-tao-bon-khi-chay-than.webp":[83.79,2.851,13.065,2.281,"#102f50"],"img/gdsk/insulin-pen-en-km-20261216/en-tiem-insulin-bang-but.webp":[74.355,3.022,22.339,1.767,"#123050"],"img/gdsk/insulin-pen-en-km-20261216/km-tiem-insulin-bang-but.webp":[82.581,2.851,14.113,2.395,"#102f50"],"img/gdsk/pesticide-reviewed-20261217/en-ngo-doc-thuoc-tru-sau.webp":[80.081,4.447,16.048,1.368,"#122e4b"],"img/gdsk/pesticide-reviewed-20261217/km-ngo-doc-thuoc-tru-sau.webp":[85.968,4.276,10.161,1.824,"#112e4b"],"img/gdsk/pesticide-reviewed-20261217/vi-ngo-doc-thuoc-tru-sau.webp":[79.919,4.162,16.21,1.881,"#112e4b"],"img/gdsk/pilot-illustrated-en-km-20261217/en-cac-buoc-di-kham-benh.webp":[74.919,3.991,21.29,1.71,"#122e4b"],"img/gdsk/pilot-illustrated-en-km-20261217/en-rua-tay-dung-cach.webp":[74.919,3.991,21.29,1.71,"#122f4b"],"img/gdsk/pilot-illustrated-en-km-20261217/km-cac-buoc-di-kham-benh.webp":[82.581,3.991,13.629,2.338,"#112e4b"],"img/gdsk/pilot-illustrated-en-km-20261217/km-rua-tay-dung-cach.webp":[82.581,3.991,13.629,2.338,"#112e4b"],"img/gdsk/skin-wide-en-km-20261216/km-mun-trung-ca.webp":[73.468,2.851,12.984,2.223,"#102f50"],"img/gdsk/standardized-en-km-20261218/en-benh-tuyen-giap-buou-co-cuong-giap-suy-giap.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-cham-soc-bo-bot.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-cham-soc-rang-mieng.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-cham-soc-vet-mo-tai-nha.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-chuan-bi-chup-ct-mri.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-chuan-bi-do-chuc-nang-ho-hap-feno.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-chuan-bi-do-dien-nao-dien-co.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-chuan-bi-do-dien-tim-holter.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-chuan-bi-mang-thai.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-chuan-bi-noi-soi-da-day-dai-trang.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-copd.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-dau-hieu-nguy-hiem-khi-mang-thai.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-dau-lung-tap-luyen-an-toan.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-dinh-duong-cho-nguoi-benh.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-duc-thuy-tinh-the.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-gout.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-ha-duong-huyet-nhan-biet-va-xu-tri.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-ha-huyet-ap-khi-chay-than.webp":[80.081,4.447,16.048,1.368,"#122e4b"],"img/gdsk/standardized-en-km-20261218/en-lao-phoi.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-liet-mat-ngoai-bien.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-loang-xuong-phong-gay-xuong.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-ngua-o-nguoi-chay-than.webp":[80.081,4.447,16.048,1.368,"#122e4b"],"img/gdsk/standardized-en-km-20261218/en-phi-dai-tuyen-tien-liet.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-phong-te-nga-nguoi-cao-tuoi-tai-nha.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-phuc-hoi-sau-dot-quy-tai-nha.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-quai-bi.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-ran-can.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-roi-loan-mo-mau.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-sau-nho-rang.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-soi-tiet-nieu.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-soi.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-sot-o-tre-em-xu-tri-tai-nha.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-suy-tim-theo-doi-tai-nha.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-tang-kali-mau.webp":[80.081,4.447,16.048,1.368,"#122e4b"],"img/gdsk/standardized-en-km-20261218/en-tap-van-dong-tai-nha.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-tat-khuc-xa.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-thoat-vi-dia-dem.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-thuy-dau.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-tieu-chay-cap-o-tre-bu-nuoc-bang-ors.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-viem-da-co-dia.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-viem-gan-b.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-viem-hong-amidan.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-viem-ket-mac.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-viem-loet-da-day-trao-nguoc-da-day-thuc-quan.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-viem-mui-xoang.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-viem-phe-quan.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-viem-quanh-khop-vai.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/en-viem-ruot-thua-dau-hieu-can-den-vien-ngay.webp":[76.371,4.048,19.839,1.653,"#123050"],"img/gdsk/standardized-en-km-20261218/km-benh-tuyen-giap-buou-co-cuong-giap-suy-giap.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-cham-soc-bo-bot.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-cham-soc-rang-mieng.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-cham-soc-vet-mo-tai-nha.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-cham-soc-vet-thuong-nho-va-ngay-cat-chi.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-chuan-bi-chup-ct-mri.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-chuan-bi-do-chuc-nang-ho-hap-feno.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-chuan-bi-do-dien-nao-dien-co.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-chuan-bi-do-dien-tim-holter.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-chuan-bi-mang-thai.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-chuan-bi-noi-soi-da-day-dai-trang.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-chuan-bi-sieu-am-chup-phim.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-copd.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-dau-hieu-nguy-hiem-khi-mang-thai.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-dau-lung-tap-luyen-an-toan.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-dinh-duong-cho-nguoi-benh.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-duc-thuy-tinh-the.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-dung-khang-sinh-dung-cach.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-gout.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-ha-duong-huyet-nhan-biet-va-xu-tri.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-ha-huyet-ap-khi-chay-than.webp":[85.968,4.276,10.161,1.824,"#112e4b"],"img/gdsk/standardized-en-km-20261218/km-hiem-muon-khi-nao-nen-di-kham.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-lao-phoi.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-liet-mat-ngoai-bien.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-loang-xuong-phong-gay-xuong.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-mat-ngu-ngu-du-ngu-ngon.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-ngo-doc-ruou-thuc-pham.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-ngua-o-nguoi-chay-than.webp":[85.968,4.276,10.161,1.824,"#112e4b"],"img/gdsk/standardized-en-km-20261218/km-nuoi-con-bang-sua-me.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-phi-dai-tuyen-tien-liet.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-phong-te-nga-nguoi-cao-tuoi-tai-nha.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-phuc-hoi-sau-dot-quy-tai-nha.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-quai-bi.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-ran-can.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-roi-loan-mo-mau.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-sa-sut-tri-tue-o-nguoi-cao-tuoi-nhan-biet-som.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-sau-nho-rang.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-so-cuu-gay-xuong-bong-gan.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-soi-tiet-nieu.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-soi.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-sot-o-tre-em-xu-tri-tai-nha.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-suy-tim-theo-doi-tai-nha.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-tam-soat-som-ung-thu-dai-truc-trang.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-tam-soat-som-ung-thu-vu.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-tam-soat-ung-thu-co-tu-cung-pap-smear.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-tang-kali-mau.webp":[85.968,4.276,10.161,1.824,"#112e4b"],"img/gdsk/standardized-en-km-20261218/km-tap-van-dong-tai-nha.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-tat-khuc-xa.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-thoai-hoa-khop-goi.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-thoat-vi-ben.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-thoat-vi-dia-dem.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-thua-can-beo-phi.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-thuy-dau.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-tiem-chung-dung-lich.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-tieu-chay-cap-o-tre-bu-nuoc-bang-ors.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-tram-cam-lo-au-nhan-biet-va-tim-ho-tro.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-viem-da-co-dia.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-viem-gan-b.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-viem-hong-amidan.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-viem-ket-mac.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-viem-loet-da-day-trao-nguoc-da-day-thuc-quan.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-viem-mui-xoang.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-viem-phe-quan.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-viem-quanh-khop-vai.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-viem-ruot-thua-dau-hieu-can-den-vien-ngay.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/standardized-en-km-20261218/km-zona-than-kinh-gioi-leo.webp":[83.065,3.82,13.145,2.281,"#102f50"],"img/gdsk/vi-a4-20261215-dot10/001-ngung-tim-ep-tim.webp":[70.726,3.934,18.871,1.995,"#0f2e4f"],"img/gdsk/vi-a4-20261215-set74-detail/001-rua-tay-dung-cach.webp":[74.516,3.535,21.774,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/002-dung-thuoc-an-toan.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/003-tang-huyet-ap.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/004-dai-thao-duong.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/005-tiem-insulin-bang-but.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/006-hen-phe-quan.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/007-nhan-biet-som-dot-quy.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/008-dinh-duong-cho-nguoi-benh.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/010-lao-phoi.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/011-nuoi-con-bang-sua-me.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/012-viem-ket-mac.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/013-duc-thuy-tinh-the.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/014-mong-thit.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/015-tat-khuc-xa.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/016-viem-gan-b.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/017-copd.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/018-viem-phe-quan.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/019-soi.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/020-cac-buoc-di-kham-benh.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/022-cham-soc-vet-mo-tai-nha.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/023-cham-soc-bo-bot.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/024-tap-van-dong-tai-nha.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/025-dau-hieu-nguy-hiem-khi-mang-thai.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/026-chuan-bi-sieu-am-chup-phim.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/027-dung-khang-sinh-dung-cach.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/029-nhoi-mau-co-tim.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/031-ran-can.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/034-ha-huyet-ap-khi-chay-than.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/035-tang-kali-mau.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/036-ngua-o-nguoi-chay-than.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/037-quai-bi.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/038-thuy-dau.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/039-thoat-vi-dia-dem.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/040-liet-mat-ngoai-bien.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/041-gout.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/042-thoai-hoa-khop-goi.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/043-soi-tiet-nieu.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/044-cham-soc-rang-mieng.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/045-sau-nho-rang.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/046-viem-mui-xoang.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/047-viem-hong-amidan.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/048-viem-da-co-dia.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/049-chuan-bi-mang-thai.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/050-tiem-chung-dung-lich.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/051-an-toan-nguoi-benh.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/052-sa-sut-tri-tue-o-nguoi-cao-tuoi-nhan-biet-som.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/053-loang-xuong-phong-gay-xuong.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/054-benh-tuyen-giap-buou-co-cuong-giap-suy-giap.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/055-ha-duong-huyet-nhan-biet-va-xu-tri.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/056-suy-tim-theo-doi-tai-nha.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/057-tam-soat-som-ung-thu-vu.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/058-viem-ruot-thua-dau-hieu-can-den-vien-ngay.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/059-so-cuu-gay-xuong-bong-gan.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/060-cham-soc-vet-thuong-nho-va-ngay-cat-chi.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/061-viem-phoi.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/062-tram-cam-lo-au-nhan-biet-va-tim-ho-tro.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/063-mat-ngu-ngu-du-ngu-ngon.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/064-sot-o-tre-em-xu-tri-tai-nha.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/065-tieu-chay-cap-o-tre-bu-nuoc-bang-ors.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/066-viem-loet-da-day-trao-nguoc-da-day-thuc-quan.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/067-mun-trung-ca.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/068-zona-than-kinh-gioi-leo.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/069-thua-can-beo-phi.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/070-chuan-bi-do-chuc-nang-ho-hap-feno.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/071-hiem-muon-khi-nao-nen-di-kham.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/072-viem-quanh-khop-vai.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/073-phuc-hoi-sau-dot-quy-tai-nha.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/074-phong-te-nga-nguoi-cao-tuoi-tai-nha.webp":[74.516,3.763,21.694,2.395,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/002-nam-da.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/003-tay-chan-mieng-o-tre.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/004-chuan-bi-truoc-mo.webp":[75.968,2.623,20.968,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/005-ngo-doc-ruou-thuc-pham.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/006-roi-loan-mo-mau.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/007-tam-soat-som-ung-thu-dai-truc-trang.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/008-phi-dai-tuyen-tien-liet.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/009-thoat-vi-ben.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/010-chuan-bi-chup-ct-mri.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/011-chuan-bi-do-dien-nao-dien-co.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/012-chuan-bi-do-dien-tim-holter.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/013-chuan-bi-noi-soi-da-day-dai-trang.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/014-tam-soat-ung-thu-co-tu-cung-pap-smear.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/015-dau-lung-tap-luyen-an-toan.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/016-ha-canxi-mau.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/017-phu-phoi-va-qua-tai-dich.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/018-suy-than-man-va-chay-than.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/019-tao-bon-khi-chay-than.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/020-nhiem-trung-huyet.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/021-te-quanh-mieng-co-quap-tay-chan.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/022-xet-nghiem-ure-tang.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/023-benh-ghe.webp":[75.968,2.623,20.968,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/024-viem-da-mu.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/025-may-day.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/026-san-ngua.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/027-viem-da-tiep-xuc-di-ung.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/028-vay-nen.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/029-dau-bung-thay-doi-di-tieu.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/030-chan-rang-con-sot.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/031-chap-leo-mat.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/032-glocom.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/033-kho-mat.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/034-loet-mieng.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/035-nang-nguon-goc-rang.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/036-loan-nang-khop-thai-duong-ham.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/037-tre-moc-rang.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/038-viem-loet-giac-mac.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/039-viem-loi-va-nha-chu.webp":[75.968,2.623,20.968,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/040-viem-mui-di-ung.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/041-viem-tai-giua-cap.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/042-viem-tai-ngoai.webp":[75.968,2.623,20.968,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/043-viem-thanh-quan-cap.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/044-viem-tuy-rang.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/045-ap-xe-rang.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/046-duc-bao-sau-the-thuy-tinh.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/047-chan-thuong-dau.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/048-gay-xuong-suon.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/049-gay-xuong-don.webp":[75.968,2.623,20.968,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/050-gay-dau-tren-xuong-chay.webp":[75.968,2.623,20.968,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/051-hoi-chung-ong-co-tay.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/052-ap-xe-da-va-nhot.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/053-benh-tri.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/054-hep-bao-quy-dau.webp":[75.968,2.623,20.968,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/055-ro-hau-mon.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/056-soi-va-viem-tui-mat.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/057-ap-xe-hau-mon.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/058-nhiem-trung-ho-hap-o-tre.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/059-nhiem-trung-so-sinh.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/060-sot-co-giat-o-tre.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/061-vang-da-so-sinh.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/062-viem-da-day-ruot-cap-nguoi-lon.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/063-viem-loet-dai-trang.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/064-viem-tuy-cap.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/065-xuat-huyet-tieu-hoa-tren.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/066-benh-tim-thieu-mau-cuc-bo.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/067-chong-mat.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/068-nhiem-trung-tiet-nieu.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/069-thieu-mau-man.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/070-cham-soc-sau-sinh-thuong.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/071-non-nghen-khi-mang-thai.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/072-ra-mau-som-va-say-thai.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/073-thai-ngoai-tu-cung.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/074-u-nang-buong-trung.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/075-dau-thai-con-cao-cuoi-thai-ky.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/076-nao-mo-cau.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/077-cum.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/078-lao-mang-phoi.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/079-nghi-nhiem-vi-rut-duong-ho-hap.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/080-chuan-bi-lay-mau-xet-nghiem.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/081-phuc-hoi-sau-gay-co-xuong-dui.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/082-phuc-hoi-sau-gay-xuong-canh-tay.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/083-phuc-hoi-sau-gay-dau-duoi-xuong-quay.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/084-phuc-hoi-sau-tai-tao-day-chang-cheo-truoc.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/085-thoai-hoa-cot-song-co.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/086-phong-loet-ti-de.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/087-phong-te-nga-khi-nam-vien.webp":[75.968,2.623,20.968,2.338,"#102f50"],"img/gdsk/vi-a4-20261215-set88-detail/088-theo-doi-tre-sau-tiem-chung.webp":[75.968,2.623,20.887,2.338,"#102f50"],"img/gdsk/skin-wide-en-km-20261216/en-mun-trung-ca.webp":[62.258,2.965,20.081,1.71,"#102f50"],"img/gdsk/vi-a4-20261215-set74-detail/030-ngung-tim-ep-tim.webp":[74.597,3.706,21.694,2.338,"#102f50"]};
  function posterImagePart(p, attrs) {
    var img = el("img", Object.assign({src:p.img,alt:p.caption,loading:"lazy",decoding:"async"},attrs));
    var mask = ntPosterSmallLabel[p.img.split("?")[0]];
    if (!mask) return img;
    return el("span",{class:"nt-poster-picture"},[
      img,
      el("span",{class:"nt-poster-cover","aria-hidden":"true",style:
        "left:"+mask[0]+"%;top:"+mask[1]+"%;width:"+mask[2]+"%;height:"+mask[3]+"%;background:"+mask[4]})
    ]);
  }
  function articlePosterBackButton() {
    return el("button", {type:"button",class:"art-nav-control art-nav-secondary nt-poster-return",
      "data-poster-return":"", "aria-controls":"article-reading-start",
      text:chooseCopy("Đọc bài đầy đủ","Read the full article","អានអត្ថបទពេញលេញ")});
  }
  function connectArticleAndPoster() {
    var poster = pageView.querySelector(".art-poster");
    var title = pageView.querySelector("h1.page-title");
    if (!title || !poster) return;
    title.id = "article-reading-start";
    title.tabIndex = -1;
    poster.id = "article-matching-poster";
    poster.tabIndex = -1;
    var show = el("button", {type:"button",class:"art-nav-control art-nav-secondary",
      "data-poster-jump":"", "aria-controls":poster.id,
      text:chooseCopy("Xem poster tóm tắt","View the summary poster","មើលផ្ទាំងព័ត៌មានសង្ខេប")});
    show.addEventListener("click",function(){
      var section = poster.closest("section.page-section");
      var closed = section && section.querySelector('.sec-toggle[aria-expanded="false"]');
      if (closed) closed.click();
      scrollToPageTarget(poster);
    });
    title.insertAdjacentElement("afterend", el("div", {class:"nt-article-poster-link"}, [show]));
    pageView.querySelectorAll(".art-poster").forEach(function(figure){
      var back = articlePosterBackButton();
      back.addEventListener("click",function(){scrollToPageTarget(title);});
      figure.appendChild(el("div",{class:"nt-poster-article-link"},[back]));
    });
  }
  function enlargePoster(anchor, p) {
    if (typeof HTMLDialogElement !== "function") return;
    anchor.addEventListener("click", function(ev){
      if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
      ev.preventDefault();
      var close = el("button",{type:"button",class:"nt-poster-close",text:chooseCopy("Đóng","Close","បិទ")});
      var read = articlePosterBackButton();
      var toArticle = false;
      var dialog = el("dialog",{class:"nt-poster-dialog","aria-label":p.caption},
        [el("div",{class:"nt-poster-dialog-actions"},[close,read]),posterEducationLabel(),posterImagePart(p,{loading:"eager"})]);
      close.addEventListener("click",function(){dialog.close();});
      read.addEventListener("click",function(){toArticle=true;dialog.close();});
      dialog.addEventListener("click",function(e){if(e.target===dialog)dialog.close();});
      dialog.addEventListener("close",function(){
        dialog.remove();
        var title = document.getElementById("article-reading-start");
        if (toArticle && title) scrollToPageTarget(title);
        else anchor.focus({preventScroll:true});
      },{once:true});
      document.body.appendChild(dialog);
      dialog.showModal();
    });
  }
  function articlePoster(source, topicSlug) {
    var p = choosePoster(source, false, topicSlug);
    if (!topicSlug && (state.lang === "en" || state.lang === "km") && source && typeof source.img === "string" &&
        /^img\/gdsk\/poster-tiem-insulin-bang-but(?:-km)?\.(?:jpg|webp)$/.test(source.img.split("?")[0])) {
      p = {
        img: "img/gdsk/insulin-pen-en-km-20261216/" + state.lang + "-tiem-insulin-bang-but.webp",
        caption: state.lang === "en" ? "Poster: Using an insulin pen safely" : "ផ្ទាំងព័ត៌មាន៖ ការប្រើប៊ិចចាក់អាំងស៊ុយលីនដោយសុវត្ថិភាព"
      };
    }
    if (fiveGdskArticle(topicSlug) && p.img.indexOf(approvedPosterFolderDec17) !== 0) p = Object.assign({}, p, { caption: chooseCopy(p.caption, "Poster in Vietnamese", "ផ្ទាំងព័ត៌មានជាភាសាវៀតណាម") });
    var sheet = el("a", { class: "nt-poster-sheet", href: p.img, target: "_blank", rel: "noopener", "aria-label": p.caption }, [posterEducationLabel(),posterImagePart(p)]);
    enlargePoster(sheet,p);
    return el("figure", { class: "art-poster" }, [
      sheet,
      el("figcaption", { text: p.caption + (state.lang === "km" ? " (ចុចដើម្បីពង្រីក)" : L(" (bấm để phóng to)", " (tap to enlarge)")) }),
    ]);
  }
  // One official hospital lockup for the department and patient-education views.
  function hospitalLogo() {
    return el("img", { class: "art-logo nt-hospital-logo", src: "logo-nhattan.png?v=20261204brand1", alt: chooseCopy("Logo Bệnh viện Đa khoa Nhật Tân", "Nhat Tan General Hospital logo", "និមិត្តសញ្ញាមន្ទីរពេទ្យពហុព្យាបាល Nhật Tân"), width: "990", height: "320", decoding: "async" });
  }

  function articleApproval(art) {
    if (art.issued) return chooseCopy(" · Đã ký ban hành", " · Officially issued", " · បានចេញជាផ្លូវការ");
    if (art.approvedClinical) return chooseCopy(" · Đã duyệt chuyên môn", " · Clinically reviewed", " · បានពិនិត្យ និងអនុម័តដោយអ្នកជំនាញ");
    return "";
  }
  // Preserve the Vietnamese source's provenance when a localized payload omits metadata.
  // Do not treat approval of the source as an approval of the translation.
  function articleMetadata(tp, art, withUnit) {
    var entry = fiveGdskTopic(tp.slug);
    var source = entry && entry.articles && entry.articles.vi || tp.article || {};
    var phcn = window.PULSE_PHCN_ARTICLES_VI;
    if (phcn && phcn[tp.slug]) source = phcn[tp.slug];
    var lab = window.PULSE_LAB_UPDATE;
    if (lab && tp.slug === lab.slug && lab.byLang.vi && lab.byLang.vi.article) source = lab.byLang.vi.article;
    var neonatal = window.PULSE_NEONATAL_ARTICLES;
    if (neonatal && neonatal[tp.slug] && neonatal[tp.slug].vi) source = neonatal[tp.slug].vi.article || source;
    if (state.lang === "vi") source = art;
    function valid(v) { return v != null && String(v).trim() !== "" && String(v) !== "undefined" && String(v) !== "null"; }
    var bits = [];
    var code = valid(art.code) ? art.code : source.code;
    if (valid(code)) bits.push(chooseCopy("Mã ", "Code ", "លេខកូដ ") + code);
    var version = valid(art.version) ? art.version : source.version;
    if (valid(version)) {
      var sourceVersion = state.lang !== "vi" && valid(source.version) && (!valid(art.version) || String(version) === String(source.version));
      bits.push((sourceVersion ? chooseCopy("Phiên bản nguồn tiếng Việt ", "Vietnamese source version ", "កំណែឯកសារយោងជាភាសាវៀតណាម ") : chooseCopy("Phiên bản ", "Version ", "កំណែ ")) + version);
    }
    if (valid(art.checked)) bits.push(chooseCopy("Ngày kiểm tra nguồn ", "Sources checked ", "ថ្ងៃពិនិត្យឯកសារយោង ") + formatDate(art.checked));
    if (withUnit) {
      var unit = valid(art.unit) ? art.unit : valid(source.unit) ? source.unit : tp.khoa;
      if (valid(unit)) bits.push(chooseCopy("Đơn vị phụ trách: ", "Responsible: ", "ផ្នែកទទួលខុសត្រូវ៖ ") + String(unit).split(/\s*·\s*/).map(tr).join(" · "));
    }
    if (state.lang === "vi") {
      if (!withUnit && valid(art.approved)) bits.push(chooseCopy("Duyệt ngày ", "Approved ", "បានអនុម័តនៅថ្ងៃ ") + formatDate(art.approved));
      else if (articleApproval(art)) bits.push(articleApproval(art).replace(/^ · /, ""));
    } else if (source.issued === true) {
      bits.push(chooseCopy("Nguồn tiếng Việt đã ký ban hành", "Vietnamese source officially issued", "ឯកសារយោងជាភាសាវៀតណាមបានចេញជាផ្លូវការ"));
    } else if (source.approvedClinical === true) {
      bits.push(chooseCopy("Nguồn tiếng Việt đã duyệt chuyên môn", "Vietnamese source clinically reviewed", "ឯកសារយោងជាភាសាវៀតណាមបានពិនិត្យនិងអនុម័តដោយអ្នកជំនាញ"));
    }
    return bits.join(" · ");
  }
  function articleNhatTanEmergencyAvailability() {
    return chooseCopy(
      "Khoa Cấp cứu Bệnh viện Đa khoa Nhật Tân tiếp nhận 24/24.",
      "The Emergency Department at Nhat Tan General Hospital is open 24/7.",
      "ផ្នែកសង្គ្រោះបន្ទាន់នៃមន្ទីរពេទ្យពហុព្យាបាល Nhật Tân ទទួលអ្នកជំងឺ 24 ម៉ោងក្នុងមួយថ្ងៃ។"
    );
  }
  var ntPilotChapterCopy = {"cac-buoc-di-kham-benh":{"vi":["Trước khi đi","Khi đến bệnh viện","Trước khi ra về"],"en":["Before you leave home","At the hospital","Before you leave the hospital"],"km":["មុនពេលមកមន្ទីរពេទ្យ","ពេលមកដល់មន្ទីរពេទ្យ","មុនពេលត្រឡប់ទៅផ្ទះ"]},"chuan-bi-lay-mau-xet-nghiem":{"vi":["Có cần nhịn ăn?","Trước khi lấy máu","Sau khi lấy máu","Nếu cần lấy mẫu nước tiểu"],"en":["Do I need to fast?","Before the blood draw","After the blood draw","If a urine sample is needed"],"km":["តើត្រូវតមអាហារឬទេ?","មុនពេលយកឈាម","ក្រោយពេលយកឈាម","បើត្រូវផ្តល់សំណាកទឹកនោម"]},"rua-tay-dung-cach":{"vi":["Vì sao và khi nào cần vệ sinh tay","Chọn cách vệ sinh tay phù hợp","Sáu bước vệ sinh tay","Giữ tay sạch"],"en":["Why and when to clean your hands","Choose the right method","Six steps to clean your hands","Keep your hands clean"],"km":["ហេតុអ្វី និងពេលណាត្រូវសម្អាតដៃ?","ជ្រើសវិធីសម្អាតដៃឱ្យសមស្រប","ជំហានទាំងប្រាំមួយនៃការសម្អាតដៃ","រក្សាដៃឱ្យស្អាត"]}};

  function addNtPilotChapters(slug, sections) {
    var local = ntPilotChapterCopy[slug];
    if (!local || !Array.isArray(sections) || !sections.length) return;
    var clinic = slug === "cac-buoc-di-kham-benh";
    var clinicViKm = clinic && state.lang !== "en";
    var indices = clinic ? (clinicViKm ? [0, 2, 2] : [0, 1, 2]) : (slug === "rua-tay-dung-cach" ? [0, 2, 3, 4] : [0, 1, 2, 3]);
    var nodes = indices.map(function (j, i) {
      if (clinicViKm && i === 2) return sections[j] && sections[j].querySelector("ol.art-steps > li:nth-child(5)");
      return sections[j];
    });
    if (nodes.some(function (x) { return !x; })) return;
    var lang = state.lang;
    var labels = local[lang] || local.vi;
    var toc = el("nav", { class: "nt-pilot-toc nt-pilot-add", "aria-label": chooseCopy("Mục lục bài viết", "On this page", "មាតិកាអត្ថបទ") });
    sections[0].before(toc);
    nodes.forEach(function (target, i) {
      var number = lang === "km" ? "១២៣៤"[i] : String(i + 1);
      var text = number + ". " + labels[i];
      var inline = clinicViKm && i === 2;
      var tag = inline ? "div" : "h2";
      var h = el(tag, { class: "nt-pilot-chapter nt-pilot-add", id:"nt-pilot-chapter-" + (i + 1), tabindex:"-1", text: text });
      if (inline) target.prepend(h); else target.before(h);
      var button = el("button", { type:"button", text:text, "aria-controls":h.id });
      button.addEventListener("click", function () {
        if (inline) {
          var collapsed = target.closest(".art-section").querySelector('.sec-toggle[aria-expanded="false"]');
          if (collapsed) collapsed.click();
        }
        h.focus({preventScroll:true});
        h.scrollIntoView({block:"start"});
      });
      toc.appendChild(button);
    });
  }
  function appendOptionalBeforeQuiz(knowledge) {
    if (!knowledge) return;
    var optional = el("details", { class: "nt-quiz-optional" }, [
      el("summary", { text: chooseCopy("Câu hỏi trước khi đọc (không bắt buộc)", "Optional questions before reading", "សំណួរមុនពេលអាន (មិនចាំបាច់ឆ្លើយ)") }),
      knowledge.pre
    ]);
    pageView.append(optional, knowledge.content);
  }
  function linkPriorityArticleSection(slug) {
    var clinic = slug === "cac-buoc-di-kham-benh";
    if (!clinic && slug !== "chuan-bi-lay-mau-xet-nghiem") return;
    var title = pageView.querySelector("h1.page-title");
    var sections = pageView.querySelectorAll(".art-section > h2, .art-section > .sec-toggle");
    var target = clinic ? Array.from(sections).find(function (h) {
      return /Mang theo|What to bring|ត្រូវយក|យកអ្វី/i.test(h.textContent);
    }) : null;
    if (!target) target = pageView.querySelector("#nt-pilot-chapter-1");
    if (!title || !target) return;
    if (!target.id) target.id = "nt-priority-reading";
    target.tabIndex = -1;
    var jump = el("button", { type:"button", class:"nt-priority-link", "aria-controls":target.id,
      text: clinic ? chooseCopy("Mang theo gì khi đi khám?", "What should I bring to my visit?", "តើត្រូវយកអ្វីខ្លះពេលមកពិនិត្យជំងឺ?") :
      chooseCopy("Có cần nhịn ăn trước khi lấy máu?", "Do I need to fast before a blood test?", "តើត្រូវតមអាហារមុនពេលយកឈាមឬទេ?") });
    jump.addEventListener("click", function () {
      var section = target.closest(".art-section") || target.nextElementSibling;
      var collapsed = section && section.querySelector('.sec-toggle[aria-expanded="false"]');
      if (collapsed) collapsed.click();
      scrollToPageTarget(target);
    });
    title.after(jump);
  }
  function renderArticleV2(tp, art, g, knowledge) {
    var strokeEmergency = tp.slug === "nhan-biet-som-dot-quy";
    var emergencyAvailabilityInWarning = false;
    pageView.classList.add("art-v2");
    pageView.appendChild(el("div", { class: "art-head" }, [
      hospitalLogo(),
      art.lead ? el("p", { class: "art-lead", text: art.lead }) : null,
      art.heading ? el("p", Object.assign({ class: "art-action", text: art.heading }, exactHandwashVietnamese(tp.slug))) : null,
    ]));
    if (art.urgent) {
      var u = el("section", { class: "art-urgent", "aria-labelledby": "art-urgent-h" }, [el("h2", { id: "art-urgent-h", text: art.urgent.h || L("Cần cấp cứu ngay", "Emergency") })]);
      u.firstChild.insertAdjacentHTML("afterbegin", gIcon("alert", 24));
      var switchboardAlternatives = [
        / hoặc gọi tổng đài(?: Bệnh viện Nhật Tân)? 0296 3562 357 \(24\/24\)/g,
        / or call Nhat Tan Hospital at 0296 3562 357 \(24\/7\)/g,
        / ឬទូរស័ព្ទ(?:ទៅមន្ទីរពេទ្យ ញ៉ាត់តឹន លេខ|ទៅលេខទំនាក់ទំនងមន្ទីរពេទ្យ Nhật Tân|ទៅមន្ទីរពេទ្យ Nhật Tân តាមលេខ|ទៅមន្ទីរពេទ្យញ៉ឹតតឹន|មន្ទីរពេទ្យ ញ៉ាត់តឹន)? 0296 3562 357 \((?:បម្រើ )?24\/24\)| ឬទូរស័ព្ទ(?:មន្ទីរពេទ្យ ញ៉ាត់តឹន)? 0296 3562 357 \(២៤ម៉ោង\)/g,
        / Tổng đài Bệnh viện Nhật Tân 0296 3562 357 \(24\/24\)\./g,
        / លេខទំនាក់ទំនងមន្ទីរពេទ្យ Nhật Tân៖ 0296 3562 357 \(24\/24\)។/g
      ];
      function warningCopy(value) {
        if (typeof value === "string") return switchboardAlternatives.reduce(function (text, pattern) { return text.replace(pattern, ""); }, value);
        if (Array.isArray(value)) return value.map(warningCopy);
        if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(function (entry) { return [entry[0], warningCopy(entry[1])]; }));
        return value;
      }
      artBlocks(u, warningCopy(art.urgent.blocks));
      if (tp.viFirst || (state.lang === "en" && art.link115 === true) || tp.slug === "theo-doi-tre-sau-tiem-chung" || tp.slug === "sot-xuat-huyet" || tp.slug === "ngo-doc-thuoc-tru-sau" || tp.slug === "so-cuu-bong" || tp.slug === "cham-soc-cau-noi-fav") {
        u.querySelectorAll("p").forEach(function (paragraph) {
          var text = paragraph.textContent;
          if (!/\b115\b/.test(text)) return;
          paragraph.textContent = "";
          text.split(/(\b115\b)/).forEach(function (part) {
            if (part === "115") paragraph.appendChild(el("a", { class: "tel-inline", href: "tel:115", text: part, "aria-label": (tp.slug === "theo-doi-tre-sau-tiem-chung" || tp.slug === "sot-xuat-huyet" || tp.slug === "ngo-doc-thuoc-tru-sau" || tp.slug === "so-cuu-bong" || tp.slug === "cham-soc-cau-noi-fav") ? chooseCopy("Gọi cấp cứu 115","Call emergency services 115","ទូរសព្ទទៅលេខសង្គ្រោះបន្ទាន់ 115") : state.lang === "en" && art.link115 === true ? "Call emergency services 115" : (window.PULSE_NEONATAL_ARTICLES && window.PULSE_NEONATAL_ARTICLES[tp.slug]) ? chooseCopy("Gọi cấp cứu 115", "Call emergency services 115", "ទូរសព្ទទៅលេខសង្គ្រោះបន្ទាន់ 115") : "Gọi cấp cứu 115" }));
            else if (part) paragraph.appendChild(document.createTextNode(part));
          });
        });
      }
      var calls115 = strokeEmergency || ["nhoi-mau-co-tim", "ngung-tim-ep-tim", "phan-ve", "liet-mat-ngoai-bien", "phuc-hoi-sau-dot-quy-tai-nha", "phong-te-nga-nguoi-cao-tuoi-tai-nha"].indexOf(tp.slug) !== -1;
      var cardiacArrest = tp.slug === "ngung-tim-ep-tim";
      var callLabel = cardiacArrest
        ? chooseCopy("Ngoài bệnh viện: gọi cấp cứu", "Outside the hospital: call emergency services", "នៅក្រៅមន្ទីរពេទ្យ៖ ទូរសព្ទទៅសេវាសង្គ្រោះបន្ទាន់")
        : chooseCopy("Gọi cấp cứu ngay", "Call emergency services now", "ទូរសព្ទទៅសេវាសង្គ្រោះបន្ទាន់ភ្លាមៗ");
      if (calls115 && !tp.viFirst && !(window.PULSE_LAB_UPDATE && window.PULSE_LAB_UPDATE.slug === tp.slug)) u.appendChild(el("a", { class: "art-btn art-btn-call", href: "tel:115" }, [
        el("span", { text: callLabel }),
        el("strong", { text: "115" }),
      ]));
      var nearestEmergency = cardiacArrest ? "" : chooseCopy(
          "Nếu nhân viên cấp cứu hướng dẫn đến cơ sở y tế, hãy đến khoa Cấp cứu gần nhất. Không tự lái xe. ",
          "If emergency staff advise going to a medical facility, go to the nearest emergency department. Do not drive yourself. ",
          "បើបុគ្គលិកសង្គ្រោះបន្ទាន់ណែនាំឱ្យទៅមណ្ឌលសុខាភិបាល សូមទៅផ្នែកសង្គ្រោះបន្ទាន់ដែលនៅជិតបំផុត។ កុំបើកបរដោយខ្លួនឯង។ "
        );
      if (calls115 && nearestEmergency) u.appendChild(el("p", { text: nearestEmergency.trim() }));
      var emergencyText = u.textContent || "";
      var hasEmergencyInstructions = calls115 || /(?:^|\D)115(?:\D|$)/.test(emergencyText) || /១១៥/.test(emergencyText);
      var hasAvailability = /(?:Khoa Cấp cứu Bệnh viện Đa khoa Nhật Tân[^.!?]{0,45}24\/24|(?:Emergency Department[^.!?]{0,100}Nhat Tan|Nhat Tan[^.!?]{0,100}Emergency Department)[^.!?]{0,65}(?:24\/7|24 hours)|ផ្នែកសង្គ្រោះបន្ទាន់[^។]{0,170}(?:24|២៤)\s*ម៉ោង)/i.test(emergencyText);
      if (hasEmergencyInstructions && !hasAvailability) u.appendChild(el("p", { class: "art-nt-emergency-hours", text: articleNhatTanEmergencyAvailability() }));
      emergencyAvailabilityInWarning = hasAvailability || hasEmergencyInstructions;
      pageView.appendChild(u);
    }
    appendOptionalBeforeQuiz(knowledge);
    if (art.remember && art.remember.length) {
      var r = el("section", { class: "art-remember" }, [el("h2", { text: art.rememberTitle || L("3 điều cần nhớ hôm nay", "3 things to remember today") }),
        el("ul", {}, art.remember.map(function (k) { var li = el("li"); li.innerHTML = gIcon("star", 18); li.appendChild(document.createTextNode(k)); return li; }))]);
      pageView.appendChild(r);
    }
    if (tp.video) pageView.appendChild(el("section", { class: "page-section art-section" }, [el("h2", { text: L("Xem video ngắn", "Short video") })].concat([].concat(tp.video).map(function (x) { return reelFigure(x, tp.slug); }))));
    var pilotSections = art.sections.map(function (sec) {
      var box = el("section", { class: "page-section art-section" + (sec.cls ? " " + sec.cls : "") }, [el("h2", { text: sec.h })]);
      artBlocks(box, sec.blocks);
      pageView.appendChild(box);
      return box;
    });
    addNtPilotChapters(tp.slug, pilotSections);
    if (tp.poster) pageView.appendChild(el("section", { class: "page-section art-section" }, [
      el("h2", { text: L("Poster tóm tắt", "Summary poster") }),
      articlePoster(tp.poster, tp.slug)
    ].concat((tp.posterExtra || []).map(function (extra) { return articlePoster(extra); }))));
    if (knowledge) pageView.appendChild(knowledge.post);
    if (!knowledge && art.quiz && art.quiz.length) {
      var q = el("section", { class: "page-section art-quiz" }, [el("h2", { text: L("Tự kiểm tra: bạn đã nhớ chưa?", "Self-check: do you remember?") }),
        el("p", { class: "art-quiz-hint", text: L("Bấm vào từng câu hỏi để xem đáp án.", "Tap each question to see the answer.") })]);
      art.quiz.forEach(function (it) { q.appendChild(el("details", {}, [el("summary", { text: it.q }), telify(el("p"), it.a)])); });
      pageView.appendChild(q);
    }
    pageView.appendChild(el("section", { class: "page-section art-contact" }, [
      el("h2", { text: L("Liên hệ Bệnh viện Đa khoa Nhật Tân", "Contact Nhat Tan General Hospital") }),
      el("a", { class: "art-btn art-btn-call", href: "tel:02963562357" }, [el("span", { text: chooseCopy("Gọi tổng đài bệnh viện 24/24", "Call hospital switchboard 24/7", "ទូរសព្ទទៅលេខទំនាក់ទំនងមន្ទីរពេទ្យ ២៤ ម៉ោង") }), el("strong", { text: "0296 3562 357" })]),
      el("a", { class: "art-btn art-btn-work", href: "tel:02963562678" }, [el("span", { lang: state.lang, translate: "no", text: L("Liên hệ công việc", "Work enquiries") }), el("strong", { text: "0296 3562 678" })]),
      emergencyAvailabilityInWarning ? null : el("p", { class: "art-nt-emergency-hours", text: articleNhatTanEmergencyAvailability() }),
      el("p", { text: chooseCopy("Khi ở xa: đến bệnh viện hoặc cơ sở y tế gần nhất.", "If you are far away, go to the nearest hospital or health facility.", "បើនៅឆ្ងាយ សូមទៅមន្ទីរពេទ្យ ឬមណ្ឌលសុខាភិបាលដែលនៅជិតបំផុត។") }),
      el("p", { text: L("Địa chỉ: 32 Phạm Ngọc Thạch, Khóm Châu Long 7, Phường Châu Đốc, Tỉnh An Giang.", "Address: 32 Pham Ngoc Thach, Chau Long 7, Chau Doc Ward, An Giang Province.") }),
    ]));
    if (art.refs && art.refs.length) {
      var det = el("details", { class: "art-refs-box" }, [el("summary", { text: L("Nguồn tham khảo (" + art.refs.length + ") — bấm để xem", "References (" + art.refs.length + ") — tap to view") }),
        el("ol", {}, art.refs.map(function (r, i) {
          var li = el("li", { id: "ref-" + (i + 1) });
          if (typeof r === "string") li.textContent = r;
          else {
            li.appendChild(document.createTextNode(r.t + " "));
            if (r.url) li.appendChild(el("a", { class: "art-src", href: r.url, target: "_blank", rel: "noopener noreferrer", text: (chooseCopy("Xem nguồn ", "Open source ", "មើលប្រភពឯកសារ ") + (r.org || "")).trim() }));
          }
          return li;
        })),
        art.credit ? el("p", { class: "art-meta", text: art.credit }) : null]);
      pageView.appendChild(el("section", { class: "page-section art-refs" }, [
        el("h2", { text: L("Nguồn và phiên bản", "Sources and version") }),
        det,
        el("p", { class: "art-meta", text: articleMetadata(tp, art, true) }),
      ]));
    }
  }
  // Keep the published Vietnamese handwashing headline from being rewritten by browser translation.
  function exactHandwashVietnamese(slug) {
    return slug === "rua-tay-dung-cach" && state.lang === "vi" ? { lang: "vi", translate: "no" } : {};
  }
  function unitArticleHref(slug, key) {
    return "#/gdsk/" + slug + "?khoa=" + key;
  }
  function unitArticleNav(tp) {
    var match = GDSK_RE.exec(location.hash);
    var key = match && match[2];
    var unit = key && unitByCode(key), profile = key && DATA.khoa && DATA.khoa[key];
    var name = unit ? unit.u.name : profile && profile.name;
    var list = name ? unitGdskList(name) : [];
    if (!list.some(function (item) { return item.slug === tp.slug; })) {
      name = tp.khoa;
      key = name ? unitCodeOf(name) : null;
      list = key ? unitGdskList(name) : DATA.gdsk.topics;
    }
    var at = list.findIndex(function (item) { return item.slug === tp.slug; });
    if (at < 0) return null;
    var label = key ? chooseCopy("Mục lục của khoa", "Department article index", "បញ្ជីអត្ថបទរបស់ផ្នែក") :
      chooseCopy("Mục lục bài viết", "Article index", "បញ្ជីអត្ថបទ");
    var p = el("p", { class: "art-meta", text: chooseCopy("Bài ", "Article ", "អត្ថបទ ") + (at + 1) + "/" + list.length });
    var links = [];
    function adjacent(offset, text) {
      var item = list[at + offset];
      var number = at + 1 + offset;
      var visible = offset < 0 ? "‹ " + text + " " + number : text + " " + number + " ›";
      return el("a", {
        class: "art-nav-control",
        href: key ? unitArticleHref(item.slug, key) : "#/gdsk/" + item.slug,
        rel: offset < 0 ? "prev" : "next",
        "data-unit-article-step": offset < 0 ? "prev" : "next",
        text: visible,
        "aria-label": text + " " + number + ": " + tr(item.title)
      });
    }
    if (at > 0) links.push(adjacent(-1, chooseCopy("Bài trước", "Previous article", "អត្ថបទមុន")));
    if (at + 1 < list.length) links.push(adjacent(1, chooseCopy("Bài sau", "Next article", "អត្ថបទបន្ទាប់")));
    links.push(el("a", { class: "art-nav-control art-nav-secondary", href: key ? "#/khoa/" + key + "?muc-luc" : "#gdsk-section", "data-unit-article-index": "", text: label }));
    links.push(el("a", { class: "art-nav-control art-nav-secondary", href: "#/reel", text: chooseCopy("Xem Reel khác", "Browse more reels", "មើលវីដេអូខ្លីផ្សេងទៀត") }));
    return el("nav", { class: "view-choices art-unit-pagination", "aria-label": key ? label + ": " + tr(name) : label }, [p, el("div", { class: "art-nav-controls" }, links)]);
  }
  // Verified reference updates only; leave article instructions and emergency numbers unchanged.
  var ntSourcesDec18 = {"nhan-biet-som-dot-quy":[{"vi":{"url":"https://bvtn.org.vn/wp-content/uploads/2025/07/Q-Ban-hanh-HD-t-qu-nao.signed.pdf","t":"Quyết định 3312/QĐ-BYT ngày 05/11/2024: Hướng dẫn chẩn đoán và điều trị đột quỵ não.","org":"Bộ Y tế"},"en":{"url":"https://bvtn.org.vn/wp-content/uploads/2025/07/Q-Ban-hanh-HD-t-qu-nao.signed.pdf","t":"Decision 3312/QĐ-BYT (5 November 2024): Guidelines for diagnosis and treatment of stroke.","org":"Viet Nam Ministry of Health"},"km":{"url":"https://bvtn.org.vn/wp-content/uploads/2025/07/Q-Ban-hanh-HD-t-qu-nao.signed.pdf","t":"សេចក្តីសម្រេច 3312/QĐ-BYT (05/11/2024)៖ គោលការណ៍វិនិច្ឆ័យ និងព្យាបាលជំងឺដាច់សរសៃឈាមខួរក្បាល។","org":"ក្រសួងសុខាភិបាលវៀតណាម"}}],"lao-phoi":[{"vi":{"url":"https://bvdkbaclieu.gov.vn/upload/1000079/20240524/291_Quyet_dinh-162-QD-BYT_3d3c0ac03e.pdf","t":"Quyết định 162/QĐ-BYT ngày 19/01/2024: Hướng dẫn chẩn đoán, điều trị và dự phòng bệnh lao.","org":"Bộ Y tế"},"en":{"url":"https://bvdkbaclieu.gov.vn/upload/1000079/20240524/291_Quyet_dinh-162-QD-BYT_3d3c0ac03e.pdf","t":"Decision 162/QĐ-BYT (19 January 2024): Guidelines for tuberculosis diagnosis, treatment and prevention.","org":"Viet Nam Ministry of Health"},"km":{"url":"https://bvdkbaclieu.gov.vn/upload/1000079/20240524/291_Quyet_dinh-162-QD-BYT_3d3c0ac03e.pdf","t":"សេចក្តីសម្រេច 162/QĐ-BYT (19/01/2024)៖ គោលការណ៍វិនិច្ឆ័យ ព្យាបាល និងបង្ការជំងឺរបេង។","org":"ក្រសួងសុខាភិបាលវៀតណាម"}}],"viem-gan-b":[{"vi":{"url":"https://kcb.vn/tin-tuc/quyet-dinh-1740-qd-byt-ban-hanh-tai-lieu-chuyen-mon-huong-dan-chan-doan-va-dieu-tri-viem-gan-vi-rut-b.html","t":"Quyết định 1740/QĐ-BYT ngày 16/06/2026: Hướng dẫn chẩn đoán, điều trị viêm gan vi rút B.","org":"Bộ Y tế"},"en":{"url":"https://kcb.vn/tin-tuc/quyet-dinh-1740-qd-byt-ban-hanh-tai-lieu-chuyen-mon-huong-dan-chan-doan-va-dieu-tri-viem-gan-vi-rut-b.html","t":"Decision 1740/QĐ-BYT (16 June 2026): Guidelines for diagnosis and treatment of hepatitis B.","org":"Viet Nam Ministry of Health"},"km":{"url":"https://kcb.vn/tin-tuc/quyet-dinh-1740-qd-byt-ban-hanh-tai-lieu-chuyen-mon-huong-dan-chan-doan-va-dieu-tri-viem-gan-vi-rut-b.html","t":"សេចក្តីសម្រេច 1740/QĐ-BYT (16/06/2026)៖ គោលការណ៍វិនិច្ឆ័យ និងព្យាបាលជំងឺរលាកថ្លើមប្រភេទ B។","org":"ក្រសួងសុខាភិបាលវៀតណាម"}}],"soi":[{"vi":{"url":"https://bvdkbaclieu.gov.vn/upload/1000079/20260613/760_Thong-tu-13-2026-TT-BYT_92335354fb.pdf#page=7","t":"Thông tư 13/2026/TT-BYT: Quy định về hoạt động tiêm chủng; theo dõi sau tiêm tại Điều 12 khoản 2 điểm c.","org":"Bộ Y tế"},"en":{"url":"https://bvdkbaclieu.gov.vn/upload/1000079/20260613/760_Thong-tu-13-2026-TT-BYT_92335354fb.pdf#page=7","t":"Circular 13/2026/TT-BYT: Vaccination procedures and post-vaccination observation (Article 12(2)(c)).","org":"Viet Nam Ministry of Health"},"km":{"url":"https://bvdkbaclieu.gov.vn/upload/1000079/20260613/760_Thong-tu-13-2026-TT-BYT_92335354fb.pdf#page=7","t":"សារាចរ 13/2026/TT-BYT ស្តីពីការចាក់វ៉ាក់សាំង និងការតាមដានក្រោយចាក់ (មាត្រា 12 កថាខណ្ឌ 2 ចំណុច c)។","org":"ក្រសួងសុខាភិបាលវៀតណាម"}},{"vi":{"url":"https://www.hcdc.vn/tam-quan-trong-cua-cac-mui-vac-xin-tiem-nhac-7Q38I9.html","t":"Quyết định 94/QĐ-PB ngày 30/06/2026: Lịch tiêm chủng mở rộng (CDC TP.HCM giải thích mũi nhắc có thành phần sởi).","org":"Cục Phòng bệnh / HCDC"},"en":{"url":"https://www.hcdc.vn/tam-quan-trong-cua-cac-mui-vac-xin-tiem-nhac-7Q38I9.html","t":"Decision 94/QĐ-PB (30 June 2026): Expanded immunization schedule (HCDC explanation of the measles-containing booster).","org":"Viet Nam Department of Disease Prevention / HCDC"},"km":{"url":"https://www.hcdc.vn/tam-quan-trong-cua-cac-mui-vac-xin-tiem-nhac-7Q38I9.html","t":"សេចក្តីសម្រេច 94/QĐ-PB (30/06/2026)៖ កាលវិភាគចាក់វ៉ាក់សាំង (HCDC ពន្យល់អំពីដូសរំឭកការពារជំងឺកញ្ជ្រឹល)។","org":"នាយកដ្ឋានបង្ការជំងឺវៀតណាម / HCDC"}},{"vi":{"url":"https://syt.gialai.gov.vn/vi/download/Thu-vien-Huong-dan-chan-doan-dieu-tri-Quy-trinh-ky-thuat-va-cac-Tai-lieu-chuyen-mon-kham-chua-benh/Quyet-dinh-so-1019-QD-BYT-ngay-26-3-2025-cua-Bo-Y-te-Ve-viec-ban-hanh-tai-lieu-chuyen-mon-Huong-dan-chan-doan-va-dieu-tri-benh-soi.html","t":"Quyết định 1019/QĐ-BYT ngày 26/03/2025: Hướng dẫn chẩn đoán và điều trị bệnh sởi.","org":"Bộ Y tế"},"en":{"url":"https://syt.gialai.gov.vn/vi/download/Thu-vien-Huong-dan-chan-doan-dieu-tri-Quy-trinh-ky-thuat-va-cac-Tai-lieu-chuyen-mon-kham-chua-benh/Quyet-dinh-so-1019-QD-BYT-ngay-26-3-2025-cua-Bo-Y-te-Ve-viec-ban-hanh-tai-lieu-chuyen-mon-Huong-dan-chan-doan-va-dieu-tri-benh-soi.html","t":"Decision 1019/QĐ-BYT (26 March 2025): Guidelines for measles diagnosis and treatment.","org":"Viet Nam Ministry of Health"},"km":{"url":"https://syt.gialai.gov.vn/vi/download/Thu-vien-Huong-dan-chan-doan-dieu-tri-Quy-trinh-ky-thuat-va-cac-Tai-lieu-chuyen-mon-kham-chua-benh/Quyet-dinh-so-1019-QD-BYT-ngay-26-3-2025-cua-Bo-Y-te-Ve-viec-ban-hanh-tai-lieu-chuyen-mon-Huong-dan-chan-doan-va-dieu-tri-benh-soi.html","t":"សេចក្តីសម្រេច 1019/QĐ-BYT (26/03/2025)៖ គោលការណ៍វិនិច្ឆ័យ និងព្យាបាលជំងឺកញ្ជ្រឹល។","org":"ក្រសួងសុខាភិបាលវៀតណាម"}}],"chuan-bi-mang-thai":[{"vi":{"url":"https://vnpa.moh.gov.vn/wp-content/uploads/2026/05/QD-1139-Tai-lieu-huong-dan-cham-soc-SKSS.pdf","t":"Quyết định 1139/QĐ-BYT ngày 23/04/2026: Hướng dẫn quốc gia về chăm sóc trước khi có thai và trước khi sinh.","org":"Bộ Y tế"},"en":{"url":"https://vnpa.moh.gov.vn/wp-content/uploads/2026/05/QD-1139-Tai-lieu-huong-dan-cham-soc-SKSS.pdf","t":"Decision 1139/QĐ-BYT (23 April 2026): National guidelines for preconception and antenatal care.","org":"Viet Nam Ministry of Health"},"km":{"url":"https://vnpa.moh.gov.vn/wp-content/uploads/2026/05/QD-1139-Tai-lieu-huong-dan-cham-soc-SKSS.pdf","t":"សេចក្តីសម្រេច 1139/QĐ-BYT (23/04/2026)៖ គោលការណ៍ជាតិស្តីពីការថែទាំមុនមានផ្ទៃពោះ និងមុនសម្រាល។","org":"ក្រសួងសុខាភិបាលវៀតណាម"}}],"tiem-chung-dung-lich":[{"vi":{"url":"https://bvdkbaclieu.gov.vn/upload/1000079/20260613/760_Thong-tu-13-2026-TT-BYT_92335354fb.pdf#page=7","t":"Thông tư 13/2026/TT-BYT: Quy định về hoạt động tiêm chủng; theo dõi sau tiêm tại Điều 12 khoản 2 điểm c.","org":"Bộ Y tế"},"en":{"url":"https://bvdkbaclieu.gov.vn/upload/1000079/20260613/760_Thong-tu-13-2026-TT-BYT_92335354fb.pdf#page=7","t":"Circular 13/2026/TT-BYT: Vaccination procedures and post-vaccination observation (Article 12(2)(c)).","org":"Viet Nam Ministry of Health"},"km":{"url":"https://bvdkbaclieu.gov.vn/upload/1000079/20260613/760_Thong-tu-13-2026-TT-BYT_92335354fb.pdf#page=7","t":"សារាចរ 13/2026/TT-BYT ស្តីពីការចាក់វ៉ាក់សាំង និងការតាមដានក្រោយចាក់ (មាត្រា 12 កថាខណ្ឌ 2 ចំណុច c)។","org":"ក្រសួងសុខាភិបាលវៀតណាម"}},{"vi":{"url":"https://www.hcdc.vn/tam-quan-trong-cua-cac-mui-vac-xin-tiem-nhac-7Q38I9.html","t":"Quyết định 94/QĐ-PB ngày 30/06/2026: Lịch tiêm chủng mở rộng (CDC TP.HCM giải thích mũi nhắc có thành phần sởi).","org":"Cục Phòng bệnh / HCDC"},"en":{"url":"https://www.hcdc.vn/tam-quan-trong-cua-cac-mui-vac-xin-tiem-nhac-7Q38I9.html","t":"Decision 94/QĐ-PB (30 June 2026): Expanded immunization schedule (HCDC explanation of the measles-containing booster).","org":"Viet Nam Department of Disease Prevention / HCDC"},"km":{"url":"https://www.hcdc.vn/tam-quan-trong-cua-cac-mui-vac-xin-tiem-nhac-7Q38I9.html","t":"សេចក្តីសម្រេច 94/QĐ-PB (30/06/2026)៖ កាលវិភាគចាក់វ៉ាក់សាំង (HCDC ពន្យល់អំពីដូសរំឭកការពារជំងឺកញ្ជ្រឹល)។","org":"នាយកដ្ឋានបង្ការជំងឺវៀតណាម / HCDC"}}],"dau-hieu-nguy-hiem-khi-mang-thai":[{"vi":{"url":"https://vnpa.moh.gov.vn/wp-content/uploads/2026/05/QD-1139-Tai-lieu-huong-dan-cham-soc-SKSS.pdf","t":"Quyết định 1139/QĐ-BYT ngày 23/04/2026: Hướng dẫn quốc gia về chăm sóc trước khi có thai và trước khi sinh.","org":"Bộ Y tế"},"en":{"url":"https://vnpa.moh.gov.vn/wp-content/uploads/2026/05/QD-1139-Tai-lieu-huong-dan-cham-soc-SKSS.pdf","t":"Decision 1139/QĐ-BYT (23 April 2026): National guidelines for preconception and antenatal care.","org":"Viet Nam Ministry of Health"},"km":{"url":"https://vnpa.moh.gov.vn/wp-content/uploads/2026/05/QD-1139-Tai-lieu-huong-dan-cham-soc-SKSS.pdf","t":"សេចក្តីសម្រេច 1139/QĐ-BYT (23/04/2026)៖ គោលការណ៍ជាតិស្តីពីការថែទាំមុនមានផ្ទៃពោះ និងមុនសម្រាល។","org":"ក្រសួងសុខាភិបាលវៀតណាម"}}],"dau-thai-con-cao-cuoi-thai-ky":[{"vi":{"url":"https://vnpa.moh.gov.vn/wp-content/uploads/2026/05/QD-1139-Tai-lieu-huong-dan-cham-soc-SKSS.pdf","t":"Quyết định 1139/QĐ-BYT ngày 23/04/2026: Hướng dẫn quốc gia về chăm sóc trước khi có thai và trước khi sinh.","org":"Bộ Y tế"},"en":{"url":"https://vnpa.moh.gov.vn/wp-content/uploads/2026/05/QD-1139-Tai-lieu-huong-dan-cham-soc-SKSS.pdf","t":"Decision 1139/QĐ-BYT (23 April 2026): National guidelines for preconception and antenatal care.","org":"Viet Nam Ministry of Health"},"km":{"url":"https://vnpa.moh.gov.vn/wp-content/uploads/2026/05/QD-1139-Tai-lieu-huong-dan-cham-soc-SKSS.pdf","t":"សេចក្តីសម្រេច 1139/QĐ-BYT (23/04/2026)៖ គោលការណ៍ជាតិស្តីពីការថែទាំមុនមានផ្ទៃពោះ និងមុនសម្រាល។","org":"ក្រសួងសុខាភិបាលវៀតណាម"}}]};
  var ntOldReferencesDec18 = {"nhan-biet-som-dot-quy":"5331/QĐ-BYT","lao-phoi":"1314/QĐ-BYT","viem-gan-b":"3310/QĐ-BYT","soi":"10/2024/TT-BYT","tiem-chung-dung-lich":"13/2026/TT-BYT"};
  var ntReferenceLinksDec18 = {"https://emohbackup.moh.gov.vn/publish/attach/getfile/411869":{"url":"https://syt.gialai.gov.vn/vi/download/Thu-vien-Huong-dan-chan-doan-dieu-tri-Quy-trinh-ky-thuat-va-cac-Tai-lieu-chuyen-mon-kham-chua-benh/Quyet-dinh-so-1019-QD-BYT-ngay-26-3-2025-cua-Bo-Y-te-Ve-viec-ban-hanh-tai-lieu-chuyen-mon-Huong-dan-chan-doan-va-dieu-tri-benh-soi.html"},"https://vbpl.moj.gov.vn/boyte/Pages/vbpq-print.aspx?ItemID=128248":{"url":"https://soyte.hatinh.gov.vn/hoat-dong-dieu-hanh/trung-uong/thong-tu-huong-dan-phong-chan-doan-va-xu-tri-phan-ve.html"},"https://www.nhs.uk/conditions/epilepsy/first-aid/":{"url":"https://www.nhs.uk/symptoms/what-to-do-if-someone-has-a-seizure-fit/"},"https://www.cdc.gov/diabetes/signs-symptoms/diabetic-ketoacidosis.html":{"url":"https://www.cdc.gov/diabetes/about/diabetic-ketoacidosis.html"},"https://www.nhs.uk/baby/breastfeeding-and-bottle-feeding/breastfeeding/how-to-tell-your-baby-is-getting-enough-milk/":{"url":"https://www.nhs.uk/baby/breastfeeding-and-bottle-feeding/breastfeeding-problems/enough-milk/"},"https://nhsdorset.nhs.uk/Downloads/aboutus/medicines-management/Other%20Guidelines/Psoriasis%20Management%20in%20Adults%202023.pdf#page=8":{"url":"https://www.nice.org.uk/guidance/CG153/chapter/recommendations","t":"NICE CG153: Psoriasis assessment and management, including severe forms.","org":"NICE"},"https://tracuu-mythoi.angiang.gov.vn/thong-bao-ve-viec-goi-cap-cuu-qua-dau-so-115-tren-dia-ban-tinh-giang":{"url":"https://angiang.gov.vn/vi/dau-so-115-tiep-nhan-va-cap-cuu-khan-cap-ve-y-te-tai-nan-o-an-giang","org":"An Giang"},"https://tracuu-tanan.angiang.gov.vn/dau-so-115-tiep-nhan-va-cap-cuu-khan-cap-ve-y-te-tai-nan-o-giang":{"url":"https://angiang.gov.vn/vi/dau-so-115-tiep-nhan-va-cap-cuu-khan-cap-ve-y-te-tai-nan-o-an-giang","org":"An Giang"}};
  function updateArticleSourcesDec18(art, slug, lang) {
    if (!art || !Array.isArray(art.refs)) return art;
    if (lang !== "vi" && lang !== "en" && lang !== "km") return art;
    var add = Object.prototype.hasOwnProperty.call(ntSourcesDec18, slug) ? ntSourcesDec18[slug] : null;
    var bad = Object.prototype.hasOwnProperty.call(ntOldReferencesDec18, slug) ? ntOldReferencesDec18[slug] : null;
    var changed = !!add, seen = new Set();
    var refs = (add ? add.map(function (r) { return r[lang]; }) : []).concat(art.refs.filter(function (r) {
      return !bad || String(typeof r === "string" ? r : r.t || "").indexOf(bad) === -1;
    }).map(function (r) {
      if (r && typeof r === "object" && Object.prototype.hasOwnProperty.call(ntReferenceLinksDec18,r.url)) {
        changed = true;
        return Object.assign({},r,ntReferenceLinksDec18[r.url]);
      }
      return r;
    }));
    if (!changed) return art;
    return Object.assign({},art,{refs:refs.filter(function (r) {
      var k = typeof r === "string" ? r : r.url || r.t;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })});
  }
  // Second reference-only audit: approved sources, exact article and locale scope.
  var ntReferenceAlternativesDec18 = {"https://www.ahrq.gov/sites/default/files/publications/files/fallpxtoolkit.pdf":{"url":"https://www.nice.org.uk/guidance/ng249/chapter/Recommendations","t":"NG249 (2025): Falls assessment and prevention — hospital inpatient settings, older people and people aged 50+ at higher risk.","org":"NICE","keep":false},"https://doi.org/10.2337/dc26-S006":{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC12690178/","t":null,"org":null,"keep":false},"https://doi.org/10.2337/dc26-S009":{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC12690185/","t":null,"org":null,"keep":false},"https://www.heart.org/en/about-us/heart-attack-and-stroke-symptoms":{"url":"https://kcb.vn/phac-do/quyet-dinh-2187-qd-byt-ngay-03-6-2019-cua-bo-truong-bo-y-te-.html","t":"2187/QĐ-BYT (2019): Hướng dẫn chẩn đoán và xử trí hội chứng mạch vành cấp.","org":"Bộ Y tế / Viet Nam Ministry of Health","keep":false},"https://www.stroke.org/en/about-stroke/stroke-symptoms":{"url":"https://www.nhs.uk/conditions/stroke/symptoms/","t":"Symptoms of a stroke.","org":"NHS","keep":false},"https://www.heart.org/en/health-topics/heart-failure/warning-signs-of-heart-failure/managing-heart-failure-symptoms":{"url":"https://kcb.vn/upload/2005611/20220722/1857_Huong_dan_suy_tim_signed_8e519ed3f9.pdf","t":"1857/QĐ-BYT (2022): Hướng dẫn chẩn đoán và điều trị suy tim cấp và mạn.","org":"Bộ Y tế / Viet Nam Ministry of Health","keep":false},"https://www.geh.nhs.uk/patients-and-visitors/patients/patient-leaflets/fractional-exhaled-nitric-oxide-feno":{"url":"https://www.england.nhs.uk/aac/wp-content/uploads/sites/50/2021/08/fractional-exhaled-nitric-oxide-feno-patient-leaflet.pdf","t":"Fractional Exhaled Nitric Oxide (FeNO): patient information.","org":"NHS England","keep":false},"https://www.stroke.org/en/life-after-stroke/stroke-rehab/post-stroke-rehabilitation":{"url":"https://kcb.vn/van-ban/huong-dan-cham-soc-dieu-tri-phuc-hoi-chuc-nang-doi-voi-04-benh-dot-quy-nao-chan-thuong-so-nao-bai-nao-nao-ung-thuy-do-nu.html","t":"Hướng dẫn chăm sóc, điều trị phục hồi chức năng, phần Đột quỵ não.","org":"Bộ Y tế / Viet Nam Ministry of Health","keep":false},"https://fascrs.org/Web/Patients/Diseases-and-Conditions/A-Z/Abscess-and-Fistula-Expanded-Information.aspx":{"url":"https://pubmed.ncbi.nlm.nih.gov/35732009/","t":"Clinical Practice Guidelines for the Management of Anorectal Abscess and Fistula-in-Ano (2022).","org":"ASCRS","keep":false},"https://www.england.nhs.uk/long-read/oral-surgery-clinical-standard/":null,"https://www.orthoinfo.org/bodypart/kneelower-leg/fractures-of-the-proximal-tibia-shinbone":{"url":"https://fractureclinic.royalcornwallhospitals.nhs.uk/knee-injuries/tibial-plateau-fracture/","t":"Tibial plateau fracture: patient advice.","org":"Royal Cornwall Hospitals NHS Trust","keep":true},"https://www.uhsussex.nhs.uk/resources/distal-radius-fractures-virtual-hand-fracture-clinic/":{"url":"https://www.hey.nhs.uk/patient-leaflet/distal-radius-fracture-wrist-bone-advice-regarding-healing-and-recovery/","t":"Distal radius fracture: advice regarding healing and recovery.","org":"Hull University Teaching Hospitals NHS Trust","keep":false},"https://www.uhsussex.nhs.uk/resources/pressure-ulcer-pressure-sore-prevention/":{"url":"https://www.internationalguideline.com/repositioning","t":"International Guideline: Repositioning for pressure injury prevention.","org":"EPUAP, NPIAP and PPPIA","keep":false},"https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings/monitoring-your-blood-pressure-at-home":{"url":"https://www.nhs.uk/tests-and-treatments/blood-pressure-test/","t":"Blood pressure test, including taking your blood pressure at home.","org":"NHS","keep":false},"https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings/when-to-call-911-for-high-blood-pressure":{"url":"https://www.nice.org.uk/guidance/ng136/chapter/Recommendations","t":"NG136: Hypertension in adults, section 1.5 on when to refer for specialist review.","org":"NICE","keep":false},"https://www.heart.org/en/health-topics/heart-attack/warning-signs-of-a-heart-attack":{"url":"https://www.nhs.uk/conditions/heart-attack/","t":"Heart attack: symptoms and emergency signs.","org":"NHS","keep":false},"https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support":{"url":"https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-basic-life-support-guidelines","t":"Adult basic life support guidelines (2025).","org":"Resuscitation Council UK","keep":false},"https://cpr.heart.org/en/resources/what-is-cpr":{"url":"https://www.benhvien108.vn/tin-tong-hop/phat-hien-va-xu-tri-truong-hop-ngung-tuan-hoan-ngoai-vien.htm","t":"Phát hiện và xử trí trường hợp ngừng tuần hoàn ngoại viện.","org":"Bệnh viện Trung ương Quân đội 108","keep":false},"https://www.fhft.nhs.uk/patients-and-visitors/patient-information-library/having-lung-function-tests/submit/7561":{"url":"https://www.qvh.nhs.uk/wp-content/uploads/2023/09/Your-Spirometry-and-FeNO-tests-at-QVH-CDC-0590-.pdf","t":"Your spirometry and FeNO tests.","org":"Queen Victoria Hospital NHS","keep":false},"https://www.kidney.org/kidney-topics/fluid-overload-dialysis-patient":{"url":"https://www.niddk.nih.gov/health-information/kidney-disease/kidney-failure/hemodialysis/eating-nutrition","t":"Eating & Nutrition for Hemodialysis: fluid intake and weight.","org":"NIDDK","keep":false},"https://kdigo.org/guidelines/ckd-mbd/":{"url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC6340919/","t":"2017 Clinical Practice Guideline Update for CKD–Mineral and Bone Disorder.","org":"KDIGO","keep":false},"https://ydct.moh.gov.vn/static/files/uploads/bec97baf7acd25948bb814f6c5c2990f16f46ee453f0d23dd0b83fa8b85622ba.pdf#page=47":{"url":"https://bvcdn.org.vn/wp-content/uploads/2024/11/Tai-lieu-chuyen-mon-H-ng-d-n-ch-Dinh-d-ng-cho-cac-b-nh-ly-h-tieu-hoa.signed.pdf","t":"3558/QĐ-BYT (2024): Hướng dẫn chế độ dinh dưỡng cho các bệnh lý hệ tiêu hóa, phần hội chứng ruột kích thích.","org":"Bộ Y tế / Viet Nam Ministry of Health","keep":false}};
  var ntReferenceAlternativeSlotsDec18 = {"vi/phong-te-nga-khi-nam-vien":["https://www.ahrq.gov/sites/default/files/publications/files/fallpxtoolkit.pdf"],"vi/dai-thao-duong":["https://doi.org/10.2337/dc26-S006","https://doi.org/10.2337/dc26-S009"],"vi/nhoi-mau-co-tim":["https://www.heart.org/en/about-us/heart-attack-and-stroke-symptoms"],"vi/liet-mat-ngoai-bien":["https://www.stroke.org/en/about-stroke/stroke-symptoms"],"vi/suy-tim-theo-doi-tai-nha":["https://www.heart.org/en/health-topics/heart-failure/warning-signs-of-heart-failure/managing-heart-failure-symptoms"],"vi/chuan-bi-do-chuc-nang-ho-hap-feno":["https://www.geh.nhs.uk/patients-and-visitors/patients/patient-leaflets/fractional-exhaled-nitric-oxide-feno"],"vi/phuc-hoi-sau-dot-quy-tai-nha":["https://www.stroke.org/en/life-after-stroke/stroke-rehab/post-stroke-rehabilitation","https://www.stroke.org/en/about-stroke/stroke-symptoms"],"vi/ro-hau-mon":["https://fascrs.org/Web/Patients/Diseases-and-Conditions/A-Z/Abscess-and-Fistula-Expanded-Information.aspx"],"vi/ap-xe-hau-mon":["https://fascrs.org/Web/Patients/Diseases-and-Conditions/A-Z/Abscess-and-Fistula-Expanded-Information.aspx"],"vi/chan-rang-con-sot":["https://www.england.nhs.uk/long-read/oral-surgery-clinical-standard/"],"vi/nang-nguon-goc-rang":["https://www.england.nhs.uk/long-read/oral-surgery-clinical-standard/"],"vi/gay-dau-tren-xuong-chay":["https://www.orthoinfo.org/bodypart/kneelower-leg/fractures-of-the-proximal-tibia-shinbone"],"vi/phuc-hoi-sau-gay-dau-duoi-xuong-quay":["https://www.uhsussex.nhs.uk/resources/distal-radius-fractures-virtual-hand-fracture-clinic/"],"en/phong-te-nga-khi-nam-vien":["https://www.ahrq.gov/sites/default/files/publications/files/fallpxtoolkit.pdf"],"en/phong-loet-ti-de":["https://www.uhsussex.nhs.uk/resources/pressure-ulcer-pressure-sore-prevention/"],"en/tang-huyet-ap":["https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings/monitoring-your-blood-pressure-at-home","https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings/when-to-call-911-for-high-blood-pressure"],"en/dai-thao-duong":["https://doi.org/10.2337/dc26-S006","https://doi.org/10.2337/dc26-S009"],"en/nhoi-mau-co-tim":["https://www.heart.org/en/health-topics/heart-attack/warning-signs-of-a-heart-attack"],"en/ngung-tim-ep-tim":["https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support","https://cpr.heart.org/en/resources/what-is-cpr"],"en/suy-tim-theo-doi-tai-nha":["https://www.heart.org/en/health-topics/heart-failure/warning-signs-of-heart-failure/managing-heart-failure-symptoms"],"en/chuan-bi-do-chuc-nang-ho-hap-feno":["https://www.geh.nhs.uk/patients-and-visitors/patients/patient-leaflets/fractional-exhaled-nitric-oxide-feno","https://www.fhft.nhs.uk/patients-and-visitors/patient-information-library/having-lung-function-tests/submit/7561"],"en/phuc-hoi-sau-dot-quy-tai-nha":["https://www.stroke.org/en/life-after-stroke/stroke-rehab/post-stroke-rehabilitation","https://www.stroke.org/en/about-stroke/stroke-symptoms"],"en/phu-phoi-va-qua-tai-dich":["https://www.kidney.org/kidney-topics/fluid-overload-dialysis-patient"],"en/ha-canxi-mau":["https://kdigo.org/guidelines/ckd-mbd/"],"en/chan-rang-con-sot":["https://www.england.nhs.uk/long-read/oral-surgery-clinical-standard/"],"en/nang-nguon-goc-rang":["https://www.england.nhs.uk/long-read/oral-surgery-clinical-standard/"],"en/gay-dau-tren-xuong-chay":["https://www.orthoinfo.org/bodypart/kneelower-leg/fractures-of-the-proximal-tibia-shinbone"],"en/phuc-hoi-sau-gay-dau-duoi-xuong-quay":["https://www.uhsussex.nhs.uk/resources/distal-radius-fractures-virtual-hand-fracture-clinic/"],"en/dau-bung-thay-doi-di-tieu":["https://ydct.moh.gov.vn/static/files/uploads/bec97baf7acd25948bb814f6c5c2990f16f46ee453f0d23dd0b83fa8b85622ba.pdf#page=47"],"km/phong-te-nga-khi-nam-vien":["https://www.ahrq.gov/sites/default/files/publications/files/fallpxtoolkit.pdf"],"km/dai-thao-duong":["https://doi.org/10.2337/dc26-S006","https://doi.org/10.2337/dc26-S009"],"km/nhoi-mau-co-tim":["https://www.heart.org/en/about-us/heart-attack-and-stroke-symptoms"],"km/suy-tim-theo-doi-tai-nha":["https://www.heart.org/en/health-topics/heart-failure/warning-signs-of-heart-failure/managing-heart-failure-symptoms"],"km/chuan-bi-do-chuc-nang-ho-hap-feno":["https://www.geh.nhs.uk/patients-and-visitors/patients/patient-leaflets/fractional-exhaled-nitric-oxide-feno"],"km/phuc-hoi-sau-dot-quy-tai-nha":["https://www.stroke.org/en/life-after-stroke/stroke-rehab/post-stroke-rehabilitation","https://www.stroke.org/en/about-stroke/stroke-symptoms"],"km/ro-hau-mon":["https://fascrs.org/Web/Patients/Diseases-and-Conditions/A-Z/Abscess-and-Fistula-Expanded-Information.aspx"],"km/ap-xe-hau-mon":["https://fascrs.org/Web/Patients/Diseases-and-Conditions/A-Z/Abscess-and-Fistula-Expanded-Information.aspx"],"km/phu-phoi-va-qua-tai-dich":["https://www.kidney.org/kidney-topics/fluid-overload-dialysis-patient"],"km/chan-rang-con-sot":["https://www.england.nhs.uk/long-read/oral-surgery-clinical-standard/"],"km/nang-nguon-goc-rang":["https://www.england.nhs.uk/long-read/oral-surgery-clinical-standard/"],"km/gay-dau-tren-xuong-chay":["https://www.orthoinfo.org/bodypart/kneelower-leg/fractures-of-the-proximal-tibia-shinbone"],"km/phuc-hoi-sau-gay-dau-duoi-xuong-quay":["https://www.uhsussex.nhs.uk/resources/distal-radius-fractures-virtual-hand-fracture-clinic/"],"km/dau-bung-thay-doi-di-tieu":["https://ydct.moh.gov.vn/static/files/uploads/bec97baf7acd25948bb814f6c5c2990f16f46ee453f0d23dd0b83fa8b85622ba.pdf#page=47"]};
  function applyNtReferenceAlternativesDec18(art, slug, lang) {
    var scoped = ntReferenceAlternativeSlotsDec18[lang + "/" + slug];
    if (!scoped || !art || !Array.isArray(art.refs)) return art;
    var seen = new Set(), result = [];
    function push(r) {
      var k = typeof r === "string" ? r : r.url || r.t;
      if (!seen.has(k)) { seen.add(k); result.push(r); }
    }
    art.refs.forEach(function (r) {
      if (!r || typeof r !== "object" || scoped.indexOf(r.url) === -1) { if (r) push(r); return; }
      var next = ntReferenceAlternativesDec18[r.url];
      if (!next) return;
      if (next.keep) push(r);
      if (!next.t) { push(Object.assign({}, r, {url:next.url})); return; }
      // The title and publisher must change together, without carrying old link labels.
      push({url:next.url,t:next.t,org:next.org});
    });
    return result.length ? Object.assign({},art,{refs:result}) : art;
  }
  // Prefer the original documents for these pilot articles.
  var ntPilotPrimaryReferences = {"rua-tay-dung-cach":[["https://syt.dongnai.gov.vn/vi/van-ban/detail/Huong-dan-thuc-hanh-ve-sinh-tay-trong-cac-co-so-kham-benh-chua-benh-735/","3916/QĐ-BYT","Bộ Y tế (2017): Hướng dẫn thực hành vệ sinh tay trong các cơ sở khám bệnh, chữa bệnh.","Viet Nam Ministry of Health (2017): Hand hygiene in healthcare facilities.","ក្រសួងសុខាភិបាលវៀតណាម (2017)៖ សេចក្តីណែនាំអំពីអនាម័យដៃក្នុងមូលដ្ឋានសុខាភិបាល។"]],"cac-buoc-di-kham-benh":[["https://bvyhoccotruyenhatinh.vn/images/vanban/QD1313BYT%20%281%29.pdf","1313/QĐ-BYT","Bộ Y tế (2013): Hướng dẫn quy trình khám bệnh tại Khoa Khám bệnh của bệnh viện.","Viet Nam Ministry of Health (2013): Guidance on hospital outpatient visit procedures.","ក្រសួងសុខាភិបាលវៀតណាម (2013)៖ សេចក្តីណែនាំអំពីដំណើរការពិនិត្យជំងឺនៅផ្នែកពិនិត្យជំងឺក្រៅនៃមន្ទីរពេទ្យ។"],["https://vanban.chinhphu.vn/?docid=207396&pageid=27160","15/2023/QH15","Quốc hội (2023): Luật Khám bệnh, chữa bệnh, Điều 3 về các trường hợp được ưu tiên.","National Assembly (2023): Law on Medical Examination and Treatment, Article 3 on priority groups.","រដ្ឋសភាវៀតណាម (2023)៖ ច្បាប់ស្តីពីការពិនិត្យ និងព្យាបាលជំងឺ មាត្រា 3 ស្តីពីក្រុមដែលមានអាទិភាព។"]]};
  function addNtPilotPrimaryReferences(art, slug, lang) {
    if (!art || !Array.isArray(art.refs) || !Object.prototype.hasOwnProperty.call(ntPilotPrimaryReferences, slug)) return art;
    var sources = ntPilotPrimaryReferences[slug];
    var labelIndex = {vi:2,en:3,km:4}[lang];
    if (!labelIndex) return art;
    return Object.assign({}, art, {refs:sources.map(function (source) {
      return {url:source[0], t:source[1] + " · " + source[labelIndex], org:source[1]};
    }).concat(art.refs.filter(function (r) {
      var label = typeof r === "string" ? r : (r && r.t || "");
      return !sources.some(function (source) { return (r && r.url === source[0]) || label.indexOf(source[1]) !== -1; });
    }))});
  }
  function relatedGdskTopics(tp) {
    // Editorial associations, not personal clinical recommendations.
    var sets=[
      ["phong-te-nga-khi-nam-vien","phong-te-nga-nguoi-cao-tuoi-tai-nha","phong-loet-ti-de","loang-xuong-phong-gay-xuong","chong-mat"],
      ["nhan-biet-som-dot-quy","phuc-hoi-sau-dot-quy-tai-nha","tang-huyet-ap","chong-mat","nhoi-mau-co-tim"],
      ["tiem-chung-dung-lich","theo-doi-tre-sau-tiem-chung","soi","thuy-dau","quai-bi"],
      ["dai-thao-duong","ha-duong-huyet-nhan-biet-va-xu-tri","dinh-duong-cho-nguoi-benh","roi-loan-mo-mau"],
      ["cham-soc-vet-mo-tai-nha","chuan-bi-truoc-mo","cham-soc-vet-thuong-nho-va-ngay-cat-chi","cham-soc-bo-bot"],
      ["rua-tay-dung-cach","an-toan-nguoi-benh","dung-thuoc-an-toan","dung-khang-sinh-dung-cach"],
      ["nuoi-con-bang-sua-me","dau-hieu-nguy-hiem-khi-mang-thai","chuan-bi-mang-thai"],
      ["sot-o-tre-em-xu-tri-tai-nha","tay-chan-mieng-o-tre","tieu-chay-cap-o-tre-bu-nuoc-bang-ors","soi"]
    ];
    var preferred=new Set();
    sets.forEach(function(group){if(group.includes(tp.slug))group.forEach(function(s){preferred.add(s);});});
    var unitSet=new Set(tp.khoa?unitTopics(tp.khoa).map(function(t){return t.slug;}):[]);
    var common=new Set(["benh","nguoi","cham","soc","khi","cach","dung","tai","nha","dau","hieu","nen","nhan","biet","nhung","truoc","sau","phong","ngua"]);
    function keys(t){return new Set(normalizedSearch(t.slug.replace(/-/g," ")).split(" ").filter(function(w){return w.length>2&&!common.has(w);}));}
    var base=keys(tp);
    return DATA.gdsk.topics.filter(function(x){return x.slug!==tp.slug;}).map(function(x){
      var overlap=Array.from(keys(x)).filter(function(w){return base.has(w);}).length;
      return {item:x,score:(preferred.has(x.slug)?120:0)+(unitSet.has(x.slug)?24:0)+(x.group===tp.group?18:0)+overlap*14};
    }).filter(function(r){return r.score>0;}).sort(function(a,b){return b.score-a.score||a.item.slug.localeCompare(b.item.slug);}).slice(0,3).map(function(r){return r.item;});
  }
  function appendRelatedArticles(tp) {
    var items=relatedGdskTopics(tp);
    if(!items.length)return;
    var list=el("ul",{class:"nt-related-list"},items.map(function(x){
      return el("li",{},[el("a",{href:"#/gdsk/"+x.slug,text:clinicTopicTitle(x)})]);
    }));
    pageView.appendChild(el("section",{class:"nt-related-articles","aria-labelledby":"nt-related-heading"},[
      el("h2",{id:"nt-related-heading",text:chooseCopy("Bài viết liên quan","Related health articles","អត្ថបទសុខភាពពាក់ព័ន្ធ")}),list
    ]));
  }
  function renderGdskPage(slug) {
    var tp = DATA.gdsk.topics.filter(function (x) { return x.slug === slug; })[0];
    var g = DATA.gdsk.groups[tp.group];
    pageView.textContent = "";
    pageView.classList.remove("art-v2");
    var unitNav = unitArticleNav(tp);
    if (unitNav) pageView.appendChild(unitNav);
    pageView.appendChild(el("span", { class: "tag", style: "--c:" + g.color, text: tr(g.label) }));
    pageView.appendChild(el("h1", Object.assign({ class: "page-title", text: tr(tp.title) }, exactHandwashVietnamese(slug))));
    var owner = unitByName(tp.khoa);
    if (tp.khoa) pageView.appendChild(el("p", Object.assign({ class: "gdsk-khoa" }, exactHandwashVietnamese(slug)), [
      document.createTextNode(L("Khoa, phòng phụ trách: ", "Responsible department: ")),
      owner ? el("a", { href: "#/khoa/" + owner.u.page, text: tr(tp.khoa) + L(" (xem giới thiệu)", " (view intro)") }) : document.createTextNode(tr(tp.khoa)),
    ]));
    var approvedFive = fiveGdskArticle(slug);
    var art = approvedFive || tp.article;
    var neonatal = window.PULSE_NEONATAL_ARTICLES && window.PULSE_NEONATAL_ARTICLES[slug] && window.PULSE_NEONATAL_ARTICLES[slug][state.lang];
    if (state.lang === "vi" && window.PULSE_PHCN_ARTICLES_VI && Object.prototype.hasOwnProperty.call(window.PULSE_PHCN_ARTICLES_VI, tp.slug)) art = window.PULSE_PHCN_ARTICLES_VI[tp.slug];
    var lab = window.PULSE_LAB_UPDATE;
    var labArt = lab && tp.slug === lab.slug && lab.byLang[state.lang] && lab.byLang[state.lang].article;
    var kmArt = labArt || (window.PULSE_GDSK_KM && window.PULSE_GDSK_KM[tp.slug]);
    if (labArt) art = labArt;
    if (state.lang === "km" && art && kmArt) art = Object.assign({}, art, kmArt);
    if (state.lang === "km" && art && slug === "dau-lung-tap-luyen-an-toan" && art.heading === "Giữ vận động nhẹ, tập theo khả năng và biết lúc nào cần đi khám.") {
      art = Object.assign({}, art, {heading:"បន្តធ្វើចលនាស្រាលៗ ហាត់ប្រាណតាមសមត្ថភាព និងដឹងថាពេលណាគួរទៅពិនិត្យ។"});
    }
    if (state.lang === "km" && art && slug === "phuc-hoi-sau-dot-quy-tai-nha" && art.heading === "Tập theo kế hoạch cá nhân. Trước khi về, người nhà nên được thực hành cách hỗ trợ và làm thử lại trước mặt nhân viên y tế.") {
      art = Object.assign({}, art, {heading:"ហាត់ប្រាណតាមផែនការផ្ទាល់ខ្លួន។ មុនត្រឡប់ទៅផ្ទះ សមាជិកគ្រួសារគួរអនុវត្តរបៀបជួយអ្នកជំងឺ និងសាកល្បងធ្វើម្ដងទៀតនៅចំពោះមុខបុគ្គលិកសុខាភិបាល។"});
    }
    if (state.lang === "en" && art && tp.slug === "cac-buoc-di-kham-benh") {
      art = Object.assign({}, art, {
        remember: art.remember.map(tr),
        sections: art.sections.map(function (sec, i) {
          if (i !== 1) return sec;
          return Object.assign({}, sec, { h: tr(sec.h),
            blocks: sec.blocks.map(function (block) {
              return block.items ? Object.assign({}, block, {items: block.items.map(tr)}) : block;
            })
          });
        })
      });
    }
    var strokeUrgent = tp.slug === "nhan-biet-som-dot-quy" ? {"vi":{"h":"Nghi đột quỵ: gọi 115 ngay","blocks":[{"p":"Nếu đột ngột méo miệng, yếu hoặc tê tay chân một bên, nói khó, mất thăng bằng hoặc nhìn mờ, hãy gọi 115 ngay, kể cả khi triệu chứng đã hết. Ghi lại giờ bắt đầu hoặc lần cuối người bệnh còn bình thường. Không tự lái xe, không cho người bệnh ăn uống, không cạo gió hay chích máu đầu ngón tay."}]},"en":{"h":"Suspect a stroke? Call 115 immediately","blocks":[{"p":"Call 115 immediately for sudden facial drooping, weakness or numbness in an arm or leg on one side, trouble speaking, loss of balance or blurred vision, even if the symptoms go away. Note when they began or when the person was last known to be well. Do not drive yourself. Do not give the person food or drink, scrape their skin, or prick their fingertips."}]},"km":{"h":"សង្ស័យដាច់សរសៃឈាមខួរក្បាល៖ ទូរសព្ទទៅលេខ 115 ភ្លាមៗ","blocks":[{"p":"បើមុខធ្លាក់មួយចំហៀងភ្លាមៗ ដៃឬជើងខ្សោយឬស្ពឹកមួយចំហៀង និយាយពិបាក បាត់លំនឹង ឬមើលមិនច្បាស់ សូមទូរសព្ទទៅលេខ 115 ភ្លាមៗ ទោះបីរោគសញ្ញាបាត់ទៅវិញក៏ដោយ។ កត់ម៉ោងដែលរោគសញ្ញាចាប់ផ្ដើម ឬម៉ោងចុងក្រោយដែលអ្នកជំងឺនៅធម្មតា។ កុំបើកបរដោយខ្លួនឯង។ កុំឱ្យអ្នកជំងឺញ៉ាំ ឬផឹក កុំកោសខ្យល់ និងកុំចាក់ចុងម្រាមដៃឱ្យចេញឈាម។"}]}}[state.lang] : null;
    var revisedEnglish = state.lang === "en" && window.PULSE_EN_EMERGENCY_FULL && window.PULSE_EN_EMERGENCY_FULL[slug];
    if (revisedEnglish) {
      art = revisedEnglish.article;
      pageView.querySelector(".page-title").textContent = revisedEnglish.title;
    }
    if (state.lang === "en" && art && !labArt && !neonatal && !revisedEnglish && !approvedFive) {
      var ens = window.PULSE_GDSK_EN_URGENT && window.PULSE_GDSK_EN_URGENT[tp.slug];
      var hasEnUrgent = !!(strokeUrgent || (ens && art.urgent && ens[0] === JSON.stringify(art.urgent)));
      pageView.appendChild(el("p", { class: "art-pending", lang: "en", text: hasEnUrgent ?
        "Partial English translation: the emergency advice below is in English. The full article and some resources remain in Vietnamese." :
        "This article is not fully translated into English. The main text and any untranslated emergency advice are in Vietnamese. If you need help understanding it, ask your care team." }));
      if (hasEnUrgent && !strokeUrgent) art = Object.assign({}, art, { urgent: ens[1] });
    }
    if (state.lang === "km" && art && !kmArt && !neonatal && !approvedFive) {
      pageView.appendChild(el("p", { class: "art-pending", lang: "km", text: KM["Bản tiếng Khmer đầy đủ của bài này chưa có. Nội dung bên dưới bằng tiếng Việt. Nếu cần hỗ trợ, xin hỏi điều dưỡng hoặc gọi 0296 3562 357."] }));
    }
    if (art && strokeUrgent) art = Object.assign({}, art, { urgent: strokeUrgent });
    if (neonatal) art = neonatal.article;
    var afterVax = slug === "theo-doi-tre-sau-tiem-chung" && art ? afterVaccination[state.lang] : null;
    if (afterVax) {
      var av = afterVax;
      var summary = av.signs + " " + av.onsite + " " + av.offsite;
      var sections = art.sections.map(function (sec) {
        return Object.assign({}, sec, {blocks:sec.blocks.map(function (block) {
          return block.note && /0296 3562 357/.test(block.note) ? {note:av.prompt + " " + av.contact} : block;
        })});
      });
      var remembered = state.lang === "en" ? art.remember : [av.reminder,art.remember[1],av.onsite + " " + av.offsite];
      var check = art.quiz.map(function (q,i) {
        return Object.assign({},q,{a:i === 0 ? av.reminder : av.prompt + " " + av.signs + " " + av.onsite + " " + av.offsite});
      });
      var refs = av.refs.slice();
      if (state.lang === "en") refs.splice(2,0,art.refs[2]);
      art = Object.assign({},art,{
        urgent:{h:av.urgent,blocks:[{p:summary},{p:av.ed}]},
        refs:refs, sections:sections, remember:remembered, quiz:check
      });
    }
    art = updateArticleSourcesDec18(art, slug, state.lang);
    art = applyNtReferenceAlternativesDec18(art, slug, state.lang);
    art = addNtPilotPrimaryReferences(art, slug, state.lang);
    if (slug === "cum" && art && Array.isArray(art.refs) && (state.lang === "en" || state.lang === "km")) {
      var rsvUrl = "https://www.cdc.gov/rsv/infants-young-children/index.html";
      var rsvTitle = state.lang === "en" ? "CDC: RSV in infants and young children" : "CDC៖ RSV នៅទារក និងកុមារតូច";
      var hasRsv = false;
      var fluRefs = art.refs.map(function (ref) {
        if (!ref || ref.url !== rsvUrl) return ref;
        hasRsv = true;
        return Object.assign({}, ref, {t:rsvTitle});
      });
      if (!hasRsv) fluRefs.push({url:rsvUrl,t:rsvTitle,org:"CDC"});
      art = Object.assign({}, art, {refs:fluRefs});
    }
    if (state.lang === "km" && slug === "tre-moc-rang" && art && Array.isArray(art.refs)) {
      art = Object.assign({}, art, {refs:art.refs.map(function (r) {
        if (!r || typeof r !== "object" || r.url !== "https://www.health.nsw.gov.au/kidsfamilies/MCFhealth/Publications/blue-book-khmer-2017.pdf#page=87") return r;
        return {org:"Oral Health Victoria",t:"ពាក្យអំពីការដុះធ្មេញដំបូង — Tooth Tips 0–12 months (Khmer), p. 2",url:"https://www.ohv.org.au/__data/assets/pdf_file/0006/156948/DHSV_toothtips_0-12-months_Khmer.pdf#page=2"};
      })});
    }
    var knowledge = typeof window.PULSE_KNOWLEDGE === "function" ? window.PULSE_KNOWLEDGE(tp.slug, state.lang) : null;
    if (art && art.layout === "v2") {
      renderArticleV2(tp, art, g, knowledge);
    } else if (art) {
      appendOptionalBeforeQuiz(knowledge);
      var hero = el("div", { class: "art-hero", style: "--c:" + g.color }, [el("div", { class: "art-hero-ico" }), el("p", { class: "art-heading", text: art.heading || tr(tp.title) })]);
      hero.firstChild.innerHTML = gIcon(tp.icon, 56);
      pageView.appendChild(hero);
      pageView.appendChild(el("dl", { class: "art-info" }, [
        el("dt", { text: L("Đối tượng", "Audience") }), el("dd", { text: art.audience }),
        el("dt", { text: L("Mục tiêu", "Goal") }), el("dd", { text: art.goal }),
      ]));
      art.sections.forEach(function (sec, si) {
        var box = el("section", { class: "page-section art-section" }, [el("h2", { text: sec.h })]);
        sec.blocks.forEach(function (b) {
          if (b.p) box.appendChild(el("p", { text: b.p }));
          else if (b.items) box.appendChild(el(b.ordered ? "ol" : "ul", { class: b.ordered ? "art-steps" : "" }, b.items.map(function (s) { return el("li", { text: s }); })));
          else if (b.note) { var nt = el("p", { class: "art-note" }); nt.innerHTML = gIcon("alert", 22); nt.appendChild(document.createTextNode(b.note)); box.appendChild(nt); }
        });
        pageView.appendChild(box);
        if (si === 0 && tp.poster) pageView.appendChild(articlePoster(tp.poster, tp.slug));
      });
      if (art.key) pageView.appendChild(el("div", { class: "art-key" }, [el("strong", { text: L("Thông điệp cần nhớ", "Key message") }),
        el("ul", { class: "art-key-list" }, art.key.split(" · ").map(function (k) { var li = el("li"); li.innerHTML = gIcon("star", 18); li.appendChild(document.createTextNode(k.replace(/\.$/, ""))); return li; }))]));
    } else {
      appendOptionalBeforeQuiz(knowledge);
      pageView.appendChild(el("section", { class: "page-section" }, [
        el("h2", { text: L("Điều cần biết", "Key points") }),
        el("ul", {}, tp.points.map(function (s) { return el("li", { text: tr(s) }); })),
      ]));
      pageView.appendChild(el("p", { class: "art-pending", text: L("Bài truyền thông đầy đủ của chủ đề này đang được biên soạn theo cấu trúc chung và sẽ đăng sau khi bác sĩ duyệt.", "The full article for this topic is being prepared and will be published after medical review.") }));
    }
    if (knowledge && (!art || art.layout !== "v2")) pageView.appendChild(knowledge.post);
    if (tp.files && tp.files.length) {
      pageView.appendChild(el("section", { class: "page-section" }, [
        el("h2", { text: L("Tài liệu tải về", "Downloads") }),
        el("ul", {}, tp.files.map(function (f) { return el("li", {}, [el("a", { href: f.url, target: "_blank", rel: "noopener noreferrer", text: tr(f.name) })]); })),
      ]));
    }
    if (art && art.layout !== "v2" && art.refs && art.refs.length) {
      pageView.appendChild(el("section", { class: "page-section art-refs" }, [
        el("h2", { text: L("Tài liệu tham khảo", "References") }),
        el("ol", {}, art.refs.map(function (r) { return el("li", { text: r }); })),
        el("p", { class: "art-meta", text: articleMetadata(tp, art, false) }),
      ]));
    }
    var also = unitsOfTopic(tp);
    if (also.length) pageView.appendChild(el("p", { class: "unit-also" }, [document.createTextNode(L("Bài này cũng có trong mục lục của: ", "Also listed by: "))].concat([].concat.apply([], also.map(function (u, i) { return [i ? document.createTextNode(", ") : null, el("a", { href: "#/khoa/" + u.page, text: tr(u.name) })].filter(Boolean); })))));
    if (owner) {
      var rich = DATA.khoa && DATA.khoa[owner.u.page];
      pageView.appendChild(el("section", { class: "page-section unit-card" }, [
        el("p", { class: "unit-card-kicker", text: L("Đơn vị phụ trách bài viết", "Unit responsible for this article") }),
        el("h2", { text: tr(owner.u.name) }),
        el("p", { text: rich && rich.intro ? unitProfileText(owner.u.page, rich.intro) : tr(owner.u.desc) }),
        (DATA.huongdan && (DATA.huongdan.show.all.indexOf(owner.g.group) >= 0 || DATA.huongdan.show.all.indexOf(owner.g.group + ":" + owner.u.page) >= 0)) ? el("p", { class: "unit-card-note", text: L("Trang giới thiệu có: nội quy khoa, quyền lợi bảo hiểm y tế, hướng dẫn khi nhập viện, trong khi nằm viện và khi ra viện.", "The unit page includes ward rules, health insurance benefits and admission, inpatient and discharge guidance.") }) : null,
      ]));
    }
    var qrImg = el("img", { loading:"lazy", decoding:"async", alt: L("Mã QR mở trang ", "QR code opening the page ") + tr(tp.title), width: "180", height: "180" });
    var qrHint = el("p", { text: L("Quét mã để mở lại trang này trên điện thoại. Khoa có thể in mã này lên tờ bướm, poster.", "Scan to reopen this page on your phone. Wards can print this code on leaflets and posters.") });
    qrImg.addEventListener("error", function () { qrImg.remove(); qrHint.remove(); });
    qrImg.src = "img/qr/gdsk-" + tp.slug + ".png?v=20261216-share-qr";
    var qrLinkText = {vi:"Mở hoặc chia sẻ bài này", en:"Open or share this article", km:"បើក ឬចែករំលែកអត្ថបទនេះ"};
    var topicLink = new URL("#/gdsk/" + tp.slug, location.origin + location.pathname).href;
    pageView.appendChild(el("section", { class: "page-section gdsk-qr" }, [
      el("h2", { text: L("Mã QR của chủ đề", "QR code for this topic") }),
      qrImg,
      qrHint,
      el("p", {}, [el("a", { href: topicLink, text: qrLinkText[state.lang] })]),
      el("p", { class: "qr-phone" }, [document.createTextNode(L("Không quét được mã? Gọi ", "Can't scan? Call ")), el("a", { href: "tel:02963562357", text: "0296 3562 357" }), document.createTextNode(L(" (tổng đài 24/24)", " (24/7 switchboard)"))]),
    ]));
    pageView.appendChild(el("p", { class: "page-note", text: afterVax ? afterVax.footer : L("Nội dung mang tính hướng dẫn chung, không thay thế chỉ định của bác sĩ. Khi có dấu hiệu nặng, đến bệnh viện, cơ sở y tế gần nhất ngay. Tổng đài: 0296 3562 357.", "General guidance only, not a substitute for medical advice. If warning signs appear, go to the nearest hospital or health facility immediately. Switchboard: 0296 3562 357.") }));
    if (unitNav) {
      var bottomNav = unitNav.cloneNode(true);
      pageView.appendChild(bottomNav);
      var referenceSection = pageView.querySelector(".art-refs");
      if (referenceSection) {
        referenceSection.id = "article-reference-section";
        referenceSection.tabIndex = -1;
        [unitNav, bottomNav].forEach(function (nav) {
          var button = el("button", {type:"button", class:"art-nav-control art-nav-secondary",
            "aria-controls":referenceSection.id, "data-article-source-jump":"",
            text:chooseCopy("Nguồn tham khảo", "References", "ឯកសារយោង")});
          var controls = nav.querySelector(".art-nav-controls");
          controls.insertBefore(button, controls.lastElementChild);
          button.addEventListener("click", function () {
            var collapsed = referenceSection.querySelector('.sec-toggle[aria-expanded="false"]');
            if (collapsed) collapsed.click();
            var details = referenceSection.querySelector("details");
            if (details) details.open = true;
            scrollToPageTarget(referenceSection);
          });
        });
      }
    }
    connectArticleAndPoster();
    linkPriorityArticleSection(slug);
    if (unitNav) {
      var urgent = pageView.querySelector(".art-urgent");
      if (urgent) urgent.after(unitNav);
      else {
        var readingTitle = pageView.querySelector(".art-head");
        if (readingTitle) readingTitle.after(unitNav);
      }
    }
    appendRelatedArticles(tp);
    document.title = tr(tp.title) + L(" — Điều dưỡng BV Nhật Tân", " — Nhat Tan Hospital Nursing");
  }

  // Trang Liên hệ: số điện thoại, Zalo, email, địa chỉ thành liên kết bấm được, nhấp nháy.
  function contactLine(txt, kind) {
    var a = function (href, label, ext) {
      return el("a", ext ? { class: "lh-link", href: href, target: "_blank", rel: "noopener", text: label } : { class: "lh-link", href: href, text: label });
    };
    if (kind === "map") return el("p", {}, [a("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Bệnh viện Đa khoa Nhật Tân, 32 Phạm Ngọc Thạch, Châu Đốc, An Giang"), txt, true)]);
    var li = el("li"), re = /(0\d{2,3}(?: ?\d){6,8})|([\w.+-]+@[\w-]+\.[\w.]+)|(\(có Zalo\)|\(also on Zalo\)|\(មាន Zalo\))/g, last = 0, m, phone = "";
    while ((m = re.exec(txt))) {
      if (m.index > last) li.appendChild(document.createTextNode(txt.slice(last, m.index)));
      if (m[1]) { phone = m[1].replace(/ /g, ""); li.appendChild(a("tel:" + phone, m[1])); }
      else if (m[2]) li.appendChild(a("mailto:" + m[2], m[2]));
      else li.appendChild(a("https://zalo.me/" + phone, m[3], true));
      last = re.lastIndex;
    }
    if (last < txt.length) li.appendChild(document.createTextNode(txt.slice(last)));
    return li;
  }

  var kmProfessional = {"guides":{"intro":"ការកែលម្អគុណភាព ការបណ្តុះបណ្តាល និងសុវត្ថិភាពអ្នកជំងឺ។","sections":[["ការកែលម្អគុណភាព","សំណុំឯកសារសម្រាប់លក្ខណៈវិនិច្ឆ័យគុណភាពចំនួន ៧ ក្នុងឆ្នាំ ២០២៦ តាមសេចក្តីសម្រេចលេខ 6858/QĐ-BYT៖ A2.1, A4.1, A4.2, C6.1, C6.2, C6.3 និង D2.4។","គម្រោងកែលម្អ៖ កម្មវិធីគ្រប់គ្រងផ្នែកគិលានុបដ្ឋាក និងរទេះសម្ភារៈចាក់ថ្នាំតាមស្តង់ដារ។","រាយការណ៍ និងវិភាគឧប្បត្តិហេតុវេជ្ជសាស្ត្រ តាមសារាចរណែនាំលេខ 43/2018/TT-BYT។"],["ការបណ្តុះបណ្តាល និងការពង្រឹងជំនាញ","ការប្រកួតជំនាញគិលានុបដ្ឋាក និងឆ្មប ឆ្នាំ ២០២៦៖ វិញ្ញាសាទ្រឹស្តី ១០០ សំណួរ នៅថ្ងៃទី ២២ ខែតុលា ឆ្នាំ ២០២៦។ ផ្នែកអនុវត្តមានអ្នកចូលរួម ៦៦ នាក់ ពីផ្នែក និងអង្គភាពចំនួន ១៤។","ការបណ្តុះបណ្តាលស្តីពីការគ្រប់គ្រងការឆ្លងមេរោគ ឆ្នាំ ២០២៦ (ផែនការលេខ 195/KH-BVNT) កិច្ចប្រជុំវិទ្យាសាស្ត្ររៀងរាល់ត្រីមាស និងការបណ្តុះបណ្តាលជំនាញទំនាក់ទំនង និងអាកប្បកិរិយា។","បញ្ជូនគិលានុបដ្ឋាកទៅសិក្សាក្រៅមន្ទីរពេទ្យ៖ វគ្គសង្គ្រោះបន្ទាន់ និងការព្យាបាលការពុលចំពោះកុមារ នៅមន្ទីរពេទ្យកុមារលេខ ១ ចាប់ពីថ្ងៃទី ១៩ ដល់ថ្ងៃទី ២៣ ខែតុលា ឆ្នាំ ២០២៦។"],["លទ្ធផល","ក្នុងការវាយតម្លៃដោយខ្លួនឯងឆ្នាំ ២០២៥ លក្ខណៈវិនិច្ឆ័យ C6.1 និង C6.3 សម្រេចបានកម្រិត ៤ ចំណែក C6.2 រក្សាបានកម្រិត ៤។","មន្ទីរពេទ្យតាមដានសូចនាករគុណភាពនៃការថែទាំគិលានុបដ្ឋាកចំនួន ១៣ និងរាយការណ៍ជារៀងរាល់ឆ្នាំ។"],["ដើម្បីសុវត្ថិភាព និងការពេញចិត្តរបស់អ្នកជំងឺ","រៀបចំកិច្ចប្រជុំជាប្រចាំរបស់ក្រុមប្រឹក្សាអ្នកជំងឺថ្នាក់មន្ទីរពេទ្យ និងទទួលដោះស្រាយមតិយោបល់អំពីការថែទាំ។","ផ្តល់ការថែទាំគ្រប់ជ្រុងជ្រោយ ប្រគល់ការទទួលខុសត្រូវថែទាំដោយសុវត្ថិភាព ផ្ទៀងផ្ទាត់អត្តសញ្ញាណអ្នកជំងឺឱ្យបានត្រឹមត្រូវ និងផ្តល់ការប្រឹក្សាអប់រំសុខភាព ពេលសម្រាកនៅមន្ទីរពេទ្យ និងពេលចេញពីមន្ទីរពេទ្យ។"]]},"daotao":{"sections":{"9":["ការស្រាវជ្រាវវិទ្យាសាស្ត្រឆ្នាំ ២០២៦","ការសិក្សាអំពីការផ្លាស់ប្តូរចំណេះដឹងរបស់អ្នកជំងឺ បន្ទាប់ពីទទួលការអប់រំសុខភាពតាមរយៈលេខកូដ QR នៅផ្នែកជំងឺឆ្លង៖ កំពុងដាក់ជូនក្រុមប្រឹក្សាវិទ្យាសាស្ត្រ និងបច្ចេកទេសពិនិត្យ។","ការសិក្សាវាយតម្លៃគុណភាពការតាមដាន និងថែទាំអ្នកជំងឺនៅតាមផ្នែកព្យាបាល៖ កំពុងដាក់ជូនក្រុមប្រឹក្សាវិទ្យាសាស្ត្រ និងបច្ចេកទេសពិនិត្យ។","លទ្ធផលស្រាវជ្រាវនឹងត្រូវផ្សព្វផ្សាយនៅទីនេះ បន្ទាប់ពីទទួលស្គាល់ជាផ្លូវការ។"]}}};
  var kmNursingAbout = {"title":"អំពីការងារគិលានុបដ្ឋាកនៅញ៉ាត់តឹន","intro":"ផ្នែកគិលានុបដ្ឋាកនៃមន្ទីរពេទ្យពហុព្យាបាល ញ៉ាត់តឹន គ្រប់គ្រងក្រុមគិលានុបដ្ឋាក ឆ្មប និងអ្នកបច្ចេកទេសសុខាភិបាលនៅក្នុងផ្នែក និងអង្គភាពចំនួន ១៩។ ផ្នែកនេះសហការជាមួយការិយាល័យរដ្ឋបាលចំនួន ៧ ក្នុងមន្ទីរពេទ្យដែលមានគ្រែចំនួន ២៤៥។","alt":"ទិដ្ឋភាពពីលើអាកាសនៃមន្ទីរពេទ្យពហុព្យាបាល ញ៉ាត់តឹន","caption":"មន្ទីរពេទ្យពហុព្យាបាល ញ៉ាត់តឹន","sections":[["តួនាទី និងភារកិច្ច","ផ្តល់យោបល់ជូននាយកមន្ទីរពេទ្យអំពីការរៀបចំ ការគ្រប់គ្រង ការដឹកនាំ និងការត្រួតពិនិត្យការងារគិលានុបដ្ឋាក ឆ្មប និងបច្ចេកទេសសុខាភិបាលទូទាំងមន្ទីរពេទ្យ ស្របតាមសារាចរណែនាំលេខ 31/2021/TT-BYT ចុះថ្ងៃទី ២៨ ខែធ្នូ ឆ្នាំ ២០២១ របស់ក្រសួងសុខាភិបាល។","រៀបចំ និងអនុវត្តផែនការការងារគិលានុបដ្ឋាកប្រចាំឆ្នាំ។","រៀបចំ ពិនិត្យឡើងវិញ និងធ្វើបច្ចុប្បន្នភាពនីតិវិធីបច្ចេកទេស និងនីតិវិធីថែទាំ ព្រមទាំងត្រួតពិនិត្យការអនុវត្តនៅតាមផ្នែក។","រៀបចំការអប់រំបន្ត កិច្ចប្រជុំវិទ្យាសាស្ត្រ និងការប្រកួតជំនាញសម្រាប់គិលានុបដ្ឋាក ឆ្មប និងអ្នកបច្ចេកទេសសុខាភិបាល។","តាមដានសូចនាករគុណភាពថែទាំ និងសហការគ្រប់គ្រងឧប្បត្តិហេតុវេជ្ជសាស្ត្រ និងសុវត្ថិភាពអ្នកជំងឺ។","ដឹកនាំការប្រឹក្សា និងអប់រំសុខភាព ព្រមទាំងចូលរួមក្នុងក្រុមប្រឹក្សាអ្នកជំងឺថ្នាក់មន្ទីរពេទ្យ។"],["ចំណុចខ្លាំង","សម្របសម្រួលបណ្តាញប្រធានគិលានុបដ្ឋាកនៅក្នុងផ្នែក និងអង្គភាពចំនួន ១៩។","ប្រើឧបករណ៍ឌីជីថលសម្រាប់ការគ្រប់គ្រងការងារគិលានុបដ្ឋាក រួមមានកម្មវិធីគ្រប់គ្រងផ្នែក និងបញ្ជីត្រួតពិនិត្យការអនុវត្តនីតិវិធីជាទម្រង់អេឡិចត្រូនិក។","រៀបចំ និងតាមដានសំណុំឯកសារសម្រាប់លក្ខណៈវិនិច្ឆ័យគុណភាពចំនួន ៧ ក្នុងឆ្នាំ ២០២៦។"],["បុគ្គលិក","ប្រធានផ្នែកគិលានុបដ្ឋាក៖ Võ Hồng Thái (CKIĐD)។","បណ្តាញគ្រប់គ្រង៖ ប្រធានគិលានុបដ្ឋាកនៅតាមផ្នែក និងអង្គភាពចំនួន ១៩ និងក្រុមត្រួតពិនិត្យការងារគិលានុបដ្ឋាក។"],["ទិសដៅអភិវឌ្ឍន៍","ពង្រីកការប្រើប្រាស់ប្រព័ន្ធឌីជីថលក្នុងការគ្រប់គ្រងគិលានុបដ្ឋាក និងកំណត់ត្រាថែទាំ ស្របតាមសារាចរណែនាំលេខ 32/2023/TT-BYT។","ផ្តល់ការថែទាំអ្នកជំងឺឱ្យបានគ្រប់ជ្រុងជ្រោយ តាមកម្រិតថែទាំដែលត្រូវការ និងលើកកម្ពស់លទ្ធផលតាមលក្ខណៈវិនិច្ឆ័យគុណភាពក្រុម C6។","អភិវឌ្ឍការស្រាវជ្រាវផ្នែកគិលានុបដ្ឋាក គំនិតផ្តួចផ្តើមកែលម្អ និងការអនុវត្តផ្អែកលើភស្តុតាង។"]]};
  function kmAboutPage(page) {
    if (state.lang !== "km") return page;
    var z = kmNursingAbout;
    var set = function(o, km) { return Object.assign({},o,{km: km}); };
    return Object.assign({},page,{title:set(page.title,z.title),intro:set(page.intro,z.intro),
      cover:Object.assign({},page.cover,{alt:set(page.cover.alt,z.alt),caption:set(page.cover.caption,z.caption)}),
      sections:page.sections.map(function(s,i) {return Object.assign({},s,{h:set(s.h,z.sections[i][0]),items:set(s.items,z.sections[i].slice(1))});})
    });
  }
  var kmTraining = {"intro":"ផ្នែកគិលានុបដ្ឋាករៀបចំការបណ្តុះបណ្តាលបន្ត និងការវាយតម្លៃជំនាញអនុវត្ត ព្រមទាំងលើកទឹកចិត្តឱ្យមានការស្រាវជ្រាវវិទ្យាសាស្ត្រ និងគំនិតផ្តួចផ្តើមកែលម្អ ដើម្បីលើកកម្ពស់គុណភាពថែទាំអ្នកជំងឺ។","sections":[{"h":"ការបណ្តុះបណ្តាល និងវគ្គបំប៉នជំនាញឆ្នាំ 2026","items":["វគ្គបណ្តុះបណ្តាលអំពីការគ្រប់គ្រងការឆ្លងមេរោគសម្រាប់បុគ្គលិកទូទាំងមន្ទីរពេទ្យ ថ្ងៃទី 1 និងទី 2 ខែកក្កដា ឆ្នាំ 2026 មានអ្នកចូលរួមប្រមាណ 195 នាក់។","ការប្រឡងជំនាញអនុវត្តផ្នែកគិលានុបដ្ឋាក និងឆ្មប ឆ្នាំ 2026។","វគ្គបណ្តុះបណ្តាល «ជំនាញទំនាក់ទំនង និងក្រមប្រតិបត្តិក្នុងបរិស្ថានឌីជីថល» សម្រាប់បុគ្គលិកទាំងអស់ នៅថ្ងៃទី 04/11/2026។","បញ្ជូនគិលានុបដ្ឋាកទៅសិក្សាក្រៅមន្ទីរពេទ្យ រួមទាំងវគ្គសង្គ្រោះបន្ទាន់កុមារនៅមន្ទីរពេទ្យកុមារលេខ 1 (ខែ 10 ឆ្នាំ 2026)។","ការបណ្តុះបណ្តាលបន្តតាមអនឡាញសម្រាប់គិលានុបដ្ឋាក ឆ្មប និងអ្នកបច្ចេកទេសវេជ្ជសាស្ត្រ ដូចជាវគ្គស្ដីពីកំណត់ត្រាវេជ្ជសាស្ត្រអេឡិចត្រូនិក តាមសារាចរណែនាំលេខ 32/2023/TT-BYT។"]},{"h":"កម្មវិធីអនុវត្តគ្លីនិកសម្រាប់គិលានុបដ្ឋាក ឆ្មប អ្នកបច្ចេកទេសវេជ្ជសាស្ត្រ និងជំនួយការវេជ្ជបណ្ឌិត (Y sĩ)","p":"ផ្នែកនីមួយៗបានរៀបចំកម្មវិធីអនុវត្តគ្លីនិកសរុបចំនួន 7 កម្មវិធី ហើយផ្នែកគិលានុបដ្ឋាកបានចងក្រង (ធ្វើបច្ចុប្បន្នភាព 28/11/2026)។ កម្មវិធីទាំងនេះមាន 192 ប្រធានបទ សរុប 1,626 ម៉ោង។ មានវិធីបង្រៀនពីរ៖ ការណែនាំផ្ទាល់ពេលអនុវត្ត និងវគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។"},{"h":"ផ្នែកកុមារ៖ 24 ប្រធានបទ 160 ម៉ោង","p":"អ្នកណែនាំការអនុវត្ត៖ CNĐD. Ngô Thị Ngọc.","items":["នីតិវិធីទទួលអ្នកជំងឺចូលសម្រាកនៅផ្នែកកុមារ៖ 8 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីទទួលអ្នកជំងឺនៅគ្លីនិកកុមារ៖ 8 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការណែនាំអំពីកំណត់ត្រាវេជ្ជសាស្ត្រអេឡិចត្រូនិក៖ 40 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីឱ្យអ្នកជំងឺចេញពីមន្ទីរពេទ្យនៅផ្នែកកុមារ៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីយកឈាមពីសរសៃឈាមតូច ដើម្បីវាស់ជាតិស្ករក្នុងឈាមនៅក្បែរគ្រែអ្នកជំងឺ៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីប្រើថ្នាំសណ្តំ និងថ្នាំញៀន៖ 2 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីចែកចាយថ្នាំប្រចាំថ្ងៃ៖ 2 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីបញ្ចូលកោសិកាឈាមក្រហមខាប់ និងឈាមទាំងមូល៖ 8 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីព្យាបាលអាការៈលឿងដោយពន្លឺ៖ 8 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីផ្តល់ថ្នាំ Diazepam តាមរន្ធគូថ៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីប្រើម៉ាស៊ីនបង្កើតអ័ព្ទថ្នាំសម្រាប់ស្រូបដង្ហើម៖ 8 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីប្រើម៉ាស៊ីនបូមសឺរាំងអគ្គិសនី៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីប្រើម៉ាស៊ីនបូមសារធាតុរាវសម្រាប់បញ្ចូលតាមសរសៃឈាម៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីចាក់ថ្នាំតាមសន្ទះនៃបំពង់សរសៃឈាមដែលបានដាក់រួច៖ 8 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីបញ្ចូលសារធាតុរាវតាមសរសៃឈាមដោយមិនប្រើម៉ាស៊ីនបូម៖ 8 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីយកឈាមពីសរសៃឈាមតូច ដើម្បីវាស់ភាគរយកោសិកាឈាមក្រហមដោយបង្វិលបំបែក៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំអ្នកជំងឺគ្រុនឈាម៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺជំងឺដៃ ជើង និងមាត់៖ 4 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺរលាកសួត៖ 4 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺរលាកក្រពះ ពោះវៀនតូច និងពោះវៀនធំ៖ 4 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺកញ្ជ្រឹល៖ 4 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺប្រកាច់ដោយសារគ្រុនក្តៅ៖ 4 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំទារកទើបកើតដែលមានអាការៈលឿង៖ 4 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺហឺត៖ 4 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។"]},{"h":"ផ្នែកសម្ភព និងរោគស្ត្រី៖ 30 ប្រធានបទ 186 ម៉ោង","p":"អ្នកណែនាំការអនុវត្ត៖ CNHS. Trần Thị Minh Trang.","items":["នីតិវិធីទទួលអ្នកជំងឺនៅផ្នែកសម្ភព និងរោគស្ត្រី៖ 2 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីបញ្ជូនអ្នកជំងឺទៅវះកាត់បន្ទាន់៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីសង្គ្រោះបន្ទាន់ពេលទារកឈ្លក់ទឹកដោះ៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីដោះស្រាយករណីទារកដែលត្រូវបានបោះបង់៖ 3 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីទទួលស្ត្រីដែលបានសម្រាលកូនដោយមិនបានគ្រោងទុកនៅក្រៅមន្ទីរពេទ្យ៖ 4 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីពិនិត្យផ្ទៃពោះ៖ 8 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីតាមដានដោយម៉ាស៊ីនម៉ូនីទ័រសម្ភព៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំស្ត្រីមានជំងឺទឹកនោមផ្អែមពេលមានផ្ទៃពោះ៖ 6 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីតាមដានស្ត្រីមានសម្ពាធឈាមខ្ពស់ពេលមានផ្ទៃពោះ៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីតាមដានដំណើរការឈឺពោះសម្រាល និងជួយសម្រាលកូន៖ 10 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីគ្រប់គ្រងយ៉ាងសកម្មក្នុងដំណាក់កាលទី 3 នៃការសម្រាលកូន៖ 10 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីកាត់ និងដេរតំបន់ចន្លោះទ្វារមាសនិងរន្ធគូថ៖ 6 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីគ្រប់គ្រងការធ្លាក់ឈាមខ្លាំងក្រោយសម្រាលកូន៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំចាំបាច់សម្រាប់ម្តាយ និងទារកទើបកើត ក្នុងពេល និងភ្លាមៗបន្ទាប់ពីសម្រាលតាមទ្វារមាស (EENC)៖ 6 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីទទួលទារកភ្លាមៗបន្ទាប់ពីសម្រាលតាមទ្វារមាស ឬវះកាត់សម្រាល៖ 6 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំ និងតាមដានម្តាយនិងទារកក្នុង 6 ម៉ោងដំបូងក្រោយសម្រាល៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំចាំបាច់សម្រាប់ម្តាយ និងទារកទើបកើត ក្នុងពេល និងភ្លាមៗបន្ទាប់ពីវះកាត់សម្រាល៖ 10 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីពិនិត្យរោគស្ត្រី៖ 8 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំអ្នកជំងឺអំឡុងពេលមានផ្ទៃពោះ៖ 6 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺដែលមានរដូវយូរ ឬហូរឈាមមិនប្រក្រតីក្រៅរដូវ៖ 6 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីសម្អាតប្រដាប់បន្តពូជខាងក្រៅ និងថែទាំកន្លែងដេររបួសនៅចន្លោះទ្វារមាសនិងរន្ធគូថ៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីប្តូរបង់រុំរបួស៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីងូតទឹកឱ្យទារកនៅមន្ទីរពេទ្យ៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីផ្តល់ការប្រឹក្សាអំពីការជ្រើសរើសវិធីពន្យារកំណើត៖ 6 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីដាក់ឧបករណ៍ពន្យារកំណើតក្នុងស្បូន៖ 8 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីបញ្ចប់ការមានផ្ទៃពោះដោយថ្នាំ សម្រាប់អាយុគភ៌ក្រោម 63 ថ្ងៃ គិតពីថ្ងៃដំបូងនៃរដូវចុងក្រោយ៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីបញ្ចប់ការមានផ្ទៃពោះដោយថ្នាំ នៅពេលគភ៌ឈប់លូតលាស់៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","ការណែនាំអំពីកំណត់ត្រាវេជ្ជសាស្ត្រអេឡិចត្រូនិក៖ 10 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការរាយការណ៍ឧប្បត្តិហេតុវេជ្ជសាស្ត្រ៖ 3 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីអនុវត្ត 5S៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។"]},{"h":"ផ្នែកវេជ្ជសាស្ត្រផ្ទៃក្នុងទូទៅ៖ 29 ប្រធានបទ 176 ម៉ោង","p":"អ្នកណែនាំការអនុវត្ត៖ CNĐD. Lê Thị Huỳnh Hoa.","items":["នីតិវិធីទទួលអ្នកជំងឺ និងវាយតម្លៃដំបូង៖ 6 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការណែនាំអំពីការបង្ការការឆ្លងមេរោគក្នុងមន្ទីរពេទ្យ៖ 10 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការវាយតម្លៃសញ្ញាជីវិតតាមកាលកំណត់ តាមវេន ឬតាមស្ថានភាពអ្នកជំងឺ៖ 3 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការណែនាំអំពីអនាម័យផ្ទាល់ខ្លួន ការប្តូរបង់រុំរបួស និងបំពង់កាតេទែរ៖ 3 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការណែនាំអំពីនីតិវិធីចែកចាយថ្នាំប្រចាំថ្ងៃ៖ 6 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការវាយតម្លៃកម្រិតឈឺចាប់ ដំបៅដោយសារសម្ពាធ និងហានិភ័យដួល៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការណែនាំអំពីការកត់ត្រាក្នុងសំណុំឯកសារវេជ្ជសាស្ត្រ និងកំណត់ត្រាវេជ្ជសាស្ត្រអេឡិចត្រូនិក៖ 40 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការអប់រំសុខភាព៖ អាហារូបត្ថម្ភ អនាម័យ ការធ្វើចលនា និងការប្រើថ្នាំតាមការណែនាំ៖ 3 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការរាយការណ៍ឧប្បត្តិហេតុវេជ្ជសាស្ត្រ៖ 3 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","ការតាមដានកម្រិតស្មារតីដោយប្រើពិន្ទុ Glasgow ការហាត់ចលនា និងការបង្ការដំបៅដោយសារសម្ពាធ៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំអ្នកជំងឺខ្សោយបេះដូង៖ 3 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺខ្សោយតម្រងនោម៖ 3 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺទឹកនោមផ្អែម៖ 3 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺលើសសម្ពាធឈាម៖ 3 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺហឺត៖ 3 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺស្ទះផ្លូវដង្ហើមរ៉ាំរ៉ៃ (COPD)៖ 3 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺរលាកសួត៖ 3 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺដាច់សរសៃឈាមខួរក្បាល៖ 3 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","ការណែនាំអំពីនីតិវិធីចេញពីមន្ទីរពេទ្យ ទូទាត់ថ្លៃ និងណាត់ជួបពិនិត្យឡើងវិញ៖ 40 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីបញ្ចូលសារធាតុរាវតាមសរសៃឈាម៖ 3 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីបញ្ចូលឈាម៖ 3 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីចាក់ថ្នាំចូលសាច់ដុំ៖ 3 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីប្តូរបង់រុំរបួស៖ 3 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីចាក់ថ្នាំក្រោមស្បែក៖ 3 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីដាក់បំពង់បង្ហូរទឹកនោម៖ 3 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីចាក់ថ្នាំតាមបំពង់សរសៃឈាមដែលបានដាក់រួច៖ 3 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីដាក់បំពង់ចូលក្រពះ៖ 3 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការណែនាំអំពីនីតិវិធីអនុវត្ត 5S៖ 3 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការណែនាំអំពីបទបញ្ជាទំនាក់ទំនងក្នុងមន្ទីរពេទ្យ៖ 3 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។"]},{"h":"ផ្នែកវះកាត់ទូទៅ៖ 30 ប្រធានបទ 176 ម៉ោង","p":"អ្នកណែនាំការអនុវត្ត៖ CNĐD. Bùi Thị Huệ.","items":["នីតិវិធីទទួលអ្នកជំងឺ និងវាយតម្លៃដំបូង៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីត្រៀមអ្នកជំងឺមុនពេលវះកាត់៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំអ្នកជំងឺក្រោយពេលវះកាត់៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំមុខរបួសវះកាត់ស្អាត៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំមុខរបួសវះកាត់ដែលមានការឆ្លងមេរោគ៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំបំពង់បង្ហូរទឹកក្នុងប្រអប់ទ្រូង ឬក្នុងពោះ៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការប្រឹក្សា និងអប់រំសុខភាព៖ អាហារូបត្ថម្ភ ការធ្វើចលនា និងការតាមដានមុខរបួសវះកាត់អំឡុងពេលសម្រាកព្យាបាល៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","ការប្រឹក្សា និងអប់រំសុខភាព៖ អាហារូបត្ថម្ភ ការធ្វើចលនា និងការតាមដានមុខរបួសវះកាត់ក្រោយចេញពីមន្ទីរពេទ្យ៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីអនុវត្ត 5S៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការរាយការណ៍ឧប្បត្តិហេតុវេជ្ជសាស្ត្រ៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការណែនាំអំពីកំណត់ត្រាវេជ្ជសាស្ត្រអេឡិចត្រូនិក៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីចែកចាយថ្នាំប្រចាំថ្ងៃ៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីចាក់ថ្នាំចូលសាច់ដុំ៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីចាក់ថ្នាំតាមសរសៃឈាមវ៉ែន៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីចាក់ថ្នាំក្រោមស្បែក៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីផ្តល់ថ្នាំតាមសន្ទះនៃបំពង់សរសៃឈាមដែលបានដាក់រួច៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីដាក់បំពង់បង្ហូរទឹកនោម៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីដាក់បំពង់ចូលក្រពះ៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំអ្នកជំងឺរលាកខ្នែងពោះវៀន៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺឬសដូងបាត៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺមានគ្រួសក្នុងបំពង់នាំទឹកនោមពីតម្រងនោមទៅប្លោកនោម៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺមានគ្រួសក្នុងតម្រងនោម៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺក្លនលូនតំបន់ក្រលៀន៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺអាប់សែតំបន់រន្ធគូថ៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺមានផ្លូវរូងខុសប្រក្រតីនៅតំបន់រន្ធគូថ៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺមានស្បែកគ្របក្បាលលិង្គរួមតូច៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺមានខ្យល់ក្នុងប្រហោងស្រោមសួត៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺមានគ្រួសក្នុងថង់ទឹកប្រមាត់៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺមានគ្រួសក្នុងប្លោកនោម៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺមានពោះវៀនមួយផ្នែកលូនចូលទៅក្នុងផ្នែកមួយទៀត៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។"]},{"h":"ផ្នែកវះកាត់របួស៖ 23 ប្រធានបទ 176 ម៉ោង","p":"អ្នកណែនាំការអនុវត្ត៖ CNĐD. Nguyễn Thị Minh Thu.","items":["នីតិវិធីទទួលអ្នកជំងឺចូលសម្រាកព្យាបាល៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការណែនាំអំពីការកត់ត្រាក្នុងសំណុំឯកសារវេជ្ជសាស្ត្រ៖ 44 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីត្រៀមអ្នកជំងឺមុនពេលវះកាត់៖ 4 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺក្រោយពេលវះកាត់៖ 4 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំមុខរបួសវះកាត់ស្អាត៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំមុខរបួសវះកាត់ដែលមានការឆ្លងមេរោគ៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីទប់ឆ្អឹងដែលបាក់ឱ្យនៅនឹងជាបណ្តោះអាសន្ន៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំឧបករណ៍ទប់ឆ្អឹងពីខាងក្រៅ៖ 4 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីវាយតម្លៃកម្រិតស្មារតី៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំអ្នកជំងឺមានរបួសក្បាល និងខួរក្បាល៖ 4 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីដាក់ និងដកបំពង់បង្ហូរទឹកនោម៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីនាំអ្នកជំងឺទៅធ្វើតេស្ត និងការពិនិត្យបន្ថែម៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការប្រឹក្សា និងអប់រំសុខភាពអ្នកជំងឺអំឡុងពេលសម្រាកនៅមន្ទីរពេទ្យ៖ 4 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","ការប្រឹក្សា និងអប់រំសុខភាពអ្នកជំងឺពេលចេញពីមន្ទីរពេទ្យ៖ 4 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","ការសង្គ្រោះបឋមចំពោះរបួសទូទៅ៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការសង្គ្រោះបឋមចំពោះរបួសរលាក៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការសង្គ្រោះបឋមដើម្បីបញ្ឈប់ការហូរឈាម៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការសង្គ្រោះបឋមចំពោះរបួសឆ្អឹងខ្នង៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការសង្គ្រោះបឋមចំពោះជាតិស្ករក្នុងឈាមទាប៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការណែនាំអំពីការបង្ការការឆ្លងមេរោគក្នុងមន្ទីរពេទ្យ៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការណែនាំអំពីការបែងចែកសំណល់៖ 4 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីចេញពីមន្ទីរពេទ្យ ទូទាត់ថ្លៃ និងណាត់ជួបពិនិត្យឡើងវិញ៖ 44 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីបំពេញសំណុំឯកសារវេជ្ជសាស្ត្រឱ្យរួចរាល់ និងប្រគល់ទៅផ្នែកកិច្ចការវេជ្ជសាស្ត្រ៖ 8 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។"]},{"h":"ផ្នែកសង្គ្រោះបន្ទាន់ ថែទាំពិសេស និងព្យាបាលការពុល (គិលានុបដ្ឋាក ឆ្មប និងអ្នកបច្ចេកទេសវេជ្ជសាស្ត្រ)៖ 21 ប្រធានបទ 176 ម៉ោង","p":"អ្នកណែនាំការអនុវត្ត៖ CNĐD. Trần Thị Quyến, CNĐD. Nguyễn Kim Huyền.","items":["នីតិវិធីទទួល និងដោះស្រាយស្ថានភាពអ្នកជំងឺនៅផ្នែក៖ 8 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីសង្គ្រោះបន្ទាន់ពេលឈប់ដកដង្ហើម និងឈប់បេះដូង៖ 8 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីសង្គ្រោះបន្ទាន់ពេលមានស្ហុកដោយប្រតិកម្មអាឡែស៊ីធ្ងន់ធ្ងរ៖ 8 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការណែនាំអំពីកំណត់ត្រាវេជ្ជសាស្ត្រអេឡិចត្រូនិក៖ 16 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការប្រឹក្សា និងអប់រំសុខភាព៖ អាហារូបត្ថម្ភ អនាម័យ និងការប្រើប្រាស់ថ្នាំ៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","ការរាយការណ៍ឧប្បត្តិហេតុវេជ្ជសាស្ត្រ៖ 8 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីប្រើថ្នាំសណ្តំ និងថ្នាំញៀន៖ 8 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីគ្រប់គ្រង និងប្រើថ្នាំដែលមានហានិភ័យខ្ពស់៖ 8 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីជួយគ្រូពេទ្យចាក់បូមសារធាតុរាវពីប្រហោងស្រោមសួត៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីជួយគ្រូពេទ្យចាក់បូមសារធាតុរាវពីប្រហោងពោះ៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីជួយគ្រូពេទ្យដាក់បំពង់ចូលក្នុងបំពង់ខ្យល់៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីជួយគ្រូពេទ្យដាក់បំពង់កាតេទែរនៅក្នុងសរសៃឈាមវ៉ែនកណ្តាល៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីផ្តល់អុកស៊ីសែនតាមបំពង់ដែលដាក់ក្នុងបំពង់ខ្យល់៖ 4 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំបំពង់នៅរន្ធបើកបំពង់ខ្យល់៖ 4 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំបំពង់ដែលដាក់ក្នុងបំពង់ខ្យល់៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺដែលប្រើម៉ាស៊ីនជំនួយដង្ហើម៖ 16 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំបំពង់កាតេទែរនៅក្នុងសរសៃឈាមវ៉ែនកណ្តាល៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថតចរន្តអគ្គិសនីបេះដូង (ECG) ក្នុងករណីសង្គ្រោះបន្ទាន់នៅក្បែរគ្រែអ្នកជំងឺ៖ 8 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺមានសេបស៊ីស និងស្ហុកដោយការឆ្លងមេរោគ៖ 8 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំអ្នកជំងឺហើមសួតស្រួចស្រាវ៖ 8 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំអ្នកជំងឺពុល៖ 8 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។"]},{"h":"ផ្នែកសង្គ្រោះបន្ទាន់ ថែទាំពិសេស និងព្យាបាលការពុល (ជំនួយការវេជ្ជបណ្ឌិត - Y sĩ)៖ 35 ប្រធានបទ 576 ម៉ោង","p":"អ្នកណែនាំការអនុវត្ត៖ CNĐD. Trần Thị Quyến, CNĐD. Nguyễn Kim Huyền.","items":["នីតិវិធីទទួល និងដោះស្រាយស្ថានភាពអ្នកជំងឺនៅផ្នែក៖ 16 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីសង្គ្រោះបន្ទាន់ពេលឈប់ដកដង្ហើម និងឈប់បេះដូង៖ 16 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីសង្គ្រោះបន្ទាន់ពេលមានស្ហុកដោយប្រតិកម្មអាឡែស៊ីធ្ងន់ធ្ងរ៖ 16 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការណែនាំអំពីកំណត់ត្រាវេជ្ជសាស្ត្រអេឡិចត្រូនិក៖ 16 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","ការប្រឹក្សា និងអប់រំសុខភាព៖ អាហារូបត្ថម្ភ អនាម័យ និងការប្រើប្រាស់ថ្នាំ៖ 16 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","ការរាយការណ៍ឧប្បត្តិហេតុវេជ្ជសាស្ត្រ៖ 16 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីអនុវត្ត 5S៖ 16 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីប្រើថ្នាំសណ្តំ និងថ្នាំញៀន៖ 16 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីគ្រប់គ្រង និងប្រើថ្នាំដែលមានហានិភ័យខ្ពស់៖ 16 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីបញ្ចូលឈាម៖ 16 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីជួយគ្រូពេទ្យចាក់បូមសារធាតុរាវពីប្រហោងស្រោមសួត៖ 16 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីជួយគ្រូពេទ្យចាក់បូមសារធាតុរាវពីប្រហោងពោះ៖ 16 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីជួយគ្រូពេទ្យចាក់បូមសារធាតុរាវពីប្រហោងស្រោមបេះដូង៖ 16 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីជួយគ្រូពេទ្យដាក់បំពង់ចូលក្នុងបំពង់ខ្យល់៖ 16 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីជួយគ្រូពេទ្យដាក់បំពង់កាតេទែរនៅក្នុងសរសៃឈាមវ៉ែនកណ្តាល៖ 16 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីបូមស្លេស្មពីផ្លូវដង្ហើមផ្នែកខាងក្រោមដោយប្រព័ន្ធបូមបិទជិត៖ 16 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីផ្តល់អុកស៊ីសែនតាមបំពង់ដែលដាក់ក្នុងបំពង់ខ្យល់៖ 16 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំបំពង់នៅរន្ធបើកបំពង់ខ្យល់៖ 16 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំបំពង់ដែលដាក់ក្នុងបំពង់ខ្យល់៖ 16 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺដែលប្រើម៉ាស៊ីនជំនួយដង្ហើម៖ 32 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីវាស់សម្ពាធប៉េងប៉ោងបិទជិតនៃបំពង់ដែលដាក់ក្នុងបំពង់ខ្យល់របស់អ្នកជំងឺ៖ 16 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំបំពង់កាតេទែរនៅក្នុងសរសៃឈាមវ៉ែនកណ្តាល៖ 16 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថតចរន្តអគ្គិសនីបេះដូង (ECG) ក្នុងករណីសង្គ្រោះបន្ទាន់នៅក្បែរគ្រែអ្នកជំងឺ៖ 16 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីបញ្ចូលសារធាតុរាវតាមសរសៃឈាមដោយប្រើម៉ាស៊ីនបូមសារធាតុរាវ៖ 16 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីបញ្ចូលសារធាតុរាវតាមសរសៃឈាមដោយប្រើម៉ាស៊ីនបូមសឺរាំងអគ្គិសនី៖ 16 ម៉ោង, វគ្គខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។","នីតិវិធីថែទាំអ្នកជំងឺមានសេបស៊ីស និងស្ហុកដោយការឆ្លងមេរោគ៖ 16 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំអ្នកជំងឺហើមសួតស្រួចស្រាវ៖ 16 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំអ្នកជំងឺពុល៖ 16 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំអ្នកជំងឺហូរឈាមក្នុងខួរក្បាល៖ 16 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំអ្នកជំងឺគាំងបេះដូងដោយសារខ្វះឈាមទៅសាច់ដុំបេះដូង៖ 16 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំអ្នកជំងឺខ្សោយមុខងារដង្ហើមស្រួចស្រាវ៖ 16 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំអ្នកជំងឺមានស្ហុកដោយបេះដូង៖ 16 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំអ្នកជំងឺមានស្ហុកដោយប្រតិកម្មអាឡែស៊ីធ្ងន់ធ្ងរ៖ 16 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំអ្នកជំងឺមានចង្វាក់បេះដូងមិនប្រក្រតី៖ 16 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។","នីតិវិធីថែទាំអ្នកជំងឺដាច់សរសៃឈាមខួរក្បាលដោយសារស្ទះសរសៃឈាម៖ 16 ម៉ោង, ការណែនាំផ្ទាល់ពេលអនុវត្ត។"]},null,{"h":"គំនិតផ្តួចផ្តើមកែលម្អគុណភាព","items":["ក្នុងឆ្នាំ 2025 គិលានុបដ្ឋាករបស់មន្ទីរពេទ្យមានគំនិតផ្តួចផ្តើមចំនួន 5 ដើម្បីកែលម្អការថែទាំអ្នកជំងឺ។","បុគ្គលិកដែលមានគំនិតកែលម្អ សូមទាក់ទងផ្នែកគិលានុបដ្ឋាក ដើម្បីទទួលការណែនាំអំពីការចុះឈ្មោះ។"]}]};
  function kmTrainingPage(page) {
    if (state.lang !== "km") return page;
    var set = function(o, km) { return Object.assign({},o,{km: km}); };
    return Object.assign({},page,{intro:set(page.intro,kmTraining.intro),
      sections:page.sections.map(function(s,i) {
        var q=kmTraining.sections[i];
        if(!q) return s;
        var v=Object.assign({},s,{h:set(s.h,q.h)});
        if(q.p) v.p=set(s.p,q.p);
        if(q.items) v.items=set(s.items,q.items);
        if(q.notice) v.kmUntranslated=q.notice;
        return v;
      })
    });
  }
  function kmProfessionalPage(page, key) {
    var x = kmProfessional[key];
    if (!x || state.lang !== "km") return page;
    var withKm = function(o, km) { return Object.assign({}, o, { km: km }); };
    return Object.assign({}, page, {
      intro: x.intro ? withKm(page.intro, x.intro) : page.intro,
      sections: page.sections.map(function(s, i) {
        var y = x.sections[i];
        if (!y) return s;
        return Object.assign({}, s, {h: withKm(s.h, y[0]), items: withKm(s.items, y.slice(1))});
      })
    });
  }
  function renderPage(name) {
    var focus = {
      "cai-tien-chat-luong": { from: "guides", title: { vi: "Cải tiến chất lượng", en: "Quality improvement", km: "ការកែលម្អគុណភាព" }, keep: ["Cải tiến chất lượng", "Kết quả"] },
      "nghien-cuu-khoa-hoc": { from: "daotao", title: { vi: "Nghiên cứu khoa học", en: "Scientific research", km: "ការស្រាវជ្រាវវិទ្យាសាស្ត្រ" }, keep: ["Nghiên cứu khoa học"] }
    }[name];
    var page = kmProfessionalPage(DATA.pages[name], name);
    if (name === "about") {
      page = kmAboutPage(page);
      var staff = {"vi":["Trong 9 tháng đầu năm 2026, khối Điều dưỡng, Hộ sinh và Kỹ thuật y có 217 người, gồm 165 điều dưỡng, 20 hộ sinh, 20 kỹ thuật y, 10 y sĩ và 2 nhân sự trình độ sơ cấp. Trong 165 điều dưỡng đã tính 1 điều dưỡng chuyên khoa I.","Cùng phạm vi thống kê: năm 2024 có 193 người; năm 2025 có 209 người. Đây không phải số nhân sự toàn bệnh viện.","Nguồn: Báo cáo công tác điều dưỡng năm 2025 (mục 2.1–2.2) và Báo cáo kết quả kỷ niệm Ngày Điều dưỡng Việt Nam năm 2026 (phần nhân lực)."],"en":["In the first nine months of 2026, the nursing, midwifery and medical technology workforce numbered 217: 165 nurses, 20 midwives, 20 medical technologists, 10 assistant physicians (y sĩ) and 2 staff with entry-level vocational qualifications. The 165 nurses include one with a Specialist Level I nursing qualification.","The same staff group numbered 193 in 2024 and 209 in 2025. These figures are not the total hospital headcount.","Sources: 2025 Nursing Activity Report (sections 2.1–2.2) and 2026 Vietnam Nurses’ Day activities report (staffing section)."],"km":["ក្នុងរយៈពេល 9 ខែដំបូងនៃឆ្នាំ 2026 ក្រុមបុគ្គលិកផ្នែកគិលានុបដ្ឋាក ឆ្មប និងបច្ចេកទេសវេជ្ជសាស្ត្រមាន 217 នាក់៖ គិលានុបដ្ឋាក 165 នាក់ ឆ្មប 20 នាក់ អ្នកបច្ចេកទេសវេជ្ជសាស្ត្រ 20 នាក់ ជំនួយការវេជ្ជបណ្ឌិត (y sĩ) 10 នាក់ និងបុគ្គលិកមានគុណវុឌ្ឍិវិជ្ជាជីវៈកម្រិតដំបូង 2 នាក់។ ក្នុងចំណោមគិលានុបដ្ឋាកទាំង 165 នាក់ មាន 1 នាក់ដែលមានគុណវុឌ្ឍិឯកទេសគិលានុបដ្ឋាកកម្រិតទី 1។","ក្រុមបុគ្គលិកដដែលមាន 193 នាក់ក្នុងឆ្នាំ 2024 និង 209 នាក់ក្នុងឆ្នាំ 2025។ តួលេខទាំងនេះមិនមែនជាចំនួនបុគ្គលិកសរុបនៃមន្ទីរពេទ្យទេ។","ប្រភព៖ របាយការណ៍ការងារគិលានុបដ្ឋាកឆ្នាំ 2025 (ផ្នែក 2.1–2.2) និងរបាយការណ៍លទ្ធផលនៃការប្រារព្ធទិវាគិលានុបដ្ឋាកវៀតណាមឆ្នាំ 2026 (ផ្នែកបុគ្គលិក)។"]}[state.lang];
      page = Object.assign({},page,{sections:page.sections.map(function(s,i){
        if (i !== 2) return s;
        var list = s.items[state.lang].slice();
        if (state.lang !== "km") list.splice(2,1);
        list.splice.apply(list,[2,0].concat(staff));
        var items=Object.assign({},s.items); items[state.lang]=list;
        return Object.assign({},s,{items:items});
      })});
    }
    if (name === "daotao") {
      page = kmTrainingPage(page);
      page = Object.assign({}, page, {
        title: {vi:"Đào tạo", en:"Training", km:"ការបណ្តុះបណ្តាល"},
        intro: {
          vi:"Phòng Điều dưỡng tổ chức đào tạo liên tục, tập huấn và đánh giá kỹ năng thực hành nhằm nâng cao chất lượng chăm sóc người bệnh.",
          en:"The Nursing Department runs continuing education, training and practical skills assessments to improve patient care.",
          km:"ផ្នែកគិលានុបដ្ឋាករៀបចំការបណ្តុះបណ្តាលបន្ត វគ្គបំប៉នជំនាញ និងការវាយតម្លៃជំនាញអនុវត្ត ដើម្បីលើកកម្ពស់គុណភាពថែទាំអ្នកជំងឺ។"
        },
        sections: page.sections.slice(0,1)
      });
    }
    if (name === "daotao-hanh-nghe") {
      var framework = kmTrainingPage(DATA.pages.daotao).sections.slice(1,9);
      if (state.lang === "en" && window.PULSE_EN_PRACTICE) framework=framework.map(function(s,i){return window.PULSE_EN_PRACTICE[i+1]?Object.assign({},s,{items:Object.assign({},s.items,{en:window.PULSE_EN_PRACTICE[i+1]})}):s;});
      framework[0] = Object.assign({}, framework[0], {p:{"vi": "Khung thực hành lâm sàng do các khoa xây dựng, Phòng Điều dưỡng tổng hợp (cập nhật 18/12/2026), gồm 8 chương trình, 210 nội dung, tổng 1.802 giờ. Hai hình thức dạy - học: cầm tay chỉ việc và dạy - học bên giường bệnh, ca ngắn.", "en": "The departments developed this clinical practice framework, compiled by the Nursing Department (updated 18 December 2026). It covers 8 programmes, 210 topics and 1,802 hours. Teaching methods: hands-on coaching and short bedside teaching sessions.", "km": "គ្រោងអនុវត្តគ្លីនិកនេះរៀបចំដោយផ្នែកនានា និងចងក្រងដោយផ្នែកគិលានុបដ្ឋាក (ធ្វើបច្ចុប្បន្នភាពថ្ងៃទី ១៨ ខែធ្នូ ឆ្នាំ ២០២៦)។ គ្រោងនេះមាន ៨ កម្មវិធី ២១០ ប្រធានបទ សរុប ១.៨០២ ម៉ោង។ វិធីបង្រៀនមានពីរ៖ ការណែនាំផ្ទាល់ពេលអនុវត្ត និងវគ្គបង្រៀនខ្លីនៅក្បែរគ្រែអ្នកជំងឺ។"}});
      framework.push({
  "h": {
    "vi": "Khoa Nội Tiêu hóa: 18 nội dung, 176 giờ",
    "en": "Gastroenterology: 18 topics, 176 hours",
    "km": "ផ្នែកជំងឺប្រព័ន្ធរំលាយអាហារ៖ ១៨ ប្រធានបទ ១៧៦ ម៉ោង"
  },
  "ordered": true,
  "items": {
    "vi": [
      "Tiếp nhận, nhận định ban đầu và bàn giao: 6 giờ, cầm tay chỉ việc.",
      "Ghi chép và hoàn tất hồ sơ bệnh án điện tử: 40 giờ, cầm tay chỉ việc.",
      "Tư vấn GDSK trong điều trị và trước ra viện: 8 giờ, cầm tay chỉ việc.",
      "Hoàn tất thủ tục ra viện và hẹn tái khám: 40 giờ, cầm tay chỉ việc.",
      "Phòng ngừa nhiễm khuẩn tại khoa: 8 giờ, cầm tay chỉ việc.",
      "Báo cáo và theo dõi sự cố y khoa: 4 giờ, cầm tay chỉ việc.",
      "Cho ăn qua ống mở thông dạ dày hoặc hỗng tràng: 4 giờ, cầm tay chỉ việc.",
      "Thụt tháo phân: 4 giờ, cầm tay chỉ việc.",
      "Viêm dạ dày cấp: 6 giờ, bên giường bệnh, ca ngắn.",
      "Viêm loét dạ dày - tá tràng: 6 giờ, bên giường bệnh, ca ngắn.",
      "Trào ngược dạ dày - thực quản: 6 giờ, bên giường bệnh, ca ngắn.",
      "Viêm dạ dày, ruột và đại tràng do nhiễm trùng: 6 giờ, bên giường bệnh, ca ngắn.",
      "Viêm tụy cấp: 6 giờ, bên giường bệnh, ca ngắn.",
      "Xơ gan có cổ trướng: 6 giờ, bên giường bệnh, ca ngắn.",
      "Nhiễm trùng đường mật: 6 giờ, bên giường bệnh, ca ngắn.",
      "Táo bón: 6 giờ, bên giường bệnh, ca ngắn.",
      "Xuất huyết tiêu hóa trên do loét dạ dày - tá tràng: 6 giờ, bên giường bệnh, ca ngắn.",
      "Chăm sóc người bệnh nội soi cắt polyp tiêu hóa: 8 giờ, bên giường bệnh, ca ngắn."
    ],
    "en": [
      "Admission, initial nursing assessment and handover: 6 hours, hands-on instruction.",
      "Documenting and completing electronic medical records: 40 hours, hands-on instruction.",
      "Health education during treatment and before discharge: 8 hours, hands-on instruction.",
      "Completing discharge procedures and arranging follow-up: 40 hours, hands-on instruction.",
      "Infection prevention in the department: 8 hours, hands-on instruction.",
      "Reporting and following up on clinical incidents: 4 hours, hands-on instruction.",
      "Feeding through a gastrostomy or jejunostomy tube: 4 hours, hands-on instruction.",
      "Administering a cleansing enema: 4 hours, hands-on instruction.",
      "Acute gastritis: 6 hours, bedside teaching with a short case.",
      "Gastric and duodenal ulcers: 6 hours, bedside teaching with a short case.",
      "Gastro-oesophageal reflux: 6 hours, bedside teaching with a short case.",
      "Infectious inflammation of the stomach, intestines and colon: 6 hours, bedside teaching with a short case.",
      "Acute pancreatitis: 6 hours, bedside teaching with a short case.",
      "Cirrhosis with ascites: 6 hours, bedside teaching with a short case.",
      "Biliary tract infection: 6 hours, bedside teaching with a short case.",
      "Constipation: 6 hours, bedside teaching with a short case.",
      "Upper gastrointestinal bleeding due to gastric or duodenal ulcers: 6 hours, bedside teaching with a short case.",
      "Nursing care for patients undergoing endoscopic removal of gastrointestinal polyps: 8 hours, bedside teaching with a short case."
    ],
    "km": [
      "ទទួលអ្នកជំងឺ វាយតម្លៃដំបូង និងប្រគល់ការថែទាំ៖ 6 ម៉ោង។ ណែនាំផ្ទាល់ពេលអនុវត្ត។",
      "កត់ត្រា និងបំពេញឯកសារវេជ្ជសាស្ត្រអេឡិចត្រូនិក៖ 40 ម៉ោង។ ណែនាំផ្ទាល់ពេលអនុវត្ត។",
      "ការអប់រំសុខភាពអំឡុងពេលព្យាបាល និងមុនចេញពីមន្ទីរពេទ្យ៖ 8 ម៉ោង។ ណែនាំផ្ទាល់ពេលអនុវត្ត។",
      "បំពេញបែបបទចេញពីមន្ទីរពេទ្យ និងណាត់ជួបពិនិត្យឡើងវិញ៖ 40 ម៉ោង។ ណែនាំផ្ទាល់ពេលអនុវត្ត។",
      "ការបង្ការការឆ្លងរោគនៅក្នុងផ្នែក៖ 8 ម៉ោង។ ណែនាំផ្ទាល់ពេលអនុវត្ត។",
      "រាយការណ៍ និងតាមដានឧប្បត្តិហេតុវេជ្ជសាស្ត្រ៖ 4 ម៉ោង។ ណែនាំផ្ទាល់ពេលអនុវត្ត។",
      "ផ្ដល់អាហារតាមបំពង់បើកចូលក្រពះ ឬពោះវៀនតូចផ្នែកកណ្ដាល៖ 4 ម៉ោង។ ណែនាំផ្ទាល់ពេលអនុវត្ត។",
      "ការសម្អាតលាមកដោយបញ្ចូលទឹកតាមរន្ធគូថ៖ 4 ម៉ោង។ ណែនាំផ្ទាល់ពេលអនុវត្ត។",
      "រលាកក្រពះស្រួចស្រាវ៖ 6 ម៉ោង។ បង្រៀនក្បែរគ្រែអ្នកជំងឺតាមករណីខ្លី។",
      "ដំបៅក្រពះ និងពោះវៀនតូចផ្នែកដំបូង៖ 6 ម៉ោង។ បង្រៀនក្បែរគ្រែអ្នកជំងឺតាមករណីខ្លី។",
      "ការច្រាលពីក្រពះឡើងបំពង់អាហារ៖ 6 ម៉ោង។ បង្រៀនក្បែរគ្រែអ្នកជំងឺតាមករណីខ្លី។",
      "រលាកក្រពះ ពោះវៀនតូច និងពោះវៀនធំដោយការឆ្លងរោគ៖ 6 ម៉ោង។ បង្រៀនក្បែរគ្រែអ្នកជំងឺតាមករណីខ្លី។",
      "រលាកលំពែងស្រួចស្រាវ៖ 6 ម៉ោង។ បង្រៀនក្បែរគ្រែអ្នកជំងឺតាមករណីខ្លី។",
      "ជំងឺក្រិនថ្លើមដែលមានទឹកក្នុងពោះ៖ 6 ម៉ោង។ បង្រៀនក្បែរគ្រែអ្នកជំងឺតាមករណីខ្លី។",
      "ការឆ្លងរោគផ្លូវទឹកប្រមាត់៖ 6 ម៉ោង។ បង្រៀនក្បែរគ្រែអ្នកជំងឺតាមករណីខ្លី។",
      "ការទល់លាមក៖ 6 ម៉ោង។ បង្រៀនក្បែរគ្រែអ្នកជំងឺតាមករណីខ្លី។",
      "ការហូរឈាមក្នុងប្រព័ន្ធរំលាយអាហារផ្នែកខាងលើដោយដំបៅក្រពះ ឬពោះវៀនតូចផ្នែកដំបូង៖ 6 ម៉ោង។ បង្រៀនក្បែរគ្រែអ្នកជំងឺតាមករណីខ្លី។",
      "ការថែទាំអ្នកជំងឺដែលកាត់ដុំសាច់ប៉ូលីបក្នុងប្រព័ន្ធរំលាយអាហារដោយការឆ្លុះ៖ 8 ម៉ោង។ បង្រៀនក្បែរគ្រែអ្នកជំងឺតាមករណីខ្លី។"
    ]
  },
  "p": {
    "vi": "Người hướng dẫn thực hành: CNĐD. Võ Thị Ngọc Nhờ. Nguồn: Phụ lục bổ sung khung chương trình thực hành lâm sàng của bệnh viện, ngày 11/12/2026.",
    "en": "Practice supervisor: Võ Thị Ngọc Nhờ (Bachelor of Nursing). Source: Hospital clinical practice curriculum supplement, 11 December 2026.",
    "km": "អ្នកណែនាំការអនុវត្ត៖ Võ Thị Ngọc Nhờ (បរិញ្ញាបត្រគិលានុបដ្ឋាក)។ ប្រភព៖ ឧបសម្ព័ន្ធបន្ថែមនៃគ្រោងកម្មវិធីអនុវត្តគ្លីនិករបស់មន្ទីរពេទ្យ ថ្ងៃទី ១១ ខែធ្នូ ឆ្នាំ ២០២៦។"
  }
});
      page = {
        title: {vi:"Thực hành để đề nghị cấp giấy phép hành nghề",en:"Supervised practice for a licence application",km:"ការអនុវត្តក្រោមការណែនាំ ដើម្បីស្នើសុំអាជ្ញាបណ្ណប្រកបវិជ្ជាជីវៈ"},
        intro: {
          vi:"Mục này dành cho người tìm hiểu việc thực hành trước khi đề nghị cấp giấy phép hành nghề khám bệnh, chữa bệnh, tách riêng với đào tạo nội bộ.",
          en:"Information about supervised practice for applicants seeking a medical examination and treatment practice licence, separate from in-service training.",
          km:"ព័ត៌មានអំពីការអនុវត្តក្រោមការណែនាំ សម្រាប់អ្នកដែលចង់ស្នើសុំអាជ្ញាបណ្ណប្រកបវិជ្ជាជីវៈពិនិត្យ និងព្យាបាលជំងឺ។ ផ្នែកនេះដាច់ដោយឡែកពីការបណ្តុះបណ្តាលផ្ទៃក្នុង។"
        },
        sections: [
          {h:{vi:"Điều dưỡng, Hộ sinh và Kỹ thuật y",en:"Nursing, midwifery and medical technology",km:"គិលានុបដ្ឋាក ឆ្មប និងបច្ចេកទេសវេជ្ជសាស្ត្រ"},
           p:{vi:"Nếu có nhu cầu thực hành, anh/chị có thể liên hệ Phòng Điều dưỡng để hỏi về phạm vi thực hành, điều kiện tiếp nhận và hồ sơ. Trang này không phải thông báo tuyển sinh hay xác nhận đủ điều kiện cấp giấy phép.",
              en:"Contact the Nursing Department to ask about practice scope, admission conditions and application documents. This page is not an intake announcement or confirmation of eligibility for a licence.",
              km:"បើចង់ស្វែងយល់អំពីការអនុវត្ត សូមទាក់ទងផ្នែកគិលានុបដ្ឋាក ដើម្បីសាកសួរអំពីវិសាលភាពអនុវត្ត លក្ខខណ្ឌទទួល និងឯកសារដាក់ពាក្យ។ ទំព័រនេះមិនមែនជាសេចក្តីជូនដំណឹងអំពីការទទួលអ្នកហាត់ការ ឬការបញ្ជាក់ថាមានសិទ្ធិទទួលអាជ្ញាបណ្ណទេ។"},
           link:"#/privacy",linkLabel:{vi:"Thông tin liên hệ",en:"Contact information",km:"ព័ត៌មានទំនាក់ទំនង"}},
          {h:{vi:"Khung chương trình thực hành",en:"Clinical practice curriculum",km:"គ្រោងកម្មវិធីអនុវត្តគ្លីនិក"},
           p:{vi:"Khung dưới đây trình bày nội dung và số giờ của từng chuyên đề theo kế hoạch bệnh viện. Các số giờ này không phải thời gian thực hành để đề nghị cấp giấy phép hành nghề.",
              en:"This framework lists the topics and hours in the hospital training plan. The listed hours are not the supervised practice period for a licence application.",
              km:"គ្រោងខាងក្រោមបង្ហាញប្រធានបទ និងចំនួនម៉ោងនីមួយៗតាមផែនការមន្ទីរពេទ្យ។ ចំនួនម៉ោងទាំងនេះមិនមែនជារយៈពេលអនុវត្តសម្រាប់ស្នើសុំអាជ្ញាបណ្ណប្រកបវិជ្ជាជីវៈទេ។"}}
        ].concat(framework, [
          {h:{vi:"Văn bản tham khảo",en:"Reference",km:"ឯកសារយោង"},
           link:"https://vanban.chinhphu.vn/?classid=1&docid=209491&orggroupid=2&pageid=27160",
           linkLabel:{vi:"Nghị định 96/2023/NĐ-CP trên Cổng Thông tin điện tử Chính phủ",en:"Decree 96/2023/NĐ-CP on the Government portal",km:"អនុក្រឹត្យលេខ 96/2023/NĐ-CP នៅលើគេហទំព័ររដ្ឋាភិបាលវៀតណាម"}}
        ])
      };
    }
    if (name === "hoidap" && state.lang === "km") {
      var faq = {"title":"សំណួរ និងចម្លើយ","intro":"សំណួរដែលអ្នកជំងឺ និងក្រុមគ្រួសារតែងសួរផ្នែកគិលានុបដ្ឋាក។ ទំព័រនេះមិនផ្ដល់យោបល់អំពីករណីជំងឺជាក់លាក់ទេ។ បើត្រូវការ សូមមកពិនិត្យនៅមន្ទីរពេទ្យ។","sections":[{"h":"តើខ្ញុំត្រូវហៅលេខណាដើម្បីទាក់ទងមន្ទីរពេទ្យ?","p":"លេខទូរសព្ទកណ្ដាលរបស់មន្ទីរពេទ្យ ២៤ ម៉ោងក្នុងមួយថ្ងៃ៖ 0296 3562 357។ បើត្រូវការសង្គ្រោះបន្ទាន់ផ្នែកវេជ្ជសាស្ត្រ សូមហៅលេខ 115។ ផ្នែកសង្គ្រោះបន្ទាន់នៃមន្ទីរពេទ្យពហុព្យាបាល ញ៉ាត់តឹន ទទួលអ្នកជំងឺ ២៤ ម៉ោងក្នុងមួយថ្ងៃ។ លេខទំនាក់ទំនងសម្រាប់កិច្ចការ៖ 0296 3562 678។"},{"h":"បើអ្នកជំងឺមានសញ្ញាធ្ងន់ធ្ងរនៅផ្ទះ តើត្រូវធ្វើអ្វី?","p":"សូមទៅផ្នែកសង្គ្រោះបន្ទាន់ដែលនៅជិតបំផុត។ ក្នុងករណីសង្គ្រោះបន្ទាន់នៅក្រៅមន្ទីរពេទ្យ សូមហៅលេខ 115។ កុំរង់ចាំ ឬប្រើថ្នាំបន្ថែមដោយខ្លួនឯង។"},{"h":"តើផ្នែកគិលានុបដ្ឋាកធ្វើការម៉ោងណា?","p":"សូមទូរសព្ទទៅលេខទំនាក់ទំនងមន្ទីរពេទ្យ 0296 3562 357 ដើម្បីសួរអំពីម៉ោងធ្វើការរបស់ផ្នែកគិលានុបដ្ឋាក។ បើកំពុងសម្រាកនៅមន្ទីរពេទ្យ ហើយត្រូវការជំនួយ សូមប្រាប់គិលានុបដ្ឋាកប្រចាំការ។"},{"h":"តើខ្ញុំអាចផ្ដល់មតិអំពីការថែទាំដោយរបៀបណា?","p":"សូមនិយាយជាមួយគិលានុបដ្ឋាកប្រធានផ្នែក ប្រើប្រអប់មតិយោបល់ ផ្ដល់មតិតាមក្រុមប្រឹក្សាអ្នកជំងឺ ឬហៅលេខ 0296 3562 357 ហើយសុំទាក់ទងផ្នែកគិលានុបដ្ឋាក។ មតិយោបល់នឹងត្រូវបានកត់ត្រា និងឆ្លើយតប។"},{"h":"តើប្រើកូដ QR លើខិត្តប័ណ្ណ ឬផ្ទាំងផ្សព្វផ្សាយយ៉ាងដូចម្តេច?","p":"បើកកាមេរ៉ាទូរសព្ទ តម្រង់ទៅកូដ QR ហើយចុចតំណដែលលេចឡើង ដើម្បីអានអត្ថបទអប់រំសុខភាពលើគេហទំព័រនេះ។ មិនចាំបាច់ដំឡើងកម្មវិធីទេ។"},{"h":"តើខ្ញុំអាចដឹងព័ត៌មានអំពីជំងឺ និងការថែទាំរបស់ខ្ញុំបានទេ?","p":"បាន។ អ្នកជំងឺមានសិទ្ធិទទួលព័ត៌មានអំពីស្ថានភាពជំងឺ ការព្យាបាល និងការថែទាំ។ សូមសួរគ្រូពេទ្យ ឬគិលានុបដ្ឋាកដែលទទួលបន្ទុក។"},{"h":"តើត្រូវចូលគណនីដើម្បីអានអត្ថបទទេ?","p":"មិនចាំបាច់ចូលគណនីដើម្បីអានអត្ថបទអប់រំសុខភាពទេ។ បើមានជម្រើសចុះឈ្មោះទទួលព័ត៌មាន ឬឆ្លើយសំណួរ អ្នកអាចរំលង ហើយបន្តអានបាន។"},{"h":"បើខ្ញុំមានសំណួរផ្សេងទៀត?","p":"សូមហៅលេខ 0296 3562 357 ហើយសុំទាក់ទងផ្នែកគិលានុបដ្ឋាក។ ក្រុមការងារនឹងបន្ថែមសំណួរដែលមនុស្សសួរញឹកញាប់នៅលើទំព័រនេះ។"}]};
      var faqKm = function(src, value) { return Object.assign({}, src, {km: value}); };
      page = Object.assign({}, page, {title: faqKm(page.title, faq.title), intro: faqKm(page.intro, faq.intro), sections: page.sections.map(function(row, i) {
        return Object.assign({}, row, {h: faqKm(row.h, faq.sections[i].h), p: faqKm(row.p, faq.sections[i].p)});
      })});
    }
if (state.lang === "en" && (name === "nguoibenh" || name === "hoidap")) {
 var enPatient = {"guide":{"rules":{"h":"Ward rules","items":["Keep your patient identification wristband on throughout your hospital stay. Wear hospital clothing if it is provided.","Follow the ward’s instructions on how many caregivers may stay. Visit during the ward’s posted visiting hours, not during examinations or procedures. Avoid bringing young children onto the ward.","Do not smoke or vape, drink alcohol or gamble. Do not bring weapons, flammable materials or explosives into the hospital.","Keep shared spaces quiet and clean. Use the correct colour-coded waste bins. Do not cook or hang laundry in patient rooms or corridors.","Do not leave the ward or hospital without telling the ward nurse.","Do not take medicines brought from outside without checking with staff. Do not adjust IV infusions, ventilators or monitors yourself.","Look after your belongings and hospital property, and use water and electricity responsibly.","Respect staff and other patients. Share concerns with the ward head nurse, use a feedback box, or call the hospital switchboard at 0296 3562 357."]},"fall":"Ask the nurse how to use the bed rails, wear non-slip footwear and turn on a light at night. If dizzy or unsteady, do not get up on your own. Ask someone nearby to use the shared room phone, if available, or to notify the staff on duty. The phone is not at the bedside.","discharge":"If serious warning signs appear, seek emergency care immediately. Outside hospital, call 115 for a medical emergency. The hospital switchboard, 0296 3562 357, is for general enquiries."},"faq":{"home":"Get urgent help at the nearest emergency department. Call 115 for a medical emergency in the community. Do not wait or take extra medicine on your own.","hours":"Call the hospital switchboard on 0296 3562 357 to ask about Nursing Department office hours. If you are staying in hospital and need help, ask the nurse on duty.","login":"You do not need to sign in or provide your name or phone number to read health education articles."},"held":["Health insurance eligibility, co-payment thresholds and exclusions remain unchanged and require review before publication.","No changes to department-specific guidance, Khmer or Vietnamese."],"sources":["https://myhoahung.angiang.gov.vn/thong-bao-dinh-tuyen-cuoc-goi-cap-cuu-ve-dau-so-115-tren-dia-ban-tinh-an-giang","https://dieuduongbenhviendakhoanhattan.github.io/#/nguoibenh","https://vanban.chinhphu.vn/?classid=1&docid=212479&pageid=27160&typegroupid=3"]};
 var setEn = function(m, val){return Object.assign({},m,{en:val});};
 page = Object.assign({},page,{sections:page.sections.map(function(s,i){
   if (name === "nguoibenh") {
     if (i===2) return Object.assign({},s,{h:setEn(s.h,enPatient.guide.rules.h),items:setEn(s.items,enPatient.guide.rules.items)});
     if (i===1 || i===5) {
       var rows=s.items.en.slice();
       var at=rows.findIndex(function(x){return i===1?x.indexOf("Prevent falls:")===0:x.indexOf("Go to the nearest hospital")===0;});
       if (at>=0) rows[at]=i===1?enPatient.guide.fall:enPatient.guide.discharge;
       return Object.assign({},s,{items:setEn(s.items,rows)});
     }
   } else {
     if (i===1) return Object.assign({},s,{p:setEn(s.p,enPatient.faq.home)});
     if (i===2) return Object.assign({},s,{p:setEn(s.p,enPatient.faq.hours)});
     if (i===6) return Object.assign({},s,{h:setEn(s.h,"Do I need an account to read health education articles?"),p:setEn(s.p,enPatient.faq.login)});
   }
   return s;
 })});
}
    if (name === "nguoibenh" && state.lang === "km") {
      var kg = kmPatientGuide.guide;
      page = Object.assign({}, page, {intro: Object.assign({}, page.intro, {km: kg.intro}), sections: page.sections.map(function(s, i) {
        return Object.assign({}, s, {h:Object.assign({},s.h,{km:kg.sections[i].h}),items:Object.assign({},s.items,{km:kg.sections[i].items})});
      })});
    }
    if (focus) {
      page = { title: focus.title, sections: kmProfessionalPage(DATA.pages[focus.from], focus.from).sections.filter(function (s) {
        return focus.keep.some(function (label) { return s.h.vi === label || s.h.vi.indexOf(label + " năm ") === 0; });
      }) };
    }
    if (name === "cai-tien-chat-luong") {
      var qualitySource = page.sections[0];
      var initiatives = kmTrainingPage(DATA.pages.daotao).sections.find(function(s){ return s.h.vi === "Sáng kiến cải tiến"; });
      var sectionTitle = {vi:"Sáng kiến", en:"Initiatives", km:"គំនិតផ្តួចផ្តើម"};
      var proj = {h:{vi:"Đề án",en:"Projects",km:"គម្រោង"},items:{}};
      var measures = {h:{vi:"Theo dõi chất lượng",en:"Quality monitoring",km:"ការតាមដានគុណភាព"},items:{}};
      ["vi","en","km"].forEach(function(l) {
        var list=qualitySource.items[l];
        proj.items[l]=list.slice(1,2);
        measures.items[l]=list.slice(0,1).concat(list.slice(2));
      });
      page.sections = [proj, Object.assign({},initiatives,{h:sectionTitle}), {
        h:{vi:"Nghiên cứu khoa học",en:"Scientific research",km:"ការស្រាវជ្រាវវិទ្យាសាស្ត្រ"},
        link:"#/nghien-cuu-khoa-hoc",
        linkLabel:{vi:"Xem đề tài nghiên cứu",en:"View research studies",km:"មើលប្រធានបទស្រាវជ្រាវ"}
      }, measures].concat(page.sections.slice(1));
    }
    pageView.textContent = "";
    pageView.classList.remove("art-v2");
    pageView.appendChild(el("a", { class: "back-link", href: "#top", text: t("backHome") }));
    pageView.appendChild(el("h1", { class: "page-title", text: page.title[state.lang] }));
    if (page.cover) pageView.appendChild(el("figure", { class: "bv-cover page-cover" }, [
      el("img", { src: page.cover.img, alt: page.cover.alt[state.lang], loading: "lazy", width: "1600", height: "1200" }),
      el("figcaption", { text: page.cover.caption[state.lang] })]));
    if (page.intro) pageView.appendChild(el("p", { class: "page-intro", text: page.intro[state.lang] }));
    if (page.updated) {
      var d = new Date(page.updated + "T00:00:00");
      pageView.appendChild(el("p", { class: "page-updated", text: t("lastUpdated") + ": " + d.toLocaleDateString(state.lang === "vi" ? "vi-VN" : (state.lang === "km" ? "km-KH" : "en-US"), { year: "numeric", month: "long", day: "numeric" }) }));
    }
    if(name === "daotao" || name === "daotao-hanh-nghe"){
      var isInternal = name === "daotao";
      var tabNav = el("nav",{class:"focus-links", "aria-label":chooseCopy("Các mục đào tạo","Training sections","ផ្នែកបណ្តុះបណ្តាល")});
      var internal = el("a",{href:"#/daotao",text:chooseCopy("Đào tạo nội bộ","In-service training","ការបណ្តុះបណ្តាលផ្ទៃក្នុង")});
      var lic = el("a",{href:"#/daotao-hanh-nghe",text:chooseCopy("Thực hành để đề nghị cấp giấy phép hành nghề","Practice for a licence application","ការអនុវត្តដើម្បីស្នើសុំអាជ្ញាបណ្ណប្រកបវិជ្ជាជីវៈ")});
      (isInternal ? internal : lic).setAttribute("aria-current","page");
      tabNav.appendChild(internal);tabNav.appendChild(lic);pageView.appendChild(tabNav);
      if(isInternal) pageView.appendChild(el("section",{class:"page-section"},[
        el("h2",{text:chooseCopy("Đào tạo nội bộ","In-service training","ការបណ្តុះបណ្តាលផ្ទៃក្នុង")}),
        el("p",{text:chooseCopy("Tập huấn, sinh hoạt chuyên môn và đánh giá kỹ năng thực hành theo kế hoạch bệnh viện.",
          "Workshops, professional development and practical skills assessments in the hospital training plan.",
          "វគ្គបំប៉នជំនាញ សកម្មភាពវិជ្ជាជីវៈ និងការវាយតម្លៃជំនាញអនុវត្តតាមផែនការមន្ទីរពេទ្យ។")})
      ]));
    }
    var lk = name === "privacy";
    page.sections.forEach(function (s, si) {
      if (name === "nguoibenh" && s.h.vi === "Quyền lợi bảo hiểm y tế") {
        var copy = sharedBHYT[state.lang];
        pageView.appendChild(el("section",{class:"page-section","data-shared-bhyt":"",id:"bhyt-guide",tabindex:"-1"},[
          el("h2",{text:copy.h}), el("p",{text:copy.intro}),
          el("ul",{},copy.items.map(function(p){return el("li",{text:p});})), renderBhytSources(copy)
        ]));
        return;
      }
      var block = el("section", { class: "page-section" }, [el("h2", { text: s.h[state.lang] })]);
      if (name === "nguoibenh" && si === 0) {
        block.id = "chuan-bi-khi-den-kham";
        block.tabIndex = -1;
        block.style.scrollMarginTop = "6rem";
      }
      if (s.p) block.appendChild(lk && si === 0 ? contactLine(s.p[state.lang], "map") : el("p", { text: s.p[state.lang] }));
      if (s.items) {
        if (s.kmUntranslated) block.appendChild(el("p", {text:s.kmUntranslated}));
        block.appendChild(el(s.ordered ? "ol" : "ul", s.kmUntranslated ? {lang:"vi"} : {}, s.items[state.lang].map(function (txt) { return lk ? contactLine(txt, "li") : el("li", { text: txt }); })));
      }
      if(s.link) block.appendChild(el("a",{class:"back-link",href:s.link,text:s.linkLabel[state.lang]}));
      pageView.appendChild(block);
    });
    if (name === "hoidap") pageView.appendChild(el("section", { class: "page-section" }, [
      el("h2", { text: chooseCopy("Hội đồng người bệnh họp khi nào?", "When does the Patient Council meet?", "តើក្រុមប្រឹក្សាអ្នកជំងឺប្រជុំនៅពេលណា?") }),
      el("p", { text: chooseCopy(
        "Cấp bệnh viện: mỗi tháng một lần. Cấp khoa: mỗi tuần một lần.",
        "Hospital level: once a month. Ward or department level: once a week.",
        "ថ្នាក់មន្ទីរពេទ្យ៖ មួយខែម្តង។ ថ្នាក់ផ្នែក៖ មួយសប្តាហ៍ម្តង។"
      ) })
    ]));
    if (focus) {
      var quality = name === "cai-tien-chat-luong";
      var heading = quality ? chooseCopy("Cách đọc kết quả", "How to read the results", "របៀបអានលទ្ធផល") :
        chooseCopy("Theo dõi công bố", "Publication status", "តាមដានស្ថានភាពបោះពុម្ពផ្សាយ");
      var detail = quality ? chooseCopy(
        "Mức đạt ở trên là kết quả tự đánh giá năm 2025, không phải số liệu trước–sau của từng đề án. Kết quả từng đề án sẽ nêu chỉ số, kỳ đo và số liệu trước–sau khi có báo cáo được phép công bố.",
        "The scores above are from the 2025 self-assessment, not before-and-after project results. Project results will include measures, reporting periods and before-and-after data when cleared for publication.",
        "ពិន្ទុខាងលើបានមកពីការវាយតម្លៃដោយខ្លួនឯងឆ្នាំ 2025 មិនមែនជាលទ្ធផលមុននិងក្រោយនៃគម្រោងនីមួយៗទេ។ លទ្ធផលគម្រោងនឹងបង្ហាញសូចនាករ រយៈពេលវាស់វែង និងទិន្នន័យមុននិងក្រោយ នៅពេលអនុញ្ញាតឱ្យបោះពុម្ពផ្សាយ។") :
        chooseCopy(
        "Hai đề tài trên đang trình Hội đồng Khoa học kỹ thuật. Tóm tắt và kết quả sẽ được bổ sung sau khi nghiệm thu và được phép công bố.",
        "Both studies above are under review by the Scientific and Technical Council. Summaries and findings will be added after formal acceptance and clearance for publication.",
        "ការសិក្សាទាំងពីរខាងលើកំពុងដាក់ជូនក្រុមប្រឹក្សាវិទ្យាសាស្ត្រ និងបច្ចេកទេសពិនិត្យ។ សេចក្តីសង្ខេប និងលទ្ធផលនឹងត្រូវបានបន្ថែម ក្រោយការទទួលស្គាល់ជាផ្លូវការ និងការអនុញ្ញាតឱ្យបោះពុម្ពផ្សាយ។");
      pageView.appendChild(el("section", { class: "page-section" }, [
        el("h2", { text: heading }), el("p", { text: detail })
      ]));
    }
    if(name === "daotao" || name === "daotao-hanh-nghe" || focus) {
      var returnHref = name === "nghien-cuu-khoa-hoc" ? "#/cai-tien-chat-luong" : "#hoat-dong-chuyen-mon";
      var returnText = name === "nghien-cuu-khoa-hoc" ? chooseCopy("Về Cải tiến chất lượng","Back to Quality improvement","ត្រឡប់ទៅការកែលម្អគុណភាព") :
        chooseCopy("Về Hoạt động chuyên môn","Back to Professional activities","ត្រឡប់ទៅសកម្មភាពវិជ្ជាជីវៈ");
      pageView.appendChild(el("p", {class:"page-updated"}, [el("a",{class:"back-link",href:returnHref,text:returnText})]));
    }
    document.title = page.title[state.lang] + L(" — Điều dưỡng BV Nhật Tân", " — Nhat Tan Hospital Nursing");
  }

  // Tin hoạt động trên trang chủ: chỉ hiện tiêu đề, bấm "Xem tóm tắt" để hiện đoạn tóm tắt.
  (function newsTextToggle() {
    var btn = document.getElementById("news-text-toggle"), list = document.getElementById("news-list");
    if (!btn || !list) return;
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      list.classList.toggle("news-compact", !open);
      btn.textContent = open ? L("Thu gọn chữ", "Hide summaries") : L("Xem tóm tắt", "Show summaries");
    });
  })();

  // SBAR, AIDET trên trang chủ: giữ hình, phần chữ thu gọn mặc định, bấm để mở.
  function updateCommToggleLabel(btn) {
    var n = btn.closest(".comm-card").querySelectorAll(".comm-steps li").length;
    var open = btn.getAttribute("aria-expanded") === "true";
    if (state.lang === "km") btn.textContent = open ? "បង្រួម" : "មើល " + String(n).replace(/[0-9]/g, function (d) { return "០១២៣៤៥៦៧៨៩"[Number(d)]; }) + " ជំហាន";
    else if (state.lang === "en") btn.textContent = open ? "Collapse" : "Show " + n + " steps";
    else btn.textContent = open ? "Thu gọn" : "Xem " + n + " bước";
  }
  (function commToggles() {
    Array.prototype.forEach.call(document.querySelectorAll(".comm-card"), function (card, idx) {
      var parts = card.querySelectorAll(".comm-use, .comm-steps");
      if (!parts.length) return;
      var body = el("div", { class: "comm-body", id: "commb-" + idx });
      card.insertBefore(body, parts[0]);
      Array.prototype.forEach.call(parts, function (p) { body.appendChild(p); });
      var btn = el("button", { class: "sec-toggle comm-toggle", type: "button", "aria-expanded": "false", "aria-controls": body.id });
      body.hidden = true;
      btn.addEventListener("click", function () {
        var open = btn.getAttribute("aria-expanded") !== "true";
        body.hidden = !open; btn.setAttribute("aria-expanded", String(open)); updateCommToggleLabel(btn);
      });
      card.insertBefore(btn, body);
      updateCommToggleLabel(btn);
    });
  })();

  // Nút "Thu gọn / Mở ra" cho mọi mục có tiêu đề trên trang con; danh sách dài hiện 5 mục đầu + "Xem thêm".
  function addCollapse(root) {
    Array.prototype.forEach.call(root.querySelectorAll("section.page-section, section.art-remember"), function (sec, idx) {
      var h = null;
      for (var i = 0; i < sec.children.length; i++) if (sec.children[i].tagName === "H2") { h = sec.children[i]; break; }
      if (!h || sec.getAttribute("data-col")) return;
      sec.setAttribute("data-col", "1");
      var body = el("div", { class: "sec-body", id: "secb-" + idx });
      Array.prototype.slice.call(sec.children).forEach(function (c) { if (c !== h) body.appendChild(c); });
      var btn = el("button", { class: "sec-toggle", type: "button", "aria-expanded": "true", "aria-controls": "secb-" + idx, text: L("Thu gọn", "Collapse") });
      btn.addEventListener("click", function () {
        var open = btn.getAttribute("aria-expanded") === "true";
        body.hidden = open; btn.setAttribute("aria-expanded", String(!open));
        btn.textContent = open ? L("Mở ra", "Expand") : L("Thu gọn", "Collapse");
      });
      var head = el("div", { class: "sec-head" });
      sec.insertBefore(head, h); head.appendChild(h); head.appendChild(btn);
      sec.appendChild(body);
    });
    Array.prototype.forEach.call(root.querySelectorAll(".unit-gdsk-list"), function (list) {
      if (/\?muc-luc$/.test(location.hash) && list.closest("#unit-gdsk-index")) return;
      var items = list.children, N = 5;
      if (items.length <= N + 1 || list.getAttribute("data-more")) return;
      list.setAttribute("data-more", "1");
      var hide = function (on) { for (var i = N; i < items.length; i++) items[i].hidden = on; };
      hide(true);
      var more = el("button", { class: "sec-more", type: "button", text: L("Xem thêm " + (items.length - N) + " bài", "Show " + (items.length - N) + " more") });
      more.addEventListener("click", function () {
        var collapsed = items[N].hidden; hide(!collapsed);
        more.textContent = collapsed ? L("Thu gọn danh sách", "Show less") : L("Xem thêm " + (items.length - N) + " bài", "Show " + (items.length - N) + " more");
      });
      list.parentNode.insertBefore(more, list.nextSibling);
    });
  }

  function scrollToPageTarget(target) {
    target.focus({preventScroll:true});
    var header = document.querySelector(".site-header");
    var offset = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
    window.scrollTo(0, window.scrollY + target.getBoundingClientRect().top - offset - 14);
  }
  function route(scroll) {
    openDiscoveryForHash();
    var name = currentPage();
    if (name) {
      homeView.hidden = true;
      pageView.hidden = false;
      if (name.indexOf("topic:") === 0) renderTopicPage(name.slice(6)); else if (name.indexOf("khoa:") === 0) renderKhoaPage(name.slice(5)); else if (name.indexOf("gdsk:") === 0) renderGdskPage(name.slice(5)); else if (name.indexOf("pk:") === 0) renderPhongKham(name.slice(3)); else if (name === "gdsk-vi-only") renderGdskViOnly(); else if (name === "chonpk") renderChonPK(); else if (name === "reel") renderReelPage(); else renderPage(name);
      addCollapse(pageView);
      pageView.appendChild(el("div", { class: "page-home" }, [el("a", { class: "back-link home-btn", href: "#top", text: L("← Về trang chủ", "← Back to home") })]));
      if (name.indexOf("khoa:") === 0 && /\?muc-luc$/.test(location.hash) && $("unit-gdsk-index")) {
        scrollToPageTarget($("unit-gdsk-index"));
      } else if (location.hash === "#/nguoibenh/chuan-bi" || location.hash === "#/nguoibenh/bhyt") {
        var target = $(location.hash === "#/nguoibenh/bhyt" ? "bhyt-guide" : "chuan-bi-khi-den-kham");
        if (target) { target.focus({ preventScroll: true }); target.scrollIntoView({ block: "start" }); }
      } else if (scroll) window.scrollTo(0, 0);
    } else {
      if (GDSK_HOME_RE.test(location.hash)) {
        pageView.hidden = true; homeView.hidden = false; document.title = t("pageTitle");
        gdskKhoa = "all"; gdskGroup = "all"; renderGdsk();
        setTimeout(function () { var sec = $("gdsk-section"); if (sec) window.scrollTo(0, sec.getBoundingClientRect().top + window.pageYOffset - 70); }, 300);
        return;
      }
      var ttm = TT_RE.exec(location.hash), ttk = ttm ? khoaFromSlug(ttm[1]) : null;
      if (ttk) {
        pageView.hidden = true; homeView.hidden = false; document.title = t("pageTitle");
        gdskKhoa = gdskUnitExcluded(unitCodeOf(ttk)) ? "all" : ttk;
        gdskGroup = "all"; gdskAll = gdskKhoa !== "all"; renderGdsk();
        setTimeout(function () { var sec = $("gdsk-khoa-select") || $("gdsk-section"); if (sec) window.scrollTo(0, sec.getBoundingClientRect().top + window.pageYOffset - 150); }, 300);
        return;
      }
      var wasPage = !pageView.hidden;
      pageView.hidden = true;
      homeView.hidden = false;
      document.title = t("pageTitle");
      if (scroll && wasPage) {
        var target = location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null;
        if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
      }
    }
  }
  window.addEventListener("hashchange", function () { route(true); });

  var gdskCoreTopics = DATA.gdsk.topics.slice();
  var gdskViSupplement = [
  {
    "slug": "dau-bung-thay-doi-di-tieu",
    "group": "ck",
    "khoa": "Khoa Khám bệnh",
    "icon": "alert",
    "viFirst": true,
    "title": "Đau bụng và thay đổi thói quen đi tiêu: Khi nào nên đi khám?",
    "points": [
      "Đầy bụng, đau bụng, táo bón hoặc tiêu chảy có nhiều nguyên nhân. Tên gọi chung “rối loạn chức năng ruột chưa xác định” không khẳng định bạn mắc hội chứng ruột kích thích. Điều quan trọng là theo dõi triệu chứng và đi khám nếu tình trạng kéo dài hoặc tái diễn."
    ],
    "article": {
      "layout": "v2",
      "version": "01",
      "approvedClinical": true,
      "unit": "Khoa Khám bệnh",
      "sections": [
        {
          "h": "Điều cần biết",
          "blocks": [
            {
              "p": "Đầy bụng, đau bụng, táo bón hoặc tiêu chảy có nhiều nguyên nhân. Tên gọi chung “rối loạn chức năng ruột chưa xác định” không khẳng định bạn mắc hội chứng ruột kích thích. Điều quan trọng là theo dõi triệu chứng và đi khám nếu tình trạng kéo dài hoặc tái diễn."
            }
          ]
        },
        {
          "h": "Nên làm",
          "blocks": [
            {
              "p": "Ghi thời điểm đau, số lần và dạng phân, các thức ăn có liên quan và thuốc đang dùng. Mang kết quả khám cũ nếu có. Không tự loại bỏ nhiều nhóm thực phẩm hoặc dùng thuốc cầm tiêu chảy hay thuốc nhuận tràng kéo dài mà không hỏi nhân viên y tế."
            }
          ]
        }
      ],
      "refs": [
        {
          "url": "https://www.niddk.nih.gov/health-information/digestive-diseases/irritable-bowel-syndrome/diagnosis",
          "t": "NIDDK - Chẩn đoán hội chứng ruột kích thích"
        },
        {
          "url": "https://www.nhs.uk/conditions/bleeding-from-the-bottom-rectal-bleeding/",
          "t": "NHS - Chảy máu trực tràng"
        }
      ],
      "urgent": {
        "h": "Khi cần đi khám",
        "blocks": [
          {
            "p": "Đi khám sớm nếu thấy máu trong phân, phân đen như hắc ín hoặc sụt cân không chủ ý. Nếu chảy máu nhiều hoặc choáng, đi cấp cứu ngay."
          }
        ]
      }
    },
    "poster": {
      "img": "img/gdsk/bo-sung-vi-20261215/dau-bung-thay-doi-di-tieu.webp",
      "thumb": "img/gdsk/bo-sung-vi-20261215/dau-bung-thay-doi-di-tieu-thumb.webp",
      "caption": "Poster: Đau bụng và thay đổi thói quen đi tiêu: Khi nào nên đi khám?"
    }
  },
  {
    "slug": "nghi-nhiem-vi-rut-duong-ho-hap",
    "group": "tn",
    "khoa": "Khoa Truyền nhiễm",
    "icon": "alert",
    "viFirst": true,
    "title": "Nghi nhiễm vi-rút đường hô hấp: Theo dõi gì sau khi khám?",
    "points": [
      "Ho, sổ mũi, đau họng hoặc sốt có thể gặp ở nhiều bệnh đường hô hấp. Chỉ dựa vào triệu chứng thường không biết chính xác do vi-rút nào. Hãy làm theo lời dặn sau khám."
    ],
    "article": {
      "layout": "v2",
      "version": "01",
      "approvedClinical": true,
      "unit": "Khoa Truyền nhiễm",
      "sections": [
        {
          "h": "Điều cần biết",
          "blocks": [
            {
              "p": "Ho, sổ mũi, đau họng hoặc sốt có thể gặp ở nhiều bệnh đường hô hấp. Chỉ dựa vào triệu chứng thường không biết chính xác do vi-rút nào. Hãy làm theo lời dặn sau khám."
            }
          ]
        },
        {
          "h": "Theo dõi và hạn chế lây",
          "blocks": [
            {
              "p": "Ghi ngày bắt đầu bệnh và các dấu hiệu mới. Khi còn triệu chứng, nên ở nhà nếu có thể, hạn chế tiếp xúc gần, rửa tay, che miệng khi ho và đeo khẩu trang vừa vặn nếu phải ở gần người khác. Không tự dùng kháng sinh để trị vi-rút."
            }
          ]
        },
        {
          "h": "Khi nào cần đi khám lại?",
          "blocks": [
            {
              "p": "Liên hệ cơ sở y tế nếu bệnh nặng lên, hoặc sốt hay ho đã giảm rồi quay lại. Trẻ nhỏ, người cao tuổi, người mang thai hoặc người có bệnh nền nên liên hệ sớm để được hướng dẫn."
            }
          ]
        }
      ],
      "refs": [
        {
          "url": "https://www.cdc.gov/respiratory-viruses/about/",
          "t": "CDC - Bệnh đường hô hấp, dấu hiệu cảnh báo và nhóm nguy cơ"
        },
        {
          "url": "https://www.cdc.gov/respiratory-viruses/prevention/precautions-when-sick.html",
          "t": "CDC - Hạn chế lây khi đang bệnh"
        },
        {
          "url": "https://medlineplus.gov/antibiotics.html",
          "t": "MedlinePlus - Kháng sinh"
        },
        {
          "url": "https://angiang.gov.vn/vi/dau-so-115-tiep-nhan-va-cap-cuu-khan-cap-ve-y-te-tai-nan-o-an-giang",
          "t": "An Giang - Đầu số cấp cứu 115"
        }
      ],
      "lead": "người đã đi khám vì nghi nhiễm vi-rút đường hô hấp nhưng chưa rõ loại. Không áp dụng bài này cho mọi trường hợp nhiễm vi-rút chưa xác định.",
      "urgent": {
        "h": "Gọi 115 ngay",
        "blocks": [
          {
            "p": "Gọi 115 ngay nếu khó thở, đau hoặc tức ngực kéo dài, lơ mơ hoặc khó đánh thức, co giật, môi hoặc mặt tím tái, hoặc không đi tiểu. Ở trẻ nhỏ, gọi 115 nếu trẻ thở nhanh hoặc rút lõm lồng ngực khi thở. Khoa Cấp cứu Bệnh viện Đa khoa Nhật Tân tiếp nhận 24/24."
          }
        ]
      }
    },
    "poster": {
      "img": "img/gdsk/bo-sung-vi-20261215/nghi-nhiem-vi-rut-duong-ho-hap.webp",
      "thumb": "img/gdsk/bo-sung-vi-20261215/nghi-nhiem-vi-rut-duong-ho-hap-thumb.webp",
      "caption": "Poster: Nghi nhiễm vi-rút đường hô hấp: Theo dõi gì sau khi khám?"
    }
  },
  {
    "slug": "dau-thai-con-cao-cuoi-thai-ky",
    "group": "me",
    "khoa": "Khoa Phụ sản",
    "icon": "baby",
    "viFirst": true,
    "title": "Đầu thai còn cao cuối thai kỳ: Khi nào cần liên hệ khoa Phụ sản?",
    "points": [
      "“Đầu thai còn cao” thường có nghĩa đầu bé chưa xuống sâu vào khung chậu tại thời điểm khám. Chỉ riêng dấu hiệu này không kết luận cách sinh. Khoa Phụ sản sẽ theo dõi theo tuổi thai, kết quả khám và diễn tiến chuyển dạ. Khi đầu còn cao, vỡ ối có thể làm tăng nguy cơ sa dây rốn."
    ],
    "article": {
      "layout": "v2",
      "version": "01",
      "approvedClinical": true,
      "unit": "Khoa Phụ sản",
      "sections": [
        {
          "h": "Điều cần biết",
          "blocks": [
            {
              "p": "“Đầu thai còn cao” thường có nghĩa đầu bé chưa xuống sâu vào khung chậu tại thời điểm khám. Chỉ riêng dấu hiệu này không kết luận cách sinh. Khoa Phụ sản sẽ theo dõi theo tuổi thai, kết quả khám và diễn tiến chuyển dạ. Khi đầu còn cao, vỡ ối có thể làm tăng nguy cơ sa dây rốn."
            }
          ]
        },
        {
          "h": "Nên làm",
          "blocks": [
            {
              "p": "Hỏi trong lần khám kế tiếp: “Nếu nghi vỡ ối, tôi cần đến đâu và liên hệ ai?” Nếu thấy nước chảy thành dòng hoặc rỉ liên tục nghi vỡ ối, liên hệ khoa Phụ sản ngay, không chờ đau bụng. Không tự thăm âm đạo. Nếu bé cử động ít rõ rệt so với thường ngày, liên hệ khoa ngay."
            }
          ]
        }
      ],
      "refs": [
        {
          "url": "https://www.rcog.org.uk/for-the-public/browse-our-patient-information/umbilical-cord-prolapse-in-late-pregnancy/",
          "t": "RCOG - Sa dây rốn cuối thai kỳ"
        },
        {
          "url": "https://www.rcog.org.uk/for-the-public/browse-our-patient-information/when-your-waters-break-prematurely/",
          "t": "RCOG - Khi vỡ ối sớm"
        },
        {
          "url": "https://www.nhs.uk/pregnancy/keeping-well/your-babys-movements/",
          "t": "NHS - Cử động của thai"
        },
        {
          "t": "Cổng thông tin điện tử tỉnh An Giang - Đầu số cấp cứu 115",
          "url": "https://angiang.gov.vn/vi/dau-so-115-tiep-nhan-va-cap-cuu-khan-cap-ve-y-te-tai-nan-o-an-giang"
        }
      ],
      "urgent": {
        "h": "Khi cần cấp cứu",
        "blocks": [
          {
            "p": "Nếu nhìn thấy hoặc cảm thấy dây rốn ở âm đạo, gọi 115 ngay và làm theo hướng dẫn cấp cứu; không chạm hoặc đẩy dây rốn vào. Trong lúc chờ, quỳ chống hai khuỷu tay xuống sàn, chúc người về phía trước, hoặc nằm nghiêng có gối kê dưới hông; không ăn uống."
          }
        ]
      }
    },
    "poster": {
      "img": "img/gdsk/bo-sung-vi-20261215/dau-thai-con-cao-cuoi-thai-ky.webp",
      "thumb": "img/gdsk/bo-sung-vi-20261215/dau-thai-con-cao-cuoi-thai-ky-thumb.webp",
      "caption": "Poster: Đầu thai còn cao cuối thai kỳ: Khi nào cần liên hệ khoa Phụ sản?"
    }
  },
  {
    "slug": "xet-nghiem-ure-tang",
    "group": "ck",
    "khoa": "Khoa Cấp cứu – Hồi sức tích cực và Chống độc",
    "icon": "alert",
    "viFirst": true,
    "title": "Xét nghiệm urê tăng: Vì sao cần xem cùng chức năng thận?",
    "points": [
      "Urê tăng là dấu hiệu xét nghiệm, không đồng nghĩa suy thận hoặc chắc chắn do thận. Mất nước hoặc giảm lượng máu đến thận là những khả năng bác sĩ xem xét. Bác sĩ cần đánh giá nguyên nhân và nguy cơ tổn thương thận cùng creatinin, lượng nước tiểu, triệu chứng và thuốc đang dùng."
    ],
    "article": {
      "layout": "v2",
      "version": "01",
      "approvedClinical": true,
      "unit": "Khoa Cấp cứu – Hồi sức tích cực và Chống độc",
      "sections": [
        {
          "h": "Điều cần biết",
          "blocks": [
            {
              "p": "Urê tăng là dấu hiệu xét nghiệm, không đồng nghĩa suy thận hoặc chắc chắn do thận. Mất nước hoặc giảm lượng máu đến thận là những khả năng bác sĩ xem xét. Bác sĩ cần đánh giá nguyên nhân và nguy cơ tổn thương thận cùng creatinin, lượng nước tiểu, triệu chứng và thuốc đang dùng."
            }
          ]
        },
        {
          "h": "Nên làm",
          "blocks": [
            {
              "p": "Mang xét nghiệm cũ và danh sách thuốc. Báo nếu vừa nôn, tiêu chảy, ăn uống kém hoặc tiểu ít hơn bình thường. Không tự truyền dịch, uống thật nhiều nước hay tự ngừng thuốc; cách bù dịch phụ thuộc nguyên nhân và các bệnh kèm theo."
            }
          ]
        }
      ],
      "refs": [
        {
          "url": "https://www.nhs.uk/conditions/acute-kidney-injury/",
          "t": "NHS - Tổn thương thận cấp"
        },
        {
          "url": "https://www.msdmanuals.com/professional/nephrology/acute-kidney-injury/acute-kidney-injury-aki",
          "t": "MSD Manual - Tổn thương thận cấp, nguyên nhân trước thận"
        },
        {
          "t": "Cổng thông tin điện tử tỉnh An Giang - Đầu số cấp cứu 115",
          "url": "https://angiang.gov.vn/vi/dau-so-115-tiep-nhan-va-cap-cuu-khan-cap-ve-y-te-tai-nan-o-an-giang"
        }
      ],
      "urgent": {
        "h": "Khi cần đi khám",
        "blocks": [
          {
            "p": "Tiểu giảm rõ, nôn kéo dài hoặc không uống được: đi khám ngay. Khó thở nặng, lơ mơ hoặc ngất: gọi 115."
          }
        ]
      }
    },
    "poster": {
      "img": "img/gdsk/bo-sung-vi-20261215/xet-nghiem-ure-tang.webp",
      "thumb": "img/gdsk/bo-sung-vi-20261215/xet-nghiem-ure-tang-thumb.webp",
      "caption": "Poster: Xét nghiệm urê tăng: Vì sao cần xem cùng chức năng thận?"
    }
  },
  {
    "slug": "te-quanh-mieng-co-quap-tay-chan",
    "group": "ck",
    "khoa": "Khoa Cấp cứu – Hồi sức tích cực và Chống độc",
    "icon": "alert",
    "viFirst": true,
    "title": "Tê quanh miệng, co quắp tay chân: Không tự bổ sung canxi",
    "points": [
      "Tê quanh miệng và co quắp bàn tay hoặc bàn chân có thể gặp khi canxi máu thấp, nhưng không thể xác định nguyên nhân chỉ từ dấu hiệu bên ngoài. Co quắp cơ không phải lúc nào cũng là cơn động kinh; bác sĩ cần đánh giá triệu chứng và xét nghiệm."
    ],
    "article": {
      "layout": "v2",
      "version": "01",
      "approvedClinical": true,
      "unit": "Khoa Cấp cứu – Hồi sức tích cực và Chống độc",
      "sections": [
        {
          "h": "Điều cần biết",
          "blocks": [
            {
              "p": "Tê quanh miệng và co quắp bàn tay hoặc bàn chân có thể gặp khi canxi máu thấp, nhưng không thể xác định nguyên nhân chỉ từ dấu hiệu bên ngoài. Co quắp cơ không phải lúc nào cũng là cơn động kinh; bác sĩ cần đánh giá triệu chứng và xét nghiệm."
            }
          ]
        },
        {
          "h": "Nên làm",
          "blocks": [
            {
              "p": "Nếu mới xuất hiện hoặc tái diễn, đi khám sớm; báo thời điểm bắt đầu và thuốc, thực phẩm bổ sung đang dùng. Không cố kéo duỗi tay chân, không tự tăng liều canxi hoặc vitamin D. Nếu có bệnh thận hoặc mới phẫu thuật vùng cổ, báo cho nhân viên y tế."
            }
          ]
        }
      ],
      "refs": [
        {
          "url": "https://www.msdmanuals.com/professional/nephrology/electrolyte-disorders/hypocalcemia",
          "t": "MSD Manual - Hạ canxi máu và biểu hiện tetany"
        },
        {
          "url": "https://www.nhs.uk/conditions/epilepsy/first-aid/",
          "t": "NHS - Sơ cứu khi có cơn co giật"
        },
        {
          "t": "Cổng thông tin điện tử tỉnh An Giang - Đầu số cấp cứu 115",
          "url": "https://angiang.gov.vn/vi/dau-so-115-tiep-nhan-va-cap-cuu-khan-cap-ve-y-te-tai-nan-o-an-giang"
        }
      ],
      "urgent": {
        "h": "Khi cần cấp cứu",
        "blocks": [
          {
            "p": "Co thắt kèm khó thở, co giật hoặc mất ý thức: gọi 115. Không cho người chưa tỉnh hẳn ăn, uống hay uống thuốc."
          }
        ]
      }
    },
    "poster": {
      "img": "img/gdsk/bo-sung-vi-20261215/te-quanh-mieng-co-quap-tay-chan.webp",
      "thumb": "img/gdsk/bo-sung-vi-20261215/te-quanh-mieng-co-quap-tay-chan-thumb.webp",
      "caption": "Poster: Tê quanh miệng, co quắp tay chân: Không tự bổ sung canxi"
    }
  }
];
  function fiveGdskTopic(slug) {
    var set = window.PULSE_FIVE_GDSK;
    return set && Object.prototype.hasOwnProperty.call(set, slug) ? set[slug] : null;
  }
  function fiveGdskArticle(slug) {
    var entry = fiveGdskTopic(slug);
    return entry && entry.articles[state.lang];
  }
  function syncGdskLanguage() {
    var supplements = gdskViSupplement;
    if (state.lang !== "vi") supplements = supplements.filter(function (t) { return !!fiveGdskArticle(t.slug); }).map(function (t) {
      var a = fiveGdskArticle(t.slug);
      return Object.assign({}, t, { title: a.heading, points: a.sections.map(function (s) { return s.blocks[0].p; }), article: a });
    });
    DATA.gdsk.topics = gdskCoreTopics.concat(supplements);
  }
  function renderGdskViOnly() {
    var copy = {
      en: ["This article is available in Vietnamese only.", "Open in Vietnamese", "Back to health education"],
      km: ["អត្ថបទនេះមានតែជាភាសាវៀតណាមប៉ុណ្ណោះ។", "បើកអត្ថបទជាភាសាវៀតណាម", "ត្រឡប់ទៅការអប់រំសុខភាព"]
    }[state.lang];
    pageView.textContent = "";
    pageView.classList.remove("art-v2");
    pageView.appendChild(el("h1", { class: "page-title", text: copy[0] }));
    var open = el("button", { class: "btn btn-primary", type: "button", text: copy[1] });
    open.addEventListener("click", function () {
      state.lang = "vi";
      renderAll();
      window.scrollTo(0, 0);
    });
    pageView.appendChild(open);
    pageView.appendChild(el("p", {}, [el("a", { href: "#/gdsk", text: copy[2] })]));
    document.title = copy[0];
  }
  // Site discovery: searchable public content, no data leaves the browser.
  var siteQuery = "", siteLimit = 12;
  function openDiscoveryForHash() {
    var h = location.hash, target;
    if (GDSK_HOME_RE.test(h) || TT_RE.test(h)) target = $("gdsk-section");
    else if (h.length > 1 && h.charAt(1) !== "/") target = $(h.slice(1));
    if (target) {
      var disclosure = target.closest(".nt-discover");
      if (disclosure) {
        disclosure.open=true;
        if(disclosure.id==="nt-discover-health")renderGdsk();
        if(disclosure.id==="nt-discover-news")renderNews();
        if(disclosure.id==="nt-discover-roles")renderRoles();
      }
    }
  }
  function showSiteSearch() {
    if (homeView.hidden) { location.hash = "#top"; route(false); }
    var input = $("nt-front-query");
    if (input) { input.focus({preventScroll:true}); input.scrollIntoView({block:"center"}); }
  }
  function normalizedSearch(s) {
    return fold(String(s || "").normalize("NFC").replace(/[\u200b-\u200d\u2060\ufeff]/g,"")).replace(/[^\p{L}\p{M}\p{N}]+/gu," ").trim();
  }
  var siteSearchIndex = null;
  var unitSearchAliases = {
    "dieu-duong":"DD điều dưỡng nursing", "kham-benh":"KB khám bệnh OPD",
    "cap-cuu":"CC HSCC HSTC chống độc emergency intensive care",
    "noi-tq":"NTQ nội tổng quát", "noi-th":"NTH nội tiêu hóa gastrointestinal",
    "truyen-nhiem":"TN truyền nhiễm", "nhi":"pediatric paediatric pediatrics children trẻ em khoa nhi",
    "phu-san":"PS sản phụ khoa obstetrics maternity", "ngoai-tq":"NTQ ngoại tổng quát",
    "ngoai-ct":"CTCH ngoại chấn thương", "ptgmhs":"PT GMHS PTGMHS phẫu thuật gây mê hồi sức",
    "lien-ck":"LCK liên chuyên khoa mắt tai mũi họng răng hàm mặt",
    "yhct":"YHCT PHCN phục hồi chức năng rehab rehabilitation",
    "xet-nghiem":"XN xét nghiệm laboratory", "cdha":"CĐHA CDHA TDCN chẩn đoán hình ảnh imaging",
    "duoc":"Dược pharmacy", "ksnk":"KSNK kiểm soát nhiễm khuẩn infection control",
    "dinh-duong":"dinh dưỡng nutrition", "tnt":"TNT lọc máu thận nhân tạo dialysis",
    "tc":"TC tiêm chủng vaccine vaccination"
  };
  function getSiteSearchIndex() {
    if(siteSearchIndex) return siteSearchIndex;
    var rows=[],seen=new Set();
    function add(href,title,kind,extras) {
      if(!href||!title||!/^#(?:\/|[a-z])/.test(href)||href==="#top")return;
      var key=href+"|"+title;
      if(seen.has(key))return; seen.add(key);
      rows.push({href:href,title:title,kind:kind,name:normalizedSearch(title),other:normalizedSearch((extras||[]).join(" "))});
    }
    var articleKind = chooseCopy("Bài GDSK","Health article","អត្ថបទសុខភាព");
    var unitKind = chooseCopy("Khoa, bộ phận","Department","ផ្នែក");
    var pageKind = chooseCopy("Danh mục","Category","ប្រភេទ");
    var newsKind = chooseCopy("Tin tức","News","ព័ត៌មាន");
    (DATA.gdsk.topics || []).forEach(function(tp){
      var art=tp.article||{}, group=DATA.gdsk.groups[tp.group], title=clinicTopicTitle(tp);
      add("#/gdsk/"+tp.slug,title,articleKind,[tp.title,tp.slug.replace(/-/g," "),tp.khoa,tr(tp.khoa),group&&tr(group.label),art.heading].concat((tp.points||[]).map(tr),(art.sections||[]).map(function(s){return tr(s.h); })));
    });
    (DATA.departments||[]).forEach(function(g){
      if (g.group==="phong") return;
      g.units.forEach(function(u){if(!gdskUnitExcluded(u.page)) add("#/khoa/"+u.page,tr(u.name),unitKind,[u.name,tr(u.desc),unitSearchAliases[u.page]||""]);});
    });
    add("#/nguoibenh/bhyt",chooseCopy("Bảo hiểm y tế (BHYT)","Health insurance (BHYT)","ធានារ៉ាប់រងសុខភាព (BHYT)"),pageKind,["bao hiem y te","insurance","ធានារ៉ាប់រងសុខភាព"]);
    add("#gdsk-section",chooseCopy("Truyền thông giáo dục sức khỏe (GDSK)","Health education (GDSK)","ការអប់រំសុខភាព (GDSK)"),pageKind,["gdsk TTGDSK giao duc suc khoe health education"]);
    // Navigation targets also cover public pages not represented by DATA.pages.
    document.querySelectorAll("#nt-nav a[href],#tra-cuu-nhanh a[href]").forEach(function(a){
      if(a.hidden || a.getAttribute("href")==="#") return;
      var n=a.querySelector("[data-en]")||a;
      add(a.getAttribute("href"),a.textContent.trim(),pageKind,[n.dataset.vi,n.getAttribute("data-en"),n.getAttribute("data-km"),a.getAttribute("href")==="#/nguoibenh/bhyt"?"BHYT insurance health coverage":""]);
    });
    [
      ["org", "Mạng lưới quản lý điều dưỡng", "Nursing management", "បណ្តាញគ្រប់គ្រងគិលានុបដ្ឋាក", "org-section", "tổ chức nhân lực"],
      ["comm", "Phương châm giao tiếp SBAR, AIDET", "Communication: SBAR, AIDET", "ការទំនាក់ទំនង SBAR, AIDET", "comm-section", "ISBAR bàn giao giao tiếp"],
      ["roles", "Vai trò điều dưỡng, hộ sinh, kỹ thuật y", "Nursing, midwifery and medical technologist roles", "តួនាទីគិលានុបដ្ឋាក ឆ្មប និងបច្ចេកទេសវេជ្ជសាស្ត្រ", "roles-section", "ai hỗ trợ bạn"]
    ].forEach(function(r){add("#"+r[4],chooseCopy(r[1],r[2],r[3]),pageKind,[r[1],r[2],r[3],r[5]]);});
    ["about","guides","privacy","terms","nguoibenh","daotao","hoidap"].forEach(function(key){
      var p=DATA.pages&&DATA.pages[key]; if(!p)return;
      var localized=function(v){return v&&typeof v==="object"?v[state.lang]||v.vi:tr(v);};
      var fields=[localized(p.intro)];
      (p.sections||[]).forEach(function(sec){fields.push(localized(sec.h));});
      add("#/"+key,localized(p.title),pageKind,fields);
    });
    (DATA.news||[]).forEach(function(n){
      add(n.url,n.title[state.lang]||tr(n.title.vi),newsKind,[n.title.vi,n.summary&&n.summary[state.lang]]);
    });
    siteSearchIndex=rows;
    return rows;
  }
  function siteSearchResults(q,isSuggestion) {
    var query=normalizedSearch(q);
    if(!query)return [];
    var words=query.split(/\s+/), isKhmer=/[\u1780-\u17ff]/.test(query);
    function contains(field,word,index){
      return isKhmer?field.includes(word):field.split(" ").some(function(token){
        return token===word||((word.length>=4||(isSuggestion&&index===words.length-1&&word.length>=2))&&token.indexOf(word)===0);
      });
    }
    var rows=getSiteSearchIndex().filter(function(r){
      return words.every(function(w,i){return contains(r.name,w,i)||contains(r.other,w,i);});
    }).map(function(r){
      var name=r.name,other=r.other;
      var score=(name===query?100:name.includes(query)?55:0)+words.filter(function(w,i){return contains(name,w,i);}).length*12+(other.includes(query)?5:0);
      if(r.href==="#/nguoibenh/bhyt"&&/^(bhyt|bao hiem y te|health insurance|insurance|ធានារ៉ាប់រងសុខភាព)$/.test(query))score+=100;
      if(r.href==="#/gdsk/phong-te-nga-khi-nam-vien"&&/^(te nga|fall|falls|fall prevention)$/.test(query))score+=45;
      if(r.href==="#gdsk-section"&&/^(gdsk|ttgdsk|giao duc suc khoe)$/.test(query))score+=100;
      if(r.href.indexOf("#/khoa/")===0&&unitSearchAliases[r.href.slice(7)]&&normalizedSearch(unitSearchAliases[r.href.slice(7)]).split(" ").includes(query))score+=60;
      return Object.assign({},r,{score:score});
    });
    // Prefer exact multi-word phrases; avoid unrelated matches from separate words in long descriptions.
    if(words.length>1){
      var precise=rows.filter(function(r){return r.name.includes(query)||r.other.includes(query)||words.every(function(w,i){return contains(r.name,w,i);});});
      if(precise.length)rows=precise;
    }
    rows.sort(function(a,b){return b.score-a.score||a.title.localeCompare(b.title,state.lang);});
    var links=new Set();
    return rows.filter(function(r){if(links.has(r.href))return false;links.add(r.href);return true;});
  }
  var suggestTimer=null;
  function hideSiteSuggestions(){
    clearTimeout(suggestTimer);
    var box=$("nt-suggestions"); if(box)box.hidden=true;
  }
  function renderSiteSuggestions(){
    var box=$("nt-suggestions"),list=$("nt-suggestion-list"),input=$("nt-front-query");
    if(!box||!list||!input)return;
    list.textContent="";
    var q=input.value.trim();
    if(normalizedSearch(q).length<2){box.hidden=true;return;}
    var rows=siteSearchResults(q,true);
    if(rows.length){var cutoff=Math.max(0,rows[0].score-55);rows=rows.filter(function(r){return r.score>=cutoff;});}
    rows=rows.slice(0,5);
    box.hidden=!rows.length;
    rows.forEach(function(r){list.appendChild(el("li",{},[el("a",{href:r.href},[el("span",{class:"nt-result-kind",text:r.kind}),el("span",{text:r.title})])]));});
  }
  function renderSiteSearch() {
    var result=$("nt-site-results"),list=$("nt-result-list");
    if (!result||!list) return;
    result.hidden=!siteQuery;
    list.textContent="";
    if(!siteQuery)return;
    var rows=siteSearchResults(siteQuery);
    $("nt-result-count").textContent=rows.length ?
      chooseCopy(rows.length+" kết quả",rows.length+" results","លទ្ធផល "+rows.length) :
      chooseCopy("Chưa tìm thấy. Thử từ khác hoặc chọn danh mục bên dưới.","No results. Try another word or explore the categories below.","រកមិនឃើញ។ សាកល្បងពាក្យផ្សេង ឬជ្រើសប្រភេទខាងក្រោម។");
    rows.slice(0,siteLimit).forEach(function(r){
      list.appendChild(el("li",{},[el("a",{href:r.href},[el("span",{class:"nt-result-kind",text:r.kind}),el("span",{text:r.title})])]));
    });
    $("nt-result-more").hidden=rows.length<=siteLimit;
  }
  function renderAll() {
    syncGdskLanguage();
    siteSearchIndex=null; hideSiteSuggestions();
    applyI18n();
    renderTabs();
    renderNews();
    renderTools();
    renderDepts();
    renderRoles();
    renderGdsk();
    renderHot();
    renderPricing();
    renderNotices();
    renderTopics();
    renderSiteSearch();
    route(false);
  }
  (function () {
    var front = $("nt-front-search"), input = $("nt-front-query");
    if (front && input) front.addEventListener("submit", function (evt) {
      evt.preventDefault();
      hideSiteSuggestions(); siteQuery=input.value.trim();
      siteLimit=12; renderSiteSearch();
      if(siteQuery) $("nt-result-heading").focus({preventScroll:true});
    });
    $("nt-result-close").addEventListener("click",function(){hideSiteSuggestions();siteQuery="";input.value="";renderSiteSearch();input.focus();});
    $("nt-result-more").addEventListener("click",function(){siteLimit+=12;renderSiteSearch();});
    function scheduleSuggest(){
      clearTimeout(suggestTimer);
      if(siteQuery&&siteQuery!==input.value.trim()){siteQuery="";renderSiteSearch();}
      if(!input.value.trim()){hideSiteSuggestions();return;}
      suggestTimer=setTimeout(renderSiteSuggestions,100);
    }
    input.addEventListener("input",function(e){if(!e.isComposing)scheduleSuggest();});
    input.addEventListener("compositionend",scheduleSuggest);
    input.addEventListener("focus",function(){if(!siteQuery&&input.value.trim())scheduleSuggest();});
    front.addEventListener("focusout",function(e){if(!front.contains(e.relatedTarget))hideSiteSuggestions();});
    front.addEventListener("keydown",function(e){
      var box=$("nt-suggestions");
      if(e.key==="Escape"){hideSiteSuggestions();input.focus();return;}
      if(box.hidden||!["ArrowDown","ArrowUp"].includes(e.key))return;
      var links=Array.from($("nt-suggestion-list").querySelectorAll("a"));
      var n=links.indexOf(document.activeElement);
      if(!links.length||n<0&&document.activeElement!==input)return;
      e.preventDefault();
      var next=e.key==="ArrowDown"?n+1:n-1;
      if(next<0||next>=links.length)input.focus();else links[next].focus();
    });
    $("nt-suggestion-list").addEventListener("click",hideSiteSuggestions);

    [["nt-discover-health",renderGdsk],["nt-discover-news",renderNews],["nt-discover-roles",renderRoles]].forEach(function(pair){
      var d=$(pair[0]); if(d)d.addEventListener("toggle",function(){if(d.open)pair[1]();});
    });
    document.addEventListener("click",function(e){
      var a=e.target.closest("a[href^='#']");
      if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      var h=a.getAttribute("href");
      if(h==="#top") return;
      var target=GDSK_HOME_RE.test(h)||TT_RE.test(h)?$("gdsk-section"):h.charAt(1)!=="/"?$(h.slice(1)):null;
      var disclosure=target&&target.closest(".nt-discover");
      if(disclosure)disclosure.open=true;
    });
    var quick = $("focus-find-gdsk");
    if (quick) quick.addEventListener("click", function (evt) {
      if (evt.metaKey || evt.ctrlKey || evt.shiftKey || evt.altKey) return;
      evt.preventDefault();
      var q = $("nt-front-query") || $("gdsk-q");
      if (q) { q.focus({ preventScroll: true }); q.scrollIntoView({ block: "center" }); }
    });
    var gq = $("gdsk-q"); if (gq) gq.addEventListener("input", function () { gdskQ = gq.value.trim(); gdskAll = false; renderGdsk(); });
    var gm = $("gdsk-more"); if (gm) gm.addEventListener("click", function () { gdskAll = !gdskAll; renderGdsk(); });
    var nm = $("news-more"); if (nm) nm.addEventListener("click", function () { newsAll = !newsAll; renderNews(); });
  })();

  renderAll();
  if(location.hash && location.hash.charAt(1)!=="/" && location.hash!=="#top") { var initialTarget=$(location.hash.slice(1)); if(initialTarget) requestAnimationFrame(function(){initialTarget.scrollIntoView({block:"start"});}); }
  loadSheetNews();
})();
