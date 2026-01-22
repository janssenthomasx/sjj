/**
 * Module: module_3140
 * Original ID: 3140
 */

(e, t, i) => {

    "use strict";
    var n = i(8127),
    s = i(929),
    o = i(766),
    r = i(5554);

    function a(e) {

        var t = new o(e),
        i = s(o.prototype.request, t);
        return n.extend(i, o.prototype, t),
        n.extend(i, t),
        i
    }
var l = a(i(4450));
l.Axios = o,
l.create = function(e) {

    return a(r(l.defaults, e))
},
l.Cancel = i(9399),
l.CancelToken = i(8118),
l.isCancel = i(6123),
l.all = function(e) {

    return Promise.all(e)
},
l.spread = i(7329),
e.exports = l,
e.exports.default = l
}
