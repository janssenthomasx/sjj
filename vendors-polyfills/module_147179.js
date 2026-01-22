/**
 * Module: module_147179
 * Original ID: 147179
 */

function(e, n, t) {

    var r,
    a,
    o,
    i = t(194243);
    o = function() {

        "use strict";
        return function(e, n, t) {

            (t = t  ||  {
            }).childrenKeyName = t.childrenKeyName  ||  "children";
        var r = e  ||  [],
        a = [],
        o = 0;
        do {

            var i = r.filter((function(e) {

                return n(e, o)
            }))[0];
        if (!i) break;
        a.push(i),
        r = i[t.childrenKeyName]  ||  [],
        o  +=  1
    } while (r.length > 0);
return a
}
},
"object"   == =  i(n) ? e.exports = o() : void 0   == =  (a = "function"  ==  typeof(r = o) ? r.call(n, t, n, e) : r)  ||  (e.exports = a)
}
