import { getNewsDetail } from "https://automationland.vn/shared/api.js?v=2";
import { renderRichText } from "https://automationland.vn/shared/render.js?v=2";
import { updateMetaTags } from "https://automationland.vn/shared/metaSeo.js";


// Biến đếm số thứ tự heading
let headingCounter = 0;

function renderContentBlock(block) {
  let element;
  switch (block.type) {
    case "paragraph":
      element = document.createElement("p");
      if (block.richText && Array.isArray(block.richText)) {
        element.innerHTML = renderRichText(block.richText);
      } else {
        element.innerHTML = block.text || "";
      }
      break;

    case "heading":
      headingCounter++;
      element = document.createElement("h2");
      element.innerHTML = `${headingCounter}. ${block.text || ""}`;
      break;

    case "image":
      element = document.createElement("div");
      element.className = "news-image-panel";

      let imageHTML = `
    <img src="${block.url}" alt="${block.alt || ""}"/>`;
      if (block.caption) {
        imageHTML += `
      <figcaption>
        ${block.caption}
      </figcaption>
    `;
      }

      element.innerHTML = imageHTML;
      break;

    case "list":
      element = document.createElement("ul");
      (block.items || []).forEach((item) => {
        const li = document.createElement("li");
        if (Array.isArray(item)) {
          li.innerHTML = renderRichText(item);
        } else if (typeof item === "string") {
          li.innerHTML = item;
        }
        element.appendChild(li);
      });
      break;

    default:
      console.warn(`⚠️ Không thể render block content`);
      return null;
  }

  return element;
}

function renderNewsDetail(news) {
  const container = document.querySelector(".news-content");
  if (!container) {
    console.error("❌ Không tìm thấy .news-content");
    return;
  }

  // clear content cũ
  container.innerHTML = "";

  // Reset heading counter
  headingCounter = 0;

  const inner = document.createElement("div");
  container.appendChild(inner);

  // render description
  if (news.description) {
    const h4 = document.createElement("h4");
    h4.innerHTML = news.description;
    inner.appendChild(h4);
  }

  // render các block
  if (Array.isArray(news.content)) {
    news.content.forEach((block) => {
      const element = renderContentBlock(block);
      if (element) {
        inner.appendChild(element);
      }
    });
  }
    updateMetaTags({
    title: news.title,
    description: news.description || news.title,
    image: news.thumbnail,
    url: window.location.href,
    type: "article",
    publishedAt: news.createdAt,
  });
}

// render banner
function renderBanner(news) {
  const banner = document.querySelector(".entry-banner");
  if (!banner) {
    console.error("❌ Không tìm thấy .entry-banner");
    return;
  }

  // Cập nhật background đầy đủ
  if (news.thumbnail) {
    banner.style.background = `url(${news.thumbnail}) no-repeat scroll center  / cover`;
  }

  // Cập nhật tiêu đề
  const titleEl = banner.querySelector(".entry-title");
  if (titleEl) {
    titleEl.textContent = news.title || "Không có tiêu đề";
  }

  // Cập nhật ngày đăng
  const dateEl = banner.querySelector(".entry-banner-content div[style]");
  if (dateEl) {
    dateEl.textContent =
      "Ngày đăng: " +
      (news.publishedDate ||
        new Date(news.createdAt).toLocaleDateString("vi-VN"));
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (id) {
    const result = await getNewsDetail(id);
    console.log("✅ Detail news:", result);
    renderBanner(result.data);
    renderNewsDetail(result.data);
  }
});
