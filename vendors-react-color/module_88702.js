/**
 * Module: module_88702
 * Original ID: 88702
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function() {

    for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    if (0   == =  t.length) return function(e) {

        return e
    };
if (1   == =  t.length) return t[0];
var r = t[t.length - 1],
a = t.slice(0, -1);
return function() {

    return a.reduceRight((function(e, t) {

        return t(e)
    }), r.apply(void 0, arguments))
}
}
}
