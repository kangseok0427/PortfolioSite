$(document).ready(function () {

  /* ==========================================
     1. 스크롤 진행바
  ========================================== */
  $(window).on('scroll', function () {
    const scrollTop = $(this).scrollTop();
    const docHeight = $(document).height() - $(this).height();
    const progress = (scrollTop / docHeight) * 100;
    $('#scroll-progress').css('width', progress + '%');
  });

  /* ==========================================
     2. 타이핑 애니메이션
  ========================================== */
  const phrases = [
    'LLM 에이전트부터 실시간 AI 시스템까지.',
    '아이디어를 직접 만들어 증명하는 개발자입니다.',
    'Python · Java · C# · Unity · LangGraph',
  ];
  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  const typingEl = $('#typing-text');

  function type() {
    const current = phrases[phraseIdx];
    if (isDeleting) {
      typingEl.text(current.substring(0, charIdx - 1));
      charIdx--;
    } else {
      typingEl.text(current.substring(0, charIdx + 1));
      charIdx++;
    }

    let delay = isDeleting ? 40 : 70;

    if (!isDeleting && charIdx === current.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      delay = 300;
    }
    setTimeout(type, delay);
  }
  setTimeout(type, 1000);

  /* ==========================================
     3. 네비 활성화 + 스크롤
  ========================================== */
  const sections = $('section[id]');
  const navLinks = $('.nav-links a');

  $(window).on('scroll', function () {
    let current = '';
    sections.each(function () {
      if ($(window).scrollTop() >= $(this).offset().top - 200) {
        current = $(this).attr('id');
      }
    });
    navLinks.each(function () {
      $(this).toggleClass('active', $(this).attr('href') === '#' + current);
    });
  });

  /* ==========================================
     4. 스크롤 reveal 애니메이션
  ========================================== */
  function checkReveal() {
    $('.reveal').each(function (i) {
      const top = $(this).offset().top;
      const windowBottom = $(window).scrollTop() + $(window).height();
      if (top < windowBottom - 60) {
        const el = $(this);
        setTimeout(function () { el.addClass('visible'); }, i * 80);
      }
    });
  }
  $(window).on('scroll', checkReveal);
  checkReveal();

  /* ==========================================
     5. 스킬 필터
  ========================================== */
  $('.filter-btn').on('click', function () {
    const filter = $(this).data('filter');
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');

    if (filter === 'all') {
      $('.skill-group').each(function () {
        $(this).stop(true).slideDown(300);
      });
    } else {
      $('.skill-group').each(function () {
        if ($(this).data('category') === filter) {
          $(this).stop(true).slideDown(300);
        } else {
          $(this).stop(true).slideUp(300);
        }
      });
    }
  });

  /* ==========================================
     6. 프로젝트 카드 모달
  ========================================== */
  $('.project-card').on('click', function () {
    const modalId = $(this).data('modal');
    $('#' + modalId).fadeIn(250);
    $('#modal-overlay').fadeIn(250);
    $('body').css('overflow', 'hidden');
  });

  function closeModal() {
    $('.modal').fadeOut(200);
    $('#modal-overlay').fadeOut(200);
    $('body').css('overflow', '');
  }

  $('#modal-overlay').on('click', closeModal);
  $(document).on('click', '.modal-close', closeModal);
  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  /* ==========================================
     7. Contact 폼 유효성 검사
  ========================================== */
  $('#contact-form').on('submit', function (e) {
    e.preventDefault();
    let valid = true;

    // 이름
    if ($('#name').val().trim() === '') {
      $('#name').addClass('input-error');
      $('#name-error').fadeIn(200);
      valid = false;
    } else {
      $('#name').removeClass('input-error');
      $('#name-error').fadeOut(200);
    }

    // 이메일
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test($('#email').val().trim())) {
      $('#email').addClass('input-error');
      $('#email-error').fadeIn(200);
      valid = false;
    } else {
      $('#email').removeClass('input-error');
      $('#email-error').fadeOut(200);
    }

    // 메시지
    if ($('#message').val().trim() === '') {
      $('#message').addClass('input-error');
      $('#message-error').fadeIn(200);
      valid = false;
    } else {
      $('#message').removeClass('input-error');
      $('#message-error').fadeOut(200);
    }

    if (valid) {
      $('#submit-btn').text('전송 중...').prop('disabled', true);
      setTimeout(function () {
        $('#form-success').fadeIn(300);
        $('#contact-form')[0].reset();
        $('#submit-btn').text('전송하기').prop('disabled', false);
        setTimeout(function () { $('#form-success').fadeOut(300); }, 3000);
      }, 800);
    }
  });

  // 입력 시 에러 해제
  $('input, textarea').on('input', function () {
    $(this).removeClass('input-error');
    $(this).next('.form-error').fadeOut(200);
  });

});
