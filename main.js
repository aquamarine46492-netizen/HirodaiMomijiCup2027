/**
 * Momiji Cup 2027 — Dynamic Section Renderer & Interactive Controls
 * Reads from window.CONTEST_DATA (data/contest-data.js).
 */
(function () {
  "use strict";

  var data = window.CONTEST_DATA;
  if (!data) {
    return;
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el && value != null) {
      el.textContent = value;
    }
  }

  function mapleIconSvg(fill) {
    var color = fill || "#F9C5B4";
    return (
      '<svg viewBox="0 0 64 64" width="32" height="32" aria-hidden="true">' +
      '<path d="M32 6 L36 20 L48 12 L43 26 L58 25 L47 35 L56 45 L41 44 L45 57 L34 49 L32 61 L30 49 L19 57 L23 44 L8 45 L17 35 L6 25 L21 26 L16 12 L28 20 Z" fill="' +
      color +
      '"/>' +
      "</svg>"
    );
  }

  function renderNoticeBanner(elementId, isUndecided, badgeText, messageText) {
    var el = document.getElementById(elementId);
    if (!el) return;
    if (!isUndecided) {
      el.classList.add("is-hidden");
      el.innerHTML = "";
      return;
    }
    el.classList.remove("is-hidden");
    el.innerHTML =
      '<span class="tba-badge">' +
      escapeHtml(badgeText) +
      "</span>" +
      "<span>" +
      escapeHtml(messageText) +
      "</span>";
  }

  // --------------------------------------------------------------------------
  // 1. Header & Hero
  // --------------------------------------------------------------------------
  function renderEventHeaderAndHero() {
    var ev = data.event || {};
    if (ev.pageTitle) {
      document.title = ev.pageTitle;
    }
    setText("header-title-line1", ev.titleLine1);
    setText("header-title-line2", ev.titleLine2);
    setText("header-title-line3", ev.titleLine3);
    setText("hero-organizer-badge", ev.organizerBadge);
    setText("hero-title-line1", ev.titleLine1);
    setText("hero-title-line2", ev.titleLine2);
    setText("hero-title-line3", ev.titleLine3);
    setText("hero-date-text", ev.dateText);

    var badge = document.getElementById("hero-admission-badge");
    if (badge) {
      if (!ev.admissionBadgeTop && !ev.admissionBadgeBottom) {
        badge.classList.add("is-hidden");
      } else {
        badge.classList.remove("is-hidden");
        setText("hero-admission-top", ev.admissionBadgeTop || "");
        setText("hero-admission-bottom", ev.admissionBadgeBottom || "");
      }
    }
  }

  // --------------------------------------------------------------------------
  // 2. Venue & Timetable
  // --------------------------------------------------------------------------
  function renderVenueAndTimetable() {
    var venue = data.venue || {};
    var statusPill = document.getElementById("venue-status-pill");
    if (statusPill) {
      if (venue.isTentative) {
        statusPill.textContent = venue.tentativeLabel || "詳細は確定次第更新予定";
        statusPill.classList.remove("is-hidden");
      } else {
        statusPill.classList.add("is-hidden");
      }
    }

    var venueDetails = document.getElementById("venue-details");
    if (venueDetails) {
      var accessItems = (venue.accessInfo || [])
        .map(function (line) {
          return "<li>" + escapeHtml(line) + "</li>";
        })
        .join("");
      var parkingItems = (venue.parkingNotes || [])
        .map(function (line) {
          return "<li>" + escapeHtml(line) + "</li>";
        })
        .join("");

      var mapHtml = venue.mapEmbedUrl
        ? '<iframe class="venue-map-frame" src="' +
          escapeHtml(venue.mapEmbedUrl) +
          '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="会場アクセスマップ"></iframe>'
        : '<div class="venue-map-placeholder">' +
          "<strong>MAP PLACEHOLDER</strong>" +
          "<span>" +
          escapeHtml(venue.mapPlaceholderText || "アクセスマップ準備中") +
          "</span>" +
          "</div>";

      venueDetails.innerHTML =
        '<div class="venue-info-card ' +
        (venue.isTentative ? "is-skeleton" : "") +
        '">' +
        '<h3 class="venue-hall-title">' +
        escapeHtml(venue.hallNameLine1 || "会場未定") +
        (venue.hallNameLine2 ? "<br />" + escapeHtml(venue.hallNameLine2) : "") +
        "</h3>" +
        (accessItems ? '<ul class="venue-access-list">' + accessItems + "</ul>" : "") +
        (venue.parkingTitle
          ? '<h4 class="venue-parking-title">' + escapeHtml(venue.parkingTitle) + "</h4>"
          : "") +
        (parkingItems ? '<ul class="venue-parking-list">' + parkingItems + "</ul>" : "") +
        "</div>" +
        '<div class="venue-map-panel ' +
        (venue.mapEmbedUrl ? "" : "venue-map-panel--placeholder") +
        '">' +
        '<p class="venue-map-label">アクセスマップ</p>' +
        mapHtml +
        "</div>";
    }

    var timetableEl = document.getElementById("timetable-list");
    if (timetableEl) {
      var rows = venue.timetable || [];
      if (rows.length > 0) {
        timetableEl.innerHTML = rows
          .map(function (item) {
            return (
              '<div class="timetable-row">' +
              '<span class="timetable-time">' +
              escapeHtml(item.time) +
              "</span>" +
              "<span>" +
              escapeHtml(item.label) +
              "</span>" +
              "</div>"
            );
          })
          .join("");
      } else {
        var count = venue.timetablePlaceholderCount || 5;
        var skeletonRows = [];
        for (var i = 0; i < count; i++) {
          skeletonRows.push(
            '<div class="timetable-row is-skeleton">' +
              '<span class="timetable-time">--:-- ～ --:--</span>' +
              "<span>Program Slot #" +
              (i + 1) +
              "（確定次第公開）</span>" +
              "</div>"
          );
        }
        timetableEl.innerHTML = skeletonRows.join("");
      }
    }
  }

  // --------------------------------------------------------------------------
  // 3. Management / Greetings
  // --------------------------------------------------------------------------
  function renderManagement() {
    var mgmt = data.management || {};
    setText("management-subtitle", mgmt.subtitle || "チーフからの挨拶");

    var listEl = document.getElementById("management-list");
    if (!listEl) return;

    var messages = mgmt.messages || [];
    if (messages.length > 0) {
      listEl.innerHTML = messages
        .map(function (item) {
          var photoCard = item.photoUrl
            ? '<div class="greeting-photo-card">' +
              '<img class="greeting-photo-img" src="' +
              escapeHtml(item.photoUrl) +
              '" alt="' +
              escapeHtml(item.name) +
              '" />' +
              '<div class="greeting-caption">' +
              "<strong>" +
              escapeHtml(item.name) +
              "</strong>" +
              "<span>" +
              escapeHtml(item.role) +
              "</span>" +
              "</div>" +
              "</div>"
            : "";
          var paragraphs = (item.paragraphs || [])
            .map(function (p) {
              return "<p>" + escapeHtml(p) + "</p>";
            })
            .join("");
          var signature = item.photoUrl
            ? ""
            : '<p class="greeting-signature"><strong>' +
              escapeHtml(item.name) +
              "</strong><br />" +
              escapeHtml(item.role) +
              "</p>";

          return (
            '<article class="greeting-row' +
            (item.photoUrl ? "" : " greeting-row--text-only") +
            '">' +
            photoCard +
            '<div class="greeting-body">' +
            paragraphs +
            signature +
            "</div>" +
            "</article>"
          );
        })
        .join("");
      return;
    }

    var placeholderCount = mgmt.placeholderCount || 2;
    var placeholders = [];
    for (var i = 0; i < placeholderCount; i++) {
      var roleLabel =
        i === 0 ? "Chief, Hiroshima University E.S.S. (TBA)" : "Organizing Committee / Founder (TBA)";
      placeholders.push(
        '<article class="greeting-row is-skeleton">' +
          '<div class="greeting-photo-card">' +
          '<div class="greeting-photo-placeholder">PHOTO SLOT #' +
          (i + 1) +
          "<br />顔写真掲載枠</div>" +
          '<div class="greeting-caption">' +
          "<strong>Speaker / Chief Name TBA</strong>" +
          "<span>" +
          escapeHtml(roleLabel) +
          "</span>" +
          "</div>" +
          "</div>" +
          '<div class="greeting-body">' +
          "<p>Greeting message placeholder — 大会チーフ・関係者からの挨拶文（日本語または英語）をここに追加できます。</p>" +
          "<p>data/contest-data.js の management.messages にデータを追加すると自動で表示されます。</p>" +
          "</div>" +
          "</article>"
      );
    }
    listEl.innerHTML = placeholders.join("");
  }

  // --------------------------------------------------------------------------
  // 4. Contestants (出演者) — Expandable Skeleton
  // --------------------------------------------------------------------------
  function renderContestants() {
    var contestants = data.contestants || {};
    setText("contestants-subtitle", contestants.subtitle);

    var items = contestants.items || [];
    var isUndecided = items.length === 0;
    renderNoticeBanner(
      "contestants-notice",
      isUndecided,
      "COMING SOON",
      contestants.noticeText || "出演者は決定次第公開いたします。"
    );

    var gridEl = document.getElementById("contestants-grid");
    if (!gridEl) return;

    if (!isUndecided) {
      gridEl.innerHTML = items
        .map(function (c, idx) {
          var displayName = [c.honorific, c.name].filter(Boolean).join(" ");
          var orderLabel = c.order != null ? String(c.order).padStart(2, "0") : "";
          var metaParts = [c.university, c.grade].filter(Boolean);
          return (
            '<article class="contestant-card">' +
            '<span class="contestant-order" aria-label="登壇番号">' +
            escapeHtml(orderLabel) +
            '</span>' +
            "<div>" +
            '<h3 class="contestant-name">' +
            escapeHtml(displayName || "Speaker #" + (idx + 1)) +
            "</h3>" +
            '<p class="contestant-univ">' +
            escapeHtml(metaParts.join(" / ")) +
            "</p>" +
            '<p class="contestant-title">&ldquo;' +
            escapeHtml(c.speechTitle || "") +
            "&rdquo;</p>" +
            "</div>" +
            "</article>"
          );
        })
        .join("");
      return;
    }

    var count = contestants.placeholderCount || 12;
    var slots = [];
    for (var i = 0; i < count; i++) {
      var num = i + 1 < 10 ? "0" + (i + 1) : String(i + 1);
      slots.push(
        '<article class="contestant-card is-skeleton">' +
          '<span class="maple-icon-badge">' +
          mapleIconSvg("#F3A78F") +
          "</span>" +
          "<div>" +
          '<h3 class="contestant-name">Speaker #' +
          num +
          "（未定）</h3>" +
          '<p class="contestant-univ">University / Affiliation TBA</p>' +
          '<p class="contestant-title">&ldquo;Speech Title TBA&rdquo;</p>' +
          "</div>" +
          "</article>"
      );
    }
    gridEl.innerHTML = slots.join("");
  }

  // --------------------------------------------------------------------------
  // 5. Past History / Archive (過去の開催歴) — Expandable Skeleton + Carousel
  // --------------------------------------------------------------------------
  function getRankClass(tier, idx) {
    if (tier === "gold" || idx === 0) return "winner-rank-pill--gold";
    if (tier === "silver" || idx === 1) return "winner-rank-pill--silver";
    return "winner-rank-pill--crimson";
  }

  function bindCarousel(container, slides) {
    var stageEl = container.querySelector(".gallery-stage");
    var thumbs = container.querySelectorAll(".gallery-thumb");
    var prevBtn = container.querySelector(".gallery-arrow--prev");
    var nextBtn = container.querySelector(".gallery-arrow--next");
    if (!stageEl || slides.length === 0) return;

    var currentIndex = 0;

    function updateSlide(nextIdx) {
      currentIndex = (nextIdx + slides.length) % slides.length;
      var slide = slides[currentIndex];
      var mainImg = stageEl.querySelector(".gallery-main-content");
      if (mainImg) {
        if (slide.src) {
          mainImg.innerHTML =
            '<img src="' +
            escapeHtml(slide.src) +
            '" alt="' +
            escapeHtml(slide.caption || "Past Contest Photo") +
            '" />';
        } else {
          mainImg.innerHTML =
            '<div class="gallery-placeholder-slide">' +
            "<span>ARCHIVE PHOTO #" +
            (currentIndex + 1) +
            "（準備中）</span>" +
            "<small>過去の大会写真を data/contest-data.js から追加できます</small>" +
            "</div>";
        }
      }
      for (var i = 0; i < thumbs.length; i++) {
        thumbs[i].classList.toggle("is-active", i === currentIndex);
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        updateSlide(currentIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        updateSlide(currentIndex + 1);
      });
    }
    for (var i = 0; i < thumbs.length; i++) {
      (function (idx) {
        thumbs[idx].addEventListener("click", function () {
          updateSlide(idx);
        });
      })(i);
    }

    updateSlide(0);
  }

  function renderCarouselMarkup(photos, placeholderCount) {
    var slides =
      photos && photos.length > 0
        ? photos
        : Array.apply(null, Array(placeholderCount || 4)).map(function (_, i) {
            return { src: "", caption: "Photo " + (i + 1) };
          });

    var isSkeleton = !photos || photos.length === 0;
    var thumbHtml = slides
      .map(function (s, idx) {
        return "";
      })
      .join("");

    return {
      slides: slides,
      html:
        '<div class="history-gallery">' +
        '<div class="gallery-stage ' +
        (isSkeleton ? "is-skeleton" : "") +
        '">' +
        '<div class="gallery-main-content" style="width:100%;height:100%;"></div>' +
        "</div>" +
        "</div>",
    };
  }

  function renderHistory() {
    var history = data.history || {};
    setText("history-subtitle", history.subtitle);

    var editions = history.editions || [];
    var isUndecided = editions.length === 0;
    renderNoticeBanner(
      "history-notice",
      isUndecided,
      "ARCHIVE TBA",
      history.noticeText || "過去の開催歴は現在掲載準備中です。"
    );

    var container = document.getElementById("history-content");
    if (!container) return;

    if (!isUndecided) {
      var carousels = [];
      container.innerHTML = editions
        .map(function (ed, edIdx) {
          var winnersHtml = (ed.winners || [])
            .map(function (w, idx) {
              return (
                '<article class="winner-card">' +
                '<span class="maple-icon-badge">' +
                mapleIconSvg("#F3A78F") +
                "</span>" +
                '<span class="winner-rank-pill ' +
                getRankClass(w.rankTier, idx) +
                '">' +
                escapeHtml(w.rankLabel) +
                "</span>" +
                '<div class="winner-info">' +
                "<h4>" +
                escapeHtml(w.name) +
                "</h4>" +
                "<p>" +
                escapeHtml(w.university) +
                "</p>" +
                (w.speechTitle
                  ? '<p class="winner-speech">&ldquo;' +
                    escapeHtml(w.speechTitle) +
                    "&rdquo;</p>"
                  : "") +
                "</div>" +
                "</article>"
              );
            })
            .join("");

          var carousel = renderCarouselMarkup(ed.photos || [], 4);
          carousels.push({ index: edIdx, slides: carousel.slides });

          return (
            '<div class="history-edition" data-edition-index="' +
            edIdx +
            '">' +
            '<h3 class="history-edition-title">' +
            escapeHtml(ed.editionTitle) +
            "</h3>" +
            '<div class="winners-stack">' +
            winnersHtml +
            "</div>" +
            carousel.html +
            "</div>"
          );
        })
        .join("");

      carousels.forEach(function (c) {
        var block = container.querySelector('[data-edition-index="' + c.index + '"]');
        if (block) {
          bindCarousel(block, c.slides);
        }
      });
      return;
    }

    var ranks = history.placeholderRanks || [
      "1st Place Winner",
      "2nd Place Winner",
      "3rd Place Winner",
    ];
    var skeletonWinners = ranks
      .map(function (label, idx) {
        return (
          '<article class="winner-card is-skeleton">' +
          '<span class="maple-icon-badge">' +
          mapleIconSvg("#F3A78F") +
          "</span>" +
          '<span class="winner-rank-pill ' +
          getRankClass("", idx) +
          '">' +
          escapeHtml(label) +
          "</span>" +
          '<div class="winner-info">' +
          "<h4>Winner Name TBA（未定）</h4>" +
          "<p>University TBA</p>" +
          '<p class="winner-speech">&ldquo;Winning Speech Title TBA&rdquo;</p>' +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    var skeletonCarousel = renderCarouselMarkup([], history.placeholderGallerySlides || 4);
    container.innerHTML =
      '<div class="history-edition">' +
      '<div class="winners-stack">' +
      skeletonWinners +
      "</div>" +
      skeletonCarousel.html +
      "</div>";

    bindCarousel(container, skeletonCarousel.slides);
  }

  // --------------------------------------------------------------------------
  // 6. Judges (審査員) — Expandable Skeleton
  // --------------------------------------------------------------------------
  function renderJudgeColumn(title, items, placeholderCount) {
    var hasItems = items && items.length > 0;
    var bodyHtml = "";

    if (hasItems) {
      bodyHtml = items
        .map(function (j) {
          return (
            '<article class="judge-item">' +
            '<h4 class="judge-name">' +
            escapeHtml(j.name) +
            "</h4>" +
            '<p class="judge-affiliation">' +
            escapeHtml(j.affiliation) +
            "</p>" +
            "</article>"
          );
        })
        .join("");
    } else {
      var slots = [];
      for (var i = 0; i < (placeholderCount || 2); i++) {
        slots.push(
          '<article class="judge-item is-skeleton">' +
            '<h4 class="judge-name">Judge Name TBA（未定）</h4>' +
            '<p class="judge-affiliation">Affiliation / Title TBA</p>' +
            "</article>"
        );
      }
      bodyHtml = slots.join("");
    }

    return (
      '<div class="judge-column-card">' +
      '<h3 class="judge-column-title">' +
      escapeHtml(title) +
      "</h3>" +
      '<div class="judge-list">' +
      bodyHtml +
      "</div>" +
      "</div>"
    );
  }

  function renderJudges() {
    var judges = data.judges || {};
    var prelim = judges.preliminary || [];
    var finalJ = judges.final || [];
    var isUndecided = prelim.length === 0 && finalJ.length === 0;

    renderNoticeBanner(
      "judges-notice",
      isUndecided,
      "COMING SOON",
      judges.noticeText || "審査員情報は確定次第公開いたします。"
    );

    var columnsEl = document.getElementById("judges-columns");
    if (!columnsEl) return;

    columnsEl.innerHTML =
      renderJudgeColumn(
        judges.preliminaryTitle || "[Preliminary Judges]",
        prelim,
        judges.preliminaryPlaceholderCount || 2
      ) +
      renderJudgeColumn(
        judges.finalTitle || "[Final Judges]",
        finalJ,
        judges.finalPlaceholderCount || 3
      );
  }

  // --------------------------------------------------------------------------
  // 7. Sponsors (スポンサー) — Expandable Skeleton
  // --------------------------------------------------------------------------
  function renderSponsors() {
    var sponsors = data.sponsors || {};
    var tiers = sponsors.tiers || [];
    var hasAnySponsor = tiers.some(function (t) {
      return t.items && t.items.length > 0;
    });

    renderNoticeBanner(
      "sponsors-notice",
      !hasAnySponsor,
      "SPONSORS TBA",
      sponsors.noticeText || "ご協賛企業・団体様を募集中です。"
    );

    var container = document.getElementById("sponsors-tiers");
    if (!container) return;

    container.innerHTML = tiers
      .map(function (tier) {
        var items = tier.items || [];
        var cardsHtml = "";

        if (items.length > 0) {
          cardsHtml = items
            .map(function (s) {
              var inner = s.logoUrl
                ? '<img src="' +
                  escapeHtml(s.logoUrl) +
                  '" alt="' +
                  escapeHtml(s.name) +
                  '" />'
                : '<span class="sponsor-placeholder-title">' +
                  escapeHtml(s.name) +
                  "</span>";

              if (s.url) {
                return (
                  '<a class="sponsor-card" href="' +
                  escapeHtml(s.url) +
                  '" target="_blank" rel="noopener noreferrer">' +
                  inner +
                  "</a>"
                );
              }
              return '<div class="sponsor-card">' + inner + "</div>";
            })
            .join("");
        } else {
          var count = tier.placeholderCount || 2;
          var slots = [];
          for (var i = 0; i < count; i++) {
            slots.push(
              '<div class="sponsor-card is-skeleton">' +
                '<span class="sponsor-placeholder-title">' +
                escapeHtml(tier.title) +
                " #" +
                (i + 1) +
                "</span>" +
                '<span class="sponsor-placeholder-sub">ロゴ掲載枠（未定）</span>' +
                "</div>"
            );
          }
          cardsHtml = slots.join("");
        }

        return (
          '<section class="sponsor-tier">' +
          '<h3 class="sponsor-tier-heading">' +
          escapeHtml(tier.title) +
          "</h3>" +
          '<div class="sponsor-grid ' +
          escapeHtml(tier.columnsClass || "") +
          '">' +
          cardsHtml +
          "</div>" +
          "</section>"
        );
      })
      .join("");
  }

  // --------------------------------------------------------------------------
  // 8. Contact & Footer (お問い合わせ) — Expandable Skeleton
  // --------------------------------------------------------------------------
  function snsIconSvg(platform) {
    if (platform === "instagram") {
      return (
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' +
        '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>' +
        '<path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>' +
        '<line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>' +
        "</svg>"
      );
    } else if (platform === "youtube") {
      return (
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8z"/>' +
        '<path d="M9.6 15.6V8.4L15.8 12z" fill="#4f1d0e"/>' +
        "</svg>"
      );
    }
    return (
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
      '<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>' +
      "</svg>"
    );
  }

  function renderContactFooter() {
    var ev = data.event || {};
    var contact = data.contact || {};

    setText("footer-title-line1", ev.titleLine1);
    setText("footer-title-line2", ev.titleLine2);
    setText("footer-title-line3", ev.titleLine3);
    setText("footer-organizer", ev.organizerFooter);
    setText("footer-email-label", contact.emailLabel || "お問い合わせ：");
    setText("footer-sns-heading", contact.snsHeading || "SNS | Social Media");

    var emailValEl = document.getElementById("footer-email-value");
    if (emailValEl) {
      if (contact.email) {
        emailValEl.innerHTML =
          '<a href="mailto:' +
          escapeHtml(contact.email) +
          '">' +
          escapeHtml(contact.email) +
          "</a>";
      } else {
        emailValEl.textContent = contact.emailPlaceholder || "準備中（窓口確定次第公開）";
      }
    }

    var inquiryShell = document.getElementById("footer-inquiry-shell");
    if (inquiryShell) {
      if (contact.isUndecided || !contact.email) {
        inquiryShell.classList.remove("is-hidden");
        inquiryShell.innerHTML =
          '<p class="footer-inquiry-text">' +
          '<span class="tba-badge" style="background:#F9C5B4;color:#4F1D0E;margin-right:8px;">CONTACT TBA</span>' +
          escapeHtml(
            contact.inquiryNote ||
              "お問い合わせ窓口は現在準備中です。確定次第こちらに連絡先・フォームを公開します。"
          ) +
          "</p>";
      } else {
        inquiryShell.classList.add("is-hidden");
      }
    }

    var snsList = document.getElementById("footer-sns-list");
    if (snsList) {
      snsList.innerHTML = (contact.socialLinks || [])
        .map(function (sns) {
          var content = sns.url
            ? '<a href="' +
              escapeHtml(sns.url) +
              '" target="_blank" rel="noopener noreferrer">' +
              escapeHtml(sns.handle || sns.label) +
              "</a>"
            : '<span class="sns-placeholder">' +
              escapeHtml(sns.label) +
              "：" +
              escapeHtml(sns.handle || "準備中") +
              "</span>";

          return (
            '<li class="sns-item">' +
            '<span class="sns-icon">' +
            snsIconSvg(sns.platform) +
            "</span>" +
            content +
            "</li>"
          );
        })
        .join("");
    }
  }

  // --------------------------------------------------------------------------
  // 9. Navigation & Active Section Highlighting
  // --------------------------------------------------------------------------
  function initNavigation() {
    var navToggle = document.getElementById("nav-toggle");
    var mainNav = document.getElementById("main-nav");
    var navLinks = document.querySelectorAll(".nav-link");

    if (navToggle && mainNav) {
      navToggle.addEventListener("click", function () {
        var expanded = navToggle.getAttribute("aria-expanded") === "true";
        navToggle.setAttribute("aria-expanded", String(!expanded));
        mainNav.classList.toggle("is-open", !expanded);
      });

      navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
          navToggle.setAttribute("aria-expanded", "false");
          mainNav.classList.remove("is-open");
        });
      });
    }

    var sections = ["home", "venue", "management", "contestants", "history", "judges", "sponsors", "contact"]
      .map(function (id) {
        return document.getElementById(id);
      })
      .filter(Boolean);

    function setActiveLink(id) {
      navLinks.forEach(function (link) {
        link.classList.toggle("is-active", link.getAttribute("data-section") === id);
      });
    }

    function updateActiveOnScroll() {
      var scrollBottom = window.scrollY + window.innerHeight;
      var docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 40) {
        setActiveLink("contact");
        return;
      }

      var headerOffset = 110;
      var currentId = "home";
      for (var i = 0; i < sections.length; i++) {
        var rect = sections[i].getBoundingClientRect();
        if (rect.top <= headerOffset) {
          currentId = sections[i].id;
        }
      }
      setActiveLink(currentId);
    }

    window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
    updateActiveOnScroll();
  }

  // Elegant falling maple leaves
  function createFallingMapleLeaves() {
    if (document.querySelector(".falling-leaves")) return;

    var container = document.createElement("div");
    container.className = "falling-leaves";
    container.setAttribute("aria-hidden", "true");

    var leafSvg =
      '<svg viewBox="0 0 64 64" aria-hidden="true">' +
      '<path d="M32 4 L36 16 L47 9 L43 21 L57 20 L47 29 L56 38 L43 37 L47 50 L35 42 L32 58 L29 42 L17 50 L21 37 L8 38 L17 29 L7 20 L21 21 L17 9 L28 16 Z" fill="currentColor"/>' +
      '<path d="M32 11 L32 49" fill="none" stroke="rgba(255,245,230,.55)" stroke-width="1.2"/>' +
      '</svg>';

    for (var i = 0; i < 16; i++) {
      var leaf = document.createElement("span");
      leaf.className = "falling-leaf";
      leaf.innerHTML = leafSvg;
      leaf.style.setProperty("--left", (4 + ((i * 37) % 92)) + "%");
      leaf.style.setProperty("--delay", (-8 - ((i * 2.7) % 24)) + "s");
      leaf.style.setProperty("--duration", (16 + (i % 7) * 2.2) + "s");
      leaf.style.setProperty("--size", (10 + (i % 5) * 3) + "px");
      leaf.style.setProperty("--sway", (-90 + (i % 6) * 34) + "px");
      leaf.style.setProperty("--rotate", (i % 2 ? 180 : 360) + "deg");
      leaf.style.setProperty("--leaf-color", i % 3 === 0 ? "#b83a25" : i % 3 === 1 ? "#d56a3b" : "#8f2f20");
      container.appendChild(leaf);
    }

    document.body.appendChild(container);
  }

  // Boot
  createFallingMapleLeaves();
  renderEventHeaderAndHero();
  renderVenueAndTimetable();
  renderManagement();
  renderContestants();
  renderHistory();
  renderJudges();
  renderSponsors();
  renderContactFooter();
  initNavigation();
})();
