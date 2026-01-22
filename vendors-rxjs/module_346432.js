/**
 * Module: module_346432
 * Original ID: 346432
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
t.onErrorResumeNext = t.onErrorResumeNextWith = void 0;
var o = n(113989),
a = n(649184);

function u() {

    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    var n = o.argsOrArgArray(e);
    return function(e) {

        return a.onErrorResumeNext.apply(void 0, i([e], r(n)))
    }
}
t.onErrorResumeNextWith = u,
t.onErrorResumeNext = u
}
