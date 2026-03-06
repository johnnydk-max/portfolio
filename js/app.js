const grid = document.getElementById("portfolio-grid");
const statusText = document.getElementById("status");

function createCard(item) {
  const article = document.createElement("article");
  article.className = "card";

  article.innerHTML = `
    <img class="card-thumb" src="${item.image}" alt="${item.title} 썸네일" loading="lazy" />
    <div class="card-body">
      <h2 class="card-title">${item.title}</h2>
      <p class="card-desc">${item.description}</p>
      <a class="demo-btn" href="${item.url}" target="_blank" rel="noopener noreferrer">DEMO 보기</a>
    </div>
  `;

  return article;
}

async function renderPortfolio() {
  try {
    const response = await fetch("data/templates.json", { cache: "no-store" });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const items = await response.json();

    if (!Array.isArray(items) || items.length === 0) {
      statusText.textContent = "등록된 템플릿이 아직 없습니다.";
      return;
    }

    const fragment = document.createDocumentFragment();

    items.forEach((item) => {
      fragment.appendChild(createCard(item));
    });

    grid.appendChild(fragment);
    statusText.textContent = "";
  } catch (error) {
    statusText.textContent = "템플릿 데이터를 불러오지 못했습니다.";
    console.error("Failed to load templates:", error);
  }
}

renderPortfolio();
