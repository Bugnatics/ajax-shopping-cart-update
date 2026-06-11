/**
 * @category    Bugnatics
 * @package     Bugnatics_AjaxShoppingCartUpdate
 * @copyright   Copyright (c) 2026 Bugnatics
 * @author      tech@bugnatics.com
 */

var config = {
    map: {
        '*': {
            'AjaxCart': 'Bugnatics_AjaxShoppingCartUpdate/js/cartValueIncDec',
            'CartQtyUpdate': 'Bugnatics_AjaxShoppingCartUpdate/js/cartQtyUpdate'
        }
    },
    shim: {
        AjaxCart: {
            deps: ['jquery']
        },
        CartQtyUpdate: {
            deps: ['jquery']
        }
    }
};
