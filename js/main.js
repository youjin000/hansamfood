const visual_list = new Swiper(".visual_list", {
  navigation: {
    nextEl: '.swiper-button-next', // 다음 버튼
    prevEl: '.swiper-button-prev', // 이전 버튼
  },
  pagination: {
    el: ".swiper-pagination",
    type: "fraction", // 버튼 종류 설정 'bullets' | 'fraction' | 'progressbar'
    clickable: true, // 버튼 클릭 여부
  },
  loop: true, // 슬라이드 반복
});

// system
const system_list = new Swiper(".system_list", {
  autoplay: {
    delay: 3000, // 슬라이드가 머무르는 시간, 5000=5초
    disableOnInteraction: false, // 스와이프 후 자동 재생이 비활성화 되지 않음
  },
  spaceBetween: 30, // 슬라이드 사이 간격
  breakpoints: {
    0: {
      slidesPerView: 1, // 한줄에 보이는 슬라이드 갯수
    },
    880: {
      slidesPerView: 2,
    },
    1280: {
      slidesPerView: 3,
    },
  }
});


