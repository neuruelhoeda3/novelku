// Data dummy novel lebih detail
const novels = [
  {
    id: "novel1",
    title: "Legenda Naga Biru",
    author: "Ayu Lestari",
    description: "Petualangan epik di dunia fantasi penuh naga dan sihir.",
    cover: "cover_novel1.jpg",
    rating: 4.7,
    chapters: 120,
    status: "Ongoing"
  },
  {
    id: "novel2",
    title: "Cinta di Ujung Senja",
    author: "Bima Pratama",
    description: "Kisah cinta remaja yang mengharukan dan penuh liku.",
    cover: "cover_novel2.jpg",
    rating: 4.3,
    chapters: 45,
    status: "Complete"
  },
  // Tambahkan data novel lain di sini
];

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  let stars = '';
  for (let i = 0; i < full; i++) stars += '<span class="star">★</span>';
  if (half) stars += '<span class="star">☆</span>';
  for (let i = full + half; i < 5; i++) stars += '<span class="star empty">☆</span>';
  return stars;
}

function renderNovels(list) {
  const container = document.getElementById('novel-list');
  container.innerHTML = '';
  list.forEach(novel => {
    const card = document.createElement('div');
    card.className = 'novel-card';
    card.innerHTML = `
      <img class="novel-cover" src="${novel.cover}" alt="${novel.title}" />
      <div class="novel-info">
        <div class="novel-title">${novel.title}</div>
        <div class="novel-author">${novel.author}</div>
        <div class="novel-desc">${novel.description}</div>
        <div class="novel-meta-row">
          <div class="novel-rating">${renderStars(novel.rating)} <span class="rating-num">${novel.rating.toFixed(1)}</span></div>
          <div class="novel-chapters">${novel.chapters} Bab</div>
          <div class="novel-status ${novel.status.toLowerCase()}">${novel.status}</div>
        </div>
        <div class="novel-actions">
          <button class="btn-read">Baca</button>
          <button class="btn-detail">Detail</button>
          <button class="btn-fav">♡</button>
        </div>
      </div>
    `;
    // Event tombol aksi
    card.querySelector('.btn-read').onclick = (e) => {
      e.stopPropagation();
      window.location.href = `detail.html?id=${novel.id}`;
    };
    card.querySelector('.btn-detail').onclick = (e) => {
      e.stopPropagation();
      window.location.href = `detail.html?id=${novel.id}`;
    };
    card.querySelector('.btn-fav').onclick = (e) => {
      e.stopPropagation();
      alert('Favorit: ' + novel.title);
    };
    card.onclick = () => {
      window.location.href = `detail.html?id=${novel.id}`;
    };
    container.appendChild(card);
  });
}

document.getElementById('search-input').addEventListener('input', function(e) {
  const keyword = e.target.value.toLowerCase();
  const filtered = novels.filter(novel =>
    novel.title.toLowerCase().includes(keyword) ||
    novel.author.toLowerCase().includes(keyword)
  );
  renderNovels(filtered);
});

// Inisialisasi
renderNovels(novels);
