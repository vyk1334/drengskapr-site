(function () {
  var data = window.DVS_STORE;
  var root = document.getElementById("book-list");
  if (!data || !root) return;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function buyLink(href, label, solid) {
    var a = el("a", solid ? "btn btn-solid" : "btn", label);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  }

  root.innerHTML = "";
  data.books.forEach(function (book) {
    var card = el("article", "book-card" + (book.status === "coming-soon" ? " is-soon" : ""));
    card.id = book.id;

    if (book.cover) {
      var img = document.createElement("img");
      img.className = "book-card-cover";
      img.src = book.cover;
      img.alt = book.coverAlt || ("Cover of " + book.title);
      img.width = 720;
      img.height = 1280;
      card.appendChild(img);
    } else {
      var placeholder = el("div", "book-card-placeholder", book.title);
      placeholder.setAttribute("aria-hidden", "true");
      card.appendChild(placeholder);
    }

    var body = el("div", "book-card-body");
    var status = el(
      "p",
      "book-status",
      book.status === "available" ? "Available now" : "Coming " + (book.release || "soon")
    );
    body.appendChild(status);
    body.appendChild(el("h3", "book-card-title", book.title));
    if (book.author) body.appendChild(el("p", "book-card-author", "by " + book.author));
    if (book.summary) body.appendChild(el("p", "book-card-summary", book.summary));

    var actions = el("div", "book-card-actions");
    var links = book.links || {};
    if (links.gumroad) actions.appendChild(buyLink(links.gumroad, "Buy on Gumroad", true));
    if (links.amazon) actions.appendChild(buyLink(links.amazon, "Buy on Amazon", false));
    if (actions.childNodes.length) body.appendChild(actions);
    card.appendChild(body);
    root.appendChild(card);
  });

  var tiktok = document.getElementById("tiktok-shop-slot");
  if (tiktok && data.tiktokShop) {
    tiktok.hidden = false;
    var tiktokLink = tiktok.querySelector("a");
    if (tiktokLink) tiktokLink.href = data.tiktokShop;
  }
})();
