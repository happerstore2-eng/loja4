/* Visual-only cart gifts + upsell price sort. Never touches cart state or checkout. */
(function () {
  var minus = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-minus w-3 h-3"><path d="M5 12h14"></path></svg>';
  var plus = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus w-3 h-3"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>';

  var GIFTS = [
    {
      MARK: 'data-lv-gift',
      /* LV Alma BB — matches "Louis Vuitton Alma BB Bag", "Louis Vuitton Alma BB", "louis-vuitton-alma-bb-bag" */
      BAG_PATTERNS: ['louis vuitton alma bb'],
      IMG: '/assets/lv-gift/lv-earrings.webp',
      GIFT_LABEL: 'LV Monogram Earrings',
      TEST_ID: 'lv-monogram-earrings-gift'
    },
    {
      MARK: 'data-ch25-gift',
      /* Chanel 25 Mini — matches "Chanel 25 Mini", "chanel-25-mini", "Mini Bag 25" (b25-blk / b25-wht etc) */
      BAG_PATTERNS: ['chanel 25 mini', 'chanel-25-mini', 'mini bag 25'],
      IMG: '/assets/lv-gift/ch-earrings.png',
      GIFT_LABEL: 'Chanel CC Crystal Earrings',
      TEST_ID: 'chanel-cc-crystal-earrings-gift'
    }
  ];

  function makeGiftLi(g) {
    var li = document.createElement('li');
    li.setAttribute(g.MARK, '1');
    li.setAttribute('data-testid', g.TEST_ID);
    li.className = 'flex gap-4 px-5 py-5';
    li.innerHTML =
      '<div class="w-16 h-20 bg-neutral-100 shrink-0 overflow-hidden rounded-sm flex items-center justify-center">' +
      '<img src="' + g.IMG + '" alt="' + g.GIFT_LABEL + '" class="w-full h-full object-contain mix-blend-multiply"></div>' +
      '<div class="flex-1 min-w-0"><div class="min-w-0 mb-1">' +
      '<p class="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-0.5">Free gift</p>' +
      '<p class="font-serif text-sm leading-tight">' + g.GIFT_LABEL + '</p></div>' +
      '<div class="flex items-baseline gap-2 mb-3 mt-1.5"><span class="text-sm font-semibold">FREE</span></div>' +
      '<div class="inline-flex items-center border border-input rounded-full" aria-label="Quantity 1">' +
      '<span class="w-8 h-8 inline-flex items-center justify-center text-muted-foreground" aria-hidden="true">' + minus + '</span>' +
      '<span class="w-8 text-center text-xs font-medium">1</span>' +
      '<span class="w-8 h-8 inline-flex items-center justify-center text-muted-foreground" aria-hidden="true">' + plus + '</span>' +
      '</div></div>';
    return li;
  }

  function liMatchesGift(li, g) {
    if (li.hasAttribute(g.MARK)) return false;
    var img = li.querySelector('img');
    var altText = img ? (img.getAttribute('alt') || '').toLowerCase() : '';
    var allText = li.textContent.toLowerCase();
    for (var i = 0; i < g.BAG_PATTERNS.length; i++) {
      var pat = g.BAG_PATTERNS[i].toLowerCase();
      if (altText.indexOf(pat) !== -1 || allText.indexOf(pat) !== -1) return true;
    }
    return false;
  }

  function getGiftConfig(li) {
    for (var i = 0; i < GIFTS.length; i++) {
      if (liMatchesGift(li, GIFTS[i])) return GIFTS[i];
    }
    return null;
  }

  function isAnyGiftLi(li) {
    for (var i = 0; i < GIFTS.length; i++) {
      if (li.hasAttribute(GIFTS[i].MARK)) return true;
    }
    return false;
  }

  function getPriceFromLi(li) {
    var ps = li.querySelectorAll('p, span');
    for (var i = 0; i < ps.length; i++) {
      var txt = ps[i].textContent.trim();
      var m = txt.match(/\$[\d,]+(?:\.\d{2})?/);
      if (m) return parseFloat(m[0].replace(/[$,]/g, ''));
    }
    return 0;
  }

  function boxOf(li, ul) {
    var p = li.parentNode;
    return (p && p !== ul && p.parentNode === ul) ? p : li;
  }

  /* ── GIFTS SYNC ── */
  function syncGifts() {
    var ul = document.querySelector('aside ul');
    if (!ul) return;
    // 1. Remove stale gift items
    for (var i = 0; i < GIFTS.length; i++) {
      var giftEls = ul.querySelectorAll('[' + GIFTS[i].MARK + ']');
      for (var k = 0; k < giftEls.length; k++) { giftEls[k].remove(); }
    }
    // 2. Collect ALL real (non-gift) LIs — includes bags without gifts too
    var allLis = ul.querySelectorAll('li');
    var allRealItems = [];
    var bagItems = [];
    for (var i = 0; i < allLis.length; i++) {
      var li = allLis[i];
      if (isAnyGiftLi(li)) continue;
      var price = getPriceFromLi(li);
      var gc = getGiftConfig(li);
      allRealItems.push({ el: li, price: price, gc: gc });
      if (gc) bagItems.push({ el: li, price: price, gc: gc });
    }
    // 3. Sort ALL real items by price descending (most expensive bag first)
    allRealItems.sort(function(a, b) { return b.price - a.price; });
    // 4. Re-order real items in DOM by price DESC.
    // Move React's wrapper (div.contents) together with the LI, never the LI alone,
    // otherwise React loses the LI and it stays on screen after removal.
    for (var i = 0; i < allRealItems.length; i++) {
      ul.appendChild(boxOf(allRealItems[i].el, ul));
    }
    // 5. Insert gift after each matching bag (now in correct order)
    for (var i = 0; i < allRealItems.length; i++) {
      var item = allRealItems[i];
      if (item.gc) {
        var box = boxOf(item.el, ul);
        ul.insertBefore(makeGiftLi(item.gc), box.nextSibling);
      }
    }
  }

  /* ── UPSELL PRICE SORT ── */
  function parseUpsellPrice(el) {
    /* Price is in a <span class="text-xs font-semibold"> — look for $NNN or $N,NNN */
    var txt = el.textContent;
    var m = txt.match(/\$([\d,]+)/);
    return m ? parseFloat(m[1].replace(/,/g, '')) : 0;
  }

  function doSortUpsell() {
    var scroll = document.getElementById('luxury-upsell-scroll');
    if (!scroll) return false;
    var cards = Array.prototype.slice.call(scroll.children);
    if (cards.length < 2) return false;
    /* Check that at least one card has a price — if not, cards aren't ready yet */
    var hasPrices = false;
    for (var i = 0; i < cards.length; i++) {
      if (parseUpsellPrice(cards[i]) > 0) { hasPrices = true; break; }
    }
    if (!hasPrices) return false;
    cards.sort(function(a, b) { return parseUpsellPrice(b) - parseUpsellPrice(a); });
    var already = true;
    for (var i = 0; i < cards.length; i++) {
      if (scroll.children[i] !== cards[i]) { already = false; break; }
    }
    if (already) return true;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < cards.length; i++) frag.appendChild(cards[i]);
    scroll.appendChild(frag);
    /* Reset scroll to start so the most expensive card is visible first */
    scroll.scrollLeft = 0;
    return true;
  }

  /* Retry sortUpsell up to ~2s — upsell prices may render asynchronously */
  var upsellRetryTimer = null;
  var upsellRetryCount = 0;
  var UPSELL_MAX_RETRIES = 10;
  function sortUpsell() {
    if (upsellRetryTimer) { clearTimeout(upsellRetryTimer); upsellRetryTimer = null; }
    upsellRetryCount = 0;
    function attempt() {
      var done = false;
      try { done = doSortUpsell(); } catch(e) {}
      if (!done && upsellRetryCount < UPSELL_MAX_RETRIES) {
        upsellRetryCount++;
        upsellRetryTimer = setTimeout(attempt, 200);
      }
    }
    attempt();
  }

  /* ── SCHEDULER ── */
  var giftQueued = false, upsellQueued = false;
  function schedule() {
    if (!giftQueued) {
      giftQueued = true;
      requestAnimationFrame(function() { giftQueued = false; try { syncGifts(); } catch(e){} });
    }
    if (!upsellQueued) {
      upsellQueued = true;
      requestAnimationFrame(function() { upsellQueued = false; try { sortUpsell(); } catch(e){} });
    }
  }

  /* ── RESET UPSELL SCROLL when cart opens ── */
  /* Watch for the aside becoming visible (translate-x-0 class added) */
  var lastCartOpen = false;
  function checkCartOpen() {
    var aside = document.querySelector('aside');
    var isOpen = aside && aside.getAttribute('aria-hidden') === 'false';
    if (isOpen && !lastCartOpen) {
      /* Cart just opened — reset upsell scroll to start after sort */
      lastCartOpen = true;
      setTimeout(function() {
        var scroll = document.getElementById('luxury-upsell-scroll');
        if (scroll) scroll.scrollLeft = 0;
      }, 50);
      setTimeout(function() {
        var scroll = document.getElementById('luxury-upsell-scroll');
        if (scroll) scroll.scrollLeft = 0;
      }, 300);
    } else if (!isOpen) {
      lastCartOpen = false;
    }
  }

  function start() {
    new MutationObserver(function(mutations) {
      schedule();
      checkCartOpen();
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-hidden', 'class'] });
    schedule();
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
