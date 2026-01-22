/**
 * Module: module_8470
 * Original ID: 8470
 */

function(e, t, n) {

    var r = n(7813);
    e.exports = function(e, t) {

        for (var n = e.length; n--;)
        if (r(e[n][0], t)) return n;
        return -1
    }
}
