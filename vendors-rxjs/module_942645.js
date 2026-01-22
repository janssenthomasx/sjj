/**
 * Module: module_942645
 * Original ID: 942645
 */

function(e, t) {

    "use strict";
    var n = this  &&  this.__read  ||  function(e, t) {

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
r = this  &&  this.__spreadArray  ||  function(e, t) {

    for (var n = 0, r = t.length, i = e.length; n < r; n++, i++) e[i] = t[n];
    return e
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.timeoutProvider = void 0,
t.timeoutProvider = {

    setTimeout: function(e) {

        function t(t, n) {

            return e.apply(this, arguments)
        }
    return t.toString = function() {

        return e.toString()
    },
t
}((function(e, i) {

for (var o = [], a = 2; a < arguments.length; a++) o[a - 2] = arguments[a];
var u = t.timeoutProvider.delegate;
return (null  ==  u ? void 0 : u.setTimeout) ? u.setTimeout.apply(u, r([e, i], n(o))) : setTimeout.apply(void 0, r([e, i], n(o)))
})),
clearTimeout: function(e) {

    function t(t) {

        return e.apply(this, arguments)
    }
return t.toString = function() {

    return e.toString()
},
t
}((function(e) {

var n = t.timeoutProvider.delegate;
return ((null  ==  n ? void 0 : n.clearTimeout)  ||  clearTimeout)(e)
})),
delegate: void 0
}
}
