/**
 * Module: module_6079
 * Original ID: 6079
 */

e => {

    "use strict";
    e.exports = function(e, t) {

        return t ? e.replace(/\/+$/, "") + "/" + t.replace(/^\/+/, "") : e
    }
}
