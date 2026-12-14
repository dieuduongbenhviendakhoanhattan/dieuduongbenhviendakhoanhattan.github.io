(function () {
  "use strict";
  const posters = {
  "nao-mo-cau": {
    "vi": {
      "img": "img/gdsk/reel-sync-20261214/nao-mo-cau-vi.webp",
      "thumb": "img/gdsk/reel-sync-20261214/nao-mo-cau-vi.thumb.webp",
      "caption": "Poster: Bệnh não mô cầu"
    },
    "en": {
      "img": "img/gdsk/reel-sync-20261214/nao-mo-cau-en.webp",
      "thumb": "img/gdsk/reel-sync-20261214/nao-mo-cau-en.thumb.webp",
      "caption": "Poster: Meningococcal disease"
    },
    "km": {
      "img": "img/gdsk/reel-sync-20261214/nao-mo-cau-km.webp",
      "thumb": "img/gdsk/reel-sync-20261214/nao-mo-cau-km.thumb.webp",
      "caption": "ផ្ទាំងព័ត៌មាន៖ ជំងឺមេណាំងហ្គោកុក"
    }
  },
  "cum": {
    "vi": {
      "img": "img/gdsk/reel-sync-20261214/cum-vi.webp",
      "thumb": "img/gdsk/reel-sync-20261214/cum-vi.thumb.webp",
      "caption": "Poster: Cúm mùa"
    },
    "en": {
      "img": "img/gdsk/reel-sync-20261214/cum-en.webp",
      "thumb": "img/gdsk/reel-sync-20261214/cum-en.thumb.webp",
      "caption": "Poster: Seasonal flu"
    },
    "km": {
      "img": "img/gdsk/reel-sync-20261214/cum-km.webp",
      "thumb": "img/gdsk/reel-sync-20261214/cum-km.thumb.webp",
      "caption": "ផ្ទាំងព័ត៌មាន៖ ជំងឺផ្តាសាយធំតាមរដូវ"
    }
  },
  "phong-loet-ti-de": {
    "vi": {
      "img": "img/gdsk/reel-sync-20261214/phong-loet-ti-de-vi.webp",
      "thumb": "img/gdsk/reel-sync-20261214/phong-loet-ti-de-vi.thumb.webp",
      "caption": "Poster: Phòng loét tì đè"
    },
    "km": {
      "img": "img/gdsk/reel-sync-20261214/phong-loet-ti-de-km.webp",
      "thumb": "img/gdsk/reel-sync-20261214/phong-loet-ti-de-km.thumb.webp",
      "caption": "ផ្ទាំងព័ត៌មាន៖ ការពារដំបៅដោយសារសម្ពាធ"
    }
  },
  "phong-te-nga-khi-nam-vien": {
    "vi": {
      "img": "img/gdsk/reel-sync-20261214/phong-te-nga-khi-nam-vien-vi.webp",
      "thumb": "img/gdsk/reel-sync-20261214/phong-te-nga-khi-nam-vien-vi.thumb.webp",
      "caption": "Poster: Phòng té ngã khi nằm viện"
    },
    "en": {
      "img": "img/gdsk/reel-sync-20261214/phong-te-nga-khi-nam-vien-en.webp",
      "thumb": "img/gdsk/reel-sync-20261214/phong-te-nga-khi-nam-vien-en.thumb.webp",
      "caption": "Poster: Preventing falls in hospital"
    },
    "km": {
      "img": "img/gdsk/reel-sync-20261214/phong-te-nga-khi-nam-vien-km.webp",
      "thumb": "img/gdsk/reel-sync-20261214/phong-te-nga-khi-nam-vien-km.thumb.webp",
      "caption": "ផ្ទាំងព័ត៌មាន៖ ការពារការដួលពេលសម្រាកនៅមន្ទីរពេទ្យ"
    }
  }
};
  window.PULSE_DATA.gdsk.topics.forEach(function (topic) {
    if (!Object.prototype.hasOwnProperty.call(posters, topic.slug) || !topic.poster) return;
    topic.poster.localized = Object.assign({}, topic.poster.localized, posters[topic.slug]);
  });
})();
