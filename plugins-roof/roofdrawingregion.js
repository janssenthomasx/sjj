/**
 * Module: RoofDrawingRegion
 * Original ID: 465825
 * Exports: RoofDrawingRegion
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoofDrawingRegion = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(518193),
d = n(384077);

function p(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return f(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? f(e, t) : void 0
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

function f(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}

function v(e, t, n, a) {

    var r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.RoofDrawingRegion = function(e) {

    function t(e, n, a, o) {

        var i;
        return (0, r.default)(this, t),
        (i = g(this, t, [e, n, a, o]))._svgGroups = void 0,
        i
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "init",
        value: function(e) {

            v(t, "init", this, 3)([]), this._svgGroups = e, this._initRegionSketch()
        }
}, {

key: "onCleanup",
value: function() {

    v(t, "onCleanup", this, 3)([]), this._svgGroups = void 0
}
}, {

key: "_initRegionSketch",
value: function() {

    var e = this.entity,
    t = new c.HSApp.ExtraordinarySketch2d.InteractiveSketch(e.getSketch(), e.getBuilder()),
    n = new d.RoofDrawingRegionSketch(this.context, this, this.group, t);
    n.init(e, this._svgGroups), this.addChild(n)
}
}, {

key: "getFaceInteractiveModel",
value: function() {

    var e, t = p(this.childItems);
    try {

        for (t.s(); !(e = t.n()).done;) {

            var n = e.value;
            if (n.entity instanceof c.HSApp.ExtraordinarySketch2d.InteractiveModel) return n.getFaceInteractiveModel()
        }
} catch (e) {

t.e(e)
} finally {

t.f()
}
}
}])
}(c.HSApp.View.SVG.Base.Display2D)
}
