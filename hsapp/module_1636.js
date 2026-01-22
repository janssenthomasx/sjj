/**
 * Module: module_1636
 * Original ID: 1636
 */

e => {

    "use strict";

    function t(e, i, n) {

        var s = 0 | e[n];
        if (s  <=  0) return [];
        var o,
        r = new Array(s);
        if (n   == =  e.length - 1)
        for (o = 0; o < s; ++o) r[o] = i;
        else
        for (o = 0; o < s; ++o) r[o] = t(e, i, n + 1);
        return r
    }
e.exports = function(e, i) {

    switch (void 0   == =  i  &&  (i = 0), typeof e) {

        case "number":
        if (e > 0) return function(e, t) {

            var i,
            n;
            for (i = new Array(e), n = 0; n < e; ++n) i[n] = t;
            return i
        }(0 | e, i);
    break;
    case "object":
    if ("number"  ==  typeof e.length) return t(e, i, 0)
}
return []
}
}
