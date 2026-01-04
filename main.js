$('.mobile-hide').hide();

$('.mobile-menu').hide();

$('.mobile-show').click(function(){
  $('.mobile-menu').slideDown();
  $('.mobile-show').hide();
  $('.mobile-hide').show();
});

$('.mobile-hide').click(function(){
  $('.mobile-menu').slideUp();
  $('.mobile-show').show();
  $('.mobile-hide').hide();
});

$('.click-menu').click(function(){
  $('.mobile-menu').slideUp();
  $('.mobile-show').show();
  $('.mobile-hide').hide();
});

// Scroll animation & progress fill
$(window).scroll(function() {
    $('.fade-right, .fade-left, .fade-up').each(function() {
        let elementTop = $(this).offset().top;
        let windowBottom = $(window).scrollTop() + $(window).height();

        if (windowBottom > elementTop + 100 && !$(this).hasClass('show')) {
            $(this).addClass('show');

            // Fill progress bars inside this container
            $(this).find('.progress-bar').each(function() {
                let percent = $(this).data('percent');
                $(this).css('width', percent + '%');
            });
        }
    });
});

