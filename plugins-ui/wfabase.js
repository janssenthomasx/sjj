/**
 * Module: WFABase
 * Original ID: 122206
 * Exports: WFABaseController, WFABase
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WFABaseController = t.WFABase = void 0;
var o = i(n(420799)),
a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(367441),
p = n(815362),
h = n(518193),
f = n(635589),
g = n(44182);

function m(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
t.WFABase = function(e) {

    function t(e, n, i, o, r, s, l) {

        var c;
        return (0, a.default)(this, t),
        (c = m(this, t, [e, n, i, l  ||  new y(i, e)]))._hideFromCameraChanging = void 0,
        c.contents = void 0,
        c._activeType = void 0,
        c._activeContext = void 0,
        c._coord = void 0,
        c._isOrthBox = void 0,
        c.entity = Array.isArray(i) ? void 0 : i,
        c.contents = Array.isArray(i) ? i : [i],
        c._coord = s  ||  p.Coordinate3.XOY(),
        c._activeType = o,
        c._activeContext = r,
        c._hideFromCameraChanging = !1,
        c._isOrthBox = !1,
        r  &&  c.signalHook.listen(c._activeContext.signalChange, c._onActiveChange),
        c.signalHook.listen(c.context.signalCameraChanged, c._onContentFieldChange),
        c.signalHook.listen(h.HSApp.App.getApp().cmdManager.signalCommandTerminated, c._onContentFieldChange),
        c.signalHook.listen(h.HSApp.App.getApp().signalCameraChangeStart, c._onCameraChangeStart),
        c.signalHook.listen(h.HSApp.App.getApp().signalCameraChangeEnd, c._onCameraChangeEnd),
        c.contents.forEach((function(e) {

            c.signalHook.listen(e.signalFieldChanged, c._onContentFieldChange), c.signalHook.listen(e.signalDirty, c._onContentFieldChange)
        })),
    c.controller.setListener(c),
    c
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "activeContext",
        get: function() {

            return this._activeContext
        }
}, {

key: "activeType",
get: function() {

    return this._activeType
}
}, {

key: "coord",
get: function() {

    return this._coord
}
}, {

key: "draw",
value: function() {

    this._isShowEnable() ? this._show() : this._hide(), this.context.needsRendering = !0
}
}, {

key: "onCleanup",
value: function() {

    var e, n, i, o, a;
    this._hide(), h.HSApp.View.T3d.Util.cleanupMeshGeometry(this.node), this.layer.removeChild(this), this.node = void 0, (e = t, n = "onCleanup", i = this, o = 3, a = (0, c.default)((0, l.default)(1 & o ? e.prototype : e), n, i), 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(i, e)
    } : a)([])
}
}, {

key: "onMouseMove",
value: function() {

    return !!this.context  &&  (this._setHoverStyler(), this.context.needsRendering = !0, !0)
}
}, {

key: "onMouseOut",
value: function() {

    var e = !!h.HSApp.App.getApp().cmdManager.current;
    this.context  &&  !e  &&  (this.context.cursorStatus.setCurrentStatus(h.HSApp.View.CursorEnum.default), this._setNormalStyler(), this.context.needsRendering = !0)
}
}, {

key: "_initMesh",
value: function() {
}
}, {

key: "_onCameraChangeStart",
value: function() {

    this._setHideFromCameraChanging(!0)
}
}, {

key: "_onCameraChangeEnd",
value: function() {

    this._setHideFromCameraChanging(!1)
}
}, {

key: "_setHideFromCameraChanging",
value: function(e) {

    this._hideFromCameraChanging  ! ==   e  &&  (this._hideFromCameraChanging = e, this.dirty = !0)
}
}, {

key: "_onContentFieldChange",
value: function() {

    this.dirty = !0
}
}, {

key: "_onActiveChange",
value: function() {
}
}, {

key: "_setNormalStyler",
value: function() {
}
}, {

key: "_setHoverStyler",
value: function() {
}
}, {

key: "_setMeshColor",
value: function(e, t, n) {

    e.getComponentsInChildren(d.MeshComponent).forEach((function(e) {

        var i = e.getMaterial();
        i  &&  (void 0  ! ==   t  &&  i.setColor(t), void 0  ! ==   n  &&  i.setOpacity(n))
    }))
}
}, {

key: "_hide",
value: function() {

    this.node.setVisible(!1)
}
}, {

key: "_show",
value: function() {

    this.node.setVisible(!0), this._updateNodeTransform()
}
}, {

key: "_updateNodeTransform",
value: function() {
}
}, {

key: "_isShowEnable",
value: function() {

    var e = !0;
    this._activeContext.active ? this._activeContext.active  ! ==   this._activeType  &&  (e = !1) : this._hideFromCameraChanging  &&  (e = !1);
    var t = h.HSApp.App.getApp().getActive3DView();
    return this.contents.some((function(e) {

        var n = t.getDisplayObjectByID(e.id);
        return n  &&  n.node  &&  !n.node.getVisible()
    }))  &&  (e = !1), e
}
}, {

key: "_getAngle",
value: function(e, t, n) {

    var i = e.dot(t),
    o = n.dot(e.cross(t)),
    a = Math.atan2(o, i);
    return a < 0  &&  (a  +=  2 * Math.PI), a
}
}, {

key: "_getLayerAltitudeHeight",
value: function() {

    var e = this.contents[0].getUniqueParent();
    return this.context.application.floorplan.scene.getLayerAltitude(e)
}
}, {

key: "_getBox",
value: function() {

    var e;
    return this._isOrthBox  ||  (e = this._getBoxRefFirstContent()), e  ||  this._getWorldBox()
}
}, {

key: "_getRotation",
value: function() {

    var e;
    return this._isOrthBox  ||  (e = this.getFirstContentRotation()), e  ||  this._getCoordRotation()
}
}, {

key: "getBottomCenterPos",
value: function() {

    return this._isOrthBox ? this._getWorldCenterBottomPos() : this._getPosRefFirstContent()
}
}, {

key: "_getCoordRotation",
value: function() {

    var e = this._coord.getLocalToWorldMatrix();
    return (new p.Quaternion).setFromRotationMatrix(e)
}
}, {

key: "_getSize",
value: function() {

    var e = new p.Vector3(1, 1, 1);
    if (!this._isOrthBox  &&  this.contents[0] instanceof f.HSCore.Model.Content) {

        var t = this.contents[0];
        e = new p.Vector3(t.XScale, t.YScale, t.ZScale)
    }
var n = this._getBox().size;
return new p.Vector3(n.x * e.x, n.y * e.y, n.z * e.z)
}
}, {

key: "_getWorldBox",
value: function() {

    var e, t = this._coord.getLocalToWorldMatrix(),
    n = t.inversed();
    this.contents.forEach((function(t) {

        var i = new p.Vector3(t).transform(n);
        if (t instanceof f.HSCore.Model.Content) {

            var o = (new p.Matrix4).fromArray(t.getLocalToWorldMatrix().toArray()).preMultiply(n),
            a = new p.Vector3(-t.XLength / 2, -t.YLength / 2, 0),
            r = new p.Vector3(t.XLength / 2, t.YLength / 2, t.ZLength),
            s = new p.Box3([a, r]).getCornerPts().map((function(e) {

                return e.transformed(o)
            })),
        l = new p.Box3(s);
        e = e ? e.union(l) : l
    } else {

    var c = new p.Vector3(-t.xSize / 2, -t.ySize / 2, 0),
    u = new p.Vector3(t.xSize / 2, t.ySize / 2, t.zSize),
    d = new p.Box3([i.added(c), i.added(u)]);
    e = e ? e.union(d) : d
}
}));
var i = e.getCenter().transformed(t),
o = e.getSize();
return i.z  -=  o.z / 2, {

    centerBottom: i,
    size: o
}
}
}, {

key: "_getWorldCenterBottomPos",
value: function() {

    var e = this._getBox().centerBottom,
    t = this._getLayerAltitudeHeight();
    return e.z  +=  t, e
}
}, {

key: "_getBoxRefFirstContent",
value: function() {

    var e = this;
    if (!this.contents.some((function(e) {

        return !(e instanceof f.HSCore.Model.Content)
    }))) {

    var t = this.contents[0],
    n = new p.Vector3(-t.XLength / 2, -t.YLength / 2, 0),
    i = new p.Vector3(t.XLength / 2, t.YLength / 2, t.ZLength),
    a = new p.Box3([n, i]),
    r = (new p.Matrix4).fromArray(t.getLocalToWorldMatrix().toArray());
    if (this.contents.length > 1)
    for (var s = r.inversed(), l = function() {

        var t = e.contents[c],
        n = new p.Vector3(-t.XLength / 2, -t.YLength / 2, 0),
        i = new p.Vector3(t.XLength / 2, t.YLength / 2, t.ZLength),
        r = new p.Box3([n, i]).getCornerPts(),
        l = (new p.Matrix4).fromArray(t.getLocalToWorldMatrix().toArray());
        l.preMultiply(s);
        var u = r.map((function(e) {

            return e.transformed(l)
        }));
    a.expandByPoint.apply(a, (0, o.default)(u))
}, c = 1; c < this.contents.length; c++) l();
var u = a.getSize(),
d = a.getCenter();
return d.z  -=  u.z / 2, d.transform(r), {

    centerBottom: d,
    size: u
}
}
}
}, {

key: "_getPosRefFirstContent",
value: function() {

    if (1   == =  this.contents.length) {

        if (this.contents[0] instanceof f.HSCore.Model.Content) {

            var e = this._getLayerAltitudeHeight(),
            t = new p.Vector3(this.contents[0]);
            return t.z  +=  e, t
        }
} else if (this.contents.every((function(e) {

return e instanceof f.HSCore.Model.Content
}))) {

var n = this._getBoxRefFirstContent().centerBottom,
i = this._getLayerAltitudeHeight();
return n.z  +=  i, n
}
return this._getWorldCenterBottomPos()
}
}, {

key: "getFirstContentRotation",
value: function() {

    if (this.contents[0] instanceof f.HSCore.Model.Content) {

        var e = this.contents[0];
        return (new p.Quaternion).setFromEuler(new p.Euler(p.MathUtil.degreeToRadius(-e.XRotation), p.MathUtil.degreeToRadius(-e.YRotation), p.MathUtil.degreeToRadius(-e.ZRotation)))
    }
}
}, {

key: "_checkRangeAndCollision",
value: function(e) {

    var t = this.contents.some((function(e) {

        if (e instanceof f.HSCore.Model.NCPBackgroundWallBase) {

            var t = {

                W: 1e3 * e.XSize,
                H: 1e3 * e.ZSize,
                D: 1e3 * e.YSize
            },
        n = !e.isSizeInRange(t);
        return !h.HSApp.App.getApp().designMetadata.get("sizeLimitUnlock")  &&  n  ||  e.isCollision()
    }
return !1
}));
e.color = t ? g.ResizeBoxColor.WaringColor : g.ResizeBoxColor.NormalColor
}
}])
}(h.HSApp.View.T3d.Gizmo);
var y = t.WFABaseController = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = m(this, t, [Array.isArray(e) ? e[0] : e, n]))._listener = void 0,
        i._contents = void 0,
        i._contents = Array.isArray(e) ? e : [e],
        i
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "activeContext",
        get: function() {

            var e;
            return null   == =  (e = this._listener)  ||  void 0   == =  e ? void 0 : e.activeContext
        }
}, {

key: "activeType",
get: function() {

    var e;
    return null   == =  (e = this._listener)  ||  void 0   == =  e ? void 0 : e.activeType
}
}, {

key: "coord",
get: function() {

    var e;
    return null   == =  (e = this._listener)  ||  void 0   == =  e ? void 0 : e.coord
}
}, {

key: "setListener",
value: function(e) {

    this._listener = e
}
}, {

key: "_getSelectViewObjController",
value: function() {

    if (1   == =  this._contents.length) {

        var e = h.HSApp.App.getApp().getActive3DView().getDisplayObjectByID(this._contents[0].id);
        return null  ==  e ? void 0 : e.controller
    }
}
}, {

key: "composedragendparam",
value: function(e) {

    return e.trackingMouse = !0, e
}
}])
}(h.HSApp.View.Base.DisplayController)
}
