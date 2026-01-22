/**
 * Module: module_696142
 * Original ID: 696142
 */

(e, n) => {

    "use strict";
    n.__esModule = !0,
    n.default = function(e, n) {

        return e.classList ? !!n  &&  e.classList.contains(n) : -1  ! ==   (" " + (e.className.baseVal  ||  e.className) + " ").indexOf(" " + n + " ")
    },
e.exports = n.default
}
