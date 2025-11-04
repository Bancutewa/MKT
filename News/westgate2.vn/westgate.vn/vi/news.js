import { renderPagination } from "https://automationland.vn/shared/render.js?v=2";
import { updateMetaTags } from "https://automationland.vn/shared/metaSeo.js?v=2";
import {
  getNews,
  getNewsDetail,
} from "https://automationland.vn/shared/api.js?v=2";

let currentPage = 1;
let totalPages = 1;
let isLoading = false;

// --- create item ---
function createNewsItem(news) {
  const date = new Date(news.createdAt);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();

  const paragraph = (news.blocks || []).find((b) => b.type === "paragraph");
  const excerpt = paragraph ? paragraph.content : "";

  // Lấy path hiện tại (không có query string)
  const div = document.createElement("div");
  div.className = "link-page show";
  div.innerHTML = `
    <div class="date-thumb">${day}<span>${month} - ${year}</span></div> 
    <div class="box-news">
      <div class="pic-thumb">
        <div class="new-icon"></div>
        <div class="pic-img" style="background-image: url('${news.thumbnail}')">
          <img src="${news.thumbnail}" alt="${news.title}" loading="lazy" style="opacity:1"/>
        </div>
      </div>
      <div class="head-text">
        <h3>${news.title}</h3>
        <a class="go-news"
           href="tin-tuc.html?id=${news.slugId}"
           data-slug="${news.slugId}"
           data-title="${news.title}"
           data-description="${excerpt}">
          chi tiết <span>›</span>
        </a>
      </div>
    </div>`;
  return div;
}

// Helper: handle mobile first item
function handleMobileFirstItem(grid) {
  if (!isMobile()) return;

  const firstLinkPage = grid.querySelector(".link-page");
  if (!firstLinkPage || firstLinkPage.classList.contains("current")) return;

  firstLinkPage.classList.add("current");

  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get("id")) return;

  const slugId = firstLinkPage.querySelector(".go-news")?.dataset.slug;
  if (slugId) {
    window.history.pushState(
      {},
      "",
      `${window.location.pathname}?id=${slugId}`
    );
  }
}

// render toàn bộ tin tức
export async function renderNews() {
  const grid = document.querySelector(".news-list .scrollB .grid");
  if (!grid) return;

  currentPage = 1;
  totalPages = 1;
  isLoading = false;
  grid.innerHTML = "<p>Đang tải...</p>";

  try {
    const res = await getNews({ page: 1 });

    if (!res?.success) {
      grid.innerHTML = "<p>Không thể tải tin tức</p>";
      return;
    }

    renderNewsItems(res.data, grid);
    currentPage = res.pagination.currentPage || 1;
    totalPages = res.pagination.totalPages || 1;

    if (totalPages > 1)
      renderPagination({
        containerSelector: ".pagination-container",
        totalPages,
        currentPage,
        onPageChange: goToPage,
        prevLabel: "▲",
        nextLabel: "▼",
      });
    handleMobileFirstItem(grid);
  } catch (err) {
    console.error("Error renderNews:", err);
    grid.innerHTML = "<p>Không thể tải tin tức</p>";
  }
}

// --- render news items ---
function renderNewsItems(newsList, grid) {
  grid.innerHTML = "";

  for (let i = 0; i < newsList.length; i += 4) {
    const group = document.createElement("div");
    group.className = "group current-group after-group";

    newsList.slice(i, i + 4).forEach((n) => {
      const item = createNewsItem(n);
      if (item instanceof HTMLElement) {
        group.appendChild(item);
      } else if (typeof item === "string") {
        const wrapper = document.createElement("div");
        wrapper.innerHTML = item;
        group.appendChild(wrapper.firstElementChild);
      }
    });

    grid.appendChild(group);

    // Thêm animation cho các item mới
    setTimeout(() => {
      const linkPages = group.querySelectorAll(".link-page");
      linkPages.forEach((linkPage, index) => {
        setTimeout(() => {
          linkPage.classList.add("show");
        }, index * 100);
      });
    }, 50);
  }
}

// --- render news detail ---
function renderNewsDetailContent(detail) {
  const box = document.querySelector(".colum-box-news");
  const container = document.querySelector(".colum-box-news .news-content");
  const clickHover = document.querySelector(".colum-box-news .click-hover");
  if (!box || !container) return;

  container.style.opacity = "1";

  if (!detail) {
    container.innerHTML = "<p>Không tìm thấy tin tức</p>";
  } else {
    updateMetaTags({
      title: detail.title,
      description: detail.description || detail.title,
      image: detail.thumbnail,
      url: window.location.href,
      type: "article",
      publishedAt: detail.createdAt,
    });
    const date = new Date(detail.createdAt);
    const dateHtml = `${date.getDate().toString().padStart(2, "0")} <span>${(
      date.getMonth() + 1
    )
      .toString()
      .padStart(2, "0")}-${date.getFullYear()}</span>`;

    container.innerHTML = `
    <div class="news-text">
      <div class="title-news"> 
        <div class="date-thumb">${dateHtml}</div>
        <h3>${detail.title}</h3>
      </div>
      ${renderNewsBlocks(detail.content || [])}
    </div>`;
  }

  [box, container, clickHover].forEach((el) => el?.classList.add("show"));
  document.querySelector(".news-list")?.classList.add("hide");

  setTimeout(() => typeof ScrollNiceC === "function" && ScrollNiceC(), 300);
}

