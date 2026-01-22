/**
 * Module: module_4070
 * Original ID: 4070
 */

(e, t, i) => {

    var n = i(2135),
    s = i(674),
    o = i(5277),
    r = i(7222),
    a = i(5318);
    e.exports = function(e) {

        if (null  ==  e) return 0;
        if (o(e)) return r(e) ? a(e) : e.length;
        var t = s(e);
        return "[object Map]"  ==  t  ||  "[object Set]"  ==  t ? e.size : n(e).length
    }
}
