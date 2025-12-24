$(document).ready(function () {
    $('#cta-button').addClass('about-btn');
    $('.btn-section').hover(
        function () {
            $('.btn-line-before').css('display', 'none');
            $('.btn-line-after').css('display', 'inline-block');
        },
        function () {
            $('.btn-line-before').css('display', 'inline-block');
            $('.btn-line-after').css('display', 'none');
        }
    )
    $('#close').click(function(){
        $('#blog-cta').addClass('close-div');
    })
});
$(window).scroll(function () {
    if ($(this).scrollTop() < 300) {
        $('#cta-button').addClass('about-btn');
    }
})