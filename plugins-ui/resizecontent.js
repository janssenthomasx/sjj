/**
 * Module: ResizeContent
 * Original ID: 151452
 * Exports: ResizeContent
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ResizeContent = void 0,
t.getMatrix4FromTransform = _,
t.getNodeBoundingBox = C,
t.style = void 0;
var a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(367441),
p = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? i : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(336612)),
h = n(918038),
f = n(635589),
g = n(518193);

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

function y(e, t, n, i) {

    var o = (0, c.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
var b = t.style = {

    arrow: {

        color: {

            normal: {

                left: 15837757,
                right: 15837757,
                bottom: 3570931,
                top: 3570931,
                front: 6542250,
                back: 6542250,
                leftback: 6542250,
                leftfront: 6542250,
                rightback: 6542250,
                rightfront: 6542250
            },
        hover: {

            left: 15837757,
            right: 15837757,
            bottom: 3570931,
            top: 3570931,
            front: 6542250,
            back: 6542250,
            leftback: 6542250,
            leftfront: 6542250,
            rightback: 6542250,
            rightfront: 6542250
        }
},
opacity: {

    normal: {

        left: .65,
        right: .65,
        bottom: .65,
        top: .65,
        front: .65,
        back: .65,
        leftback: .65,
        leftfront: .65,
        rightback: .65,
        rightfront: .65
    },
hover: {

    left: 1,
    right: 1,
    bottom: 1,
    top: 1,
    front: 1,
    back: 1,
    leftback: 1,
    leftfront: 1,
    rightback: 1,
    rightfront: 1
}
}
},
face: {

    color: {

        normal: {

            left: 3309055,
            right: 3309055,
            bottom: 3309055,
            top: 3309055,
            front: 3309055,
            back: 3309055
        },
    hover: {

        left: 24063,
        right: 24063,
        bottom: 24063,
        top: 24063,
        front: 24063,
        back: 24063
    }
},
opacity: {

    normal: {

        left: 0,
        right: 0,
        bottom: 0,
        top: 0,
        front: 0,
        back: 0
    },
hover: {

    left: .3,
    right: .3,
    bottom: .3,
    top: .3,
    front: .3,
    back: .3
}
}
}
};

function _(e) {

    var t = e.x,
    n = e.y,
    i = e.z,
    o = e.XRotation,
    a = e.YRotation,
    r = e.ZRotation,
    s = e.XScale,
    l = void 0   == =  s ? 1 : s,
    c = e.YScale,
    u = void 0   == =  c ? 1 : c,
    d = e.ZScale,
    h = void 0   == =  d ? 1 : d,
    f = new p.Vector3(t, n, i),
    g = (new p.Quaternion).setFromEuler(new p.Euler(-o * p.Math.DEG2RAD, -a * p.Math.DEG2RAD, -r * p.Math.DEG2RAD)),
    m = new p.Vector3(l, u, h),
    v = new p.Matrix4;
    return v.compose(f, g, m),
    v
}

function C(e) {

    var t = g.HSApp.App.getApp().getActive3DView().displayList[e.ID].node,
    n = t  &&  t.getWorldBoundingBox();
    return n  &&  n.clone()
}
t.ResizeContent = function(e) {

    function t(e, n, i) {

        var o,
        r = !(arguments.length > 3  &&  void 0  ! ==   arguments[3])  ||  arguments[3];
        (0, a.default)(this, t);
        var s = Array.isArray(i) ? i : [i],
        l = function(e) {

            var t = [];
            if (!e  ||  0   == =  e.length) return t;
            if (1   == =  e.length) {

                var n = e[0];
                (function(e) {

                    return e.isScalable
                })(n)  &&  t.push(h.FuzzyDirection.LEFT, h.FuzzyDirection.RIGHT),
            function(e) {

                return e.isScalable
            }(n)  &&  t.push(h.FuzzyDirection.FRONT, h.FuzzyDirection.BACK),
        function(e) {

            return e.isScalable
        }(n)  &&  t.push(h.FuzzyDirection.BOTTOM, h.FuzzyDirection.TOP)
}
return t
}(s);
return (o = m(this, t, [e, new h.FuzzyGizmo(l), n])).transform = void 0,
o.contents = void 0,
o.hideFromCameraChanging = void 0,
o.gizmoPlugin = void 0,
o.lineDimensions = void 0,
o._scaleDirection = void 0,
o._showBoxGizmo = void 0,
o.contents = s,
o._showBoxGizmo = r,
o.hideFromCameraChanging = !1,
o.gizmoPlugin = g.HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Gizmo),
o._scaleDirection = "",
o.initLineDimensions(e, n, i),
o.init(),
o
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "hookEvents",
        value: function() {

            var e = this;
            y(t, "hookEvents", this, 3)([]);
            var n = g.HSApp.App.getApp();
            this.signalHook  &&  this.signalHook.listen(this.context.signalCameraChanged, this.onContentFieldChange), this.signalHook  &&  this.signalHook.listen(n.cmdManager.signalCommandTerminated, this.onContentFieldChange), this.signalHook  &&  this.signalHook.listen(n.signalCameraChangeStart, this.onCameraChangeStart), this.signalHook  &&  this.signalHook.listen(n.signalCameraChangeEnd, this.onCameraChangeEnd), this.contents.forEach((function(t) {

                e.signalHook  &&  e.signalHook.listen(t.signalFieldChanged, e.onContentFieldChange), e.signalHook  &&  e.signalHook.listen(t.signalDirty, e.onContentFieldChange)
            }))
    }
}, {

key: "onContentFieldChange",
value: function() {

    this.refreshCore()
}
}, {

key: "onCameraChangeStart",
value: function() {

    this.setHideFromCameraChanging(!0)
}
}, {

key: "onCameraChangeEnd",
value: function() {

    this.setHideFromCameraChanging(!1)
}
}, {

key: "setHideFromCameraChanging",
value: function(e) {

    this.hideFromCameraChanging  ! ==   e  &&  (this.hideFromCameraChanging = e, this.dirty = !0)
}
}, {

key: "couldShow",
value: function() {

    var e = !0,
    t = g.HSApp.App.getApp();
    return t.cmdManager.current  &&  (t.cmdManager.current.type   == =  HSFPConstants.CommandType.MoveContent  ||  this.hideFromCameraChanging  ||  t.cmdManager.current.type   == =  HSFPConstants.CommandType.PlaceProduct  ||  t.cmdManager.current.type   == =  HSFPConstants.CommandType.RotateContent)  &&  (e = !1), e
}
}, {

key: "initLineDimensions",
value: function(e, t, n) {

    var i = this;
    this.lineDimensions = new Map;
    ["width", "depth", "height"].forEach((function(o) {

        var a = i.gizmoPlugin.createLinearDimension(e, t, n, "size_mark_".concat(o), true);
        i.lineDimensions  &&  i.lineDimensions.set(o, a), i.addChildGizmo(a)
    }))
}
}, {

key: "updateDimensionData",
value: function() {

    var e = this;
    this.lineDimensions  &&  this.lineDimensions.forEach((function(t, n) {

        var i = e.getLinearDimensionDataByType(n);
        i  &&  t.updateDimensionData(i)
    }))
}
}, {

key: "getLinearDimensionDataByType",
value: function(e) {

    var t, n;
    this.transform = g.HSApp.Util.Entity.getEntityTransform(this.contents);
    var i = this.transform,
    o = i.x,
    a = i.y,
    r = i.z,
    s = i.XRotation,
    l = i.YRotation,
    c = i.ZRotation,
    u = i.XSize,
    d = i.YSize,
    h = i.ZSize;
    switch (e) {

        case "width":
        t = new p.Vector3(-u / 2, -d / 2, h), n = new p.Vector3(u / 2, -d / 2, h);
        break;
        case "depth":
        t = new p.Vector3(-u / 2, d / 2, h), n = new p.Vector3(-u / 2, -d / 2, h);
        break;
        case "height":
        t = new p.Vector3(-u / 2, -d / 2, 0), n = new p.Vector3(-u / 2, -d / 2, h)
    }
if (t  &&  n) {

    var f = new p.Vector3(o, a, r),
    m = (new p.Quaternion).setFromEuler(new p.Euler(-s * p.Math.DEG2RAD, -l * p.Math.DEG2RAD, -c * p.Math.DEG2RAD)),
    v = new p.Vector3(1, 1, 1),
    y = new p.Matrix4;
    return y.compose(f, m, v), t.applyMatrix4(y), n.applyMatrix4(y), {

        start: t,
        end: n
    }
}
return null
}
}, {

key: "init",
value: function() {

    var e = this;
    this.fuzzyGizmo.boxGizmo.color = this.fuzzyGizmo.cssColorToNumber("rgb(0, 0, 255)"), this.fuzzyGizmo.boxGizmo.opacity = 1, this.fuzzyGizmo.svgGizmos.forEach((function(e) {

        e.color = b.arrow.color.normal[e.name]
    })), this.fuzzyGizmo.svgGizmos.forEach((function(e) {

    e.fillColor = b.arrow.color.normal[e.name]
})), this.fuzzyGizmo.svgGizmos.forEach((function(e) {

e.strokeColor = b.arrow.color.normal[e.name]
})), this.fuzzyGizmo.svgGizmos.forEach((function(e) {

e.opacity = b.arrow.opacity.normal[e.name]
})), this.fuzzyGizmo.faceGizmos.forEach((function(e) {

e.color = b.face.color.normal[e.name]
})), this.fuzzyGizmo.faceGizmos.forEach((function(e) {

e.opacity = b.face.opacity.normal[e.name]
})), this.fuzzyGizmo.svgGizmos.forEach((function(t) {

t.mousemove = e.onGizmoMouseMove.bind(e)
})), this.fuzzyGizmo.svgGizmos.forEach((function(t) {

t.mouseout = e.onGizmoMouseOut.bind(e)
})), this.fuzzyGizmo.svgGizmos.forEach((function(t) {

t.ondragstart = e.ondragstart.bind(e)
})), this.fuzzyGizmo.svgGizmos.forEach((function(t) {

t.ondragend = e.ondragend.bind(e)
})), this.fuzzyGizmo.svgGizmos.forEach((function(t) {

t.composedragmoveparam = e.composedragmoveparam.bind(e)
})), this.fuzzyGizmo.svgGizmos.forEach((function(t) {

t.composedragendparam = e.composedragendparam.bind(e)
})), this.fuzzyGizmo.faceGizmos.forEach((function(e) {

return e.hide()
})), this.fuzzyGizmo.camera = g.HSApp.App.getApp().floorplan.active_camera, this.refreshCore()
}
}, {

key: "fuzzyGizmo",
get: function() {

    return this.gizmoCore
}
}, {

key: "refreshCore",
value: function() {

    var e = this,
    t = [],
    n = [],
    i = function(e) {

        e instanceof f.HSCore.Model.Group ? e.members.forEach((function(e) {

            i(e)
        })) : t.push(e)
};
this.contents.forEach((function(e) {

    i(e)
}));
var o = new p.Vector3,
a = new p.Quaternion,
r = new p.Vector3(1, 1, 1),
s = 0,
l = 0,
c = 0;
t.length > 0  &&  (this.transform = g.HSApp.Util.Entity.getEntityTransform(t), _(this.transform).decompose(o, a, r), s = this.transform.XSize, l = this.transform.YSize, c = this.transform.ZSize);
if (n.length > 0) {

    for (var u = C(n[0]), h = 1; h < n.length; h++) {

        var m = C(n[h]);
        m  &&  (u ? u.merge(m) : u = m)
    }
u  &&  (t.length > 0  &&  (u.mergePoint(new d.Vector3(o.x + .5 * s, o.z + c, -o.y - .5 * l)), u.mergePoint(new d.Vector3(o.x - .5 * s, o.z, -o.y + .5 * l))), s = u.max.x - u.min.x, l = u.max.z - u.min.z, c = u.max.y - u.min.y, o.x = .5 * (u.max.x + u.min.x), o.y = .5 * -(u.max.z + u.min.z), o.z = u.min.y)
}
var v = this.contents[0].getUniqueParent(),
y = this.context.application.floorplan.scene.getLayerAltitude(v);
if (this.fuzzyGizmo.position = new d.Vector3(o.x, o.z + y, -o.y), this.fuzzyGizmo.width = s, this.fuzzyGizmo.depth = l, this.fuzzyGizmo.height = c, this.fuzzyGizmo.rotation = new d.Quaternion(a.x, a.z, -a.y, a.w), this.contents[0] instanceof f.HSCore.Model.NCPBackgroundWallBase) {

    var b = this.contents[0],
    k = {

        W: 1e3 * b.XSize,
        H: 1e3 * b.ZSize,
        D: 1e3 * b.YSize
    },
x = !b.isSizeInRange(k);
!g.HSApp.App.getApp().designMetadata.get("sizeLimitUnlock")  &&  x  ||  this.contents[0].isCollision() ? this.fuzzyGizmo.boxGizmo.color = this.fuzzyGizmo.cssColorToNumber("rgb(255, 0, 0)") : this.fuzzyGizmo.boxGizmo.color = this.fuzzyGizmo.cssColorToNumber("rgb(0, 0, 255)")
}
this.couldShow() ? (this.fuzzyGizmo.show(), this._showBoxGizmo ? this.fuzzyGizmo.boxGizmo.show() : this.fuzzyGizmo.boxGizmo.hide(), this.fuzzyGizmo.svgGizmos.forEach((function(e) {

    return e.show()
}))) : this.fuzzyGizmo.hide(), this.couldShowDimension() ? (this.updateDimensionData(), this.lineDimensions  &&  this.lineDimensions.forEach((function(t, n) {

n   == =  e._getScaleType(e._scaleDirection) ? (t.onContentFieldChange(), t.show()) : t.hide()
}))) : this.lineDimensions  &&  this.lineDimensions.forEach((function(e, t) {

e.hide()
})), this.dirty = !0
}
}, {

key: "_getScaleType",
value: function(e) {

    switch (e) {

        case h.FuzzyDirection.LEFT:
        case h.FuzzyDirection.RIGHT:
        return "width";
        case h.FuzzyDirection.FRONT:
        case h.FuzzyDirection.BACK:
        return "depth";
        case h.FuzzyDirection.TOP:
        case h.FuzzyDirection.BOTTOM:
        return "height";
        default:
        return ""
    }
}
}, {

key: "couldShowDimension",
value: function() {

    var e = g.HSApp.App.getApp();
    return e.cmdManager.current  &&  e.cmdManager.current.type   == =  HSFPConstants.CommandType.ResizeContent
}
}, {

key: "onCleanup",
value: function() {

    this.lineDimensions  &&  this.lineDimensions.forEach((function(e) {

        e.cleanup()
    })), this.lineDimensions  &&  this.lineDimensions.clear(), this.signalHook  &&  this.signalHook.unlistenAll(), y(t, "onCleanup", this, 3)([])
}
}, {

key: "onGizmoMouseMove",
value: function(e, t) {

    t instanceof h.SvgShapeGizmo  &&  (t.opacity = b.arrow.opacity.hover[t.name], t.fillColor = b.arrow.color.hover[t.name], t.strokeColor = b.arrow.color.hover[t.name], t.parent.faceGizmos.forEach((function(e) {

        return e.hide()
    })), t.parent.faceGizmoMap.get(t.name).show(), t.parent.faceGizmoMap.get(t.name).opacity = b.face.opacity.hover[t.name], t.parent.faceGizmoMap.get(t.name).color = b.face.color.hover[t.name])
}
}, {

key: "onGizmoMouseOut",
value: function(e, t) {

    t instanceof h.SvgShapeGizmo  &&  (t.opacity = b.arrow.opacity.normal[t.name], t.fillColor = b.arrow.color.normal[t.name], t.strokeColor = b.arrow.color.normal[t.name], t.parent.faceGizmoMap.get(t.name).hide())
}
}, {

key: "ondragstart",
value: function(e, t) {

    this.context.document.active_camera.type   == =  f.HSCore.Model.CameraTypeEnum.FirstPerson ? e.constraintInRoom = !0 : e.constraintInRoom = !1;
    var n, i = g.HSApp.App.getApp().cmdManager,
    o = this._getDirection(t.name);
    return this._scaleDirection = t.name, (n = i.createCommand(HSFPConstants.CommandType.Resize3DContent, [this.contents[0], HSFPConstants.View.WebGL3d, o.clone()]))  &&  i.execute(n), !0
}
}, {

key: "ondragend",
value: function(e, t) {

    return !0
}
}, {

key: "composedragmoveparam",
value: function(e, t) {

    if (e.linearMove = !0, e.offset  &&  this.transform) {

        var n = this._getDirection(t.name),
        i = this.transform,
        o = i.XRotation,
        a = i.YRotation,
        r = i.ZRotation,
        s = o * Math.PI / 180,
        l = a * Math.PI / 180,
        c = r * Math.PI / 180,
        u = new p.Matrix4,
        d = (new p.Matrix4).multiply(u.makeRotationX(-s)).multiply(u.makeRotationY(-l)).multiply(u.makeRotationZ(-c));
        n.applyMatrix4(d);
        var h = new p.Vector3(e.offset[0], -e.offset[2], e.offset[1]).projectOnVector(n);
        h.applyMatrix4((new p.Matrix4).getInverse(d)), e.offset[0] = h.x, e.offset[1] = h.y, e.offset[2] = h.z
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

    var t = new p.Vector3(0, 0, 1),
    n = new p.Matrix4,
    i = new p.Matrix4;
    switch (e) {

        case h.FuzzyDirection.LEFT:
        n.multiply(i.makeRotationY(-Math.PI / 2));
        break;
        case h.FuzzyDirection.RIGHT:
        n.multiply(i.makeRotationY(Math.PI / 2));
        break;
        case h.FuzzyDirection.BOTTOM:
        n.multiply(i.makeRotationY(Math.PI));
        break;
        case h.FuzzyDirection.TOP:
        break;
        case h.FuzzyDirection.FRONT:
        n.multiply(i.makeRotationX(Math.PI / 2));
        break;
        case h.FuzzyDirection.BACK:
        n.multiply(i.makeRotationX(-Math.PI / 2))
    }
return t.clone().applyMatrix4(n).normalize()
}
}])
}(h.GizmoBaseAgent)
}
