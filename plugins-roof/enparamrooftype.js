/**
 * Module: ENParamRoofType
 * Original ID: 127085
 * Exports: GizmoFactory, ENParamRoofType
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GizmoFactory = t.ENParamRoofType = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = n(518193),
c = n(635589),
d = n(625897),
p = n(224380),
f = n(738335);

function g(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return h(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? h(e, t) : void 0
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

function h(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function v(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
var y = t.ENParamRoofType = function(e) {

    return e.Plane = "Plane",
    e.Pitched = "Pitched",
    e.HerringBone = "HerringBone",
    e.Hip = "Hip",
    e.SaltBox = "SaltBox",
    e.BoxGable = "BoxGable",
    e.Pyramid = "Pyramid",
    e
}({
});
t.GizmoFactory = function(e) {

    function t(e, n) {

        var a;
        return (0, r.default)(this, t),
        (a = v(this, t, [e]))._app = void 0,
        a._canvas = void 0,
        a._app = n,
        a._canvas = e,
        a
    }
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "createSelectionGizmo",
        value: function(e) {

            var t = e.filter((function(e) {

                return e.entity instanceof u.HSApp.ExtraordinarySketch2d.InteractiveModel
            }));
        if (1  !=  t.length) return [];
        var n = t.map((function(e) {

            return e.entity
        })),
    a = [];
    if (n.length) {

        var r = this._canvas.context,
        o = this._canvas.displayLayers.temp,
        i = [];
        n.forEach((function(e) {

            e.srcModel instanceof c.HSCore.Model.ExtraordinaryFace2d  &&  i.push(e)
        })), 1   == =  i.length  &&  a.push(new u.HSApp.ExtraordinarySketch2d.Gizmo.ReshapeFace2d(r, o, i));
    var s, l = g(n);
    try {

        for (l.s(); !(s = l.n()).done;) {

            var h = s.value,
            v = h.srcModel,
            m = void 0;
            if (v instanceof c.HSCore.Model.ExtraordinaryFace2d) {

                m = new u.HSApp.ExtraordinarySketch2d.Gizmo.Face2dDimension(r, o, h);
                var S = h.builder.sketchable;
                S.roof  &&  (S.roof.parameters.roofType   == =  y.SaltBox  ||  S.roof.parameters.roofType   == =  y.BoxGable ? a.push(new p.AngleInputGizmo(r, o, S)) : S.roof.parameters.roofType  ==  y.Pitched  &&  a.push(new f.TriangleGizmo(r, o, S)))
            } else if (v instanceof c.HSCore.Model.ExtraordinaryEdge) {

            var b = v.curve;
            b instanceof c.HSCore.Model.ExtraordinaryLine2d ? m = v.isBackground ? new d.BackgroundEdgeDimension(r, o, h) : new u.HSApp.ExtraordinarySketch2d.Gizmo.Line2dDimension(r, o, h) : b instanceof c.HSCore.Model.ExtraordinaryCircleArc2d  &&  (m = new u.HSApp.ExtraordinarySketch2d.Gizmo.Arc2dDimension(r, o, h))
        } else v instanceof c.HSCore.Model.ExtraordinaryPoint2d  &&  (m = new u.HSApp.ExtraordinarySketch2d.Gizmo.Point2dDimension(r, o, h));
    m  &&  a.push(m)
}
} catch (e) {

l.e(e)
} finally {

l.f()
}
}
return a
}
}, {

key: "isActive",
value: function() {

    return !this._canvas.context.frozen
}
}])
}(u.HSApp.View.Base.GizmoFactory)
}
