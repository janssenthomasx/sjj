/**
 * Module: WFACompsCoordinateAxis
 * Original ID: 452808
 * Exports: WFACompsCoordinateAxis
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WFACompsCoordinateAxis = void 0;
var o = i(n(420799)),
a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(690294)),
u = n(367441),
d = n(815362),
p = n(635589),
h = n(289659),
f = n(122206),
g = i(n(941587)),
m = n(44182);

function v(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.WFACompsCoordinateAxis = function(e) {

    function t(e, n, i, o, r) {

        var s;
        return (0, a.default)(this, t),
        (s = v(this, t, [e, n, i, "", o, r]))._linex = void 0,
        s._lineY = void 0,
        s._lineZ = void 0,
        s.init(),
        s
    }
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "init",
        value: function() {

            this.node = new u.Node;
            var e = d.Vector3.readonlyO();
            this._linex = this._createLine(e, d.Vector3.readonlyX().multiplied(.5), m.AxisColorEnum.AxisXColor), this._lineY = this._createLine(e, d.Vector3.Z(-1).multiplied(.5), m.AxisColorEnum.AxisZColor), this._lineZ = this._createLine(e, d.Vector3.readonlyY().multiplied(.5), m.AxisColorEnum.AxisYColor), this.node.addChild(this._linex), this.node.addChild(this._lineY), this.node.addChild(this._lineZ), this.layer.addChild(this)
        }
}, {

key: "_onContentFieldChange",
value: function() {

    this.dirty = !0
}
}, {

key: "_onActiveChange",
value: function() {

    var e = !this._activeContext.active;
    this.node.setVisible(e), this.context.needsRendering = !0
}
}, {

key: "_createLine",
value: function(e, t, n) {

    var i = g.default.createGizmoLineMaterial(n, 2, {

        polygonOffsetFactor: -2
    }),
a = [];
return [e, t].forEach((function(e) {

    a.push.apply(a, (0, o.default)(e.data))
})), T3Dx.Three2T3d.createMeshNode(T3Dx.Line2Mesh.setFromPositions(a, [], "CoordinateAxis"), i)
}
}, {

key: "_updateNodeTransform",
value: function() {

    var e = this._getGizmoScale(),
    t = this.getBottomCenterPos(),
    n = this._getCoordRotation();
    this.node.setTranslation(new u.Vector3(t.x, t.z, -t.y)), this.node.setScale(new u.Vector3(e.x, e.z, e.y)), this.node.setRotation(new u.Quaternion(n.x, n.z, -n.y, n.w)), this._updateAxisRotation()
}
}, {

key: "_updateAxisRotation",
value: function() {

    var e = this,
    t = HSApp.App.getApp().floorplan.active_camera,
    n = this.getBottomCenterPos(),
    i = new d.Vector3(t).subtracted(n),
    o = function(t, n, i) {

        var o = e._getDirection(i),
        a = o.zeroDir,
        r = o.normal,
        s = o.basicNormal,
        l = e._getAngle(n, a, r),
        c = l < .5 * Math.PI  ||  l > 1.5 * Math.PI ? 0 : Math.PI,
        p = (new d.Quaternion).setFromAxisAngle(s, c);
        t.setRotation(new u.Quaternion(p.x, p.z, -p.y, p.w))
    };
o(this._linex, i, h.ActiveType.right), o(this._lineY, i, h.ActiveType.far), o(this._lineZ, i, h.ActiveType.top)
}
}, {

key: "_getGizmoScale",
value: function() {

    var e, t = this.getBottomCenterPos(),
    n = HSApp.App.getApp().floorplan.active_camera,
    i = new d.Vector3(t.x, t.y, t.z).distanceTo(new d.Vector3(n));
    switch (n.type) {

        case p.HSCore.Model.CameraTypeEnum.OrbitView:
        e = i * m.AxisScaleFactor.OrbitScale;
        break;
        case p.HSCore.Model.CameraTypeEnum.OrthView:
        e = i * m.AxisScaleFactor.OrthScale;
        break;
        case p.HSCore.Model.CameraTypeEnum.FirstPerson:
        default:
        e = i * m.AxisScaleFactor.FPScale
    }
return new d.Vector3(e, e, e)
}
}, {

key: "_getDirection",
value: function(e) {

    var t, n, i;
    switch (e) {

        case h.ActiveType.near:
        t = this._coord.getDy().multiply(-1), n = this._coord.getDx(), i = d.Vector3.readonlyX();
        break;
        case h.ActiveType.far:
        t = this._coord.getDy(), n = this._coord.getDx(), i = d.Vector3.readonlyX();
        break;
        case h.ActiveType.bottom:
        t = this._coord.getDz().multiplied(-1), n = this._coord.getDy(), i = d.Vector3.readonlyY();
        break;
        case h.ActiveType.top:
        t = this._coord.getDz(), n = this._coord.getDy(), i = d.Vector3.readonlyY();
        break;
        case h.ActiveType.left:
        t = this._coord.getDx().multiplied(-1), n = this._coord.getDz(), i = d.Vector3.readonlyZ();
        break;
        case h.ActiveType.right:
        default:
        t = this._coord.getDx(), n = this._coord.getDz(), i = d.Vector3.readonlyZ()
    }
return {

    zeroDir: t,
    normal: n,
    basicNormal: i
}
}
}])
}(f.WFABase)
}
