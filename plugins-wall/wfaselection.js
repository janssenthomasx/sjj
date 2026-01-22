/**
 * Module: WFASelection
 * Original ID: 351691
 * Exports: WFASelection
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WFASelection = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294)),
c = n(815362),
u = n(635589),
d = n(518193),
p = n(289659),
g = n(852229),
h = n(598102),
f = n(452808),
m = n(243342),
v = n(77659);

function y(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, A() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function A() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (A = function() {

    return !!e
})()
}
t.WFASelection = function(e) {

    function t(e, n, i) {

        var o;
        (0, a.default)(this, t),
        (o = y(this, t, [e, n, i])).app = void 0,
        o.app = d.HSApp.App.getApp(),
        o.app.hotkey.registerHotkey("alt+r", o._changeSelectionType);
        var r = e.hscanvas.gizmoManager.getSelectionType()  ||  0,
        l = d.HSApp.View.GizmoSelectionType,
        s = l.Scale,
        c = l.Rotate,
        u = l.Move,
        g = l.Reset,
        h = function(e) {

            return 0  !=  (r & e)
        },
    f = o.getCoord(i),
    m = new p.ActiveContext;
    return h(s)  &&  !h(g)  &&  i  &&  o._addScaleGizmo(e, n, i, m, f),
    h(u | g)  &&  o._addMoveGizmo(e, n, i, m, f),
    (h(c | g)  ||  h(u | g))  &&  o._addCoordinateAxisGizmo(e, n, i, m, f),
    o._addBoundingBox(e, n, i, m, f),
    o
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "getCoord",
        value: function(e) {

            var t, n = Array.isArray(e) ? e[0] : e;
            if (n instanceof u.HSCore.Model.Content ? t = n.host : n instanceof u.HSCore.Model.WallFaceAssembly  &&  (t = n.wallFace), t instanceof u.HSCore.Model.Face) {

                var i = t.surfaceObj.surface.getCoord().getDx(),
                a = c.Vector3.readonlyZ().cross(i);
                return new c.Coordinate3(c.Vector3.readonlyO(), i, a)
            }
    }
}, {

key: "_addScaleGizmo",
value: function(e, t, n, i, a) {

    this.addChildGizmo(new v.WFACompsResize(e, t, n, i, a, !0))
}
}, {

key: "_addRotateGizmo",
value: function(e, t, n, i, a) {

    this.addChildGizmo(new g.WFACompsRotation(e, t, n, p.ActiveType.xy, i, a)), this.addChildGizmo(new g.WFACompsRotation(e, t, n, p.ActiveType.yz, i, a)), this.addChildGizmo(new g.WFACompsRotation(e, t, n, p.ActiveType.xz, i, a))
}
}, {

key: "_addMoveGizmo",
value: function(e, t, n, i, a) {

    this.addChildGizmo(new h.WFACompsMovement(e, t, n, p.ActiveType.left, i, a)), this.addChildGizmo(new h.WFACompsMovement(e, t, n, p.ActiveType.right, i, a)), this.addChildGizmo(new h.WFACompsMovement(e, t, n, p.ActiveType.top, i, a)), this.addChildGizmo(new h.WFACompsMovement(e, t, n, p.ActiveType.bottom, i, a))
}
}, {

key: "_addCoordinateAxisGizmo",
value: function(e, t, n, i, a) {

    i = i  ||  new p.ActiveContext, this.addChildGizmo(new f.WFACompsCoordinateAxis(e, t, n, i, a))
}
}, {

key: "_addBoundingBox",
value: function(e, t, n, i, a) {

    this.addChildGizmo(new m.WFABox(e, t, n, i, a))
}
}, {

key: "onCleanup",
value: function() {

    this._unregisterHotkey()
}
}, {

key: "_unregisterHotkey",
value: function() {

    this.app.hotkey.unregisterHotkey("alt+r", this._changeSelectionType)
}
}, {

key: "_changeSelectionType",
value: function() {

    if (this.app.selectionManager.selected()[0].isScalable) {

        var e = this.app.getMain3DView().gizmoManager.getSelectionType(),
        t = d.HSApp.View.GizmoSelectionType,
        n = t.Scale,
        i = t.RotateAndMove,
        a = t.Reset;
        0  !=  (e & n)  &&  this.app.getActive3DView().gizmoManager.setSelectionType(d.HSApp.View.GizmoSelectionType.RotateAndMove), 0  ==  (e & i)  &&  0  ==  (e & a)  ||  this.app.getActive3DView().gizmoManager.setSelectionType(d.HSApp.View.GizmoSelectionType.Scale)
    }
}
}])
}(d.HSApp.View.Base.Gizmo)
}
