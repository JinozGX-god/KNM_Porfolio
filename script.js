(() => {
  'use strict';

  /**
   * Optional base URL for assets when embedded in Google Sites iframe.
   * Leave empty ('') for local / GitHub Pages / Vercel relative paths.
   */
  const ASSET_BASE_URL = window.PORTFOLIO_ASSET_BASE || '';

  const resolveAsset = (relativePath) => {
    if (!ASSET_BASE_URL) return relativePath;
    const cleanBase = ASSET_BASE_URL.replace(/\/+$/, '');
    const cleanPath = relativePath.replace(/^\/+/, '');
    return `${cleanBase}/${cleanPath}`;
  };

  if (ASSET_BASE_URL) {
    document.querySelectorAll('img[src^="assets/"]').forEach((img) => {
      img.src = resolveAsset(img.getAttribute('src'));
    });
  }

  /* Featured Case Study & Lightbox Data */
  const CASE_STUDIES = {
    sukiso: {
      meta: '01 / AI & EDTECH • LEAD FULL-STACK & AI PIPELINE DEVELOPER',
      title: 'SỬ KÝ SỐ (history-visual-edu)',
      summary:
        'Nền tảng AI local-first chuẩn hóa kho thực thể lịch sử Việt Nam và tự động biên dịch timeline phân cảnh, visual tokens, AI voice thành video giáo dục lịch sử nhất quán.',
      highlights: [
        'Vai trò: Lead Full-stack & AI Pipeline Developer.',
        'Đề bài: Giải quyết tình trạng AI tạo ảnh lịch sử Việt Nam bị sai lệch trang phục, bối cảnh và mất đồng nhất giữa các cảnh.',
        'Quy trình & Giải pháp: Chuẩn hóa thực thể vào SQLite, xây dựng FastAPI + Next.js biên dịch timeline, visual tokens và phối hợp ComfyUI + Flux / LoRA.',
        'Kết quả: Hoàn thiện studio quản lý 48 thực thể chuẩn hóa (Trần Quốc Tuấn, Bến Bình Than, Quang Trung...), xuất JSON Script và render hàng loạt.'
      ],
      tags: ['FastAPI', 'Next.js', 'SQLite', 'ComfyUI', 'Flux / LoRA'],
      images: [
        {
          src: 'assets/project-sukiso.jpg',
          label: 'Giao diện Sử Ký Số',
          caption: 'Kho thực thể lịch sử chuẩn hóa & trình biên dịch timeline phân cảnh Sử Ký Số'
        }
      ]
    },
    eduviz: {
      meta: '02 / EDTECH & WEB • FRONTEND & SIMULATION DEVELOPER',
      title: 'EDUVIZ AI — FRONTEND & MÔ PHỎNG BÀI HỌC',
      summary:
        'Phát triển giao diện Frontend nền tảng Trợ lý giảng dạy cho giáo viên và xây dựng hệ thống mô phỏng thí nghiệm tương tác kéo-thả cho học sinh ngay trên trình duyệt.',
      highlights: [
        'Vai trò: Frontend Developer & Interactive Simulation Builder tại AI Smart Things Club.',
        'Đề bài: Giảm áp lực soạn bài giảng trực quan cho giáo viên và giúp học sinh thực hành thí nghiệm tương tác.',
        'Quy trình & Giải pháp: Xây dựng giao diện web Trợ lý giảng dạy và mô phỏng Interactive SVG/HTML (Bài 3: Ô nhiễm & Làm sạch nước với 3 trạm Lọc nước, Khử trùng, Đun sôi 100°C) kết nối Firebase.',
        'Kết quả: Sản phẩm được lựa chọn trưng bày và demo trực tiếp tại Lễ khai giảng Trường THCS Hùng Vương (05/09/2026).'
      ],
      tags: ['HTML/CSS/JS', 'Interactive SVG', 'Frontend UI', 'Firebase'],
      images: [
        {
          src: 'assets/project-eduviz-fe.jpg',
          label: '01. Giao diện Frontend',
          caption: 'Landing page & giao diện Trợ lý giảng dạy EduViz AI dành cho giáo viên'
        },
        {
          src: 'assets/project-eduviz-sim.jpg',
          label: '02. Mô phỏng thí nghiệm',
          caption: 'Bài 3: Ô nhiễm & Làm sạch nước — hệ thống 3 trạm thí nghiệm tương tác kéo-thả'
        }
      ]
    },
    'smart-light': {
      meta: '03 / IOT & ESP32 • HARDWARE & CONTROL DEVELOPER',
      title: 'HỆ THỐNG CHIẾU SÁNG THÍCH NGHI (ESP32)',
      summary:
        'Mô hình IoT tự động điều chỉnh cường độ chiếu sáng đường phố thích nghi theo lưu lượng phương tiện và ánh sáng môi trường nhằm tiết kiệm năng lượng.',
      highlights: [
        'Vai trò: IoT Hardware & Adaptive Control Developer.',
        'Đề bài: Giảm lãng phí điện năng khi hệ thống đèn đường bật tối đa công suất suốt đêm ngay cả lúc vắng xe.',
        'Quy trình & Giải pháp: Thiết kế mạch ESP32 tích hợp cảm biến ánh sáng và cảm biến chuyển động; lập trình Embedded C/C++ điều tiết độ sáng thích nghi.',
        'Kết quả: Mô hình phần cứng hoạt động ổn định theo thời gian thực, đáp ứng ngưỡng sáng tự động.'
      ],
      tags: ['IoT', 'ESP32', 'Cảm biến thích nghi', 'Embedded C/C++'],
      images: [
        {
          src: 'assets/project-smart-light.png',
          label: 'Mô hình mạch ESP32',
          caption: 'Mô hình thử nghiệm phần cứng ESP32 và cảm biến hệ thống chiếu sáng thích nghi'
        }
      ]
    },
    'hackathon-2026': {
      meta: '04 / HACKATHON • GIẢI BA AI DISCOVERY HACKATHON 2026',
      title: 'DỰ ÁN AI DISCOVERY HACKATHON 2026',
      summary:
        'Sản phẩm ứng dụng AI xây dựng và trình diễn trực tiếp trong khuôn khổ cuộc thi AI Discovery Hackathon 2026 tại Trường Đại học Lạc Hồng.',
      highlights: [
        'Vai trò: Thành viên nhóm phát triển giải pháp AI & nguyên mẫu sản phẩm.',
        'Đề bài: Xây dựng giải pháp công nghệ ứng dụng AI giải quyết bài toán thực tiễn trong thời gian thi giới hạn.',
        'Quy trình & Giải pháp: Phối hợp thiết kế kiến trúc hệ thống, hoàn thiện sản phẩm demo và thuyết trình trước hội đồng giám khảo.',
        'Kết quả: Xuất sắc đạt Giải Ba chung cuộc tại AI Discovery Hackathon 2026 (ĐH Lạc Hồng).'
      ],
      tags: ['AI Application', 'Rapid Prototyping', 'AI Discovery Hackathon 2026', 'ĐH Lạc Hồng'],
      images: [
        {
          src: 'assets/award-hackathon-2026.jpg',
          label: 'Giải Ba Hackathon 2026',
          caption: 'Bảng giải thưởng Giải Ba — AI Discovery Hackathon 2026 tại ĐH Lạc Hồng'
        }
      ]
    },
    'face-attendance': {
      meta: '05 / COMPUTER VISION • LAB OPERATIONS',
      title: 'HỆ THỐNG ĐIỂM DANH KHUÔN MẶT — AI SMART THINGS',
      summary:
        'Ứng dụng nhận diện khuôn mặt thời gian thực qua camera cho CLB AI Smart Things (ĐH Lạc Hồng), tự động ghi nhận giờ check-in/out sáng–chiều và xuất dữ liệu.',
      highlights: [
        'Vai trò: Computer Vision & Desktop App Developer.',
        'Đề bài: Thay thế việc điểm danh thủ công tại phòng Lab bằng hệ thống nhận diện tự động nhanh và chính xác.',
        'Quy trình & Giải pháp: Phát triển pipeline nhận diện khuôn mặt thời gian thực bằng Python; thiết kế Control Table thêm/xóa thành viên và tách log ca sáng–chiều.',
        'Kết quả: Đưa vào vận hành hằng ngày tại CLB AI Smart Things (ĐH Lạc Hồng) với tính năng xuất dữ liệu tức thì.'
      ],
      tags: ['Python', 'Computer Vision', 'Face Recognition', 'Data Export'],
      images: [
        {
          src: 'assets/project-face-attendance.jpg',
          label: 'Ứng dụng điểm danh',
          caption: 'Giao diện camera nhận diện thời gian thực và Control Table của AI Smart Things Club'
        }
      ]
    },
    nexushr: {
      meta: '06 / DASHBOARD & DATA • HRM & PAYROLL SUITE',
      title: 'NEXUSHR — QUẢN LÝ NHÂN SỰ & TÍNH TIỀN LƯƠNG',
      summary:
        'Nền tảng HRM & Payroll Suite theo dõi biến động nhân sự thời gian thực, tự động tính quỹ lương thực lĩnh (Gross/Net, BHXH & thuế TNCN) và trực quan hóa dữ liệu.',
      highlights: [
        'Vai trò: Frontend Dashboard & Payroll Logic Developer.',
        'Đề bài: Tự động hóa theo dõi ngày công, biến động nhân sự và tính quỹ lương minh bạch thay cho bảng tính rời rạc.',
        'Quy trình & Giải pháp: Xây dựng giao diện điều hành đồng bộ theo kỳ lương, tự động khấu trừ BHXH (10,5%) & thuế TNCN, vẽ biểu đồ 6 tháng và cơ cấu phòng ban.',
        'Kết quả: Hoàn thiện hệ thống theo dõi chuyên cần (95,1%), KPI trung bình (90/100) và báo cáo quỹ lương trực quan.'
      ],
      tags: ['Web Dashboard', 'Data Visualization', 'Payroll Logic', 'AI KPI'],
      images: [
        {
          src: 'assets/project-nexushr.jpg',
          label: 'Dashboard NexusHR',
          caption: 'Trung tâm Điều hành Nhân sự & Quỹ lương với biểu đồ trực quan và AI KPI'
        }
      ]
    }
  };

  const EXTRA_LIGHTBOX_ITEMS = {
    'hackathon-award': {
      meta: 'ACHIEVEMENT • ĐẠI HỌC LẠC HỒNG 2026',
      title: 'GIẢI BA — AI DISCOVERY HACKATHON 2026',
      summary:
        'Thành tích Giải Ba tại cuộc thi AI Discovery Hackathon 2026 do Trường Đại học Lạc Hồng tổ chức với giải pháp ứng dụng AI hoàn thiện và thuyết trình trực tiếp trước ban giám khảo.',
      highlights: [
        'Phát triển nguyên mẫu giải pháp AI trong thời gian thi Hackathon.',
        'Đạt Giải Ba chung cuộc tại AI Discovery Hackathon 2026 tổ chức ở Trường Đại học Lạc Hồng.'
      ],
      tags: ['AI Discovery Hackathon 2026', 'AI Application', 'ĐH Lạc Hồng'],
      images: [
        {
          src: 'assets/award-hackathon-2026.jpg',
          label: 'Ảnh giải thưởng',
          caption: 'Khoảnh khắc đạt Giải Ba cuộc thi AI Discovery Hackathon 2026'
        }
      ]
    },
    'exp-lab': {
      meta: 'EXPERIENCE • AI SMART THINGS CLUB (AI LAB)',
      title: 'FULL-STACK DEVELOPER — AI SMART THINGS CLUB',
      summary:
        'Xây dựng và đưa vào vận hành hệ thống điểm danh nhận diện khuôn mặt cho CLB; tham gia phát triển Frontend và hệ thống mô phỏng tương tác cho dự án EduViz AI.',
      highlights: [
        'Vận hành thực tế hệ thống điểm danh bằng Computer Vision cho thành viên CLB tại Lab.',
        'Phát triển giao diện Frontend và các bài thí nghiệm tương tác cho nền tảng giáo dục EduViz AI.'
      ],
      tags: ['Python', 'Computer Vision', 'Frontend UI', 'Interactive SVG'],
      images: [
        {
          src: 'assets/exp-fullstack-lab.jpg',
          label: 'AI Smart Things Lab',
          caption: 'Vai trò Full-stack & Frontend Developer tại AI Smart Things Club (ĐH Lạc Hồng)'
        }
      ]
    },
    'exp-hungvuong': {
      meta: 'COMMUNITY • LỄ KHAI GIẢNG THCS HÙNG VƯƠNG (05/09/2026)',
      title: 'TRƯNG BÀY KHOA HỌC CÔNG NGHỆ & CHUYỂN ĐỔI SỐ',
      summary:
        'Đại diện sinh viên ĐH Lạc Hồng tham gia trưng bày, giới thiệu trực tiếp các sản phẩm khoa học công nghệ, đổi mới sáng tạo và chuyển đổi số (EduViz AI, robot và giải pháp công nghệ giáo dục) tại Trường THCS Hùng Vương (Trảng Bom, Đồng Nai).',
      highlights: [
        'Trực tiếp trình diễn nền tảng EduViz AI và các giải pháp chuyển đổi số giáo dục tới giáo viên và học sinh.',
        'Lan tỏa tinh thần sáng tạo công nghệ từ giảng đường Đại học Lạc Hồng tới cộng đồng địa phương.'
      ],
      tags: ['EduViz AI', 'Chuyển đổi số', 'ĐH Lạc Hồng', 'THCS Hùng Vương'],
      images: [
        {
          src: 'assets/event-thcs-hungvuong.jpg',
          label: 'Sự kiện THCS Hùng Vương',
          caption: 'Đoàn sinh viên ĐH Lạc Hồng tại gian trưng bày KHCN ngày 05/09/2026'
        }
      ]
    }
  };

  /* Mobile Nav Toggle */
  const navToggle = document.getElementById('navToggle');
  const primaryNav = document.getElementById('primaryNav');
  const navLinks = document.querySelectorAll('.nav-link[data-nav-section]');

  const setActiveNav = (sectionId) => {
    navLinks.forEach((link) => {
      const isActive = link.dataset.navSection === sectionId;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  let lockScrollSpyUntil = 0;

  if (navToggle && primaryNav) {
    const closeNav = () => {
      primaryNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        lockScrollSpyUntil = Date.now() + 800;
        setActiveNav(link.dataset.navSection);
        closeNav();
      });
    });
  }

  /* Active Section Tracking + Reading Progress Bar while Scrolling */
  const pageSections = Array.from(document.querySelectorAll('section[data-page]'));
  const scrollProgress = document.getElementById('scrollProgress');

  const updateScrollProgress = () => {
    if (!scrollProgress) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    scrollProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
  };

  const syncActiveNavOnScroll = () => {
    updateScrollProgress();
    if (!pageSections.length || Date.now() < lockScrollSpyUntil) return;

    const nearBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    if (nearBottom) {
      setActiveNav(pageSections[pageSections.length - 1].dataset.page);
      return;
    }

    const triggerY = window.innerHeight * 0.28;
    let currentId = pageSections[0].dataset.page;
    for (const sec of pageSections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= triggerY) {
        currentId = sec.dataset.page;
      }
    }
    setActiveNav(currentId);
  };

  updateScrollProgress();

  let scrollTicking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(() => {
          syncActiveNavOnScroll();
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    },
    { passive: true }
  );

  /* Project Category Filter */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const caseCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.filter;

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      caseCards.forEach((card) => {
        const matches = category === 'all' || card.dataset.category === category;
        card.hidden = !matches;
        if (matches) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  /* Inline Dual-Image Tab Switcher on Case Study Cards */
  const cardActiveIndex = {};

  document.querySelectorAll('[data-switch-card]').forEach((tabBtn) => {
    tabBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      const cardId = tabBtn.dataset.switchCard;
      const imgIdx = Number(tabBtn.dataset.imgIndex) || 0;
      const study = CASE_STUDIES[cardId];
      if (!study || !study.images[imgIdx]) return;

      cardActiveIndex[cardId] = imgIdx;

      const card = document.querySelector(`.project-card[data-project-id="${cardId}"]`);
      if (!card) return;

      card.querySelectorAll('[data-switch-card]').forEach((sibling) => {
        const selected = sibling === tabBtn;
        sibling.classList.toggle('is-active', selected);
        sibling.setAttribute('aria-selected', String(selected));
      });

      const cardImg = card.querySelector('.card-active-img');
      if (cardImg) {
        cardImg.src = resolveAsset(study.images[imgIdx].src);
        cardImg.alt = `${study.title} — ${study.images[imgIdx].label}`;
      }
    });
  });

  /* Lightbox / Case Study Modal */
  const caseModal = document.getElementById('caseModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalMeta = document.getElementById('modalMeta');
  const modalTitle = document.getElementById('modalTitle');
  const modalSummary = document.getElementById('modalSummary');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalTags = document.getElementById('modalTags');
  const modalTabs = document.getElementById('modalTabs');
  const modalImage = document.getElementById('modalImage');
  const modalCaption = document.getElementById('modalCaption');
  const modalArrows = document.getElementById('modalArrows');
  const modalPrevBtn = document.getElementById('modalPrevBtn');
  const modalNextBtn = document.getElementById('modalNextBtn');

  let activeItem = null;
  let activeImgIdx = 0;
  let lastFocusedTrigger = null;

  const renderModalImage = () => {
    if (!activeItem || !activeItem.images.length) return;
    const imgObj = activeItem.images[activeImgIdx];
    modalImage.src = resolveAsset(imgObj.src);
    modalImage.alt = `${activeItem.title} — ${imgObj.label}`;
    modalCaption.textContent = imgObj.caption;

    modalTabs.querySelectorAll('.dual-tab').forEach((btn, idx) => {
      const selected = idx === activeImgIdx;
      btn.classList.toggle('is-active', selected);
      btn.setAttribute('aria-selected', String(selected));
    });
  };

  const openCaseModal = (item, startIndex = 0, triggerEl = null) => {
    if (!item || !caseModal) return;
    activeItem = item;
    activeImgIdx = startIndex;
    lastFocusedTrigger = triggerEl || document.activeElement;

    modalMeta.textContent = item.meta;
    modalTitle.textContent = item.title;
    modalSummary.textContent = item.summary;

    modalHighlights.innerHTML = '';
    item.highlights.forEach((point) => {
      const li = document.createElement('li');
      li.textContent = point;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = '';
    item.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'mono-tag';
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modalTabs.innerHTML = '';
    const hasMultiple = item.images.length > 1;
    modalTabs.hidden = !hasMultiple;
    modalArrows.hidden = !hasMultiple;

    if (hasMultiple) {
      item.images.forEach((imgObj, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'dual-tab';
        btn.textContent = imgObj.label;
        btn.addEventListener('click', () => {
          activeImgIdx = idx;
          renderModalImage();
        });
        modalTabs.appendChild(btn);
      });
    }

    renderModalImage();
    caseModal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  };

  const closeCaseModal = () => {
    if (!caseModal || caseModal.hidden) return;
    caseModal.hidden = true;
    document.body.style.overflow = '';
    activeItem = null;
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  };

  document.querySelectorAll('[data-open-project]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const id = trigger.dataset.openProject;
      const startIdx = cardActiveIndex[id] || 0;
      openCaseModal(CASE_STUDIES[id], startIdx, trigger);
    });
  });

  document.querySelectorAll('[data-lightbox-id]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const id = trigger.dataset.lightboxId;
      openCaseModal(EXTRA_LIGHTBOX_ITEMS[id], 0, trigger);
    });
  });

  if (modalPrevBtn && modalNextBtn) {
    modalPrevBtn.addEventListener('click', () => {
      if (!activeItem) return;
      activeImgIdx = (activeImgIdx - 1 + activeItem.images.length) % activeItem.images.length;
      renderModalImage();
    });

    modalNextBtn.addEventListener('click', () => {
      if (!activeItem) return;
      activeImgIdx = (activeImgIdx + 1) % activeItem.images.length;
      renderModalImage();
    });
  }

  if (modalCloseBtn && caseModal) {
    modalCloseBtn.addEventListener('click', closeCaseModal);
    caseModal.addEventListener('click', (event) => {
      if (event.target === caseModal) closeCaseModal();
    });
  }

  /* Global Keyboard Shortcuts */
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeCaseModal();
      if (primaryNav && primaryNav.classList.contains('is-open')) {
        primaryNav.classList.remove('is-open');
        navToggle?.setAttribute('aria-expanded', 'false');
      }
    } else if (activeItem && activeItem.images.length > 1) {
      if (event.key === 'ArrowLeft') {
        activeImgIdx = (activeImgIdx - 1 + activeItem.images.length) % activeItem.images.length;
        renderModalImage();
      } else if (event.key === 'ArrowRight') {
        activeImgIdx = (activeImgIdx + 1) % activeItem.images.length;
        renderModalImage();
      }
    }
  });

  /* Copy Email & Phone Helpers */
  const bindCopyButton = (btn, textToCopy, defaultLabel) => {
    if (!btn) return;
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(textToCopy);
        btn.textContent = 'Đã sao chép ✓';
        setTimeout(() => {
          btn.textContent = defaultLabel;
        }, 2000);
      } catch {
        btn.textContent = textToCopy;
      }
    });
  };

  const contactEmailLink = document.getElementById('contactEmailLink');
  bindCopyButton(
    document.getElementById('copyEmailBtn'),
    contactEmailLink ? contactEmailLink.textContent.trim() : 'nguyenminanhhh5178@gmail.com',
    'Sao chép'
  );
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    bindCopyButton(btn, btn.dataset.copy || '', btn.textContent.trim());
  });

  /* Direct In-Page Email Submission via Web3Forms (FormData simple POST, zero OPTIONS preflight) */
  const WEB3FORMS_ACCESS_KEY = '1f2d988c-b9c7-44da-8787-ba7d490b8930';
  const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/nguyenminanhhh5178@gmail.com';

  const quickContactForm = document.getElementById('quickContactForm');
  const submitEmailBtn = document.getElementById('submitEmailBtn');
  const formStatus = document.getElementById('formStatus');

  document.querySelectorAll('[data-focus-form]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      const nameInput = document.getElementById('senderName');
      if (!nameInput) return;
      if (trigger.tagName === 'A') event.preventDefault();
      quickContactForm?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => nameInput.focus(), 250);
    });
  });

  if (quickContactForm && submitEmailBtn && formStatus) {
    quickContactForm.addEventListener('submit', async (event) => {
      event.preventDefault();
      const name = document.getElementById('senderName')?.value.trim() || '';
      const email = document.getElementById('senderInfo')?.value.trim() || '';
      const message = document.getElementById('senderMessage')?.value.trim() || '';

      submitEmailBtn.disabled = true;
      submitEmailBtn.textContent = 'Đang gửi...';
      formStatus.hidden = true;
      formStatus.classList.remove('is-error');

      try {
        let response;
        if (WEB3FORMS_ACCESS_KEY) {
          const w3Data = new FormData();
          w3Data.append('access_key', WEB3FORMS_ACCESS_KEY);
          w3Data.append('name', name);
          w3Data.append('email', email);
          w3Data.append('message', message);
          w3Data.append('subject', `[Portfolio Jinoz] Tin nhắn mới từ ${name}`);
          w3Data.append('from_name', 'Portfolio Nguyễn Minh Anh (Jinoz)');

          response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: w3Data
          });
        } else {
          const formData = new FormData();
          formData.append('name', name);
          formData.append('email', email);
          formData.append('message', message);
          formData.append('_subject', `[Portfolio Jinoz] Tin nhắn mới từ ${name}`);
          formData.append('_template', 'table');
          formData.append('_captcha', 'false');

          response = await fetch(FORMSUBMIT_ENDPOINT, {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: formData
          });
        }

        const data = await response.json().catch(() => ({}));
        if (!response.ok || data.success === 'false' || data.success === false) {
          const serverMsg = String(data.message || '').trim();
          if (serverMsg.toLowerCase().includes('activation')) {
            throw new Error(
              'FormSubmit chưa kích hoạt cho tên miền này — vui lòng mở Gmail tìm email "Activate Form" mới nhất (kèm mã hash) hoặc dùng Web3Forms.'
            );
          }
          throw new Error(serverMsg || 'send_failed');
        }

        formStatus.textContent =
          'Đã gửi email thành công tới nguyenminanhhh5178@gmail.com! Cảm ơn bạn đã liên hệ.';
        formStatus.hidden = false;
        quickContactForm.reset();
      } catch (err) {
        formStatus.textContent =
          err instanceof Error && err.message !== 'send_failed'
            ? err.message
            : 'Chưa gửi được lúc này — bạn vui lòng bấm Sao chép email (nguyenminanhhh5178@gmail.com) hoặc nhắn trực tiếp qua Zalo.';
        formStatus.classList.add('is-error');
        formStatus.hidden = false;
      } finally {
        submitEmailBtn.disabled = false;
        submitEmailBtn.textContent = 'Gửi Email Ngay';
      }
    });
  }
  /* One-Shot Lightweight Scroll Reveal & Subtle Desktop Hero Parallax */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = Array.from(
    document.querySelectorAll(
      '.skill-visual-card, .milestone-block, .project-card, .exp-col, .contact-item, .contact-cta-banner'
    )
  );

  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealTargets.length) {
    document.documentElement.classList.add('reveal-ready');
    revealTargets.forEach((el, idx) => {
      el.classList.add('reveal-item');
      el.style.transitionDelay = `${(idx % 4) * 55}ms`;
    });

    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
            setTimeout(() => {
              entry.target.style.transitionDelay = '0ms';
            }, 520);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  const heroSection = document.querySelector('.hero-section');
  const canHoverFine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (heroSection && canHoverFine && !prefersReducedMotion) {
    let parallaxTicking = false;
    let targetPx = 0;
    let targetPy = 0;

    heroSection.addEventListener(
      'mousemove',
      (event) => {
        const rect = heroSection.getBoundingClientRect();
        targetPx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
        targetPy = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
        if (!parallaxTicking) {
          window.requestAnimationFrame(() => {
            heroSection.style.setProperty('--px', targetPx.toFixed(3));
            heroSection.style.setProperty('--py', targetPy.toFixed(3));
            parallaxTicking = false;
          });
          parallaxTicking = true;
        }
      },
      { passive: true }
    );

    heroSection.addEventListener('mouseleave', () => {
      heroSection.style.setProperty('--px', '0');
      heroSection.style.setProperty('--py', '0');
    });
  }
})();
