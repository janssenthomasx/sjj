/**
 * Module: module_63
 * Original ID: 63
 */

function(t, e) {

    "use strict";
    Object.defineProperty(e, "__esModule", {

        value: !0
    }),
e.copyObject = e.setKeyValue = e.deleteKey = e.getKeyValue = void 0,
e.getKeyValue = function(t, e) {

    var n = e;
    "string"  ==  typeof e  &&  (n = e.split("."));
    for (var o = 0; o < n.length; o++) {

        var r = n[o];
        if (!t[r]) return;
        t = t[r]
    }
return t
},
e.deleteKey = function(t, e) {

    var n = e;
    "string"  ==  typeof e  &&  (n = e.split("."));
    for (var o = t, r = 0; r < n.length - 1; r++) {

        var i = n[r];
        if (!o[i]) return void delete o[i];
        o = o[i]
    }
delete o[n[n.length - 1]]
},
e.setKeyValue = function(t, e, n) {

    for (var o = e.split("."), r = t, i = 0; i < o.length - 1; i++) {

        var a = o[i];
        r[a]  &&  r[a] instanceof Object  ||  (r[a] = {
        }),
    r = r[a]
}
r[o[o.length - 1]] = n
},
e.copyObject = function(t, e) {

    if (t) return e.reduce((function(e, n) {

        return e[n] = t[n], e
    }), {
})
}
}
