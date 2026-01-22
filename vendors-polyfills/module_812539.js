/**
 * Module: module_812539
 * Original ID: 812539
 */

e => {

    "use strict";
    e.exports = function(e, n) {

        return n ? e.replace(/\/+$/, "") + "/" + n.replace(/^\/+/, "") : e
    }
}
