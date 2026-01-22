/**
 * Module: DrawPolygonRoomSnapHelper
 * Original ID: 623382
 * Exports: DrawPolygonRoomSnapHelper
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DrawPolygonRoomSnapHelper = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = n(815362),
u = n(862993);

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
var o = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return o  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[o++]
    }
},
e: function(e) {

    throw e
},
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var i,
r = !0,
l = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    l = !0,
    i = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw i
}
}
}
}

function p(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
    return o
}

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
t.DrawPolygonRoomSnapHelper = function(e) {

    function t() {

        return (0, a.default)(this, t),
        g(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "snapByPolygon",
        value: function(e) {

            var t, n = [],
            o = [],
            a = d(e);
            try {

                for (a.s(); !(t = a.n()).done;) {

                    var i = t.value;
                    i.isLine2d()  &&  n.push(i), o.push(i.getStartPt())
                }
        } catch (e) {

        a.e(e)
    } finally {

    a.f()
}
var r = {

    lines: n,
    points: o
},
l = this._snap(r, {

    orthoModeOn: !1,
    curveType: u.CurveType.LineSegment,
    step: 2,
    showPoint: !0
});
if (l) return this._handleSnapUIData(l.ui), l.offset.clone()
}
}, {

key: "refreshForOutdoorPath",
value: function() {

    var e = this;
    if (this._layer   == =  HSApp.App.getApp().floorplan.scene.rootLayer) {

        var t = HSCore.Util.Layer.getOutdoorLayer(),
        n = [];
        t.forEachFloor((function(e) {

            return n.push(e)
        })), 0  ! ==   n.length  &&  n.forEach((function(t) {

        t.worldRawPath2d.outer.forEach((function(t) {

            e._points.push(t.getStartPt()), t instanceof c.Arc2d ? e._curveBeans.push(e._getCBean(u.CurveType.LineSegment, new c.Line2d(t.getStartPt(), t.getEndPt()), u.BizType.ArcWallLength)) : t instanceof c.Line2d  &&  e._curveBeans.push(e._getCBean(u.CurveType.LineSegment, t, u.BizType.WallCenter))
        }))
}))
}
}
}])
}(u.SnapHelper)
}
