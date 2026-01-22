/**
 * Module: module_221288
 * Original ID: 221288
 */

(e, n, t) => {

    "use strict";
    var r = t(194243);

    function a(e, n, t) {

        var r = 0 | e[t];
        if (r  <=  0) return [];
        var o,
        i = new Array(r);
        if (t   == =  e.length - 1)
        for (o = 0; o < r; ++o) i[o] = n;
        else
        for (o = 0; o < r; ++o) i[o] = a(e, n, t + 1);
        return i
    }
e.exports = function(e, n) {

    switch (void 0   == =  n  &&  (n = 0), r(e)) {

        case "number":
        if (e > 0) return function(e, n) {

            var t,
            r;
            for (t = new Array(e), r = 0; r < e; ++r) t[r] = n;
            return t
        }(0 | e, n);
    break;
    case "object":
    if ("number"  ==  typeof e.length) return a(e, n, 0)
}
return []
}
}
