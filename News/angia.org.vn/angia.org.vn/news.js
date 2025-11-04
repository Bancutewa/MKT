import {
  getNews,
  getNewsDetail,
} from "https://automationland.vn/shared/api.js?v=2";
import {
  renderPagination,
  renderRichText,
} from "https://automationland.vn/shared/render.js?v=2";
import { updateMetaTags } from "https://automationland.vn/shared/metaSeo.js?v=2";

let currentPage = 1;
let totalPages = 1;
let clickHandlerAttached = false;

// --- Render danh sách tin ---
async function renderNews(page = 1) {
  const loadx = document.querySelector(".loadx");
  const container = document.querySelector(".news-list .grid .outer");
  if (!container) return;

  if (loadx) loadx.style.display = "block";

  // Lưu lại slugId hiện tại nếu đang xem detail
  const currentSlugId = new URLSearchParams(window.location.search).get("id");

  // Xóa nội dung cũ trong container
  container.innerHTML = "";

  try {
    const result = await getNews({ page });

    if (!result?.success) {
      container.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;color:#fff">
          Không thể tải tin tức...
        </div>
      `;
      return;
    }

    result.data.forEach((news) => {
      const date = new Date(news.createdAt);
      const formattedDate = `${String(date.getDate()).padStart(
        2,
        "0"
      )}-${String(date.getMonth() + 1).padStart(2, "0")}-${date.getFullYear()}`;

      const div = document.createElement("div");
      div.className = "link-page ani-item";

      // Nếu đang xem detail, thêm class tương ứng
      if (currentSlugId) {
        if (news.slugId === currentSlugId) {
          div.classList.add("current");
        } else {
          div.classList.add("isview", "on-show", "on-view");
        }
      }

      div.innerHTML = `
        <div class="box-news">
          <div class="pic-thumb">
            <div class="new-icon"></div>
            <div class="pic-img">
              <img class="lazy" src="${news.thumbnail}" alt="${news.title}" />
            </div>
          </div>
          <div class="head-text">
            <div class="date-thumb">${formattedDate}</div>
            <h3>${news.title}</h3>
            <a class="view-news" href="?id=${news.slugId}"></a>
          </div>
        </div>
      `;
      container.appendChild(div);
    });

    currentPage = result.pagination?.currentPage;
    totalPages = result.pagination?.totalPages;

    // Render pagination với hàm import
    renderPagination({
      containerSelector: ".pagination-container",
      totalPages: totalPages,
      currentPage: currentPage,
      onPageChange: async (page) => {
        await renderNews(page);
      },
    });
  } finally {
    if (loadx) loadx.style.display = "none";
  }
}

// --- Render chi tiết tin ---
async function loadNewsDetail(slugId) {
  const box = document.querySelector(".colum-box-news");
  const content = document.querySelector(".colum-box-news .news-content");
  const loadx = document.querySelector(".loadx"); // div hiệu ứng loading

  if (!box || !content) return;

  if (loadx) loadx.style.display = "block";

  // click vào button news list và back về trang news.html
  document.querySelector(".more-news")?.addEventListener("click", () => {
    window.location.href = "news.html";
  });

  try {
    // Xử lý class cho tất cả link-page dựa trên slugId
    document.querySelectorAll(".link-page").forEach((el) => {
      const link = el.querySelector(".view-news");
      const linkHref = link?.getAttribute("href");

      if (linkHref?.includes(slugId)) {
        el.classList.add("current");
        el.classList.remove("isview", "on-show", "on-view");
      } else {
        el.classList.remove("isview", "on-show", "on-view", "current");
        void el.offsetWidth; // reset animation
        el.classList.add("isview", "on-show", "on-view");
      }
    });

    const detail = await getNewsDetail(slugId);

    if (!detail?.success || !detail.data) {
      content.innerHTML = `<p style="color:#fff;text-align:center;padding:2rem">Không tìm thấy tin tức</p>`;
      box.classList.add("show");
      content.classList.add("show");
      return;
    }

    const news = detail.data;

    // Update SEO meta tags
    updateMetaTags({
      title: news.title,
      description: news.description || news.title,
      image: news.thumbnail,
      url: window.location.href,
      type: "article",
      publishedAt: news.createdAt,
    });

    const date = new Date(news.createdAt);
    const formattedDate = `${String(date.getDate()).padStart(2, "0")}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}-${date.getFullYear()}`;

    const newsContent = renderNewsBlocks(news.content || []);

    document.querySelector(".news-list")?.classList.add("hide");

    content.innerHTML = `
      <div class="scrollC">
        <div class="news-text white-text">
          <div class="date-thumb">${formattedDate}</div>
          <div class="title-news">
            <h2 style="text-transform:uppercase">${news.title}</h2>
            <div class="share" data-id="filter-text">
              <span>Share</span>
              <a class="share-facebook" href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                location.href
              )}" target="_blank" rel="nofollow noopener" style="filter:none;"></a>
            </div>
          </div>
          ${newsContent}
        </div>
      </div>
    `;
    box.classList.add("show");

    // Responsive styles
    if (window.innerWidth >= 1920) {
      box.style.left = "484px";
      box.style.width = "1336px";
    } else if (window.innerWidth >= 1100) {
      box.style.left = "323px";
      box.style.width = "857px";
    } else {
      box.style.left = "";
      box.style.width = "";
    }

    content.classList.add("show");
    content.style.opacity = "1";

    // Style cho các thẻ <a> trong content
    content.querySelectorAll(".news-text a").forEach((link) => {
      if (!link.classList.contains("share-facebook")) {
        link.style.color = "#d6b194";
        link.style.fontWeight = "600";
      }
    });
  } finally {
    if (loadx) loadx.style.display = "none";
  }
}

// --- Render nội dung ---
function renderNewsBlocks(blocks) {
  return blocks
    .map((block) => {
      switch (block.type) {
        case "paragraph":
          if (Array.isArray(block.richText)) {
            return `<p>${renderRichText(block.richText)}</p>`;
          }
          return `<p>${block.text || ""}</p>`;

        case "heading":
          const level = block.level || "h2";
          const headingContent = Array.isArray(block.richText)
            ? renderRichText(block.richText)
            : block.text || "";
          return `<${level.toLowerCase()}>${headingContent}</${level.toLowerCase()}>`;

        case "image":
          return `
            <figure class="figure-img">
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

        case "list":
          const items = (block.items || [])
            .map((item) => {
              if (Array.isArray(item)) {
                return renderRichText(item);
              }
              return item.text || item;
            })
            .map((text) => `<li style="margin-bottom:10px">${text}</li>`)
            .join("");
          return `<ul style="list-style:disc;padding-left:20px">${items}</ul>`;

        default:
          return "";
      }
    })
    .join("");
}

