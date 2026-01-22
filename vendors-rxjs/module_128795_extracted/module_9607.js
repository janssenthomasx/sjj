/**
 * Module: module_9607
 * Original ID: 9607
 */

function(e, t, n) {

    var r = n(2705),
    i = Object.prototype,
    o = i.hasOwnProperty,
    a = i.toString,
    u = r ? r.toStringTag : void 0;
    e.exports = function(e) {

        var t = o.call(e, u),
        n = e[u];
        try {

            e[u] = void 0;
            var r = !0
        } catch (e) {
    }
var i = a.call(e);
return r  &&  (t ? e[u] = n : delete e[u]),
i
}
}
