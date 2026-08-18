// OluwatoyinBeddings — main.js
// Handles mobile nav toggle only. No frameworks, no build step.

document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');

  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var isOpen = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close menu when a link is tapped (mobile)
    links.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Contact form -> pre-filled WhatsApp message (no backend needed)
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('cf-name').value.trim();
      var phone = document.getElementById('cf-phone').value.trim();
      var interest = document.getElementById('cf-interest').value;
      var message = document.getElementById('cf-message').value.trim();

      var text = 'Hi Oluwatoyin Beddings, my name is ' + name +
        ' (' + phone + '). I am interested in: ' + interest +
        '. ' + message;

      var whatsappUrl = 'https://wa.me/2348024605457?text=' + encodeURIComponent(text);
      window.open(whatsappUrl, '_blank', 'noopener');
    });
  }

  // Product detail: thumbnail selection swaps the main image
  var thumbs = document.querySelectorAll('.pd-thumbs button');
  var mainImage = document.getElementById('pdMainImage');
  if (thumbs.length) {
    thumbs.forEach(function (t) {
      t.addEventListener('click', function () {
        thumbs.forEach(function (other) { other.classList.remove('is-active'); });
        t.classList.add('is-active');
        var full = t.getAttribute('data-full');
        if (mainImage && full) { mainImage.src = full; }
      });
    });
  }
});
