/**
 * Module: module_6418
 * Original ID: 6418
 */

(e, t, i) => {

    var n = i(6190),
    s = Object.prototype,
    o = s.hasOwnProperty,
    r = s.toString,
    a = n ? n.toStringTag : void 0;
    e.exports = function(e) {

        var t = o.call(e, a),
        i = e[a];
        try {

            e[a] = void 0;
            var n = !0
        } catch (e) {
    }
var s = r.call(e);
return n  &&  (t ? e[a] = i : delete e[a]),
s
}
}
