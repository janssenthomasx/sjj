/**
 * Module: ReshapeFace2d
 * Original ID: 755518
 * Exports: ReshapeFace2d
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ReshapeFace2d = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = n(518193),
c = n(635589);

function d(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return p(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? p(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
r = function() {
};
return {

    s: r,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return i = e.done,
    e
},
e: function(e) {

    s = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw o
}
}
}
}

function p(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.ReshapeFace2d = function(e) {

    function t() {

        return (0, r.default)(this, t),
        f(this, t, arguments)
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "_getNearResult",
        value: function(e, t, n, a) {

            var r = u.HSApp.ExtraordinarySketch2d.Util,
            o = r.getCurveEntityInfo(e);
            if (o) {

                var i, s, l = Array.from(t).map((function(e) {

                    return r.getCurveEntityInfo(e)
                })),
            c = d(l = l.concat(this.getStructureCurveInfos()).concat(r.getGuideLineCurveInfos(n.guidelines)));
            try {

                for (c.s(); !(s = c.n()).done;) {

                    var p = s.value,
                    f = r.getDistanceToCurve(o, p, a);
                    f  &&  (!i  ||  f.distance < i.distance)  &&  (i = f)
                }
        } catch (e) {

        c.e(e)
    } finally {

    c.f()
}
return i
}
}
}, {

key: "getStructureCurveInfos",
value: function() {

    var e = [];
    return c.HSCore.Doc.getDocManager().activeDocument.scene.rootLayer.slabBuilder.getGlobalPaths().forEach((function(t) {

        t.outer.forEach((function(t) {

            var n = u.HSApp.ExtraordinarySketch2d.Util.getCurveInfo(t);
            n  &&  e.push(n)
        }))
})), e
}
}])
}(u.HSApp.ExtraordinarySketch2d.Gizmo.ReshapeFace2d)
}
