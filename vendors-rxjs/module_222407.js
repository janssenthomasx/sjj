/**
 * Module: module_222407
 * Original ID: 222407
 */

(e, t, n) => {

    "use strict";
    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.isValidKey = t.difference = t.isEmpty = t.isEqualString = void 0;
t.isEqualString = function(e, t) {

    return e   == =  t
};
t.isEmpty = function(e) {

    return null  ==  e  ||  ("number"  ==  typeof e  &&  e  !=  e ? isNaN(e) : "object"   == =  r(e)  &&  e.length ? 0   == =  e.length : "string"  ==  typeof e ? ""   == =  e : "object"   == =  r(e) ? 0   == =  Object.keys(e).length : !e)
};
t.difference = function(e, t) {

    for (var n = [], r = 0, i = e; r < i.length; r++) {

        var o = i[r];
        t.includes(o)  ||  n.push(o)
    }
return n
},
t.isValidKey = function(e, t) {

    return e in t
},
t.default = {
}
}
