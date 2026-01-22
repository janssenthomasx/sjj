/**
 * Module: module_95973
 * Original ID: 95973
 */

(e, n, t) => {

    "use strict";
    var r = t(78178);
    e.exports = function(e, n, t) {

        var a = t.config.validateStatus;
        !a  ||  a(t.status) ? e(t) : n(r("Request failed with status code " + t.status, t.config, null, t.request, t))
    }
}
