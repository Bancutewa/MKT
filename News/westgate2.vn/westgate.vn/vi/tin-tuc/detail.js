const API_BASE_URL = "http://localhost:5000/api/v1";

function getSlugIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get("id"); // trả về slugId
}

export async function getNewsDetailById() {
  const slugId = getSlugIdFromUrl();
  if (!slugId) {
    console.error("❌ Không tìm thấy id trong URL");
    return null;
  }

  try {
    const res = await fetch(`${API_BASE_URL}/news/${slugId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

    const result = await res.json();

    return result;
  } catch (err) {
    console.error("❌ Error fetching news detail:", err.message);
    return null;
  }
}

function renderNewsDetailContent(detail) {
  const box = document.querySelector(".colum-box-news");
  const container = document.querySelector(".colum-box-news .news-content");
  const clickHover = document.querySelector(".colum-box-news .click-hover ");
  if (!box || !container) return;

  if (!detail) {
    container.innerHTML = "<p>Không tìm thấy tin tức</p>";
    box.classList.add("show");
    container.classList.add("show");
    clickHover.classList.add("show");
    return;
  }

  const date = new Date(detail.createdAt);
  const formattedDate = `${date.getDate().toString().padStart(2, "0")}/${(
    date.getMonth() + 1
  )
    .toString()
    .padStart(2, "0")}/${date.getFullYear()}`;

  const newsContent = renderNewsBlocks(detail.blocks || []);

  // Render nội dung vào news-content
  container.innerHTML = `
    <div class="news-text">
      <div class="title-news"> 
        <div class="date-thumb">${formattedDate}</div>
        <h3>${detail.title}</h3>
      </div>
        ${newsContent}
    </div>
  `;

  // Thêm class show để hiển thị
  box.classList.add("show");
  container.classList.add("show");
  clickHover.classList.add("show");
}

// --- Render news blocks ---
function renderNewsBlocks(blocks) {
  return blocks
    .map((block) => {
      switch (block.type) {
        case "paragraph":
          return `<p>${block.content}</p>`;
        case "heading":
          return `<p><strong>${
            block.content.text
          }</strong></p>`;
        case "image":
          return `<img src="${block.content}" alt="" />`;
        case "list":
          const listItems = block.content
            .map((item) => `<li style="text-align:left;margin-bottom:10px">${item}</li>`)
            .join("");
          return `<ul style="list-style:disc">${listItems}</ul>`;
        default:
          return `<div>${block.content || ""}</div>`;
      }
    })
    .join("");
}

// --- Auto init khi trang load ---
export async function initDetailPage() {
  const detail = await getNewsDetailById();
  console.log(detail.data);

  renderNewsDetailContent(detail?.data);
}

// Auto run khi DOM ready
document.addEventListener("DOMContentLoaded", initDetailPage);
