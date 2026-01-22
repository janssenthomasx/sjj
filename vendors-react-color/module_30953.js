/**
 * Module: module_30953
 * Original ID: 30953
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n) {

    i.useEffect((function() {

        var r = t.current;
        if (e  &&  r) {

            var a, i, c = !1,
            s = function() {

                o.default.cancel(a)
            },
        f = function e() {

            s(), a = (0, o.default)((function() {

                n(i), e()
            }))
    },
d = function() {

    c = !1, s()
},
p = function(e) {

    if (!e.target.draggable  &&  0   == =  e.button) {

        var t = e;
        t._virtualHandled  ||  (t._virtualHandled = !0, c = !0)
    }
},
v = function(e) {

    if (c) {

        var t = u(e, !1),
        n = r.getBoundingClientRect(),
        a = n.top,
        o = n.bottom;
        if (t  <=  a) i = -l(a - t), f();
        else if (t  >=  o) {

            i = l(t - o), f()
        } else s()
}
};
return r.addEventListener("mousedown", p), r.ownerDocument.addEventListener("mouseup", d), r.ownerDocument.addEventListener("mousemove", v), r.ownerDocument.addEventListener("dragend", d),
function() {

    r.removeEventListener("mousedown", p), r.ownerDocument.removeEventListener("mouseup", d), r.ownerDocument.removeEventListener("mousemove", v), r.ownerDocument.removeEventListener("dragend", d), s()
}
}
}), [e])
},
t.getPageXY = u;
var o = r(n(967297)),
i = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883));

function l(e) {

    return Math.floor(Math.pow(e, .5))
}

function u(e, t) {

    return ("touches" in e ? e.touches[0] : e)[t ? "pageX" : "pageY"] - window[t ? "scrollX" : "scrollY"]
}
}
