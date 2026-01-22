/**
 * Module: module_805808
 * Original ID: 805808
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__read  ||  function(e, t) {

        var n = "function"  ==  typeof Symbol  &&  e[Symbol.iterator];
        if (!n) return e;
        var r,
        i,
        o = n.call(e),
        a = [];
        try {

            for (;
            (void 0   == =  t  ||  t-- > 0)  &&  !(r = o.next()).done;) a.push(r.value)
        } catch (e) {

        i = {

            error: e
        }
} finally {

try {

    r  &&  !r.done  &&  (n = o.return)  &&  n.call(o)
} finally {

if (i) throw i.error
}
}
return a
},
i = this  &&  this.__spreadArray  ||  function(e, t) {

    for (var n = 0, r = t.length, i = e.length; n < r; n++, i++) e[i] = t[n];
    return e
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.immediateProvider = void 0;
var o = n(808075),
a = o.Immediate.setImmediate,
u = o.Immediate.clearImmediate;
t.immediateProvider = {

    setImmediate: function() {

        for (var e = [], n = 0; n < arguments.length; n++) e[n] = arguments[n];
        var o = t.immediateProvider.delegate;
        return ((null  ==  o ? void 0 : o.setImmediate)  ||  a).apply(void 0, i([], r(e)))
    },
clearImmediate: function(e) {

    var n = t.immediateProvider.delegate;
    return ((null  ==  n ? void 0 : n.clearImmediate)  ||  u)(e)
},
delegate: void 0
}
}
