/**
 * Module: module_3806
 * Original ID: 3806
 */

(e, t, i) => {

    var n = i(4425);
    e.exports = function(e, t) {

        for (var i = e.length; i--;)
        if (n(e[i][0], t)) return i;
        return -1
    }
}
