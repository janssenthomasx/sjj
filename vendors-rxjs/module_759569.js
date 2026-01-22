/**
 * Module: module_759569
 * Original ID: 759569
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
t.animationFrameProvider = void 0;
var o = n(535260);
t.animationFrameProvider = {

    schedule: function(e) {

        var n = requestAnimationFrame,
        r = cancelAnimationFrame,
        i = t.animationFrameProvider.delegate;
        i  &&  (n = i.requestAnimationFrame, r = i.cancelAnimationFrame);
        var a = n((function(t) {

            r = void 0, e(t)
        }));
    return new o.Subscription((function() {

        return null  ==  r ? void 0 : r(a)
    }))
},
requestAnimationFrame: function(e) {

    function t() {

        return e.apply(this, arguments)
    }
return t.toString = function() {

    return e.toString()
},
t
}((function() {

for (var e = [], n = 0; n < arguments.length; n++) e[n] = arguments[n];
var o = t.animationFrameProvider.delegate;
return ((null  ==  o ? void 0 : o.requestAnimationFrame)  ||  requestAnimationFrame).apply(void 0, i([], r(e)))
})),
cancelAnimationFrame: function(e) {

    function t() {

        return e.apply(this, arguments)
    }
return t.toString = function() {

    return e.toString()
},
t
}((function() {

for (var e = [], n = 0; n < arguments.length; n++) e[n] = arguments[n];
var o = t.animationFrameProvider.delegate;
return ((null  ==  o ? void 0 : o.cancelAnimationFrame)  ||  cancelAnimationFrame).apply(void 0, i([], r(e)))
})),
delegate: void 0
}
}
