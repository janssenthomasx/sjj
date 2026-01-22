/**
 * Module: GizmoFactory
 * Original ID: 32655
 * Exports: GizmoFactory
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GizmoFactory = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = n(518193),
c = n(635589),
d = n(695815),
p = n(755518),
f = n(495143);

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

            if (1  ! ==   e.length) return [];
            var t = this._app.selectionManager.selected(),
            n = [];
            if (t.length) {

                var a = this._canvas.context,
                r = this._canvas.displayLayers.temp,
                o = [];
                t.forEach((function(e) {

                    e.srcModel instanceof c.HSCore.Model.ExtraordinaryFace2d  &&  o.push(e)
                })), 1   == =  o.length  &&  n.push(new p.ReshapeFace2d(a, r, o));
            var i, s = g(t);
            try {

                for (s.s(); !(i = s.n()).done;) {

                    var l = i.value,
                    h = l.srcModel,
                    v = void 0;
                    if (h instanceof c.HSCore.Model.ExtraordinaryFace2d) v = new u.HSApp.ExtraordinarySketch2d.Gizmo.Face2dDimension(a, r, l);
                    else if (h instanceof c.HSCore.Model.ExtraordinaryEdge) {

                        var m = h.curve;
                        m instanceof c.HSCore.Model.ExtraordinaryLine2d ? v = h.isBackground ? new d.BackgroundEdgeDimension(a, r, l) : new f.Line2dDimension(a, r, l) : m instanceof c.HSCore.Model.ExtraordinaryCircleArc2d  &&  (v = new u.HSApp.ExtraordinarySketch2d.Gizmo.Arc2dDimension(a, r, l))
                    } else h instanceof c.HSCore.Model.ExtraordinaryPoint2d  &&  (v = new u.HSApp.ExtraordinarySketch2d.Gizmo.Point2dDimension(a, r, l));
                v  &&  n.push(v)
            }
    } catch (e) {

    s.e(e)
} finally {

s.f()
}
}
return n
}
}, {

key: "isActive",
value: function() {

    return !this._canvas.context.frozen
}
}])
}(u.HSApp.View.Base.GizmoFactory)
}
