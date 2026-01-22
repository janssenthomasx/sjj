/**
 * Module: GizmoFactory
 * Original ID: 644034
 * Exports: GizmoFactory
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GizmoFactory = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
u = n(518193),
c = n(635589),
d = n(408271);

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
var i = 0,
a = function() {
};
return {

    s: a,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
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
var r,
o = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return o = e.done,
    e
},
e: function(e) {

    s = !0,
    r = e
},
f: function() {

    try {

        o  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw r
}
}
}
}

function f(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.GizmoFactory = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = h(this, t, [e]))._app = void 0,
        i._canvas = void 0,
        i._app = n,
        i._canvas = e,
        i
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "createSelectionGizmo",
        value: function(e) {

            if (1  ! ==   e.length) return [];
            var t = this._app.selectionManager.selected(),
            n = [];
            if (t.length) {

                var i = this._canvas.context,
                a = this._canvas.displayLayers.temp,
                r = [];
                t.forEach((function(e) {

                    e.srcModel instanceof c.HSCore.Model.ExtraordinaryFace2d  &&  r.push(e)
                })), 1   == =  r.length  &&  n.push(new u.HSApp.ExtraordinarySketch2d.Gizmo.ReshapeFace2d(i, a, r));
            var o, s = p(t);
            try {

                for (s.s(); !(o = s.n()).done;) {

                    var l = o.value,
                    f = l.srcModel,
                    h = void 0;
                    if (f instanceof c.HSCore.Model.ExtraordinaryFace2d) h = new u.HSApp.ExtraordinarySketch2d.Gizmo.Face2dDimension(i, a, l);
                    else if (f instanceof c.HSCore.Model.ExtraordinaryEdge) {

                        var g = f.curve;
                        g instanceof c.HSCore.Model.ExtraordinaryLine2d ? h = f.isBackground ? new d.BackgroundEdgeDimension(i, a, l) : new u.HSApp.ExtraordinarySketch2d.Gizmo.Line2dDimension(i, a, l) : g instanceof c.HSCore.Model.ExtraordinaryCircleArc2d  &&  (h = new u.HSApp.ExtraordinarySketch2d.Gizmo.Arc2dDimension(i, a, l))
                    } else f instanceof c.HSCore.Model.ExtraordinaryPoint2d  &&  (h = new u.HSApp.ExtraordinarySketch2d.Gizmo.Point2dDimension(i, a, l));
                h  &&  n.push(h)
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
