$(function() {
    
    
    const $menu = $(".mobile-menu");
    const $burger = $(".header-burger");
    const $overlay = $(".mobile-menu-overlay");
    const $body = $("body");

    function toggleMenu() {
        $burger.toggleClass("active");
        $menu.toggleClass("active");
        $overlay.toggleClass("active");
        $body.toggleClass("no-scroll");
    }

    
    $(".header-burger, .mobile-menu-overlay, .mobile-menu a").on("click", function() {
        toggleMenu();
    });


    
    $(".course-btn").on("click", function() {
    
    $(this).toggleClass("active");

    
    $(this).next(".course-colors").toggleClass("active");
});


    
    $(".faq-header").on("click", function() {
        const $item = $(this).parent(".faq-item");
        const $body = $(this).next(".faq-body");

        
        $item.toggleClass("active");
        $body.slideToggle(300);
    });


    
    const USD_RATE = 70;
    
    const $allPrices = $(".pricing-price__old, .pricing-price__new");
    const $currencyBtns = $(".pricing-currency__ru, .pricing-currency__us"); 

    
    $allPrices.each(function() {
        const rawPrice = $(this).text().replace(/[^0-9]/g, '');
        $(this).data("rub", parseInt(rawPrice));
    });

    
    $(".pricing-currency__ru").addClass("active");

    
    $currencyBtns.on("click", function() {
        
        if ($(this).hasClass("active")) return;

        
        $currencyBtns.removeClass("active");
        $(this).addClass("active");

        
        const isUsd = $(this).hasClass("pricing-currency__us");
        const symbol = isUsd ? " $" : " ₽";

        
        $allPrices.each(function() {
            const rubPrice = $(this).data("rub");
            let finalPrice;

            if (isUsd) {
                
                finalPrice = Math.ceil(rubPrice / USD_RATE);
            } else {
                
                finalPrice = rubPrice;
            }

            
            $(this).text(finalPrice.toLocaleString('ru-RU') + symbol);
        });
    });

});