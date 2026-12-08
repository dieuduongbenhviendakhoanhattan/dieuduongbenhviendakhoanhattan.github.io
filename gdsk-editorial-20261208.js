(function () {
  "use strict";
  var topics = window.PULSE_DATA && window.PULSE_DATA.gdsk && window.PULSE_DATA.gdsk.topics;
  if (!topics) return;
  var kmPosters = window.PULSE_POSTERS_KM || (window.PULSE_POSTERS_KM = {});
  kmPosters["img/gdsk/poster-tiem-insulin-bang-but.jpg"] = {
    img: "img/gdsk/poster-tiem-insulin-bang-but-km.webp",
    thumb: "img/gdsk/thumb/poster-tiem-insulin-bang-but-km.webp",
    caption: "ផ្ទាំងព័ត៌មាន៖ ការចាក់អាំងស៊ុយលីនក្រោមស្បែកដោយប៊ិចចាក់"
  };
  kmPosters["img/gdsk/poster-mong-thit.jpg"] = {
    img: "img/gdsk/poster-mong-thit-km.webp",
    thumb: "img/gdsk/thumb/poster-mong-thit-km.webp",
    caption: "ផ្ទាំងព័ត៌មាន៖ ការថែទាំភ្នែកក្រោយវះកាត់ដុំសាច់ភ្នែក"
  };
  var mi = topics.find(function (t) { return t.slug === "nhoi-mau-co-tim"; });
  if (mi && Array.isArray(mi.posterExtra)) {
    mi.posterExtra = mi.posterExtra.filter(function (item) {
      return item.img.split("?")[0] !== "img/gdsk/info-nhoi-mau-co-tim.jpg";
    });
  }
  var pregnancy = topics.find(function (t) { return t.slug === "dau-hieu-nguy-hiem-khi-mang-thai"; });
  var refs = pregnancy && pregnancy.article && pregnancy.article.refs;
  if (!refs || refs.length !== 3 || typeof refs[0] !== "string" || refs[0].indexOf("4128/QĐ-BYT") < 0) return;
  pregnancy.article.refs = [
    { t:"Sở Y tế An Giang. Công văn 2752/SYT-NVY ngày 27/4/2026 triển khai Quyết định 1139/QĐ-BYT. Quyết định này thay thế một số nội dung về chăm sóc trước khi có thai và trước sinh trong hướng dẫn kèm Quyết định 4128/QĐ-BYT.",
      url:"https://syt.angiang.gov.vn/Lists/QuanLyVanBan/Attachments/8592/cv_tri%E1%BB%83n%20khai%20QTKT%20Cham%20soc%20truoc%20sau%20sinh.pdf", org:"Sở Y tế An Giang" },
    { t:refs[1], url:"https://www.who.int/publications/i/item/9789241549912", org:"WHO" },
    { t:refs[2], url:"https://www.who.int/publications/i/item/9789241549356", org:"WHO" }
  ];
})();
