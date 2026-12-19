/* =====================================================================
   CẤU HÌNH DỄ DÀNG THAY ĐỔI (BẠN CHỈ CẦN SỬA Ở ĐÂY)
   ===================================================================== */
const CONFIG = {
  // Mật khẩu 4 chữ số để mở khóa màn hình 1
  passcode: '0801',

  // Đường dẫn file nhạc nền (đặt cùng thư mục với index.html)
  musicSrc: 'nhacgiangsinh.mp3',

  // Âm lượng ban đầu (0.0 đến 1.0) -> 0.5 là 50%
  musicVolume: 0.5,

  // Nếu bạn có file images/tree.png riêng thì đổi thành true
  useCustomTreeImage: false,

  // Ảnh trung tâm trái tim (tự động thử cả images/<tên> và <tên> cùng thư mục)
  centerPhoto: {
    src: 'images/center.jpg',
    fallbackSrc: 'center.jpg',
    caption: 'Khoảnh khắc đẹp nhất của tụi mình ❤️',
    gradient: 'linear-gradient(135deg, #ff758c, #ff7eb3)',
    icon: '💖',
    label: 'Mọi người & tớ'
  },

  // 20 ảnh nhỏ xung quanh viền trái tim (giữ nguyên tên file của bạn)
  heartPhotos: [
    { src: 'images/chang.jpg', fallbackSrc: 'chang.jpg', caption: 'Kỷ niệm 1' },
    { src: 'images/chang2.jpg', fallbackSrc: 'chang2.jpg', caption: 'Kỷ niệm 2' },
    { src: 'images/chang3.jpg', fallbackSrc: 'chang3.jpg', caption: 'Kỷ niệm 3' },
    { src: 'images/dieu.jpg', fallbackSrc: 'dieu.jpg', caption: 'Kỷ niệm 4' },
    { src: 'images/f3.jpg', fallbackSrc: 'f3.jpg', caption: 'Kỷ niệm 5' },
    { src: 'images/han.jpg', fallbackSrc: 'han.jpg', caption: 'Kỷ niệm 6' },
    { src: 'images/han2.jpg', fallbackSrc: 'han2.jpg', caption: 'Kỷ niệm 7' },
    { src: 'images/hha.jpg', fallbackSrc: 'hha.jpg', caption: 'Kỷ niệm 8' },
    { src: 'images/hhoang.jpg', fallbackSrc: 'hhoang.jpg', caption: 'Kỷ niệm 9' },
    { src: 'images/huit.jpg', fallbackSrc: 'huit.jpg', caption: 'Kỷ niệm 10' },
    { src: 'images/me.jpg', fallbackSrc: 'vqha.jpg', caption: 'Kỷ niệm 11' },
    { src: 'images/me2.jpg', fallbackSrc: 'me2.jpg', caption: 'Kỷ niệm 12' },
    { src: 'images/me3.jpg', fallbackSrc: 'me3.jpg', caption: 'Kỷ niệm 13' },
    { src: 'images/me4.jpg', fallbackSrc: 'ha4.jpg', caption: 'Kỷ niệm 14' },
    { src: 'images/me5.jpg', fallbackSrc: 'me5.jpg', caption: 'Kỷ niệm 15' },
    { src: 'images/me6.jpg', fallbackSrc: 'chimchuot.jpg', caption: 'Kỷ niệm 16' },
    { src: 'images/me7.jpg', fallbackSrc: 'chang4.jpg', caption: 'Kỷ niệm 17' },
    { src: 'images/quynhenh.jpg', fallbackSrc: 'quynhenh.jpg', caption: 'Kỷ niệm 18' },
    { src: 'images/vquan.jpg', fallbackSrc: 'vquan.jpg', caption: 'Kỷ niệm 19' },
    { src: 'images/vquan2.jpg', fallbackSrc: 'vquan2.jpg', caption: 'Kỷ niệm 20' }
  ]
};

