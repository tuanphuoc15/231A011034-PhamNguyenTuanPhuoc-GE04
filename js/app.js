const movies = [
  { id: 1, title: "Inception", year: 2010, genres: ["Khoa học viễn tưởng", "Hành động", "Giật gân"], director: "Christopher Nolan", cast: "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page", plot: "Dom Cobb và đội của anh đột nhập vào giấc mơ để cấy một ý tưởng vào tâm trí mục tiêu.", poster: "./images/inception.jpg" },
  { id: 2, title: "Interstellar", year: 2014, genres: ["Khoa học viễn tưởng", "Phiêu lưu", "Chính kịch"], director: "Christopher Nolan", cast: "Matthew McConaughey, Anne Hathaway, Jessica Chastain", plot: "Nhóm phi hành gia xuyên qua hố sâu không gian để tìm hành tinh mới cho nhân loại.", poster: "./images/interstellar.jpg" },
  { id: 3, title: "Parasite", year: 2019, genres: ["Chính kịch", "Giật gân"], director: "Bong Joon-ho", cast: "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong", plot: "Gia đình Kim nghèo khó dần chen chân vào cuộc sống của gia đình Park giàu có.", poster: "./images/parasite.jpg" },
  { id: 4, title: "The Dark Knight", year: 2008, genres: ["Hành động", "Tội phạm", "Chính kịch"], director: "Christopher Nolan", cast: "Christian Bale, Heath Ledger, Aaron Eckhart", plot: "Batman đối đầu Joker tại Gotham khi thành phố rơi vào hỗn loạn.", poster: "./images/the-dark-knight.jpg" },
  { id: 5, title: "The Shawshank Redemption", year: 1994, genres: ["Chính kịch"], director: "Frank Darabont", cast: "Tim Robbins, Morgan Freeman", plot: "Andy Dufresne bị kết án oan và nuôi hy vọng tự do trong nhà tù Shawshank.", poster: "./images/the-shawshank-redemption.jpg" },
  { id: 6, title: "Avengers: Endgame", year: 2019, genres: ["Hành động", "Phiêu lưu", "Khoa học viễn tưởng"], director: "Anthony Russo, Joe Russo", cast: "Robert Downey Jr., Chris Evans, Scarlett Johansson", plot: "Biệt đội Avengers hợp lực cho trận chiến cuối cùng chống lại Thanos.", poster: "./images/avengers-endgame.jpg" },
  { id: 7, title: "Spirited Away", year: 2001, genres: ["Hoạt hình", "Phiêu lưu", "Gia đình"], director: "Hayao Miyazaki", cast: "Rumi Hiiragi, Miyu Irino, Mari Natsuki", plot: "Cô bé Chihiro lạc vào thế giới linh hồn và phải tìm cách cứu cha mẹ.", poster: "./images/spirited-away.jpg" },
  { id: 8, title: "La La Land", year: 2016, genres: ["Âm nhạc", "Lãng mạn", "Chính kịch"], director: "Damien Chazelle", cast: "Ryan Gosling, Emma Stone", plot: "Một nghệ sĩ piano jazz và nữ diễn viên trẻ theo đuổi ước mơ tại Los Angeles.", poster: "./images/la-la-land.jpg" },
  { id: 9, title: "Whiplash", year: 2014, genres: ["Âm nhạc", "Chính kịch"], director: "Damien Chazelle", cast: "Miles Teller, J.K. Simmons", plot: "Một tay trống trẻ đối mặt với người thầy khắc nghiệt tại nhạc viện danh tiếng.", poster: "./images/whiplash.jpg" },
  { id: 10, title: "Dune: Part Two", year: 2024, genres: ["Khoa học viễn tưởng", "Phiêu lưu", "Chính kịch"], director: "Denis Villeneuve", cast: "Timothee Chalamet, Zendaya, Rebecca Ferguson", plot: "Paul Atreides liên minh với người Fremen để trả thù và định hình vận mệnh Arrakis.", poster: "./images/dune-part-two.jpg" },
  { id: 11, title: "Oppenheimer", year: 2023, genres: ["Tiểu sử", "Chính kịch", "Lịch sử"], director: "Christopher Nolan", cast: "Cillian Murphy, Emily Blunt, Robert Downey Jr.", plot: "Câu chuyện về J. Robert Oppenheimer và quá trình phát triển bom nguyên tử.", poster: "./images/oppenheimer.jpg" },
  { id: 12, title: "The Godfather", year: 1972, genres: ["Tội phạm", "Chính kịch"], director: "Francis Ford Coppola", cast: "Marlon Brando, Al Pacino, James Caan", plot: "Gia tộc Corleone đối diện xung đột quyền lực trong thế giới mafia Mỹ.", poster: "./images/the-godfather.jpg" }
];

