import { getNews } from "https://automationland.vn/shared/api.js?v=2";
import { renderPagination } from "https://automationland.vn/shared/render.js?v=2";

// Hàm render trực tiếp vào container
export async function renderNews(containerId, page) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const rowDiv = container.querySelector(".row");
  if (!rowDiv) return;

  rowDiv.innerHTML = "<p>Đang tải...</p>";

  const result = await getNews({ page });

  if (!result || !result.data) {
    rowDiv.innerHTML = "<p>Không thể tải tin tức</p>";
    return;
  }

  const newsList = result.data;
  const pagination = result.pagination;

  rowDiv.innerHTML = ""; // xoá cũ

  newsList.forEach((news) => {
    const postDiv = document.createElement("div");
    postDiv.className = "col post-item";

    const date = new Date(news.createdAt);
    const day = date.getDate();
    const month = `Th${date.getMonth() + 1}`;

    postDiv.innerHTML = `
      <div class="col-inner">
        <a href="/news-detail/index.html?id=${news.slugId}" class="plain">
          <div class="box box-vertical box-text-bottom box-blog-post has-hover">
            <div class="box-image" style="width:40%;">
              <div class="image-cover" style="padding-top:56%;">
                <img 
                  src="${news.thumbnail}" 
                  alt="${news.title}" 
                  class="lazy-load attachment-medium size-medium wp-post-image"
                  loading="lazy"
                />
              </div>
            </div>
            <div class="box-text text-left">
              <div class="box-text-inner blog-post-inner">
                <h5 class="post-title is-large">${news.title}</h5>
                <div class="is-divider"></div>
                <p class="from_the_blog_excerpt">${
                  news.description || "Đọc thêm..."
                }</p>
              </div>
            </div>
            <div class="badge absolute top post-date badge-square">
              <div class="badge-inner">
                <span class="post-date-day">${day}</span><br>
                <span class="post-date-month is-xsmall">${month}</span>
              </div>
            </div>
          </div>
        </a>
      </div>
    `;
    rowDiv.appendChild(postDiv);
  });

  // Sử dụng renderPagination từ module
  renderPagination({
    containerSelector: "#pagination",
    totalPages: pagination.totalPages,
    currentPage: pagination.currentPage,
    onPageChange: async (newPage) => {
      const newUrl = `${window.location.pathname}?page=${newPage}`;
      window.history.pushState({ page: newPage }, "", newUrl);
      await renderNews(containerId, newPage);
    },
  });
}

// Khi DOM load xong thì tự render trang đầu tiên
document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const page = parseInt(params.get("page")) || 1; // nếu không có thì mặc định 1

  renderNews("news-list", page);
});