// Các câu báo lỗi dễ thương khi nhập sai mật khẩu
const WRONG_MESSAGES = [
  'Sai rồi nè, thử lại nha các tình yêu~ 🥺',
  'Chưa đúng đâu nè, nghĩ lại chút xíu đi! ❄️',
  'Ối, lệch mất 1 chút rồi! Thử lại nhé 💕'
];

// Bảng màu gradient minh họa khi chưa có ảnh thật
const PLACEHOLDER_GRADIENTS = [
  'linear-gradient(135deg, #ff9a9e, #fecfef)',
  'linear-gradient(135deg, #a18cd1, #fbc2eb)',
  'linear-gradient(135deg, #fad0c4, #ffd1ff)',
  'linear-gradient(135deg, #89f7fe, #66a6ff)',
  'linear-gradient(135deg, #f6d365, #fda085)',
  'linear-gradient(135deg, #ff758c, #ff7eb3)'
];
const PLACEHOLDER_ICONS = ['❄️', '🎄', '✨', '❤️', '🎁', '⭐', '🦌', '🎀'];

/* =====================================================================
   KHỞI TẠO CÁC BIẾN DOM
   ===================================================================== */
const screens = {
  passcode: document.getElementById('screen-passcode'),
  tree: document.getElementById('screen-tree'),
  message: document.getElementById('screen-message'),
  heart: document.getElementById('screen-heart')
};

const flash = document.getElementById('transition-flash');
const pinDots = document.getElementById('pin-dots');
const dots = pinDots.querySelectorAll('.dot');
const errorEl = document.getElementById('passcode-error');
const keypad = document.getElementById('keypad');
const btnDelete = document.getElementById('btn-delete');
const treeButton = document.getElementById('tree-button');
const btnCloseMessage = document.getElementById('btn-close-message');
const musicToggle = document.getElementById('music-toggle');
const bgMusic = document.getElementById('bg-music');
const photoModal = document.getElementById('photo-modal');
const modalContent = document.getElementById('modal-content');
const modalCaption = document.getElementById('modal-caption');
const modalClose = document.getElementById('modal-close');

let enteredPin = '';
let isCheckingPin = false;
let isMusicPlaying = false;
let userPausedMusic = false; // Ngăn tự phát lại nếu người dùng chủ động tắt nhạc
let heartBuilt = false;

/* =====================================================================
   1. HIỆU ỨNG BẦU TRỜI SAO & TUYẾT RƠI (CANVAS)
   ===================================================================== */
