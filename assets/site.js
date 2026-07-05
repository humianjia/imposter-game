(function () {
  function setupRevealAnimations() {
    var selectors = [
      ".hero__copy",
      ".hero__panel",
      ".home-ribbon__item",
      ".section-heading",
      ".game-card",
      ".panel",
      ".taxonomy-card",
      ".stack-item",
      ".catalog-sidebar",
      ".catalog-summary",
      ".play-head",
      ".frame-shell",
      ".frame-fallback",
      ".site-footer__inner"
    ];

    var elements = [];

    selectors.forEach(function (selector) {
      Array.prototype.slice.call(document.querySelectorAll(selector)).forEach(function (node) {
        if (elements.indexOf(node) === -1) {
          elements.push(node);
        }
      });
    });

    elements.forEach(function (node, index) {
      node.setAttribute("data-animate", "");
      node.style.transitionDelay = Math.min(index % 8, 7) * 55 + "ms";
    });

    if (!("IntersectionObserver" in window)) {
      elements.forEach(function (node) {
        node.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    elements.forEach(function (node) {
      observer.observe(node);
    });
  }

  var navToggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      nav.classList.toggle("is-open");
    });
  }

  var root = document.querySelector("[data-catalog-root]");

  if (root) {
    var searchInput = root.querySelector("[data-search-input]");
    var categoryFilter = root.querySelector("[data-category-filter]");
    var tagButtons = Array.prototype.slice.call(
      root.querySelectorAll("[data-tag-filter]")
    );
    var cards = Array.prototype.slice.call(
      root.querySelectorAll("[data-searchable]")
    );
    var countNode = root.querySelector("[data-results-count]");
    var emptyState = root.querySelector("[data-empty-state]");
    var activeTag = "";

    function normalize(value) {
      return String(value || "").toLowerCase().trim();
    }

    function updateCatalog() {
      var query = normalize(searchInput ? searchInput.value : "");
      var category = normalize(categoryFilter ? categoryFilter.value : "");
      var visibleCount = 0;

      cards.forEach(function (card) {
        var title = normalize(card.getAttribute("data-title"));
        var tags = normalize(card.getAttribute("data-tags"));
        var categories = normalize(card.getAttribute("data-categories"));
        var matchesQuery = !query || title.indexOf(query) !== -1 || tags.indexOf(query) !== -1;
        var matchesCategory = !category || categories.indexOf(category) !== -1;
        var matchesTag = !activeTag || tags.indexOf(activeTag) !== -1;
        var visible = matchesQuery && matchesCategory && matchesTag;

        card.hidden = !visible;

        if (visible) {
          visibleCount += 1;
        }
      });

      if (countNode) {
        countNode.textContent = String(visibleCount);
      }

      if (emptyState) {
        emptyState.hidden = visibleCount !== 0;
      }
    }

    if (searchInput) {
      searchInput.addEventListener("input", updateCatalog);
    }

    if (categoryFilter) {
      categoryFilter.addEventListener("change", updateCatalog);
    }

    tagButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var value = normalize(button.getAttribute("data-tag-filter"));
        activeTag = activeTag === value ? "" : value;

        tagButtons.forEach(function (item) {
          item.classList.toggle(
            "is-active",
            normalize(item.getAttribute("data-tag-filter")) === activeTag && activeTag !== ""
          );
        });

        updateCatalog();
      });
    });

    updateCatalog();
  }

  var fullscreenButton = document.querySelector("[data-fullscreen-target]");

  if (fullscreenButton) {
    fullscreenButton.addEventListener("click", function () {
      var selector = fullscreenButton.getAttribute("data-fullscreen-target");
      var target = selector ? document.querySelector(selector) : null;

      if (!target) {
        return;
      }

      if (target.requestFullscreen) {
        target.requestFullscreen();
      }
    });
  }

  setupRevealAnimations();
})();