const movieGrid = document.getElementById("movieGrid");
const genreFilters = document.getElementById("genreFilters");
const searchInput = document.getElementById("searchInput");
const totalCount = document.getElementById("totalCount");
const shownCount = document.getElementById("shownCount");
const emptyState = document.getElementById("emptyState");
const themeToggle = document.getElementById("themeToggle");
const modal = document.getElementById("movieModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalPoster = document.getElementById("modalPoster");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");
const modalDirector = document.getElementById("modalDirector");
const modalCast = document.getElementById("modalCast");
const modalPlot = document.getElementById("modalPlot");

const THEME_KEY = "movie-app-theme";
let selectedGenres = new Set();
let keyword = "";

function init() {
  totalCount.textContent = String(movies.length);
  renderGenreFilters();
  renderMovies(movies);
  applySavedTheme();
  bindEvents();
}

function bindEvents() {
  const handleSearch = debounce((event) => {
    keyword = event.target.value.trim().toLowerCase();
    applyFilters();
  }, 400);

  searchInput.addEventListener("input", handleSearch);

  genreFilters.addEventListener("change", (event) => {
    if (event.target.type !== "checkbox") return;
    const value = event.target.value;
    if (event.target.checked) selectedGenres.add(value);
    else selectedGenres.delete(value);
    applyFilters();
  });

  themeToggle.addEventListener("change", () => {
    const isDark = themeToggle.checked;
    document.body.classList.toggle("dark-mode", isDark);
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  });

  movieGrid.addEventListener("click", (event) => {
    const card = event.target.closest(".movie-card");
    if (!card) return;
    const movie = movies.find((item) => item.id === Number(card.dataset.id));
    if (movie) openModal(movie);
  });

  closeModalBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close-modal")) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
}

function renderGenreFilters() {
  const uniqueGenres = [...new Set(movies.flatMap((movie) => movie.genres))].sort((a, b) => a.localeCompare(b, "vi"));
  genreFilters.innerHTML = "";

  uniqueGenres.forEach((genre) => {
    const id = `genre-${genre.replace(/[^a-zA-Z0-9]/g, "-")}`;
    const label = document.createElement("label");
    label.className = "genre-item";
    label.innerHTML = `<input id="${id}" type="checkbox" value="${genre}" /> <span>${genre}</span>`;
    genreFilters.appendChild(label);
  });
}

function applyFilters() {
  const filtered = movies.filter((movie) => {
    const matchName = movie.title.toLowerCase().includes(keyword);
    const matchGenre = selectedGenres.size === 0 || movie.genres.some((genre) => selectedGenres.has(genre));
    return matchName && matchGenre;
  });
  renderMovies(filtered);
}

function renderMovies(list) {
  shownCount.textContent = String(list.length);
  emptyState.hidden = list.length !== 0;
  movieGrid.innerHTML = "";

  const fragment = document.createDocumentFragment();
  list.forEach((movie) => {
    const card = document.createElement("article");
    card.className = "movie-card";
    card.dataset.id = String(movie.id);
    card.innerHTML = `
      <img src="${movie.poster}" alt="Poster phim ${movie.title}" loading="lazy" />
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <p class="meta">${movie.year} • ${movie.genres.join(", ")}</p>
      </div>
    `;
    fragment.appendChild(card);
  });

  movieGrid.appendChild(fragment);
}

function openModal(movie) {
  modalPoster.src = movie.poster;
  modalPoster.alt = `Poster phim ${movie.title}`;
  modalTitle.textContent = movie.title;
  modalMeta.textContent = `${movie.year} • ${movie.genres.join(", ")}`;
  modalDirector.textContent = movie.director;
  modalCast.textContent = movie.cast;
  modalPlot.textContent = movie.plot;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

function debounce(callback, delay = 400) {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => callback(...args), delay);
  };
}

function applySavedTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  const isDark = saved === "dark";
  document.body.classList.toggle("dark-mode", isDark);
  themeToggle.checked = isDark;
}

init();
