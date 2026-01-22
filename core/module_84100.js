/**
 * Module: module_84100
 * Original ID: 84100
 */

(e, t, o) => {

    var i = o(94743),
    n = o(77064),
    r = o(47730),
    a = o(53250),
    s = TypeError,
    l = Math.max,
    c = function (e, t, o, i) {

        this.set = e,
        this.size = t,
        this.has = o,
        this.keys = i
    };
c.prototype = {

    getIterator: function () {

        return n(r(this.keys, this.set))
    },
includes: function (e) {

    return r(this.has, this.set, e)
}
},
e.exports = function (e) {

    n(e);
    var t = +e.size;
    if (t  !=  t) throw s("Invalid size");
    return new c(e, l(a(t), 0), i(e.has), i(e.keys))
}
}