// --- Event handler ---
function setupNewsClickHandler() {
  if (clickHandlerAttached) return;
  clickHandlerAttached = true;

  document.addEventListener(
    "click",
    (e) => {
      const linkPage = e.target.closest(".link-page");
      if (!linkPage) return;

      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();

      const viewNewsLink = linkPage.querySelector(".view-news");
      const href = viewNewsLink?.getAttribute("href");
      if (!href) return;

      const slugId = href.split("=")[1];

      // Xử lý class cho tất cả link-page
      document.querySelectorAll(".link-page").forEach((el) => {
        if (el === linkPage) {
          // Item được click: thêm class current
          el.classList.add("current");
          el.classList.remove("isview", "on-show", "on-view");
        } else {
          // Xóa class trước để reset animation
          el.classList.remove("isview", "on-show", "on-view", "current");

          // Trigger reflow để reset animation
          void el.offsetWidth;

          // Thêm class lại để trigger animation
          el.classList.add("isview", "on-show", "on-view");
        }
      });

      // Cập nhật URL + load detail
      history.pushState({}, "", `?id=${slugId}`);
      loadNewsDetail(slugId);
    },
    { capture: true }
  );
}

// Hàm load theo URL hiện tại
async function loadFromUrl() {
  const slugId = new URLSearchParams(window.location.search).get("id");

  if (slugId) {
    await renderNews(1);
    await loadNewsDetail(slugId);
  } else {
    await renderNews(1);
  }
}

// Tự động chạy khi DOM ready
document.addEventListener("DOMContentLoaded", async () => {
  setupNewsClickHandler();

  // Gọi lần đầu
  await loadFromUrl();

  window.addEventListener("popstate", loadFromUrl);
});
