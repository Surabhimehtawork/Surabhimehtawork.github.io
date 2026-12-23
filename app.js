(function () {
  const data = window.siteData;
  const publicProjects = data.projects.filter((project) => !project.draft);
  const config = window.siteConfig || {};
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const escapeAttribute = (value) => String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("\"", "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

  const sharedHeader = `
    <a class="brand" href="index.html" aria-label="Surabhi Mehta home">
      <span class="brand__mark">SM</span>
      <span class="brand__text">Surabhi Mehta</span>
    </a>
    <nav class="desktop-nav" aria-label="Primary">
      <a href="index.html" data-nav-link>Home</a>
      <a href="work.html" data-nav-link>Work</a>
      <a href="about.html" data-nav-link>About</a>
      <a href="contact.html" class="button button--small" data-nav-link>Contact</a>
    </nav>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" data-menu-toggle>
      <span></span><span></span>
      <span class="sr-only">Toggle menu</span>
    </button>
    <div class="mobile-menu" id="mobile-menu" data-mobile-menu hidden>
      <nav class="mobile-menu__nav" aria-label="Mobile">
        <a href="index.html" data-nav-link>Home</a>
        <a href="work.html" data-nav-link>Work</a>
        <a href="about.html" data-nav-link>About</a>
        <a href="contact.html" data-nav-link>Contact</a>
      </nav>
    </div>
  `;

  const sharedFooter = `
    <div>
      <p class="site-footer__title">${data.profile.name}</p>
      <p>${data.profile.bioShort}</p>
    </div>
    <div class="site-footer__links">
      <a href="work.html">Work</a>
      <a href="about.html">About</a>
      <a href="contact.html">Contact</a>
    </div>
    <div class="site-footer__meta">
      <p class="site-footer__location">
        <span class="site-footer__location-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="M12 2.5a6.75 6.75 0 0 0-6.75 6.75c0 4.95 5.32 10.55 6.14 11.39a.88.88 0 0 0 1.22 0c.82-.84 6.14-6.44 6.14-11.39A6.75 6.75 0 0 0 12 2.5Zm0 9.5a2.75 2.75 0 1 1 2.75-2.75A2.75 2.75 0 0 1 12 12Z"/>
          </svg>
        </span>
        <span>${data.profile.location}</span>
      </p>
      <div class="site-footer__socials" aria-label="Social links">
        <a class="site-footer__social-link" href="${config.socialLinks?.instagram || "#"}" target="_blank" rel="noreferrer noopener" aria-label="Instagram">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5Zm8.88 1.75a1.12 1.12 0 1 1 0 2.25 1.12 1.12 0 0 1 0-2.25ZM12 6.75A5.25 5.25 0 1 1 6.75 12 5.26 5.26 0 0 1 12 6.75Zm0 1.5A3.75 3.75 0 1 0 15.75 12 3.75 3.75 0 0 0 12 8.25Z"/>
          </svg>
        </a>
        <a class="site-footer__social-link" href="${config.socialLinks?.linkedin || "#"}" target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M6.94 8.5H3.56V20h3.38V8.5Zm.22-3.55A1.96 1.96 0 1 0 5.2 6.9a1.95 1.95 0 0 0 1.96-1.95ZM20.44 13.02c0-3.45-1.84-5.05-4.3-5.05a3.72 3.72 0 0 0-3.37 1.86V8.5H9.39c.04.88 0 11.5 0 11.5h3.38v-6.42c0-.34.02-.68.12-.92a2.22 2.22 0 0 1 2.08-1.48c1.46 0 2.04 1.11 2.04 2.73V20h3.38Z"/>
          </svg>
        </a>
      </div>
      <button class="text-link" type="button" data-back-to-top>Back to top</button>
    </div>
  `;

  hydrateSharedShell();
  renderPage();
  setupInteractions();

  function hydrateSharedShell() {
    document.querySelectorAll("[data-header]").forEach((node) => {
      if (!node.innerHTML.trim()) {
        node.innerHTML = sharedHeader;
      }
    });

    document.querySelectorAll("[data-footer]").forEach((node) => {
      if (!node.innerHTML.trim()) {
        node.innerHTML = sharedFooter;
      }
    });

    setActiveNavLink();
  }

  function renderPage() {
    const page = document.body.dataset.page;
    if (page === "home") {
      renderHomeWorkCarousel();
      renderMarquees();
      renderFoodStories();
    }
    if (page === "work") renderWorkArchive();
    if (page === "project") renderProjectTemplate();
    if (page === "about") renderAboutPage();
  }

  function renderHomeWorkCarousel() {
    const track = document.querySelector("[data-home-work-track]");
    const prev = document.querySelector("[data-home-work-prev]");
    const next = document.querySelector("[data-home-work-next]");
    const dots = document.querySelector("[data-home-work-dots]");
    const viewport = track?.closest(".work-carousel__viewport");
    if (!track || !prev || !next || !dots || !viewport) return;

    const projects = [...publicProjects].sort((a, b) => a.order - b.order);
    let currentIndex = 0;
    let touchStartX = 0;
    let touchStartY = 0;

    const getCardsPerView = () => {
      if (window.innerWidth <= 700) return 1;
      return 2;
    };

    const renderCards = () => {
      track.innerHTML = projects.map((project) => `
        <article class="work-carousel-card">
          <a class="work-carousel-card__link" href="project.html?slug=${project.slug}">
            <div class="work-carousel-card__media">
              <img src="${project.coverImage}" alt="${project.title} cover image" loading="lazy">
            </div>
            <div class="work-carousel-card__body">
              <div class="work-carousel-card__meta">
                <span>${project.client}</span>
                <span>${project.year}</span>
                <span>${project.category}</span>
              </div>
              <h3>${project.title}</h3>
              <p>${project.shortDescription}</p>
            </div>
          </a>
        </article>
      `).join("");
    };

    const renderDots = (count) => {
      dots.innerHTML = Array.from({ length: count }, (_, index) => `
        <button
          class="work-carousel__dot ${index === currentIndex ? "is-active" : ""}"
          type="button"
          data-home-work-dot="${index}"
          aria-label="Go to project set ${index + 1}"
        ></button>
      `).join("");
    };

    const updateCarousel = () => {
      const cardsPerView = getCardsPerView();
      const maxIndex = Math.max(0, projects.length - cardsPerView);
      currentIndex = Math.min(currentIndex, maxIndex);
      track.style.setProperty("--home-carousel-columns", String(cardsPerView));
      track.style.transform = `translateX(calc((-100% - 28px) / var(--home-carousel-columns) * ${currentIndex}))`;
      renderDots(maxIndex + 1);
    };

    prev.addEventListener("click", () => {
      const cardsPerView = getCardsPerView();
      const maxIndex = Math.max(0, projects.length - cardsPerView);
      currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
      updateCarousel();
    });

    next.addEventListener("click", () => {
      const cardsPerView = getCardsPerView();
      const maxIndex = Math.max(0, projects.length - cardsPerView);
      currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
      updateCarousel();
    });

    dots.addEventListener("click", (event) => {
      const button = event.target.closest("[data-home-work-dot]");
      if (!button) return;
      currentIndex = Number(button.dataset.homeWorkDot);
      updateCarousel();
    });

    viewport.addEventListener("touchstart", (event) => {
      const touch = event.touches[0];
      if (!touch) return;
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
    }, { passive: true });

    viewport.addEventListener("touchend", (event) => {
      const touch = event.changedTouches[0];
      if (!touch) return;

      const deltaX = touch.clientX - touchStartX;
      const deltaY = touch.clientY - touchStartY;

      if (Math.abs(deltaX) < 40 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

      if (deltaX < 0) {
        next.click();
        return;
      }

      prev.click();
    }, { passive: true });

    window.addEventListener("resize", updateCarousel);

    renderCards();
    updateCarousel();
  }

  function renderMarquees() {
    document.querySelectorAll("[data-marquee='services']").forEach((node) => {
      const items = data.services.map((service) => `<span class="marquee__item">${service.name}</span>`).join("");
      node.innerHTML = `<div class="marquee__track">${items}${items}</div>`;
    });
  }

  function renderFoodStories() {
    const root = document.querySelector("[data-food-strip]");
    if (!root) return;
    root.innerHTML = data.foodStories.map((story) => `
      <article class="food-card">
        <img src="${story.image}" alt="${story.dish} food image placeholder" loading="lazy">
        <div class="food-card__body">
          <div class="food-card__meta">
            <span>${story.category}</span>
            <span>${story.date}</span>
          </div>
          <h3 class="project-card__title">${story.dish}</h3>
          <p>${story.caption}</p>
          <a class="text-link" href="${story.postUrl}" target="_blank" rel="noreferrer noopener">Open Instagram Post</a>
        </div>
      </article>
    `).join("");
  }

  function renderWorkArchive() {
    const root = document.querySelector("[data-project-archive]");
    const filters = document.querySelector("[data-project-filters]");
    const loadMore = document.querySelector("[data-load-more]");
    if (!root || !filters) return;

    const archiveProjects = [
      ...publicProjects.filter((project) => !project.workInProgress),
      ...publicProjects.filter((project) => project.workInProgress)
    ];
    const categories = ["All", ...new Set(archiveProjects.map((project) => project.category))];
    let activeCategory = "All";
    let visibleCount = publicProjects.length;

    filters.innerHTML = categories.map((category, index) => `
      <button class="filter-chip ${index === 0 ? "is-active" : ""}" type="button" data-filter="${category}">
        ${category}
      </button>
    `).join("");

    const renderArchive = () => {
      const filtered = archiveProjects.filter((project) => activeCategory === "All" || project.category === activeCategory);
      root.innerHTML = filtered.map((project, index) => `
        <article class="archive-card" ${index >= visibleCount ? "hidden" : ""}>
          <a href="project.html?slug=${project.slug}">
            <img src="${project.coverImage}" alt="${project.title} project cover placeholder" loading="lazy">
            <div class="archive-card__body">
              <div class="archive-card__meta">
                <span>${project.client}</span>
                <span>${project.year}</span>
                <span>${project.category}</span>
                ${project.workInProgress ? "<span>Work in progress</span>" : ""}
              </div>
              <h2 class="archive-card__title">${project.title}</h2>
              <p>${project.shortDescription}</p>
            </div>
          </a>
        </article>
      `).join("");
      if (loadMore) loadMore.hidden = filtered.length <= visibleCount;
    };

    filters.addEventListener("click", (event) => {
      const button = event.target.closest("[data-filter]");
      if (!button) return;
      activeCategory = button.dataset.filter;
      visibleCount = publicProjects.length;
      filters.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.toggle("is-active", chip === button));
      renderArchive();
    });

    loadMore?.addEventListener("click", () => {
      visibleCount += publicProjects.length;
      renderArchive();
    });

    renderArchive();
  }

  function renderProjectTemplate() {
    const root = document.querySelector("[data-project-template]");
    if (!root) return;
    const params = new URLSearchParams(window.location.search);
    const requestedProject = data.projects.find((item) => item.slug === params.get("slug"));
    if (requestedProject?.draft || !publicProjects.length) {
      window.location.replace("work.html");
      return;
    }
    const project = requestedProject || publicProjects[0];
    const index = publicProjects.indexOf(project);
    const prev = publicProjects[(index - 1 + publicProjects.length) % publicProjects.length];
    const next = publicProjects[(index + 1) % publicProjects.length];

    document.title = `${project.title} | Surabhi Mehta`;

    const schema = {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.title,
      creator: data.profile.name,
      dateCreated: project.year,
      description: project.fullDescription
    };
    setProjectSchema(schema);

    const birthdayBashMockupAssets = new Set([
      "assets/puma-birthday-bash/Prebuzz desktop.JPG",
      "assets/puma-birthday-bash/prebuzz mobile.JPG"
    ]);
    const visualStoryAssets = project.gallery.filter((media) => {
      const item = typeof media === "string" ? { type: "image", src: media } : media;
      return !birthdayBashMockupAssets.has(item.src);
    });
    const birthdayBashMockup = project.slug === "puma-birthday-bash" ? `
      <div class="case-device-showcase" data-device-showcase>
        <div class="device-mockup device-mockup--laptop" data-device-frame>
          <div class="device-mockup__hardware device-mockup__hardware--laptop"></div>
          <div class="device-mockup__viewport device-mockup__viewport--laptop" data-device-viewport>
            <img
              src="assets/puma-birthday-bash/Prebuzz desktop.JPG"
              alt="Puma Birthday Bash desktop prebuzz screen"
              loading="lazy"
            >
          </div>
        </div>
        <div class="device-mockup device-mockup--phone" data-device-frame>
          <div class="device-mockup__hardware device-mockup__hardware--phone"></div>
          <div class="device-mockup__viewport device-mockup__viewport--phone" data-device-viewport>
            <img
              src="assets/puma-birthday-bash/prebuzz mobile.JPG"
              alt="Puma Birthday Bash mobile prebuzz screen"
              loading="lazy"
            >
          </div>
        </div>
      </div>
    ` : "";

    const renderCaseImage = (src, alt, { width, height } = {}) => `
      <button class="case-media-preview-trigger" type="button" data-case-media-preview data-preview-src="${escapeAttribute(src)}" data-preview-alt="${escapeAttribute(alt)}" aria-label="Open full size image: ${escapeAttribute(alt)}">
        <img src="${escapeAttribute(src)}" alt="${escapeAttribute(alt)}"${width && height ? ` width="${width}" height="${height}"` : ""} loading="lazy">
      </button>
    `;

    const renderCaseCarousel = ({ label, slides }) => `
      <div class="case-carousel" role="group" aria-roledescription="carousel" aria-label="${escapeAttribute(label)}" data-case-carousel>
        <div class="case-carousel__frame">
          <div class="case-carousel__track" data-carousel-track>
            ${slides.map(({ src, alt }, index) => `
              <div class="case-carousel__slide" role="group" aria-roledescription="slide" aria-label="${index + 1} of ${slides.length}" data-carousel-slide>
                ${renderCaseImage(src, alt)}
              </div>
            `).join("")}
          </div>
          <button class="case-carousel__arrow case-carousel__arrow--previous" type="button" aria-label="Previous slide" data-carousel-previous><span aria-hidden="true">‹</span></button>
          <button class="case-carousel__arrow case-carousel__arrow--next" type="button" aria-label="Next slide" data-carousel-next><span aria-hidden="true">›</span></button>
        </div>
        <div class="case-carousel__dots" role="group" aria-label="Choose a slide">
          ${slides.map((_, index) => `
            <button class="case-carousel__dot" type="button" aria-label="Go to slide ${index + 1}" data-carousel-dot></button>
          `).join("")}
        </div>
      </div>
    `;

    const renderCaseMediaItem = (media, mediaIndex, isSectioned = false) => {
      const item = typeof media === "string" ? { type: "image", src: media } : media;
      const alt = item.alt || `${project.title} gallery image ${mediaIndex + 1}`;
      const layoutClass = item.layout ? ` case-board-item--layout-${item.layout}` : "";
      const fitClass = item.fit ? ` case-board-item--fit-${item.fit}` : "";
      const positionClass = isSectioned ? " case-media-group__item" : ` case-board-item--${(mediaIndex % 8) + 1}`;

      if (item.type === "carousel") {
        return `<figure class="case-board-item case-board-item--carousel">${renderCaseCarousel(item)}</figure>`;
      }

      if (item.type === "stack") {
        return `
          <figure class="case-board-item${positionClass}${layoutClass}">
            <div class="case-media-stack" role="group" aria-label="${escapeAttribute(item.label)}">
              ${item.images.map((image) => renderCaseImage(image.src, image.alt, image)).join("")}
            </div>
          </figure>
        `;
      }

      const mediaMarkup = item.type === "video"
        ? `<video src="${escapeAttribute(item.src)}"${prefersReducedMotion ? "" : " autoplay"} muted loop playsinline controls preload="metadata" aria-label="${escapeAttribute(alt)}"></video>`
        : renderCaseImage(item.src, alt, item);

      return `
        <figure class="case-board-item${positionClass}${layoutClass}${fitClass}">
          <div class="case-board-item__media">
            ${mediaMarkup}
          </div>
        </figure>
      `;
    };

    const birthdayBashMediaSections = [
      { key: "banners", title: "Banners" },
      { key: "retail-social", title: "Retail & Social" },
      { key: "photoshoot", title: "Photoshoot" },
      { key: "video", title: "Video" }
    ];

    const mediaSections = birthdayBashMockup ? birthdayBashMediaSections : project.mediaSections;
    const visualStoryMarkup = mediaSections?.length
      ? `
        <div class="case-media-sections">
          ${mediaSections.map((section) => {
            const sectionMedia = visualStoryAssets.filter((media) => {
              const item = typeof media === "string" ? { group: "" } : media;
              return item.group === section.key;
            });
            const layoutClass = section.layout ? ` case-media-group--${section.layout}` : "";
            return `
              <section class="case-media-group case-media-group--${section.key}${layoutClass}" aria-labelledby="case-media-${section.key}">
                <div class="case-media-group__head">
                  <h3 id="case-media-${section.key}">${section.title}</h3>
                </div>
                <div class="case-media-group__grid">
                  ${sectionMedia.map((media, mediaIndex) => renderCaseMediaItem(media, mediaIndex, true)).join("")}
                </div>
              </section>
            `;
          }).join("")}
        </div>
      `
      : `
        <div class="case-media-board${visualStoryAssets.length === 1 ? " case-media-board--single" : ""}">
          ${visualStoryAssets.map((media, mediaIndex) => renderCaseMediaItem(media, mediaIndex)).join("")}
        </div>
      `;

    const resultMetrics = project.metrics.map((metric) => {
      const { value, label } = typeof metric === "string" ? { label: metric } : metric;
      return `<li class="case-metric">${value ? `<strong>${value}</strong>` : ""}<span>${label}</span></li>`;
    }).join("");

    const campaignFilm = project.campaignFilm;

    root.innerHTML = `
      <section class="section case-study${project.slug === "puma-rcb-jersey-launch" ? " case-study--puma-rcb-jersey-launch" : ""}">
        <div class="case-hero">
          <div>
            <p class="eyebrow">${project.category}</p>
            <h1 class="page-title reveal">${project.title}</h1>
            <h2 class="case-hero__title">The Brief</h2>
            <p class="project-summary">${project.fullDescription}</p>
            <div class="case-hero__idea">
              <h2 class="case-hero__title">The Idea</h2>
              <p>${project.process}</p>
            </div>
            <p class="case-services-line">${project.services.join(" | ")}</p>
          </div>
          <div class="case-hero__media">
            <img src="${project.heroImage}" alt="${project.title} campaign hero image">
          </div>
        </div>

        <div class="case-section case-section--visual">
          <div class="case-media-overview-head">
            <h2>Visual Storytelling</h2>
            ${birthdayBashMockup ? "<span>Desktop &amp; mobile</span>" : ""}
          </div>
          ${birthdayBashMockup}
          ${visualStoryMarkup}
        </div>

        ${campaignFilm ? `
          <section class="case-section case-campaign-film" aria-labelledby="case-campaign-film-title">
            <h2 id="case-campaign-film-title">${escapeAttribute(campaignFilm.heading)}</h2>
            <figure class="case-video-embed">
              <iframe
                src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(campaignFilm.videoId)}"
                title="${escapeAttribute(campaignFilm.title)}"
                width="560" height="315"
                loading="lazy"
                referrerpolicy="strict-origin-when-cross-origin"
                allow="encrypted-media; picture-in-picture"
                allowfullscreen
              ></iframe>
              <figcaption><a class="text-link" href="https://www.youtube.com/watch?v=${encodeURIComponent(campaignFilm.videoId)}">Watch on YouTube</a></figcaption>
            </figure>
          </section>
        ` : ""}

        ${project.press?.length ? `
          <section class="case-section case-press" aria-labelledby="case-press-title">
            <h2 id="case-press-title">In the News</h2>
            <ul class="case-press__list" role="list">
              ${project.press.map(({ publication, title, url }) => `
                <li>
                  <a class="case-press__link" href="${escapeAttribute(url)}">
                    <span class="eyebrow">${escapeAttribute(publication)}</span>
                    <span class="case-press__title">${escapeAttribute(title)}</span>
                  </a>
                </li>
              `).join("")}
            </ul>
          </section>
        ` : ""}

        <div class="case-section">
          <h2>The Result</h2>
          <div class="case-copy-block case-result-panel">
            <p>${project.outcome}</p>
            <ul class="case-metric-line" role="list">${resultMetrics}</ul>
          </div>
        </div>

        <div class="case-section">
          <h2>Credits</h2>
          <div class="case-copy-block">
            <p>${project.credits || project.role}</p>
          </div>
        </div>

        <div class="case-nav">
          <a class="button button--secondary magnetic" href="project.html?slug=${prev.slug}">Previous Project</a>
          <a class="text-link" href="work.html">Back to all work</a>
          <a class="button magnetic" href="project.html?slug=${next.slug}">Next Project</a>
        </div>
      </section>
    `;
  }

  function renderAboutPage() {
    const root = document.querySelector("[data-about-page]");
    if (!root) return;

    const selectedWork = publicProjects
      .filter((project) => project.featured)
      .sort((a, b) => a.order - b.order)
      .slice(0, 5);

    root.innerHTML = `
      <div class="about-card">
        <div class="about-card__header">
          <div class="about-avatar">
            <img src="assets/me-monotone.png" alt="Portrait of Surabhi Mehta." loading="lazy">
          </div>
          <div>
            <p class="eyebrow">${data.profile.title}</p>
            <h2 class="section-title reveal">${data.profile.name}</h2>
          </div>
          <div class="about-resume-actions" role="group" aria-label="Resume">
            <a class="button button--secondary button--small magnetic" href="${data.profile.resumeUrl}" target="_blank" rel="noreferrer noopener">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z"/>
                <circle cx="12" cy="12" r="2.5"/>
              </svg>
              ${data.profile.viewResumeLabel}
            </a>
            <a class="button button--small magnetic" href="${data.profile.resumeUrl}" download="Surabhi-Mehta-Visual-Designer-Resume.pdf">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                <path d="M12 3v12m-4-4 4 4 4-4M4 16v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/>
              </svg>
              ${data.profile.resumeLabel}
            </a>
          </div>
        </div>
        <p>${data.profile.aboutIntro}</p>
        <p>${data.profile.bioLong}</p>
        <section class="about-work" aria-labelledby="about-work-title">
          <h3 id="about-work-title">Selected Work</h3>
          <ul class="about-work__links" role="list">
            ${selectedWork.map((project) => `
              <li><a class="inline-link" href="project.html?slug=${encodeURIComponent(project.slug)}">${escapeAttribute(project.title)}</a></li>
            `).join("")}
          </ul>
        </section>
        <div class="detail-grid">
          <div class="detail-panel"><strong>Experience</strong><p>${data.profile.yearsExperience} years in visual design, including leading visual design for PUMA India’s ecommerce website and app.</p></div>
          <div class="detail-panel"><strong>Design Focus</strong><p>Campaign art direction, web and app design, brand identity, packaging, and retail creative.</p></div>
          <div class="detail-panel"><strong>Tools</strong><p>${data.profile.tools.join(", ")}</p></div>
          <div class="detail-panel"><strong>Education</strong><p>${data.profile.education}</p></div>
          <div class="detail-panel"><strong>Based In</strong><p>${data.profile.location}</p></div>
          <div class="detail-panel"><strong>Off the Clock</strong><p>I cook, style, and photograph food for <a class="inline-link" href="index.html#food">Stay Fed</a>.</p></div>
        </div>
        <div class="section-actions">
          <a class="button button--secondary magnetic" href="contact.html">Let's Work Together</a>
        </div>
      </div>
    `;
  }

  function setupInteractions() {
    setupMenu();
    setupHeader();
    setupBackToTop();
    setupReveal();
    setupParallax();
    setupShowcaseMotion();
    setupAccordion();
    setupCursor();
    setupPageTransitions();
    setupMagneticButtons();
    setupForm();
    setupDeviceMockups();
    setupBirthdayBashConfetti();
    setupCaseCarousels();
    setupCaseMediaPreview();
  }

  function setupCaseCarousels() {
    document.querySelectorAll("[data-case-carousel]").forEach((carousel) => {
      const track = carousel.querySelector("[data-carousel-track]");
      const slides = Array.from(carousel.querySelectorAll("[data-carousel-slide]"));
      const dots = carousel.querySelectorAll("[data-carousel-dot]");
      const previous = carousel.querySelector("[data-carousel-previous]");
      const next = carousel.querySelector("[data-carousel-next]");
      let activeSlide = -1;

      const syncControls = () => {
        const index = Math.round(track.scrollLeft / track.clientWidth);
        if (!Number.isFinite(index) || index === activeSlide) return;
        activeSlide = index;
        previous.setAttribute("aria-disabled", String(index === 0));
        next.setAttribute("aria-disabled", String(index === slides.length - 1));
        dots.forEach((dot, dotIndex) => {
          dot.setAttribute("aria-current", String(dotIndex === index));
        });
      };

      const goToSlide = (index) => {
        if (index < 0 || index >= slides.length) return;
        track.scrollTo({
          left: slides[index].offsetLeft,
          behavior: prefersReducedMotion ? "auto" : "smooth"
        });
      };

      previous.addEventListener("click", () => goToSlide(activeSlide - 1));
      next.addEventListener("click", () => goToSlide(activeSlide + 1));
      dots.forEach((dot, index) => dot.addEventListener("click", () => goToSlide(index)));
      carousel.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        goToSlide(activeSlide + (event.key === "ArrowLeft" ? -1 : 1));
      });
      track.addEventListener("scroll", syncControls, { passive: true });
      syncControls();
    });
  }

  function setupCaseMediaPreview() {
    const triggers = document.querySelectorAll("[data-case-media-preview]");
    if (!triggers.length) return;

    let lastTrigger = null;
    let modal = null;

    const closePreview = () => {
      if (!modal) return;
      modal.remove();
      modal = null;
      document.body.classList.remove("media-preview-open");
      lastTrigger?.focus();
    };

    const openPreview = (trigger) => {
      closePreview();
      lastTrigger = trigger;
      const src = trigger.dataset.previewSrc;
      const alt = trigger.dataset.previewAlt || "Project media preview";
      if (!src) return;

      modal = document.createElement("div");
      modal.className = "case-media-preview";
      modal.setAttribute("role", "dialog");
      modal.setAttribute("aria-modal", "true");
      modal.setAttribute("aria-label", alt);
      modal.innerHTML = `
        <button class="case-media-preview__backdrop" type="button" data-case-media-close aria-label="Close image preview"></button>
        <div class="case-media-preview__card">
          <button class="case-media-preview__close" type="button" data-case-media-close aria-label="Close image preview">Close</button>
          <img class="case-media-preview__image" src="${escapeAttribute(src)}" alt="${escapeAttribute(alt)}">
        </div>
      `;

      document.body.appendChild(modal);
      document.body.classList.add("media-preview-open");
      modal.querySelector("[data-case-media-close]")?.focus();
      modal.addEventListener("click", (event) => {
        if (event.target.closest("[data-case-media-close]")) closePreview();
      });
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => openPreview(trigger));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closePreview();
    });
  }

  function setupBirthdayBashConfetti() {
    const page = document.body.dataset.page;
    const slug = new URLSearchParams(window.location.search).get("slug");
    if (page !== "project" || slug !== "puma-birthday-bash" || prefersReducedMotion) return;
    const hero = document.querySelector(".case-hero");
    if (!hero) return;

    const layer = document.createElement("div");
    layer.className = "birthday-confetti";
    layer.setAttribute("aria-hidden", "true");

    const colors = ["#f15a24", "#ffcf33", "#8f46ff", "#111111", "#ffffff"];
    const pieces = 34;
    const dropDistance = hero.offsetHeight + 140;

    for (let index = 0; index < pieces; index += 1) {
      const piece = document.createElement("span");
      const width = 10 + Math.random() * 18;
      const height = width * (0.5 + Math.random() * 0.45);
      piece.className = "birthday-confetti__piece";
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.top = `${-8 - Math.random() * 18}%`;
      piece.style.width = `${width}px`;
      piece.style.height = `${height}px`;
      piece.style.background = colors[index % colors.length];
      piece.style.animationDelay = `${Math.random() * 240}ms`;
      piece.style.animationDuration = `${2800 + Math.random() * 1300}ms`;
      piece.style.setProperty("--confetti-drift", `${-60 + Math.random() * 120}px`);
      piece.style.setProperty("--confetti-rotate", `${220 + Math.random() * 420}deg`);
      piece.style.setProperty("--confetti-tilt", `${-18 + Math.random() * 36}deg`);
      piece.style.setProperty("--confetti-drop", `${dropDistance}px`);
      layer.appendChild(piece);
    }

    hero.appendChild(layer);
    window.setTimeout(() => layer.remove(), 4800);
  }

  function setupDeviceMockups() {
    const showcase = document.querySelector("[data-device-showcase]");
    if (!showcase) return;
    const viewports = Array.from(showcase.querySelectorAll("[data-device-viewport]"));
    if (viewports.length < 2) return;

    let syncing = false;

    const syncScroll = (source) => {
      const maxSource = Math.max(1, source.scrollHeight - source.clientHeight);
      const progress = source.scrollTop / maxSource;
      viewports.forEach((viewport) => {
        if (viewport === source) return;
        const maxTarget = Math.max(0, viewport.scrollHeight - viewport.clientHeight);
        viewport.scrollTop = maxTarget * progress;
      });
    };

    viewports.forEach((viewport) => {
      viewport.addEventListener("scroll", () => {
        if (syncing) return;
        syncing = true;
        syncScroll(viewport);
        syncing = false;
      }, { passive: true });
    });
  }

  function setupMenu() {
    const toggle = document.querySelector("[data-menu-toggle]");
    const menu = document.querySelector("[data-mobile-menu]");
    if (!toggle || !menu) return;
    const closeMenu = () => {
      toggle.setAttribute("aria-expanded", "false");
      menu.hidden = true;
      menu.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      menu.hidden = isOpen;
      menu.classList.toggle("is-open", !isOpen);
      document.body.classList.toggle("menu-open", !isOpen);
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) {
        closeMenu();
      }
    });
  }

  function setupHeader() {
    const header = document.querySelector("[data-header]");
    if (!header) return;
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function setupBackToTop() {
    document.querySelectorAll("[data-back-to-top]").forEach((button) => {
      button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" }));
    });
  }

  function setupReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length || prefersReducedMotion) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    items.forEach((item) => observer.observe(item));
  }

  function setupParallax() {
    if (prefersReducedMotion) return;
    const items = document.querySelectorAll("[data-parallax]");
    if (!items.length) return;
    const update = () => {
      const viewportMid = window.innerHeight / 2;
      items.forEach((item) => {
        const factor = Number(item.dataset.parallax || 0.1);
        const rect = item.getBoundingClientRect();
        const offset = (rect.top + rect.height / 2 - viewportMid) * factor * -0.12;
        item.style.transform = `${item.className.includes("hero-card--one") ? "rotate(-5deg)" : item.className.includes("hero-card--two") ? "rotate(5deg)" : "rotate(3deg)"} translateY(${offset}px)`;
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function setupShowcaseMotion() {
    if (prefersReducedMotion) return;
    const rows = document.querySelectorAll("[data-showcase-row]");
    if (!rows.length) return;
    const update = () => {
      rows.forEach((row, index) => {
        const direction = Number(row.dataset.direction || 1);
        const offset = (window.scrollY * 0.18 + index * 30) * direction;
        row.style.transform = `translate3d(${offset}px, 0, 0)`;
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function setupAccordion() {
    document.querySelectorAll(".accordion-item").forEach((item, index) => {
      const trigger = item.querySelector(".accordion-trigger");
      const panel = item.querySelector(".accordion-panel");
      if (!trigger || !panel) return;
      if (index === 0) panel.style.maxHeight = `${panel.scrollHeight}px`;
      trigger.addEventListener("click", () => {
        const isOpen = trigger.getAttribute("aria-expanded") === "true";
        trigger.setAttribute("aria-expanded", String(!isOpen));
        panel.hidden = isOpen;
        panel.style.maxHeight = isOpen ? "0px" : `${panel.scrollHeight}px`;
        const icon = trigger.querySelector(".accordion-icon");
        if (icon) icon.textContent = isOpen ? "+" : "-";
      });
    });
  }

  function setupCursor() {
    const cursor = document.querySelector("[data-cursor]");
    if (!cursor || prefersReducedMotion || window.matchMedia("(pointer: coarse)").matches) {
      cursor?.remove();
      return;
    }
    window.addEventListener("mousemove", (event) => {
      cursor.classList.add("is-visible");
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
    });
  }

  function setupPageTransitions() {
    document.querySelectorAll("[data-nav-link]").forEach((link) => {
      link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");
        if (!href || href.startsWith("http") || href.startsWith("#") || prefersReducedMotion) return;
        event.preventDefault();
        document.body.classList.add("page-transition");
        window.setTimeout(() => { window.location.href = href; }, 180);
      });
    });
  }

  function setupMagneticButtons() {
    if (prefersReducedMotion || window.matchMedia("(pointer: coarse)").matches) return;
    document.querySelectorAll(".magnetic").forEach((button) => {
      button.addEventListener("mousemove", (event) => {
        const rect = button.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 10;
        button.style.transform = `translate(${x}px, ${y}px)`;
      });
      button.addEventListener("mouseleave", () => {
        button.style.transform = "";
      });
    });
  }

  function setupForm() {
    const form = document.querySelector("[data-contact-form]");
    if (!form) return;

    const status = form.querySelector("[data-form-status]");
    const submitButton = form.querySelector('button[type="submit"]');
    const emailLink = document.querySelector("[data-contact-email]");
    const recipient = String(config.contactEmail || data.profile.email || emailLink?.textContent || "").trim();
    const mailto = `mailto:${encodeURIComponent(recipient).replace("%40", "@")}`;

    if (emailLink && recipient) {
      emailLink.href = mailto;
      emailLink.textContent = recipient;
    }
    submitButton.disabled = false;

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      clearErrors(form);
      status.textContent = "";
      status.classList.remove("is-error");
      const formData = new FormData(form);

      const errors = validateForm(formData);
      const invalidFields = Object.keys(errors);
      if (invalidFields.length) {
        Object.entries(errors).forEach(([field, message]) => {
          const errorNode = form.querySelector(`[data-error-for='${field}']`);
          if (errorNode) errorNode.textContent = message;
          form.elements.namedItem(field)?.setAttribute("aria-invalid", "true");
        });
        status.textContent = "Please review the fields with errors and try again.";
        status.classList.add("is-error");
        form.elements.namedItem(invalidFields[0])?.focus();
        return;
      }

      if (!recipient) {
        status.textContent = "The contact email is unavailable.";
        status.classList.add("is-error");
        return;
      }

      const name = String(formData.get("name")).trim();
      const email = String(formData.get("email")).trim();
      const message = String(formData.get("message")).trim();
      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\r\nEmail: ${email}\r\n\r\n${message}`);
      window.location.href = `${mailto}?subject=${subject}&body=${body}`;
      status.textContent = "Finish sending in your email app, or use the email link on this page.";
    });
  }

  function validateForm(formData) {
    const errors = {};
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    if (!name) errors.name = "Please enter your name.";
    if (!email) errors.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email address.";
    if (!message) errors.message = "Please share a few details about your project.";
    else if (message.length < 20) errors.message = "A little more context helps. Please write at least 20 characters.";
    return errors;
  }

  function clearErrors(form) {
    form.querySelectorAll(".field-error").forEach((node) => { node.textContent = ""; });
    form.querySelectorAll('[aria-invalid="true"]').forEach((field) => field.removeAttribute("aria-invalid"));
  }

  function setActiveNavLink() {
    const currentPage = document.body.dataset.page;
    const pageToHref = {
      home: "index.html",
      work: "work.html",
      project: "work.html",
      about: "about.html",
      contact: "contact.html"
    };
    const activeHref = pageToHref[currentPage];
    document.querySelectorAll("[data-nav-link]").forEach((link) => {
      const href = link.getAttribute("href");
      if (href === activeHref) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function setProjectSchema(schema) {
    const existing = document.querySelector("[data-project-schema]");
    if (existing) existing.remove();
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.projectSchema = "true";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  function projectCardTemplate(project) {
    return `
      <article class="project-card">
        <a href="project.html?slug=${project.slug}">
          <img src="${project.coverImage}" alt="${project.title} project cover placeholder" loading="lazy">
          <div class="project-card__body">
            <div class="project-card__meta">
              <span>${project.client}</span>
              <span>${project.category}</span>
            </div>
            <h3 class="project-card__title">${project.title}</h3>
            <p>${project.shortDescription}</p>
            <span class="text-link">View Project</span>
          </div>
        </a>
      </article>
    `;
  }
})();
