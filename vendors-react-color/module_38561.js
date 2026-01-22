/**
 * Module: module_38561
 * Original ID: 38561
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getLastDay = function(e, t) {

    var n = e.getYear(t),
    r = e.getMonth(t) + 1,
    a = e.getEndDate(e.getFixedDate("".concat(n, "-").concat(r, "-01"))),
    o = e.getDate(a),
    i = r < 10 ? "0".concat(r) : "".concat(r);
    return "".concat(n, "-").concat(i, "-").concat(o)
},
t.getLowerBoundTime = function(e, t, n, r, a, o) {

    var i = Math.floor(e / r) * r;
    if (i < e) return [i,
        60 - a,
        60 - o];
    var l = Math.floor(t / a) * a;
    if (l < t) return [i,
        l,
        60 - o];
    var u = Math.floor(n / o) * o;
    return [i,
        l,
        u]
},
t.setDateTime = function(e, t, n) {

    if (!n) return t;
    var r = t;
    return r = e.setHour(r, e.getHour(n)),
    r = e.setMinute(r, e.getMinute(n)),
    r = e.setSecond(r, e.getSecond(n))
},
t.setTime = function(e, t, n, r, a) {

    var o = e.setHour(t, n);
    return o = e.setMinute(o, r),
    o = e.setSecond(o, a)
}
}
