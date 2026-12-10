document.addEventListener('DOMContentLoaded', function () {

  /*
  ========================================
  MOBILE NAVIGATION
  ========================================

  The mobile navigation is now controlled
  by _includes/header.html.

  No additional hamburger button is
  created here.
  */


  /*
  ========================================
  SMOOTH SCROLL FOR ANCHOR LINKS
  ========================================
  */

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {

    anchor.addEventListener('click', function (e) {

      const targetId = this.getAttribute('href');

      if (!targetId || targetId === '#') {
        return;
      }

      const targetElement = document.querySelector(targetId);

      if (targetElement) {

        e.preventDefault();

        window.scrollTo({
          top: targetElement.getBoundingClientRect().top
            + window.pageYOffset - 70,
          behavior: 'smooth'
        });

      }

    });

  });


  /*
  ========================================
  GALLERY IMAGE LIGHTBOX
  ========================================
  */

  const galleryItems = document.querySelectorAll('.gallery-item img');

  if (galleryItems.length > 0) {

    // Create lightbox container

    const lightbox = document.createElement('div');

    lightbox.classList.add('lightbox');


    // Create lightbox image

    const lightboxImg = document.createElement('img');

    lightboxImg.alt = 'Expanded gallery image';


    // Create close button

    const lightboxClose = document.createElement('span');

    lightboxClose.innerHTML = '&times;';

    lightboxClose.classList.add('lightbox-close');

    lightboxClose.setAttribute('role', 'button');

    lightboxClose.setAttribute('aria-label', 'Close image');


    // Add elements to lightbox

    lightbox.appendChild(lightboxImg);

    lightbox.appendChild(lightboxClose);

    document.body.appendChild(lightbox);


    /*
    ========================================
    LIGHTBOX STYLES
    ========================================
    */

    const lightboxStyle = document.createElement('style');

    lightboxStyle.textContent = `

      .lightbox {
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.9);
        z-index: 1000;
        justify-content: center;
        align-items: center;
      }

      .lightbox.active {
        display: flex;
      }

      .lightbox img {
        max-width: 90%;
        max-height: 90%;
        object-fit: contain;
      }

      .lightbox-close {
        position: absolute;
        top: 20px;
        right: 30px;
        color: white;
        font-size: 40px;
        font-weight: bold;
        cursor: pointer;
      }

    `;

    document.head.appendChild(lightboxStyle);


    /*
    ========================================
    OPEN LIGHTBOX
    ========================================
    */

    galleryItems.forEach(function (img) {

      img.style.cursor = 'pointer';

      img.addEventListener('click', function () {

        lightboxImg.src = this.src;

        lightboxImg.alt = this.alt || 'Expanded gallery image';

        lightbox.classList.add('active');

        document.body.style.overflow = 'hidden';

      });

    });


    /*
    ========================================
    CLOSE LIGHTBOX
    ========================================
    */

    function closeLightbox() {

      lightbox.classList.remove('active');

      document.body.style.overflow = '';

    }


    // Close using the X button

    lightboxClose.addEventListener('click', closeLightbox);


    // Close by clicking outside the image

    lightbox.addEventListener('click', function (e) {

      if (e.target === lightbox) {

        closeLightbox();

      }

    });


    // Close using Escape key

    document.addEventListener('keydown', function (e) {

      if (e.key === 'Escape') {

        closeLightbox();

      }

    });

  }

});
