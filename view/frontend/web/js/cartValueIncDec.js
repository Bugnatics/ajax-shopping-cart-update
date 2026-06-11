/**
 * @category    Bugnatics
 * @package     Bugnatics_AjaxShoppingCartUpdate
 * @copyright   Copyright (c) 2026 Bugnatics
 * @author      tech@bugnatics.com
 */

define(['jquery'], function ($) {
    "use strict";
    function ajaxCartUpdate() {
        $('.main').on("click", '.alo_qty_dec', function () {
            var input = $(this).parent().find('input');
            var value = parseInt(input.val());
            if (value) input.val(value - 1);
        });
        $('.main').on("click", '.alo_qty_inc', function () {
            var input = $(this).parent().find('input');
            var value = parseInt(input.val());
            input.val(value + 1);
        });
    }

    ajaxCartUpdate();
});