// --- Helper: check if mobile ---
function isMobile() {
  return window.matchMedia && window.matchMedia("(max-width: 1100px)").matches;
}

// --- Render news blocks ---
function renderNewsBlocks(blocks) {
  return blocks
    .map((block) => {
      switch (block.type) {
        case "paragraph": {
          const text = Array.isArray(block.content)
            ? block.content.map((i) => i.text || i).join(" ")
            : block.text || block.content || "";
          return `<p>${text}</p>`;
        }

        case "heading": {
          const headingText =
            (block.content && block.content.text) ||
            block.text ||
            block.content ||
            "";
          return `<p><strong>${headingText}</strong></p>`;
        }

        case "image": {
          if (typeof block.content === "string") {
            return `<img src="${block.content}" alt="" style="max-width:100%;height:auto" />`;
          }
          if (block.url) {
            return `
              <figure>
                <img src="${block.url}" alt="${
              block.alt || ""
            }" style="max-width:100%;height:auto" />
                ${
                  block.caption
                    ? `<p style="text-align:center">${block.caption}</p>`
                    : ""
                }
              </figure>
            `;
          }
          return "";
        }

        case "list": {
          const listItems = (block.items || [])
            .map((itemArray) => {
              const itemText = Array.isArray(itemArray)
                ? itemArray.map((obj) => obj.text || "").join(" ")
                : itemArray.text || itemArray;
              return `<li style="text-align:left;margin-bottom:10px">${itemText}</li>`;
            })
            .join("");
          return `<ul style="list-style:disc;padding-left:20px">${listItems}</ul>`;
        }

        default: {
          let defaultContent = "";
          if (Array.isArray(block.content)) {
            defaultContent = block.content
              .map((item) => (typeof item === "object" ? item.text : item))
              .join(" ");
          } else if (typeof block.content === "object" && block.content?.text) {
            defaultContent = block.content.text;
          } else {
            defaultContent = block.content || block.text || "";
          }
          return `<div>${defaultContent}</div>`;
        }
      }
    })
    .join("");
}

// Helper: handle mobile page change
async function handleMobilePageChange(grid) {
  if (!isMobile()) return;

  document
    .querySelectorAll(".news-list .link-page.current")
    .forEach((el) => el.classList.remove("current"));

  const firstLinkPage = grid.querySelector(".link-page");
  if (!firstLinkPage) return;

  firstLinkPage.classList.add("current");

  const slugId = firstLinkPage.querySelector(".go-news")?.dataset.slug;
  if (slugId) {
    window.history.pushState(
      {},
      "",
      `${window.location.pathname}?id=${slugId}`
    );
    try {
      const detail = await getNewsDetail(slugId);
      renderNewsDetailContent(detail?.data);
    } catch (err) {
      console.error("Lỗi khi load news detail:", err);
    }
  }

  setTimeout(() => typeof detectBut2 === "function" && detectBut2(), 100);
}

// --- go to specific page ---
async function goToPage(page) {
  if (isLoading || page < 1 || page > totalPages || page === currentPage)
    return;

  isLoading = true;
  showLoading();

  try {
    const res = await getNews({ page });

    if (res?.success && res.data?.length > 0) {
      const grid = document.querySelector(".news-list .scrollB .grid");

      currentPage = res.pagination.currentPage || page;
      totalPages = res.pagination.totalPages || totalPages;

      renderNewsItems(res.data, grid);
      renderPagination({
        containerSelector: ".pagination-container",
        totalPages,
        currentPage,
        onPageChange: goToPage,
        prevLabel: "▲",
        nextLabel: "▼",
      });

      document.querySelector(".news-list .scrollB")?.scrollTo(0, 0);
      await handleMobilePageChange(grid);
    }
  } catch (err) {
    console.error("Error goToPage:", err);
  } finally {
    hideLoading();
    isLoading = false;
  }
}

// --- Setup close news detail ---
export function closeNews() {
  const closeBtn = document.querySelector(".colum-box-news .close-news");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      // Ẩn detail
      const box = document.querySelector(".colum-box-news");
      const container = document.querySelector(".colum-box-news .news-content");
      const clickHover = document.querySelector(".colum-box-news .click-hover");
      const newsList = document.querySelector(".news-list");

      if (box) box.classList.remove("show");
      if (container) {
        container.classList.remove("show");
        container.style.opacity = "0";
      }
      if (clickHover) clickHover.classList.remove("show");
      if (newsList) newsList.classList.remove("hide");

      // Remove niceScroll khỏi .scrollC
      if ($(".scrollC").getNiceScroll) {
        $(".scrollC").getNiceScroll().remove();
        $(".scrollC").css({ "overflow-x": "visible", "overflow-y": "visible" });
      }

      // Reset URL về trang danh sách
      const currentPath = window.location.pathname;
      window.history.pushState({}, "", currentPath);
    });
  }
}

