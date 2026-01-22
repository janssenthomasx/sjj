/**
 * Module: module_8812
 * Original ID: 8812
 */

(e, t, o) => {

    var i = o(98324),
    n = o(52530),
    r = o(13818),
    a = o(55570),
    s = o(19342),
    l = a("IE_PROTO"),
    c = Object,
    d = c.prototype;
    e.exports = s ? c.getPrototypeOf : function (e) {

        var t = r(e);
        if (i(t, l)) return t[l];
        var o = t.constructor;
        return n(o)  &&  t instanceof o ? o.prototype : t instanceof c ? d : null
    }
}
