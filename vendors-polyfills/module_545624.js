/**
 * Module: module_545624
 * Original ID: 545624
 */

(e, n, t) => {

    "use strict";
    var r = t(295843),
    a = t(870661),
    o = t(878098),
    i = t(70990);

    function l(e) {

        var n = new o(e),
        t = a(o.prototype.request, n);
        return r.extend(t, o.prototype, n),
        r.extend(t, n),
        t
    }
var c = l(t(604374));
c.Axios = o,
c.create = function(e) {

    return l(i(c.defaults, e))
},
c.Cancel = t(582459),
c.CancelToken = t(578338),
c.isCancel = t(46111),
c.all = function(e) {

    return Promise.all(e)
},
c.spread = t(354277),
e.exports = c,
e.exports.default = c
}