export async function initRender() {
  // Luôn render danh sách trước
  await renderNews();

  // Lấy id từ URL
  const urlParams = new URLSearchParams(window.location.search);
  const slugId = urlParams.get("id");

  if (slugId) {
    showLoading();
    try {
      const detail = await getNewsDetail(slugId);
      renderNewsDetailContent(detail?.data);
      // Ẩn danh sách khi hiển thị detail
      const newsList = document.querySelector(".news-list");
      if (newsList) newsList.classList.add("hide");
    } catch (error) {
      renderNewsDetailContent(null);
    } finally {
      hideLoading();
    }
  }
}

// --- setup click handler cho toàn bộ link-page ---
export function setupNewsClickHandler() {
  const grid = document.querySelector(".news-list .scrollB .grid");
  if (!grid) return;

  grid.addEventListener("click", async (e) => {
    const linkPage = e.target.closest(".link-page");
    const link = linkPage?.querySelector(".go-news");
    if (!link) return;

    e.preventDefault();

    // Mobile: mark current clicked item
    if (isMobile() && linkPage.classList.contains("show")) {
      document
        .querySelectorAll(".news-list .link-page.current")
        .forEach((el) => el.classList.remove("current"));
      linkPage.classList.add("current");
      typeof detectBut2 === "function" && detectBut2();
    }

    const slugId = link.dataset.slug;
    if (!slugId) return;

    window.history.pushState(
      {},
      "",
      `${window.location.pathname}?id=${slugId}`
    );
    showLoading();

    try {
      const detail = await getNewsDetail(slugId);
      renderNewsDetailContent(detail?.data);
    } catch (err) {
      console.error("Lỗi khi load news detail:", err);
      renderNewsDetailContent(null);
    } finally {
      hideLoading();
    }
  });
}

export async function renderHomeNews() {
  const container = document.querySelector(".home-news .slider-news");
  if (!container) return;

  try {
    const res = await getNews({ page: 1, limit: 4 });

    if (!res || !res.success || !res.data || res.data.length === 0) {
      container.innerHTML = "<p>Không có tin tức</p>";
      return;
    }

    container.innerHTML = "";

    const latestFour = res.data.slice(0, 4);

    latestFour.forEach((news, index) => {
      const date = new Date(news.createdAt);
      const day = String(date.getDate()).padStart(2, "0");
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const year = date.getFullYear();

      let itemDiv;

      if (index === latestFour.length - 1) {
        // --- Tin cuối cùng: render dạng album ---
        itemDiv = document.createElement("div");
        itemDiv.className = "item-album-home";
        itemDiv.innerHTML = `
          <div class="pic-news-home">
            <div class="pic-img">
              <img src="${news.thumbnail}" alt="${news.title}" loading="lazy"/>
            </div>
          </div>
          <div class="title-pic"><h3>${news.title}</h3></div>
          <button class="view-album"
                  data-href="vi/tin-tuc.html?id=${news.slugId}"
                  aria-label="view"></button>
        `;
      } else {
        // --- Các tin khác: render dạng bình thường ---
        itemDiv = document.createElement("div");
        itemDiv.className = "item-news-home";
        itemDiv.innerHTML = `
          <div class="box-news">
            <div class="pic-news-home">
              <div class="date-thumb">${day}<span>${month} - ${year}</span></div>
              <div class="pic-img">
                <img src="${news.thumbnail}" alt="${news.title}" loading="lazy"/>
              </div>
            </div>
            <div class="txt-news-home">
              <h3>${news.title}</h3>
              <a href="vi/tin-tuc.html?id=${news.slugId}" class="view-more" aria-label="view">
                chi tiết
                <span>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 135 40">
                    <path fill="currentColor" opacity="0.85" d="M45,40 90,40 67.5,0.1z"></path>
                    <path fill="currentColor" opacity="0.85" d="M90,39.9 135,39.9 112.5,0z"></path>
                    <path fill="currentColor" d="M22.5,0.1 0,40 45,40z"></path>
                    <path fill="currentColor" opacity="0.7" d="M67.5,0.1 22.5,0.1 45,40z"></path>
                    <path fill="currentColor" opacity="0.7" d="M90,40 112.5,0.1 67.5,0.1z"></path>
                  </svg>
                </span>
              </a>
            </div>
          </div>
        `;
      }

      container.appendChild(itemDiv);
    });
  } catch (err) {
    console.error("Error renderHomeNews:", err);
    container.innerHTML = "<p>Không thể tải tin tức</p>";
  }
}

// hide and show loading
function showLoading() {
  let loadx = document.querySelector(".loadx");
  if (!loadx) {
    loadx = document.createElement("div");
    loadx.className = "loadx";
    document.body.appendChild(loadx);
  }
  loadx.style.display = "block";
}

function hideLoading() {
  document.querySelector(".loadx")?.remove();
}

// Auto init when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  initRender();
  setupNewsClickHandler();
  closeNews();
});
