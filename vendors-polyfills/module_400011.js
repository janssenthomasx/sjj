/**
 * Module: module_400011
 * Original ID: 400011
 */

(e, n, t) => {

    var r = t(511072),
    a = Math.max,
    o = Math.min;
    e.exports = function(e, n) {

        var t = r(e);
        return t < 0 ? a(t + n, 0) : o(t, n)
    }
}
