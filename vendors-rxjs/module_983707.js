/**
 * Module: module_983707
 * Original ID: 983707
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
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.fromEvent = void 0;
var i = n(267411),
o = n(514496),
a = n(417985),
u = n(301140),
s = n(419132),
l = n(634261),
c = ["addListener",
    "removeListener"],
f = ["addEventListener",
    "removeEventListener"],
d = ["on",
    "off"];

function p(e, t) {

    return function(n) {

        return function(r) {

            return e[n](t, r)
        }
}
}
t.fromEvent = function e(t, n, h, v) {

    if (s.isFunction(h)  &&  (v = h, h = void 0), v) return e(t, n, h).pipe(l.mapOneOrManyArgs(v));
    var m = r(function(e) {

        return s.isFunction(e.addEventListener)  &&  s.isFunction(e.removeEventListener)
    }(t) ? f.map((function(e) {

    return function(r) {

        return t[e](n, r, h)
    }
})) : function(e) {

return s.isFunction(e.addListener)  &&  s.isFunction(e.removeListener)
}(t) ? c.map(p(t, n)) : function(e) {

return s.isFunction(e.on)  &&  s.isFunction(e.off)
}(t) ? d.map(p(t, n)) : [], 2),
g = m[0],
b = m[1];
if (!g  &&  u.isArrayLike(t)) return a.mergeMap((function(t) {

    return e(t, n, h)
}))(i.innerFrom(t));
if (!g) throw new TypeError("Invalid event target");
return new o.Observable((function(e) {

    var t = function() {

        for (var t = [], n = 0; n < arguments.length; n++) t[n] = arguments[n];
        return e.next(1 < t.length ? t : t[0])
    };
return g(t),
function() {

    return b(t)
}
}))
}
}
