/**
 * Module: module_69448
 * Original ID: 69448
 */

(e, t, o) => {

    "use strict";
    var i = o(47730),
    n = o(94743),
    r = o(77064),
    a = o(59468),
    s = o(70537),
    l = o(81258),
    c = s((function () {

        var e = this.iterator,
        t = r(i(this.next, e));
        if (!(this.done = !!t.done)) return l(e, this.mapper, [t.value, this.counter++], !0)
    }));
e.exports = function (e) {

    return new c(a(this), {

        mapper: n(e)
    })
}
}
