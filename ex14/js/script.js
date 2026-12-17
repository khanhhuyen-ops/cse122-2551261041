const WONDERS = [
    {
        id: 1,
        name: "Vịnh Hạ Long",
        description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
        image: "images/1-vinh-ha-long.jpg",
        alt: "Toàn cảnh Vịnh Hạ Long với các đảo đá vôi nổi trên mặt nước",
        width: 700,
        height: 367,
    },
    {
        id: 2,
        name: "Hang Sơn Đoòng",
        description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
        image: "images/2-son-doong.jpg",
        alt: "Cửa hang và thảm thực vật xanh bên trong Hang Sơn Đoòng",
        width: 1280,
        height: 853,
    },
    {
        id: 3,
        name: "Thác Bản Giốc",
        description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
        image: "images/3-thac-ban-gioc.jpg",
        alt: "Thác Bản Giốc đổ xuống giữa núi rừng Cao Bằng",
        width: 870,
        height: 580,
    },
    {
        id: 4,
        name: "Fansipan",
        description: "\"Mái nhà Đông Dương\", cao 3.147 m, thuộc Lào Cai.",
        image: "images/4-fansipan.jpg",
        alt: "Đỉnh Fansipan hùng vĩ giữa biển mây Tây Bắc",
        width: 870,
        height: 580,
    },
    {
        id: 5,
        name: "Đồng bằng sông Cửu Long",
        description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
        image: "images/5-mekong.jpg",
        alt: "Cảnh ghe thuyền trên sông nước Đồng bằng sông Cửu Long",
        width: 1280,
        height: 884,
    },
    {
        id: 6,
        name: "Động Phong Nha",
        description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
        image: "images/6-phong-nha.jpg",
        alt: "Khối thạch nhũ kỳ vĩ bên trong Động Phong Nha",
        width: 1280,
        height: 853,
    },
];

/**
 * Tạo phần tử thẻ <article class="wonder-card"> cho một kỳ quan.
 */
function createWonderCard(wonder) {
    const card = document.createElement("article");
    card.className = "wonder-card";

    const image = document.createElement("img");
    image.className = "wonder-image";
    image.src = wonder.image;
    image.alt = wonder.alt;
    image.width = wonder.width;
    image.height = wonder.height;
    image.loading = "lazy";
    image.decoding = "async";

    const body = document.createElement("div");
    body.className = "wonder-body";

    const title = document.createElement("h2");
    title.className = "wonder-title";
    title.textContent = `${wonder.id}. ${wonder.name}`;

    const description = document.createElement("p");
    description.className = "wonder-description";
    description.textContent = wonder.description;

    body.append(title, description);
    card.append(image, body);

    return card;
}

/**
 * Kết xuất toàn bộ danh sách kỳ quan vào lưới hiển thị.
 */
function renderWondersGrid(container, wonders) {
    if (!container) {
        return;
    }

    const fragment = document.createDocumentFragment();
    for (const wonder of wonders) {
        fragment.appendChild(createWonderCard(wonder));
    }

    container.replaceChildren(fragment);
}

const wondersGridElement = document.getElementById("wonders-grid");
renderWondersGrid(wondersGridElement, WONDERS);
