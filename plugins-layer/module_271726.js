/**
 * Module: module_271726
 * Original ID: 271726
 */

(e, t, n) => {

    "use strict";
    var i = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.couldDeleteVertex = function(e, t) {

    var n = e.getSketch();
    if (r.HSCore.Util.ExtraordinarySketch2d.getConnectedEdgesByExPoint(n, t).every((function(e) {

        return e.isBackground
    }))) {

    var i = n.background.regions.find((function(e) {

        return e.outer.some((function(e) {

            return e.containsPoint(t)
        }))
}));
if (i  &&  3   == =  i.outer.length  &&  i.outer.every((function(e) {

    return e instanceof a.Line2d
}))  &&  i.outer.some((function(e) {

return e.getStartPt().equals(t)
}))) return !1
}
return !0
};
var a = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var r,
        o,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  i(e)  &&  "function"  !=  typeof e) return s;
    if (r = t ? a : n) {

        if (r.has(e)) return r.get(e);
        r.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((o = (r = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (o.get  ||  o.set) ? r(s, l, o) : s[l] = e[l]);
return s
}(e, t)
}(n(815362)),
r = n(635589)
}
