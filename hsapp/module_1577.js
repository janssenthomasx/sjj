/**
 * Module: module_1577
 * Original ID: 1577
 */

(e, t, i) => {

    "use strict";
    var n = i(1246);
    e.exports = function(e, t, i) {

        var s = i.config.validateStatus;
        !s  ||  s(i.status) ? e(i) : t(n("Request failed with status code " + i.status, i.config, null, i.request, i))
    }
}
