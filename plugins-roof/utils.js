/**
 * Module: Utils
 * Original ID: 30296
 * Exports: Utils
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Utils = void 0;
var o = a(n(684190)),
i = a(n(999944)),
s = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  r(e)  &&  "function"  !=  typeof e) return s;
    if (o = t ? a : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (i.get  ||  i.set) ? o(s, l, i) : s[l] = e[l]);
return s
}(e, t)
}(n(815362)),
l = n(709452);
t.Utils = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e)
    }), null, [{

        key: "sortLoopByType",
        value: function(e, t) {

            if (t   == =  l.ENParamRoofType.HerringBone  ||  t   == =  l.ENParamRoofType.SaltBox  ||  t   == =  l.ENParamRoofType.BoxGable) {

                var n = e.getAllCurves(),
                a = n[0],
                r = n[1];
                if (a.getLength() > r.getLength()) n.splice(1, 3).reverse().forEach((function(e) {

                    return n.unshift(e)
                }));
            return new s.Loop(n)
        }
    for (var o = e.getAllCurves(), i = o.findIndex((function(e) {

        return e.isLine2d()
    })), u = i > -1, c = u ? o[i].getLength() : 0, d = i + 1; d < o.length; d++) {

    var p = o[d];
    if (u  &&  p.isLine2d()  ||  !u) {

        var f = p.getLength();
        f > c  &&  (c = f, i = d)
    }
}
if (t   == =  l.ENParamRoofType.Pitched) {

    var g = HSCore.Util.Roof.getInitialCurves(o);
    if (g.length > 0) {

        for (var h = g[0], v = h.getLength(), m = 1; m < g.length; m++) {

            var y = g[m].getLength();
            y > v  &&  (h = g[m], v = y)
        }
    var S = o.findIndex((function(e) {

        return e.equals(h)
    }));
S > -1  &&  (i = S)
}
}
i > 0  &&  o.splice(i, o.length - i).reverse().forEach((function(e) {

    return o.unshift(e)
}));
return new s.Loop(o)
}
}])
}()
}
