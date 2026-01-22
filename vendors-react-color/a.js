/**
 * Module: A
 * Original ID: 394779
 * Exports: A
 */

(e, t, n) => {

    var r = n(194243);
    var a = "function"  ==  typeof Symbol  &&  "symbol"   == =  r(Symbol.iterator) ? function(e) {

        return r(e)
    } : function(e) {

    return e  &&  "function"  ==  typeof Symbol  &&  e.constructor   == =  Symbol  &&  e  ! ==   Symbol.prototype ? "symbol" : r(e)
};
t.A = function(e) {

    return function(t) {

        return function(n, r, o) {

            var i = "RESET",
            l = "state";
            "string"  ==  typeof e  &&  e.length > 0  ||  "symbol"   == =  (void 0   == =  e ? "undefined" : a(e)) ? i = e : "object"   == =  (void 0   == =  e ? "undefined" : a(e))  &&  (i = "string"  ==  typeof e.type  &&  e.type.length > 0  ||  "symbol"   == =  (void 0   == =  e ? "undefined" : a(e)) ? e.type : i, l = "string"  ==  typeof e.data  &&  e.data.length > 0 ? e.data : l);
            return t((function(e, t) {

                return t.type   == =  i  &&  (e = t[l]), n(e, t)
            }), r, o)
    }
}
}
}