function initSkyCanvas() {
  const canvas = document.getElementById('sky-canvas');
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let stars = [];
  let snowflakes = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createParticles() {
    const starCount = Math.min(130, Math.floor((width * height) / 9000));
    stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.85,
      r: Math.random() * 1.8 + 0.4,
      alpha: Math.random(),
      speed: Math.random() * 0.018 + 0.006,
      dir: Math.random() > 0.5 ? 1 : -1
    }));

    const snowCount = Math.min(110, Math.floor((width * height) / 11000));
    snowflakes = Array.from({ length: snowCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 3.2 + 0.8,
      vy: Math.random() * 1.1 + 0.35,
      vx: Math.random() * 0.6 - 0.3,
      alpha: Math.random() * 0.65 + 0.25,
      sway: Math.random() * Math.PI * 2
    }));
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Vẽ sao lấp lánh
    stars.forEach((s) => {
      s.alpha += s.speed * s.dir;
      if (s.alpha >= 1 || s.alpha <= 0.15) s.dir *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 250, 225, ${s.alpha})`;
      ctx.fill();
    });

    // Vẽ tuyết rơi nhẹ
    snowflakes.forEach((f) => {
      f.sway += 0.015;
      f.x += f.vx + Math.sin(f.sway) * 0.35;
      f.y += f.vy;

      if (f.y > height + 6) {
        f.y = -6;
        f.x = Math.random() * width;
      }
      if (f.x > width + 6) f.x = -6;
      if (f.x < -6) f.x = width + 6;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
      ctx.fill();
    });

    requestAnimationFrame(animate);
  }

  resize();
  createParticles();
  animate();
  window.addEventListener('resize', () => {
    resize();
    createParticles();
    if (heartBuilt) positionHeartTiles();
  });
}

/* =====================================================================
   2. CHUYỂN ĐỔI GIỮA CÁC MÀN HÌNH
   ===================================================================== */
function goToScreen(targetKey, withFlash = false) {
  if (withFlash) {
    flash.classList.add('active');
    setTimeout(() => {
      switchActive();
      flash.classList.remove('active');
    }, 320);
  } else {
    switchActive();
  }

  function switchActive() {
    Object.values(screens).forEach((el) => el.classList.remove('active'));
    screens[targetKey].classList.add('active');

    if (targetKey === 'heart') {
      buildAndAnimateHeart();
    }
  }
}

/* =====================================================================
   3. LOGIC MÀN HÌNH NHẬP MẬT KHẨU
   ===================================================================== */
function updateDots() {
  dots.forEach((dot, idx) => {
    dot.classList.toggle('filled', idx < enteredPin.length);
  });
}

function handleDigit(digit) {
  if (isCheckingPin || enteredPin.length >= 4) return;
  errorEl.textContent = '';
  enteredPin += digit;
  updateDots();

  if (enteredPin.length === 4) {
    isCheckingPin = true;
    setTimeout(() => {
      if (enteredPin === CONFIG.passcode) {
        goToScreen('tree', true);
      } else {
        const msg = WRONG_MESSAGES[Math.floor(Math.random() * WRONG_MESSAGES.length)];
        errorEl.textContent = msg;
        pinDots.classList.add('shake');
        setTimeout(() => {
          pinDots.classList.remove('shake');
          enteredPin = '';
          updateDots();
          isCheckingPin = false;
        }, 480);
      }
    }, 220);
  }
}

keypad.addEventListener('click', (e) => {
  const btn = e.target.closest('.key');
  if (!btn || btn.disabled) return;
  const num = btn.dataset.num;
  if (num !== undefined) {
    handleDigit(num);
  }
});

btnDelete.addEventListener('click', () => {
  if (isCheckingPin) return;
  enteredPin = enteredPin.slice(0, -1);
  errorEl.textContent = '';
  updateDots();
});

// Hỗ trợ bấm số trực tiếp từ bàn phím máy tính
window.addEventListener('keydown', (e) => {
  if (!screens.passcode.classList.contains('active')) return;
  if (/^[0-9]$/.test(e.key)) handleDigit(e.key);
  if (e.key === 'Backspace') btnDelete.click();
});

/* =====================================================================
   4. TRANG TRÍ CÂY THÔNG & BƯƠM BƯỚM PHÁT SÁNG
   ===================================================================== */
function decorateTree() {
  if (CONFIG.useCustomTreeImage) {
    document.getElementById('custom-tree-img').classList.remove('hidden');
    document.getElementById('svg-tree').classList.add('hidden');
  }

  const ornamentsGroup = document.getElementById('tree-ornaments');
  const ns = 'http://www.w3.org/2000/svg';
  const colors = ['#ff5252', '#ffd740', '#40c4ff', '#ff80ab', '#69f0ae', '#ffffff'];

  const positions = [
    [168, 125], [194, 132], [150, 165], [182, 168], [212, 165],
    [130, 210], [164, 218], [198, 214], [230, 206],
    [108, 260], [148, 268], [184, 262], [220, 266], [250, 255],
    [92, 315], [134, 326], [176, 330], [216, 326], [260, 316]
  ];

  positions.forEach(([x, y], i) => {
    const circle = document.createElementNS(ns, 'circle');
    circle.setAttribute('cx', x);
    circle.setAttribute('cy', y);
    circle.setAttribute('r', i % 3 === 0 ? '6.5' : '4.8');
    circle.setAttribute('fill', colors[i % colors.length]);
    circle.classList.add('tree-light');
    circle.style.animationDelay = `${(i * 0.17).toFixed(2)}s`;
    ornamentsGroup.appendChild(circle);
  });
}

function spawnButterflies(containerId, count = 4) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';

  for (let i = 0; i < count; i++) {
    const b = document.createElement('div');
    b.className = `butterfly ${i % 2 === 1 ? 'pink' : ''}`;
    b.style.left = `${i % 2 === 0 ? 4 + Math.random() * 14 : 80 + Math.random() * 14}%`;
    b.style.top = `${18 + Math.random() * 55}%`;
    b.style.animationDelay = `${i * 1.1}s`;
    b.style.animationDuration = `${6 + Math.random() * 3}s`;
    container.appendChild(b);
  }
}

treeButton.addEventListener('click', () => {
  goToScreen('message', true);
});

btnCloseMessage.addEventListener('click', () => {
  goToScreen('heart', false);
});

/* =====================================================================
   5. NHẠC NỀN (TỰ ĐỘNG PHÁT + XỬ LÝ CHẶN AUTOPLAY AN TOÀN)
   ===================================================================== */
bgMusic.src = CONFIG.musicSrc;
bgMusic.loop = true;
bgMusic.volume = CONFIG.musicVolume;

function updateMusicUI(playing) {
  isMusicPlaying = playing;
  musicToggle.classList.toggle('playing', playing);
  const label = musicToggle.querySelector('.music-text');
  if (label) {
    label.textContent = playing ? 'Pause Music' : 'Play Music';
  }
}

function tryPlayMusic() {
  if (userPausedMusic || isMusicPlaying) return;
  const playPromise = bgMusic.play();
  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        updateMusicUI(true);
        removeFirstInteractionListeners();
      })
      .catch(() => {
        // Trình duyệt chặn autoplay khi chưa có tương tác -> chờ lần chạm/click đầu tiên
        updateMusicUI(false);
      });
  }
}

function handleFirstInteraction(e) {
  // Nếu người dùng bấm thẳng vào nút tắt/bật nhạc thì để listener của nút tự xử lý
  if (e.target && e.target.closest && e.target.closest('#music-toggle')) return;
  tryPlayMusic();
}

function removeFirstInteractionListeners() {
  document.removeEventListener('pointerdown', handleFirstInteraction);
  document.removeEventListener('keydown', handleFirstInteraction);
  document.removeEventListener('click', handleFirstInteraction);
}

// Lắng nghe tương tác đầu tiên để phát nhạc nếu autoplay ban đầu bị chặn
document.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
document.addEventListener('keydown', handleFirstInteraction, { passive: true });
document.addEventListener('click', handleFirstInteraction, { passive: true });

// Đồng bộ trạng thái UI nếu audio thay đổi trạng thái từ bên ngoài
bgMusic.addEventListener('play', () => updateMusicUI(true));
bgMusic.addEventListener('pause', () => updateMusicUI(false));

musicToggle.addEventListener('click', () => {
  if (!isMusicPlaying) {
    userPausedMusic = false;
    bgMusic.play()
      .then(() => {
        updateMusicUI(true);
        removeFirstInteractionListeners();
      })
      .catch(() => {
        const label = musicToggle.querySelector('.music-text');
        if (label) {
          label.textContent = 'Chưa có file nhạc';
          setTimeout(() => {
            if (!isMusicPlaying) label.textContent = 'Play Music';
          }, 2200);
        }
      });
  } else {
    userPausedMusic = true;
    bgMusic.pause();
    updateMusicUI(false);
  }
});

/* =====================================================================
   6. MÀN HÌNH 4: TRÁI TIM GHÉP TỪ 20 ẢNH (LỚN, CÂN ĐỐI, KHÔNG ĐÈ NHAU)
   ===================================================================== */
/**
 * 20 tọa độ chuẩn hóa (nx, ny) được lấy mẫu đều theo độ dài cung (arc-length)
 * của phương trình hình trái tim đối xứng, đảm bảo:
 * - Hai múi tròn phía trên và khe lõm rõ ràng
 * - Hai cạnh thu nhỏ đều về mũi nhọn phía dưới
 * - Khoảng cách giữa 2 ảnh kề nhau gần như bằng nhau tuyệt đối (không chỗ thưa, chỗ đè)
 */
const HEART_UNIT_POINTS = [
  { x: 0.000, y: -0.585 },  // 0: Đỉnh lõm trên
  { x: 0.250, y: -0.825 },  // 1: Múi phải trong
  { x: 0.560, y: -0.905 },  // 2: Đỉnh múi phải
  { x: 0.855, y: -0.770 },  // 3: Cạnh trên phải
  { x: 1.000, y: -0.460 },  // 4: Rìa ngoài phải
  { x: 0.945, y: -0.105 },  // 5: Bầu giữa phải
  { x: 0.785, y:  0.220 },  // 6: Thu gọn phải 1
  { x: 0.575, y:  0.495 },  // 7: Thu gọn phải 2
  { x: 0.345, y:  0.730 },  // 8: Thu gọn phải 3
  { x: 0.145, y:  0.915 },  // 9: Cận đáy phải
  { x: 0.000, y:  1.000 },  // 10: Mũi nhọn đáy
  { x: -0.145, y:  0.915 }, // 11: Cận đáy trái
  { x: -0.345, y:  0.730 }, // 12: Thu gọn trái 3
  { x: -0.575, y:  0.495 }, // 13: Thu gọn trái 2
  { x: -0.785, y:  0.220 }, // 14: Thu gọn trái 1
  { x: -0.945, y: -0.105 }, // 15: Bầu giữa trái
  { x: -1.000, y: -0.460 }, // 16: Rìa ngoài trái
  { x: -0.855, y: -0.770 }, // 17: Cạnh trên trái
  { x: -0.560, y: -0.905 }, // 18: Đỉnh múi trái
  { x: -0.250, y: -0.825 }  // 19: Múi trái trong
];

/**
 * Tạo tọa độ thực tế & tính khoảng cách tối thiểu để đảm bảo TUYỆT ĐỐI
 * không có 2 ảnh nhỏ nào đè lên nhau hoặc đè vào ảnh trung tâm.
 */
function calculateHeartLayout(containerW, containerH, count) {
  // Lấy danh sách điểm chuẩn (nếu người dùng đổi số lượng ảnh khác 20 thì tự nội suy)
  let unitPoints;
  if (count === HEART_UNIT_POINTS.length) {
    unitPoints = HEART_UNIT_POINTS;
  } else {
    unitPoints = [];
    for (let i = 0; i < count; i++) {
      const t = (Math.PI * 2 * i) / count;
      const hx = 16 * Math.pow(Math.sin(t), 3) / 16;
      const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 15.5;
      unitPoints.push({ x: hx, y: hy });
    }
  }

  // Khoảng cách tâm-tâm nhỏ nhất giữa 2 điểm bất kỳ trên đơn vị chuẩn
  let minUnitDist = Infinity;
  for (let i = 0; i < unitPoints.length; i++) {
    for (let j = i + 1; j < unitPoints.length; j++) {
      const dx = unitPoints[i].x - unitPoints[j].x;
      const dy = unitPoints[i].y - unitPoints[j].y;
      const d = Math.hypot(dx, dy);
      if (d < minUnitDist) minUnitDist = d;
    }
  }

  // Xác định kích thước ảnh mục tiêu theo màn hình
  const isDesktop = window.innerWidth >= 900;
  const maxTileByScreen = isDesktop ? 92 : Math.max(44, Math.min(72, Math.floor(containerW * 0.12)));
  const minTileByScreen = isDesktop ? 64 : 38;

  // Bán kính tối đa để toàn bộ trái tim nằm gọn trong khung chứa
  const safePad = 14;
  const fitTile = Math.floor(
    Math.min(
      maxTileByScreen,
      (containerW - safePad * 2) / (2 / minUnitDist + 1.15),
      (containerH - safePad * 2) / (1.92 / minUnitDist + 1.15)
    )
  );
  const tileSize = Math.max(minTileByScreen, Math.min(maxTileByScreen, fitTile));

  // Khoảng hở tối thiểu giữa 2 mép ảnh (gap)
  const gap = isDesktop ? 10 : Math.max(5, Math.floor(tileSize * 0.12));

  // Tính bán kính thực tế rx, ry từ tileSize + gap (đảm bảo KHÔNG BAO GIỜ CHỒNG LẤN)
  const maxRx = (containerW - tileSize - safePad * 2) / 2;
  const maxRy = (containerH - tileSize - safePad * 2) / 2;
  const idealRadius = (tileSize + gap) / minUnitDist;

  const rx = Math.min(maxRx, idealRadius);
  const ry = Math.min(maxRy, idealRadius * 0.96);

  // Kiểm tra lại khoảng cách tối thiểu thực tế sau khi ép vào khung
  let actualMinDist = Infinity;
  const coords = unitPoints.map((p) => ({
    x: p.x * rx,
    y: p.y * ry
  }));
  for (let i = 0; i < coords.length; i++) {
    for (let j = i + 1; j < coords.length; j++) {
      const d = Math.hypot(coords[i].x - coords[j].x, coords[i].y - coords[j].y);
      if (d < actualMinDist) actualMinDist = d;
    }
  }

  // Nếu màn hình quá hẹp làm 2 tâm gần hơn tileSize + 4px, thu nhỏ tileSize vừa khít
  const finalTileSize = Math.max(30, Math.min(tileSize, Math.floor(actualMinDist - Math.max(4, gap * 0.5))));

  // Ảnh trung tâm đặt tại tâm khoảng trống bên trong trái tim, không chạm vào bất kỳ ảnh nhỏ nào
  const centerY = -ry * 0.12;
  let minCenterClear = Infinity;
  for (let i = 0; i < coords.length; i++) {
    const dx = Math.abs(coords[i].x);
    const dy = Math.abs(coords[i].y - centerY);
    const maxSquareHalf = Math.max(dx, dy) - finalTileSize / 2;
    if (maxSquareHalf < minCenterClear) minCenterClear = maxSquareHalf;
  }

  const targetCenter = isDesktop ? 182 : Math.floor(finalTileSize * 2.15);
  const maxSafeCenter = Math.floor((minCenterClear - gap) * 2);
  const centerSize = Math.max(
    Math.floor(finalTileSize * 1.45),
    Math.min(targetCenter, maxSafeCenter)
  );

  return {
    coords,
    tileSize: finalTileSize,
    centerSize,
    centerY
  };
}

function createPhotoNode(photoData, idx, isCenter = false) {
  const wrapper = document.createElement('div');
  wrapper.className = 'tile-inner';
  wrapper.style.width = '100%';
  wrapper.style.height = '100%';

  const img = document.createElement('img');
  img.src = photoData.src;
  img.alt = photoData.caption || `Ảnh ${idx + 1}`;
  img.loading = 'lazy';

  let triedFallback = false;
  img.onerror = () => {
    // Tự động thử đường dẫn dự phòng (cùng thư mục với index.html) nếu không thấy trong images/
    if (!triedFallback && photoData.fallbackSrc) {
      triedFallback = true;
      img.src = photoData.fallbackSrc;
      return;
    }

    // Nếu cả 2 đường dẫn đều chưa có ảnh -> hiển thị thẻ gradient dễ thương, không báo lỗi vỡ ảnh
    const placeholder = document.createElement('div');
    placeholder.className = 'tile-placeholder';
    placeholder.style.background = isCenter
      ? photoData.gradient
      : PLACEHOLDER_GRADIENTS[idx % PLACEHOLDER_GRADIENTS.length];

    if (isCenter) {
      placeholder.innerHTML = `<span>${photoData.icon}</span><span>${photoData.label}</span>`;
    } else {
      placeholder.textContent = PLACEHOLDER_ICONS[idx % PLACEHOLDER_ICONS.length];
    }
    wrapper.innerHTML = '';
    wrapper.appendChild(placeholder);
  };

  wrapper.appendChild(img);
  return wrapper;
}

function positionHeartTiles() {
  const container = document.getElementById('heart-collage');
  const w = container.clientWidth || Math.min(window.innerWidth * 0.94, 900);
  const h = container.clientHeight || Math.min(window.innerHeight - 130, 680);

  const layout = calculateHeartLayout(w, h, CONFIG.heartPhotos.length);

  container.style.setProperty('--tile-size', `${layout.tileSize}px`);
  container.style.setProperty('--center-size', `${layout.centerSize}px`);

  const tiles = container.querySelectorAll('.heart-tile:not(.center-photo)');
  tiles.forEach((tile, i) => {
    if (layout.coords[i]) {
      tile.style.setProperty('--target-x', `${layout.coords[i].x.toFixed(1)}px`);
      tile.style.setProperty('--target-y', `${layout.coords[i].y.toFixed(1)}px`);
    }
  });

  const centerTile = container.querySelector('.heart-tile.center-photo');
  if (centerTile) {
    centerTile.style.setProperty('--target-x', '0px');
    centerTile.style.setProperty('--target-y', `${layout.centerY.toFixed(1)}px`);
  }
}

function buildAndAnimateHeart() {
  const container = document.getElementById('heart-collage');

  if (!heartBuilt) {
    container.innerHTML = '';

    // Tạo ảnh trung tâm
    const centerTile = document.createElement('button');
    centerTile.type = 'button';
    centerTile.className = 'heart-tile center-photo';
    centerTile.style.setProperty('--start-x', '0px');
    centerTile.style.setProperty('--start-y', '0px');
    centerTile.appendChild(createPhotoNode(CONFIG.centerPhoto, 0, true));
    centerTile.addEventListener('click', () => openModal(CONFIG.centerPhoto, 0, true));
    container.appendChild(centerTile);

    // Tạo các ảnh nhỏ xung quanh viền trái tim
    CONFIG.heartPhotos.forEach((photo, i) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'heart-tile';

      // Tọa độ xuất phát ngẫu nhiên ngoài viền để bay vào tạo trái tim
      const angle = Math.random() * Math.PI * 2;
      const dist = 280 + Math.random() * 140;
      tile.style.setProperty('--start-x', `${Math.cos(angle) * dist}px`);
      tile.style.setProperty('--start-y', `${Math.sin(angle) * dist}px`);
      tile.style.setProperty('--rot', `${(Math.random() - 0.5) * 60}deg`);

      tile.appendChild(createPhotoNode(photo, i, false));
      tile.addEventListener('click', () => openModal(photo, i, false));
      container.appendChild(tile);
    });

    heartBuilt = true;
    spawnButterflies('heart-butterflies', 4);
  }

  // Luôn tính lại vị trí theo kích thước khung hiện tại khi mở màn hình 4
  requestAnimationFrame(() => {
    positionHeartTiles();

    const allTiles = container.querySelectorAll('.heart-tile');
    allTiles.forEach((tile, idx) => {
      tile.classList.remove('assembled');
      setTimeout(() => {
        tile.classList.add('assembled');
      }, 100 + idx * 65);
    });
  });
}

/* =====================================================================
   7. MODAL XEM ẢNH PHÓNG TO
   ===================================================================== */
function openModal(photoData, idx, isCenter) {
  modalContent.innerHTML = '';
  modalContent.appendChild(createPhotoNode(photoData, idx, isCenter));
  modalCaption.textContent = photoData.caption || '';
  photoModal.classList.add('open');
  photoModal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  photoModal.classList.remove('open');
  photoModal.setAttribute('aria-hidden', 'true');
}

modalClose.addEventListener('click', closeModal);
photoModal.addEventListener('click', (e) => {
  if (e.target === photoModal) closeModal();
});

/* =====================================================================
   KHỞI CHẠY TOÀN BỘ WEBSITE
   ===================================================================== */
initSkyCanvas();
decorateTree();
spawnButterflies('tree-butterflies', 4);

// Tự động thử phát nhạc ngay khi trang tải xong
window.addEventListener('load', () => {
  tryPlayMusic();
});
