import { getNews } from "https://automationland.vn/shared/api.js?v=2";
import { renderPagination } from "https://automationland.vn/shared/render.js?v=2";

// Hàm render skeleton loading
function renderSkeleton(count = 12) {
  const section = document.querySelector(".elementor-section");
  if (!section) return;

  section.innerHTML = ""; // clear cũ

  for (let i = 0; i < count; i++) {
    const wrapper = document.createElement("div");
    wrapper.className = "elementor-container elementor-column-gap-default";

    const skeletonItem = document.createElement("div");
    skeletonItem.className = "row news-container skeleton-loading";
    skeletonItem.innerHTML = `
      <div class="col-12 col-md-3" style="max-height:180px;">
        <div class="skeleton-image" style="
          height: 180px;
          width: 100%;
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 200% 100%;
          animation: skeleton-loading 1.5s infinite;
          border-radius: 4px;
        "></div>
      </div>
      <div class="col-12 col-md-9">
        <div class="skeleton-title" style="
          height: 24px;
          width: 80%;
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 200% 100%;
          animation: skeleton-loading 1.5s infinite;
          border-radius: 4px;
          margin-bottom: 15px;
        "></div>
        <div class="skeleton-line" style="
          height: 16px;
          width: 100%;
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 200% 100%;
          animation: skeleton-loading 1.5s infinite;
          border-radius: 4px;
          margin-bottom: 8px;
        "></div>
        <div class="skeleton-line" style="
          height: 16px;
          width: 95%;
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 200% 100%;
          animation: skeleton-loading 1.5s infinite;
          border-radius: 4px;
          margin-bottom: 8px;
        "></div>
        <div class="skeleton-line" style="
          height: 16px;
          width: 60%;
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 200% 100%;
          animation: skeleton-loading 1.5s infinite;
          border-radius: 4px;
          margin-bottom: 15px;
        "></div>
        <div class="skeleton-date" style="
          height: 14px;
          width: 150px;
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 200% 100%;
          animation: skeleton-loading 1.5s infinite;
          border-radius: 4px;
        "></div>
      </div>
    `;

    wrapper.appendChild(skeletonItem);
    section.appendChild(wrapper);
  }

  // Thêm CSS animation nếu chưa có
  if (!document.getElementById("skeleton-animation-style")) {
    const style = document.createElement("style");
    style.id = "skeleton-animation-style";
    style.textContent = `
      @keyframes skeleton-loading {
        0% {
          background-position: 200% 0;
        }
        100% {
          background-position: -200% 0;
        }
      }
    `;
    document.head.appendChild(style);
  }
}

// Hàm render news
function renderNews(newsList) {
  const section = document.querySelector(".elementor-section");
  if (!section) {
    console.error("❌ Không tìm thấy .elementor-section");
    return;
  }

  section.innerHTML = ""; // clear cũ

  newsList.forEach((item) => {
    // Tạo div.elementor-container
    const wrapper = document.createElement("div");
    wrapper.className = "elementor-container elementor-column-gap-default";

    // Tạo div.row.news-container
    const newsItem = document.createElement("div");
    newsItem.className = "row news-container";

    newsItem.innerHTML = `
      <div class="col-12 col-md-3" style="max-height:180px;">
        <img
          src="${item.thumbnail}"
          alt="${item.title}"
          class="news-main-image"
          style="height:100%; width:100%; min-height:180px; object-fit:cover;"
        />
      </div>
      <div class="col-12 col-md-9">
        <h3>
          <a href="./detail/index.html?id=${item.slugId}">
            ${item.title}
          </a>
        </h3>
        <div class="limit-3-lines">
          ${item.description || "Đọc thêm "}
        </div>
        <div>
          Ngày đăng <i class="fa-solid fa-calendar-days"></i>:
          ${
            item.publishedDate ||
            new Date(item.createdAt).toLocaleDateString("vi-VN")
          }
        </div>
      </div>
    `;

    // Lồng newsItem vào wrapper
    wrapper.appendChild(newsItem);

    // Append vào section
    section.appendChild(wrapper);
  });

  // Thêm pagination container sau danh sách news
  const paginationContainer = document.createElement("div");
  paginationContainer.className = "pagination-container";
  section.appendChild(paginationContainer);
}

// Hàm load trang mới
async function loadPage(page) {
  // Hiển thị skeleton loading
  renderSkeleton(5);

  const result = await getNews({ page });

  if (result) {
    renderNews(result.data);

    // Render pagination với hàm import
    renderPagination({
      containerSelector: ".pagination-container",
      totalPages: result.pagination.totalPages,
      currentPage: result.pagination.currentPage,
      onPageChange: async (newPage) => {
        await loadPage(newPage);
      },
      prevLabel: '<i class="fa-solid fa-angles-left"></i> Prev',
      nextLabel: 'Nex <i class="fa-solid fa-angles-right"></i>',
    });

    // Scroll lên đầu danh sách tin tức
    document.querySelector(".elementor-section")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

// Khi DOM load xong thì tự render trang đầu tiên
document.addEventListener("DOMContentLoaded", async () => {
  // Hiển thị skeleton loading ban đầu
  renderSkeleton(5);

  // Gọi trang 1 với limit = 1
  const result = await getNews({ page: 1 });
  if (result) {
    console.log("✅ News data:", result);
    renderNews(result.data);

    // Render pagination với hàm import
    renderPagination({
      containerSelector: ".pagination-container",
      totalPages: result.pagination.totalPages,
      currentPage: result.pagination.currentPage,
      onPageChange: async (newPage) => {
        await loadPage(newPage);
      },
      maxVisible: 5,
      prevLabel: '<i class="fa-solid fa-angles-left"></i> Prev',
      nextLabel: 'Next <i class="fa-solid fa-angles-right"></i>',
    });
  }
});
