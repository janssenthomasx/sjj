/**
 * Module: module_1991
 * Original ID: 1991
 */

(e, t, i) => {

    var n = i(6190),
    s = i(1635),
    o = i(5490),
    r = i(8847),
    a = n ? n.prototype : void 0,
    l = a ? a.toString : void 0;
    e.exports = function e(t) {

        if ("string"  ==  typeof t) return t;
        if (o(t)) return s(t, e) + "";
        if (r(t)) return l ? l.call(t) : "";
        var i = t + "";
        return "0"  ==  i  &&  1 / t  ==  -1 / 0 ? "-0" : i
    }
}
