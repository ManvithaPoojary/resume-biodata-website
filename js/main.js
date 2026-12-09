/**
 * Team Portfolio & Biodata Platform - Main JavaScript & jQuery
 * Demonstrates:
 *  - jQuery $(document).ready()
 *  - Click event handling & show/hide interactions (slideToggle)
 *  - Smooth scrolling
 *  - Scroll-triggered reveal animations
 *  - Mobile navigation toggle & active link state management
 *  - Scroll-to-top button & Print functionality (window.print)
 */

(function () {
  'use strict';

  // Ensure reveal items are never permanently hidden if jQuery is unavailable
  if (typeof window.jQuery === 'undefined') {
    document.addEventListener('DOMContentLoaded', function () {
      var items = document.querySelectorAll('.reveal-item');
      items.forEach(function (el) {
        el.classList.add('is-visible');
      });

      var printButtons = document.querySelectorAll('.print-doc-btn');
      printButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          window.print();
        });
      });
    });
    return;
  }

  $(document).ready(function () {
    var $window = $(window);
    var $navMenu = $('#navMenu');
    var $navToggle = $('#navToggle');
    var $scrollTopBtn = $('#scrollTopBtn');

    /* ----------------------------------------------------------------------
       1. Mobile Navigation Menu Toggle
       ---------------------------------------------------------------------- */
    $navToggle.on('click', function () {
      var isExpanded = $(this).attr('aria-expanded') === 'true';
      $(this).attr('aria-expanded', String(!isExpanded));
      $navMenu.toggleClass('is-open');
    });

    // Close mobile menu when a navigation link is clicked
    $('.nav-link').on('click', function () {
      if ($navMenu.hasClass('is-open')) {
        $navMenu.removeClass('is-open');
        $navToggle.attr('aria-expanded', 'false');
      }
    });

    /* ----------------------------------------------------------------------
       2. Dynamic Active Navigation States
       ---------------------------------------------------------------------- */
    function updateActiveNavLink() {
      var currentPath = window.location.pathname;
      var isHomePage =
        currentPath.endsWith('/') ||
        currentPath.endsWith('index.html') ||
        currentPath.indexOf('/pages/') === -1;

      if (!isHomePage) {
        // On subpages, highlight "Our Members" as the active parent section
        $('.nav-link').removeClass('active');
        $('.nav-link[data-nav="members"]').addClass('active');
        return;
      }

      // On home page, update active state based on scroll position
      var scrollPos = $window.scrollTop() + 140;
      var $membersSection = $('#members');
      var $aboutSection = $('#about');

      $('.nav-link').removeClass('active');

      if ($aboutSection.length && scrollPos >= $aboutSection.offset().top) {
        $('.nav-link[data-nav="about"]').addClass('active');
      } else if ($membersSection.length && scrollPos >= $membersSection.offset().top) {
        $('.nav-link[data-nav="members"]').addClass('active');
      } else {
        $('.nav-link[data-nav="home"]').addClass('active');
      }
    }

    /* ----------------------------------------------------------------------
       3. jQuery Smooth Scrolling for In-Page Anchor Links
       ---------------------------------------------------------------------- */
    $('a[href^="#"]').on('click', function (event) {
      var targetId = $(this).attr('href');
      if (targetId.length > 1) {
        var $target = $(targetId);
        if ($target.length) {
          event.preventDefault();
          var offsetTop = $target.offset().top - 74;
          $('html, body').animate(
            { scrollTop: offsetTop },
            500
          );
        }
      }
    });

    /* ----------------------------------------------------------------------
       4. Member Profile Card Click Navigation (Home Page)
       ---------------------------------------------------------------------- */
    $('.member-card').on('click', function (event) {
      // Do not override clicks on explicit buttons/links inside the card
      if ($(event.target).closest('a, button').length) {
        return;
      }
      var resumeUrl = $(this).data('resume-url');
      if (resumeUrl) {
        window.location.href = resumeUrl;
      }
    });

    // Keyboard accessibility for clickable cards
    $('.member-card').on('keydown', function (event) {
      if (event.key === 'Enter' && !$(event.target).closest('a, button').length) {
        var resumeUrl = $(this).data('resume-url');
        if (resumeUrl) {
          window.location.href = resumeUrl;
        }
      }
    });

    /* ----------------------------------------------------------------------
       5. jQuery Reveal Animations on Load & Scroll
       ---------------------------------------------------------------------- */
    function revealVisibleItems() {
      var windowBottom = $window.scrollTop() + $window.height() - 30;
      $('.reveal-item').each(function () {
        var $item = $(this);
        if (!$item.hasClass('is-visible') && $item.offset().top <= windowBottom) {
          $item.addClass('is-visible');
        }
      });
    }

    /* ----------------------------------------------------------------------
       6. jQuery Show/Hide Section Toggle (Resume & Biodata Cards)
       ---------------------------------------------------------------------- */
    $('.section-toggle-btn').on('click', function () {
      var $btn = $(this);
      var $card = $btn.closest('.doc-card');
      var $content = $card.find('.collapsible-content');
      var isHidden = $btn.attr('aria-expanded') === 'false';

      $content.stop(true, true).slideToggle(240);
      $btn.attr('aria-expanded', String(isHidden));
      $btn.text(isHidden ? 'Hide' : 'Show');
    });

    /* ----------------------------------------------------------------------
       7. Scroll-to-Top Button Visibility & Click Handler
       ---------------------------------------------------------------------- */
    function toggleScrollTopButton() {
      if ($window.scrollTop() > 280) {
        $scrollTopBtn.fadeIn(200).css('display', 'flex');
      } else {
        $scrollTopBtn.fadeOut(200);
      }
    }

    $scrollTopBtn.on('click', function () {
      $('html, body').animate({ scrollTop: 0 }, 450);
    });

    /* ----------------------------------------------------------------------
       8. Print Resume / Print Biodata Button (window.print)
       ---------------------------------------------------------------------- */
    $('.print-doc-btn').on('click', function () {
      window.print();
    });

    /* ----------------------------------------------------------------------
       Initialize & Bind Scroll Events
       ---------------------------------------------------------------------- */
    revealVisibleItems();
    updateActiveNavLink();
    toggleScrollTopButton();

    $window.on('scroll', function () {
      revealVisibleItems();
      updateActiveNavLink();
      toggleScrollTopButton();
    });
  });
})();
