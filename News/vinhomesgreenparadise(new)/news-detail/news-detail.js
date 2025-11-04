import { getNewsDetail } from "https://automationland.vn/shared/api.js?v=2";
import { updateMetaTags } from "https://automationland.vn/shared/metaSeo.js?v=2";
import { renderRichText } from "https://automationland.vn/shared/render.js?v=2";

//  Hàm render nội dung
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
      element.style.textAlign = "justify";
      break;

    case "heading":
      const level = block.level?.replace("H", "") || "2";
      element = document.createElement(`h${level}`);
      element.innerHTML = block.text || "";
      element.style.textAlign = "justify";
      break;

    case "image":
      element = document.createElement("figure");
      element.className = "wp-block-image";
      element.style.textAlign = "center";
      element.style.margin = "20px 0";

      let imageHTML = `<img src="${block.url}" alt="${
        block.alt || ""
      }" style="max-width:100%;height:auto;width:100%;border-radius:8px;">`;
      if (block.caption) {
        imageHTML += `<figcaption style="margin-top:10px;font-size:0.9em;color:#666;font-style:italic;">${block.caption}</figcaption>`;
      }
      element.innerHTML = imageHTML;
      break;

    case "list":
      element = document.createElement("ul");
      element.style.marginLeft = "20px";
      element.style.marginBottom = "20px";

      (block.items || []).forEach((item) => {
        const li = document.createElement("li");
        li.style.marginBottom = "8px";

        // Mỗi item là một mảng richText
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

async function renderNewsDetail(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  // Show loading inside proper structure
  container.innerHTML = `
    <div id="content" class="blog-wrapper blog-single page-wrapper">
      <div class="row align-center">
        <div class="large-10 col">
          <p>Đang tải...</p>
        </div>
      </div>
    </div>
  `;

  const params = new URLSearchParams(window.location.search);
  const slugId = params.get("id");
  if (!slugId) {
    container.innerHTML = `
      <div id="content" class="blog-wrapper blog-single page-wrapper">
        <div class="row align-center">
          <div class="large-10 col">
            <p>❌ Không tìm thấy bài viết</p>
          </div>
        </div>
      </div>
    `;
    return;
  }

  const result = await getNewsDetail(slugId);
  if (!result.success) {
    container.innerHTML = `
      <div id="content" class="blog-wrapper blog-single page-wrapper">
        <div class="row align-center">
          <div class="large-10 col">
            <p>❌ Không thể tải chi tiết bài viết</p>
          </div>
        </div>
      </div>
    `;
    return;
  }

  const news = result.data;
  const date = new Date(news.createdAt);
  const formattedDate = `${date.getDate().toString().padStart(2, "0")}/${
    date.getMonth() + 1
  }/${date.getFullYear()}`;

  updateMetaTags({
    title: news.title,
    description: news.description || news.title,
    image: news.thumbnail,
    url: window.location.href,
    type: "article",
    publishedAt: news.createdAt,
  });

  // Header
  container.innerHTML = `
    <div class="page-title blog-featured-title featured-title no-overflow">
      <div class="page-title-bg fill">
        <div class="title-bg fill bg-fill bg-top lazyloaded parallax-active"
             style="background-image: url('${
               news.thumbnail
             }');height: 323.44px;transform: translate3d(0px, -8px, 0px);backface-visibility: hidden;"
             data-parallax-fade="true" data-parallax="-2" data-parallax-background=""
             data-parallax-container=".page-title"
             data-bg-image="url('${news.thumbnail}')"></div>
        <div class="title-overlay fill" style="background-color: rgba(0,0,0,.5)"></div>
      </div>
      <div class="page-title-inner container flex-row dark is-large" style="min-height: 300px">
        <div class="flex-col flex-center text-center">
          <h6 class="entry-category is-xsmall">
            <a href="../tin-tuc/index.html" rel="category tag">tin tức</a>
          </h6>
          <h1 class="entry-title">${news.title}</h1>
          <div class="entry-divider is-divider small"></div>
          <div class="entry-meta uppercase is-xsmall">
            <span class="posted-on">
              Posted on <time class="entry-date published"><a href="#" rel="bookmark">${formattedDate}</a></time>
            </span>
            <span class="byline">
              by <span class="meta-author vcard">${
                news.author || "admin"
              }</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  `;

  // Content wrapper
  const contentWrapper = document.createElement("main");
  contentWrapper.id = "main";
  contentWrapper.innerHTML = `
  <div id="content" class="blog-wrapper blog-single page-wrapper">
    <div class="row align-center">
      <div class="large-10 col">
        <article class="post type-post status-publish format-standard has-post-thumbnail hentry category-tin-tuc">
          <div class="article-inner">
            <div class="entry-content single-page"></div>
            <footer class="entry-meta text-left">
              This entry was posted in 
              <a href="https://vinhomesgreenparadise.org.vn/tin-tuc/" rel="category tag">Tin tức</a>. 
              Bookmark the 
              <a href="https://vinhomesgreenparadise.org.vn/du-an-lan-bien-can-gio-duoc-mien-giay-phep-xay-dung-buoc-dot-pha-phap-ly/" 
                 title="Permalink to Dự Án Lấn Biển Cần Giờ Được Miễn Giấy Phép Xây Dựng: Bước Đột Phá Pháp Lý" 
                 rel="bookmark">permalink</a>.
            </footer>
          </div>
        </article>
        <div id="comments" class="comments-area">

	
	
	
		<div id="respond" class="comment-respond">
		<h3 id="reply-title" class="comment-reply-title">Để lại một bình luận <small><a rel="nofollow" id="cancel-comment-reply-link" href="/du-an-lan-bien-can-gio-duoc-mien-giay-phep-xay-dung-buoc-dot-pha-phap-ly/#respond" style="display:none;">Hủy</a></small></h3><form action="https://vinhomesgreenparadise.org.vn/wp-comments-post.php" method="post" id="commentform" class="comment-form"><p class="comment-notes"><span id="email-notes">Email của bạn sẽ không được hiển thị công khai.</span> <span class="required-field-message">Các trường bắt buộc được đánh dấu <span class="required">*</span></span></p><p class="comment-form-comment"><label for="comment">Bình luận <span class="required">*</span></label> <textarea id="comment" name="comment" cols="45" rows="8" maxlength="65525" required=""></textarea></p><p class="comment-form-author"><label for="author">Tên <span class="required">*</span></label> <input id="author" name="author" type="text" value="" size="30" maxlength="245" autocomplete="name" required=""></p>
<p class="comment-form-email"><label for="email">Email <span class="required">*</span></label> <input id="email" name="email" type="email" value="" size="30" maxlength="100" aria-describedby="email-notes" autocomplete="email" required=""></p>
<p class="comment-form-url"><label for="url">Trang web</label> <input id="url" name="url" type="url" value="" size="30" maxlength="200" autocomplete="url"></p>
<p class="comment-form-cookies-consent"><input id="wp-comment-cookies-consent" name="wp-comment-cookies-consent" type="checkbox" value="yes"> <label for="wp-comment-cookies-consent">Lưu tên của tôi, email, và trang web trong trình duyệt này cho lần bình luận kế tiếp của tôi.</label></p>
<p class="form-submit"><input name="submit" type="submit" id="submit" class="submit" value="Gửi bình luận"> <input type="hidden" name="comment_post_ID" value="14031" id="comment_post_ID">
<input type="hidden" name="comment_parent" id="comment_parent" value="0">
</p></form>	</div><!-- #respond -->
	
</div>
      </div>
    </div></div>`;
  container.appendChild(contentWrapper);

  const entryContent = contentWrapper.querySelector(".entry-content");

  // Render từng block bằng hàm riêng
  (news.content || []).forEach((block) => {
    const element = renderContentBlock(block);
    if (element) entryContent.appendChild(element);
  });

  // 🔹 Thêm khối share sau khi render xong nội dung
  const shareDiv = document.createElement("div");
  shareDiv.className = "blog-share text-center";
  shareDiv.innerHTML = `
  <div class="is-divider medium"></div>
  <div class="social-icons share-icons share-row relative">
    <a href="whatsapp://send?text=${encodeURIComponent(news.title)} - ${
    window.location.href
  }"
       data-action="share/whatsapp/share"
       class="icon primary button round tooltip whatsapp show-for-medium"
       title="Share on WhatsApp" aria-label="Share on WhatsApp">
       <i class="icon-whatsapp"></i>
    </a>
    <a href="https://www.facebook.com/sharer.php?u=${encodeURIComponent(
      window.location.href
    )}"
       onclick="window.open(this.href,this.title,'width=500,height=500,top=300,left=300'); return false;"
       rel="noopener noreferrer nofollow" target="_blank"
       class="icon primary button round tooltip facebook"
       title="Share on Facebook" aria-label="Share on Facebook">
       <i class="icon-facebook"></i>
    </a>
    <a href="https://twitter.com/share?url=${encodeURIComponent(
      window.location.href
    )}"
       onclick="window.open(this.href,this.title,'width=500,height=500,top=300,left=300'); return false;"
       rel="noopener noreferrer nofollow" target="_blank"
       class="icon primary button round tooltip twitter"
       title="Share on Twitter" aria-label="Share on Twitter">
       <i class="icon-twitter"></i>
    </a>
    <a href="mailto:?subject=${encodeURIComponent(
      news.title
    )}&body=Check this out: ${encodeURIComponent(window.location.href)}"
       rel="nofollow"
       class="icon primary button round tooltip email"
       title="Email to a Friend" aria-label="Email to a Friend">
       <i class="icon-envelop"></i>
    </a>
    <a href="https://pinterest.com/pin/create/button/?url=${encodeURIComponent(
      window.location.href
    )}&media=${encodeURIComponent(
    news.thumbnail
  )}&description=${encodeURIComponent(news.title)}"
       onclick="window.open(this.href,this.title,'width=500,height=500,top=300,left=300'); return false;"
       rel="noopener noreferrer nofollow" target="_blank"
       class="icon primary button round tooltip pinterest"
       title="Pin on Pinterest" aria-label="Pin on Pinterest">
       <i class="icon-pinterest"></i>
    </a>
    <a href="https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(
      window.location.href
    )}&title=${encodeURIComponent(news.title)}"
       onclick="window.open(this.href,this.title,'width=500,height=500,top=300,left=300'); return false;"
       rel="noopener noreferrer nofollow" target="_blank"
       class="icon primary button round tooltip linkedin"
       title="Share on LinkedIn" aria-label="Share on LinkedIn">
       <i class="icon-linkedin"></i>
    </a>
  </div>
`;
  entryContent.appendChild(shareDiv);
}

// Khi DOM load xong thì tự render trang đầu tiên
document.addEventListener("DOMContentLoaded", () => {
  renderNewsDetail("news-detail");
});
