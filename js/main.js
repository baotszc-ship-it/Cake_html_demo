/**
 * 蒔糖室 Si Tong Patisserie — 共用前端互動與 GTM dataLayer 追蹤腳本
 * -----------------------------------------------------------------
 * 1. 手機版漢堡選單開關
 * 2. 產品頁分類篩選
 * 3. 產品尺寸與價錢切換（同步更新 WhatsApp 預填落單訊息）
 * 4. GTM dataLayer 事件追蹤：whatsapp_click（供 GA4 接收）
 */

(function () {
  'use strict';

  // 確保 dataLayer 已初始化（配合 GTM 使用）
  window.dataLayer = window.dataLayer || [];

  // 設定 WhatsApp 聯絡號碼（正式上線時請將 xxxx 改為實際 4 位尾數）
  var WHATSAPP_NUMBER = '8526542xxxx';

  /**
   * 1. 手機版導覽列切換
   */
  var menuToggle = document.getElementById('menu-toggle');
  var navLinks = document.getElementById('nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      var isOpen = navLinks.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // 點擊連結後自動收合手機選單
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /**
   * 2. 產品頁分類篩選
   */
  var filterButtons = document.querySelectorAll('.filter-btn');
  var productCards = document.querySelectorAll('.product-card[data-category]');

  if (filterButtons.length > 0 && productCards.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selectedCategory = btn.getAttribute('data-filter');

        filterButtons.forEach(function (b) {
          b.classList.remove('active');
        });
        btn.classList.add('active');

        productCards.forEach(function (card) {
          var cardCategory = card.getAttribute('data-category');
          if (selectedCategory === 'all' || cardCategory === selectedCategory) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  /**
   * 3. 產品尺寸與價錢切換，並同步更新 WhatsApp 落單連結
   */
  var sizeButtons = document.querySelectorAll('.size-btn');

  sizeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = btn.closest('.product-card');
      if (!card) return;

      // 更新同張卡片內的按鈕狀態
      card.querySelectorAll('.size-btn').forEach(function (b) {
        b.classList.remove('active');
      });
      btn.classList.add('active');

      var sizeLabel = btn.getAttribute('data-size') || '';
      var priceValue = btn.getAttribute('data-price') || '';
      var productName = card.getAttribute('data-product-name') || '手工蛋糕';

      // 更新畫面顯示價錢
      var priceEl = card.querySelector('.product-price');
      if (priceEl && priceValue) {
        priceEl.textContent = 'HK$' + priceValue;
      }

      // 同步更新 WhatsApp 落單連結與 data 屬性
      var waBtn = card.querySelector('.wa-order-btn');
      if (waBtn) {
        var message =
          '你好！我想向蒔糖室訂購「' +
          productName +
          '」（' +
          sizeLabel +
          '，HK$' +
          priceValue +
          '），請問邊日可以預約自取／交收？';
        waBtn.setAttribute(
          'href',
          'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message)
        );
        waBtn.setAttribute('data-product-size', sizeLabel);
        waBtn.setAttribute('data-product-price', priceValue);
      }
    });
  });

  /**
   * 4. GTM dataLayer 事件推送：whatsapp_click
   * 監聽所有指向 wa.me 的連結點擊，方便在 GTM 設定 Custom Event「whatsapp_click」傳送至 GA4
   */
  document.addEventListener('click', function (event) {
    var link = event.target.closest('a[href*="wa.me"]');
    if (!link) return;

    var buttonLocation = link.getAttribute('data-wa-location') || 'unknown';
    var productName = link.getAttribute('data-product-name') || 'general_inquiry';
    var productSize = link.getAttribute('data-product-size') || '';
    var productPrice = link.getAttribute('data-product-price') || '';

    window.dataLayer.push({
      event: 'whatsapp_click',
      whatsapp_number: WHATSAPP_NUMBER,
      button_location: buttonLocation,
      product_name: productName,
      product_size: productSize,
      product_price: productPrice ? Number(productPrice) : undefined,
      currency: productPrice ? 'HKD' : undefined,
      page_path: window.location.pathname,
      page_title: document.title
    });
  });
})();
