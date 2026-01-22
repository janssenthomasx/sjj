/**
 * Module: WFACompsResize
 * Original ID: 77659
 * Exports: WFACompsResize
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WFACompsResize = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(713688)),
c = i(n(690294)),
u = n(918038),
d = n(518193),
p = n(815362),
h = n(367441),
f = n(151452),
g = n(122206),
m = n(44182);

function v(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
t.WFACompsResize = function(e) {

    function t(e, n, i, a, r) {

        var s,
        l = !(arguments.length > 5  &&  void 0  ! ==   arguments[5])  ||  arguments[5],
        c = arguments.length > 6 ? arguments[6] : void 0;
        return (0, o.default)(this, t),
        (s = v(this, t, [e, n, i, "", a, r, c]))._rotation = void 0,
        s._showBoxGizmo = void 0,
        s.fuzzyGizmo = void 0,
        s._showBoxGizmo = l,
        s.init(),
        s
    }
return (0, c.default)(t, e),
(0, a.default)(t, [{

        key: "init",
        value: function() {

            var e = this;
            this.node = new h.Node, this.fuzzyGizmo = new u.FuzzyGizmo, this.fuzzyGizmo.initialize(), this.node.addChild(this.fuzzyGizmo.getGraphicsNode()), this.layer.addChild(this), this.fuzzyGizmo.forEachChild((function(t) {

                t.initialize();
                var n = new u.GizmoBaseAgent(e.context, t, e.layer);
                e.addChildGizmo(n)
            })), this.fuzzyGizmo.boxGizmo.color = m.ResizeBoxColor.NormalColor, this.fuzzyGizmo.boxGizmo.opacity = 1, this.fuzzyGizmo.svgGizmos.forEach((function(t) {

            e._updateArrowStyler(t, "normal"), t.mousemove = e.onGizmoMouseMove.bind(e), t.mouseout = e.onGizmoMouseOut.bind(e), t.ondragstart = e.ondragstart.bind(e), t.ondragend = e.ondragend.bind(e), t.composedragmoveparam = e.composeDragMoveParam.bind(e), t.composedragendparam = e.composedragendparam.bind(e)
        })), this.fuzzyGizmo.faceGizmos.forEach((function(e) {

        return e.hide()
    })), this.fuzzyGizmo.camera = d.HSApp.App.getApp().floorplan.active_camera, this._updateNodeTransform()
}
}, {

key: "_updateNodeTransform",
value: function() {

    var e = this._getSize(),
    t = this.getBottomCenterPos(),
    n = this._getGizmoRotation();
    this._rotation = n, this.fuzzyGizmo.position = new h.Vector3(t.x, t.z, -t.y), this.fuzzyGizmo.width = e.x, this.fuzzyGizmo.depth = e.y, this.fuzzyGizmo.height = e.z, this.fuzzyGizmo.rotation = new h.Quaternion(n.x, n.z, -n.y, n.w), this._isShowEnable() ? (this.fuzzyGizmo.show(), this.fuzzyGizmo.svgGizmos.forEach((function(e) {

        return e.show()
    })), this._showBoxGizmo ? this.fuzzyGizmo.boxGizmo.show() : this.fuzzyGizmo.boxGizmo.hide()) : this.fuzzyGizmo.hide(), this._checkRangeAndCollision(this.fuzzyGizmo.boxGizmo), this.dirty = !0
}
}, {

key: "onCleanup",
value: function() {

    var e, n, i, o, a;
    this.fuzzyGizmo.onCleanup(), this.fuzzyGizmo = void 0, (e = t, n = "onCleanup", i = this, o = 3, a = (0, l.default)((0, s.default)(1 & o ? e.prototype : e), n, i), 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(i, e)
    } : a)([])
}
}, {

key: "onGizmoMouseMove",
value: function(e, t) {

    t instanceof u.SvgShapeGizmo  &&  (this._updateArrowStyler(t, "hover"), this._updateBoxFaceStyler(t.parent, t.name))
}
}, {

key: "onGizmoMouseOut",
value: function(e, t) {

    t instanceof u.SvgShapeGizmo  &&  (this._updateArrowStyler(t, "normal"), this._updateBoxFaceStyler(t.parent))
}
}, {

key: "ondragstart",
value: function(e, t) {

    var n = d.HSApp.App.getApp().cmdManager,
    i = this._getDirection(t.name),
    o = this.getBottomCenterPos();
    o.z  -=  this._getLayerAltitudeHeight();
    var a = n.createCommand(HSFPConstants.CommandType.ResizeInHardDecoration, [this.contents, i.clone(), this._getBox().size, o]);
    return a  &&  n.execute(a), !0
}
}, {

key: "ondragend",
value: function(e, t) {

    return !0
}
}, {

key: "composeDragMoveParam",
value: function(e, t) {

    if (e.linearMove = !0, e.offset  &&  this._rotation) {

        var n = this._getDirection(t.name),
        i = p.Matrix4.makeRotateFromQuaternion(this._rotation);
        n.transform(i);
        var o = new p.Vector3(e.offset[0], -e.offset[2], e.offset[1]),
        a = n.multiplied(o.dot(n));
        a.transform(i.inversed()), e.offset[0] = a.x, e.offset[1] = a.y, e.offset[2] = a.z
    }
return e
}
}, {

key: "composedragendparam",
value: function(e, t) {

    return e.trackingMouse = !0, e
}
}, {

key: "_getDirection",
value: function(e) {

    switch (e) {

        case u.FuzzyDirection.LEFT:
        return p.Vector3.X(-1);
        case u.FuzzyDirection.RIGHT:
        return p.Vector3.X(1);
        case u.FuzzyDirection.BOTTOM:
        return p.Vector3.Z(-1);
        case u.FuzzyDirection.TOP:
        return p.Vector3.Z(1);
        case u.FuzzyDirection.FRONT:
        return p.Vector3.Y(-1);
        case u.FuzzyDirection.BACK:
        return p.Vector3.Y(1);
        default:
        return p.Vector3.X(1)
    }
}
}, {

key: "_getGizmoRotation",
value: function() {

    return this._getRotation()
}
}, {

key: "_updateArrowStyler",
value: function(e, t) {

    e.opacity = f.style.arrow.opacity[t][e.name], e.fillColor = f.style.arrow.color[t][e.name], e.strokeColor = f.style.arrow.color[t][e.name]
}
}, {

key: "_updateBoxFaceStyler",
value: function(e, t) {

    e.faceGizmoMap.forEach((function(e) {

        e.name   == =  t ? (e.show(), e.opacity = f.style.face.opacity.hover[t], e.color = f.style.face.color.hover[t]) : e.hide()
    }))
}
}])
}(g.WFABase)
}
