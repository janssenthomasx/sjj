/**
 * Module: DirectionType
 * Original ID: 922514
 * Exports: ResizeContentHandler, DirectionType, SnapToGusset
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.ResizeContentHandler = t.DirectionType = void 0;
var i = a(n(420799)),
r = a(n(416996)),
l = a(n(684190)),
s = a(n(999944)),
c = a(n(126007)),
u = a(n(474653)),
p = a(n(713688)),
d = a(n(690294)),
g = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    a = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? a : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(336612)),
f = n(518193),
m = a(n(565274)),
h = n(635589),
y = n(704124),
v = n(815362),
C = n(203706);

function _(e, t, n) {

    return t = (0, u.default)(t),
    (0, c.default)(e, S() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
}

function S() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (S = function() {

    return !!e
})()
}

function b(e, t, n, a) {

    var o = (0, p.default)((0, u.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
var M = t.DirectionType = {

    left: 2,
    right: 4,
    bottom: 8,
    top: 16,
    front: 32,
    back: 64
},
P = function(e, t) {

    return 0  !=  (e & t)
},
x = function(e) {

    return m.default.VectorUtils.toTHREEVector3(e)
},
w = (t.default = function(e) {

    function t(e, n, a) {

        var o;
        return (0, l.default)(this, t), (o = _(this, t)).content = void 0, o.viewName = void 0, o.direction = void 0, o.resizeHandler = void 0, o.snappingHelper = void 0, o.content = e, o.viewName = n, o.direction = o._getDirection(a, n), o.resizeHandler = o.getResizeHandler(e), o
    }
return (0, d.default)(t, e), (0, s.default)(t, [{

        key: "getResizeHandler",
        value: function(e) {

            var t = Array.isArray(e)  &&  1   == =  e.length ? e[0] : e;
            return new w(t, this.direction)
        }
}, {

key: "_getSnappingStrategies",
value: function(e) {

    var t = {
    },
n = this.content,
a = n.contentType,
o = [],
i = h.HSCatalog.ContentTypeEnum;
return a.isTypeOf(i.ext_ElectricalCeilingAppliances)  &&  (o.push(f.HSApp.Snapping.SnapToGusset), t.SnapToGusset = {

    doSnappingCallback: this._doSnappingCallback.bind(this)
}), o.map((function(a) {

var o = t[a.ClassName] ? t[a.ClassName].doSnappingCallback : void 0;
return new a(n, e, o)
}))
}
}, {

key: "_doSnappingCallback",
value: function(e) {

    this.resizeHandler.resizeByOffset({

        x: e[0],
        y: e[1],
        z: e[2]
    })
}
}, {

key: "onExecute",
value: function() {

    this.resizeHandler.getReady();
    this.snappingHelper = new f.HSApp.Snapping.Helper(this.content);
    var e = this._getSnappingStrategies(this.snappingHelper);
    this.snappingHelper.strategies = e
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "dragstart":
        break;
        case "dragmove":
        if (n.offset) {

            var a = this._getOffsetValue(n);
            this.resizeHandler.resizeByScale(a), this._doSnapping(n)
        }
    return !0;
    case "mouseup":
    case "dragend":
    return this.resizeHandler.execute(), this.mgr.complete(this), !1;
    default:
    return !!b(t, "onReceive", this, 3)([e, n])
}
return !!b(t, "onReceive", this, 3)([e, n])
}
}, {

key: "_doSnapping",
value: function(e) {

    this.snappingHelper  &&  this.snappingHelper.doSnapping({

        snapOffset: .05,
        autoFitEnable: !1,
        ignoreSnapOffset: !0,
        notZ: !0,
        freeMove: e.event.ctrlKey,
        manipulationType: h.HSCore.Util.Math.isZero(this.direction.z) ? void 0 : "contentResizeZ"
    })
}
}, {

key: "onCancel",
value: function() {

    this.resizeHandler.onCancel()
}
}, {

key: "onCleanup",
value: function() {

    this.content = null, this.resizeHandler.onCleanup(), b(t, "onCleanup", this, 3)([])
}
}, {

key: "_getDirection",
value: function(e, t) {

    return t   == =  HSFPConstants.View.SVG ? new g.Vector3(e.x, e.y, 0) : e
}
}, {

key: "_getOffsetValue",
value: function(e) {

    var t = e.offset  ||  [],
    n = (0, r.default)(t, 3),
    a = n[0],
    o = void 0   == =  a ? 0 : a,
    i = n[1],
    l = void 0   == =  i ? 0 : i,
    s = n[2],
    c = void 0   == =  s ? 0 : s;
    if (this.viewName   == =  HSFPConstants.View.SVG) {

        var u = f.HSApp.Util.Entity.getEntityTransform(this.content),
        p = h.HSCore.Util.Math.rotatePointCW({

            x: 0,
            y: 0
        }, {

        x: o,
        y: l
    }, -u.rotation);
return new g.Vector3(p.x, p.y, 0)
}
return new g.Vector3(o, l, c)
}
}, {

key: "getDescription",
value: function() {

    return "3d视图下修改模型尺寸"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(f.HSApp.Cmd.Command), t.ResizeContentHandler = function() {

return (0, s.default)((function e(t, n) {

    (0, l.default)(this, e), this.directionType = void 0, this.content = void 0, this.direction = void 0, this.inVaild = void 0, this.resizeRange = void 0, this.originTransform = void 0, this.contentRotMat = void 0, this.snapEdges = null, this.snapContours = null, this.room = void 0, this.contentOutline = void 0, this.oldStates = {
    }, this.content = t, this.direction = n, this.directionType = this.getDirectionType(this.direction), this.inVaild = !1
}), [{

    key: "getReady",
    value: function() {

        this.snapEdges = null, this.resizeRange = this.getSizeRangeDescription(), this.initOldStates(), this.originTransform = this.getContentTransform();
        var e = this.originTransform,
        t = e.XRotation,
        n = e.YRotation,
        a = e.ZRotation,
        o = t * Math.PI / 180,
        i = n * Math.PI / 180,
        r = a * Math.PI / 180,
        l = new g.Matrix4;
        return this.contentRotMat = (new g.Matrix4).multiply(l.makeRotationX(-o)).multiply(l.makeRotationY(-i)).multiply(l.makeRotationZ(-r)), this.room = this.getRoomContentIn(), !0
    }
}, {

key: "getOffsetValue",
value: function(e) {

    var t = function(e) {

        return e < 0 ? -1 : e > 0 ? 1 : 0
    };
return new g.Vector3(e.x * t(this.direction.x), e.y * t(this.direction.y), e.z * t(this.direction.z))
}
}, {

key: "_convertOffset",
value: function(e, t, n) {

    var a = .001 * n[0],
    o = .001 * n[1],
    i = e + t;
    return i < a ? a - t : i > o ? o - t : e
}
}, {

key: "resizeByScale",
value: function(e) {

    var t = this;
    if (!this.inVaild) {

        var n = this.getPositionOffset(),
        a = this.getOffsetValue(e);
        this.computeOffsetValueBySnapping(a, n.clone());
        var o = this.originTransform,
        i = {

            x: o.XSize,
            y: o.YSize,
            z: o.ZSize
        };
    if (this.content instanceof h.HSCore.Model.NCustomizedParametricModel) {

        var r = f.HSApp.App.getApp().designMetadata.get("sizeLimitUnlock"),
        l = [h.HSCore.Model.NCPConstantEnum.PARAMETRIC_MODEL_SIZE_MIN, h.HSCore.Model.NCPConstantEnum.PARAMETRIC_MODEL_SIZE_MAX],
        s = r ? {

            W: l,
            H: l,
            D: l
        } : this.content.getSizeRangeInterval();
    a.x = this._convertOffset(a.x, i.x, s.W), a.y = this._convertOffset(a.y, i.y, s.D), a.z = this._convertOffset(a.z, i.z, s.H)
}
var c = {

    x: i.x + a.x,
    y: i.y + a.y,
    z: i.z + a.z
},
u = function(e, n) {

    c[e] = f.HSApp.Util.SizeVerifyUtil.getValidSizeValue(n, c[e], i[e], t.resizeRange, !0, !0), c[e] = h.HSCore.Util.Math.toPersistentPrecision(c[e])
};
u("x", "width"), u("y", "depth"), u("z", "height"), c = this.resize(c), a.x = c.x - i.x, a.y = c.y - i.y, a.z = c.z - i.z, n.multiply(a), n.applyMatrix4(this.contentRotMat), this.moveOffset(n)
}
}
}, {

key: "resizeByOffset",
value: function(e) {

    if (!this.inVaild) {

        var t = this.getPositionOffset(),
        n = this.getOffsetValue(e),
        a = this.content,
        o = a.XSize,
        i = a.YSize,
        r = a.ZSize,
        l = {

            x: o + n.x,
            y: i + n.y,
            z: r + n.z
        };
    l = this.resize(l), n.x = l.x - o, n.y = l.y - i, n.z = l.z - r, t.multiply(n), t.applyMatrix4(this.contentRotMat), this.content.x  +=  t.x, this.content.y  +=  t.y, this.content.z  +=  t.z
}
}
}, {

key: "execute",
value: function() {

    var e = this;
    if (!(this.inVaild  ||  this.content instanceof h.HSCore.Model.Group)) {

        var t = f.HSApp.Util.Entity.getEntityCustomizeSize(this.content.metadata),
        n = this.adjustContentSize(t),
        a = n.newSize,
        o = n.oldSize,
        i = n.offsetPosition;
        if (this.content instanceof h.HSCore.Model.NCustomizedParametricModel  ||  this.reset2Origin(), !h.HSCore.Util.Math.isSamePoint3(o, a)) {

            var r, l = f.HSApp.App.getApp().transManager;
            if (this.content instanceof h.HSCore.Model.NCustomizedParametricModel)
            if (r = l.createRequest(HSFPConstants.RequestType.ResizeNCustomizedParametricModel, [this.content, o, a, i]), this.content instanceof h.HSCore.Model.NCPBackgroundWallBase) {

                var s = C.ClipTaskIntergration.getInstance();
                s.listenClipTaskSignal(), s.runClipTaskDefer((function() {

                    e.reset2Origin(), l.commitAsync(r)
                }), s.isNeedShowUI(this.content))
        } else this.reset2Origin(), l.commitAsync(r);
    else r = l.createRequest(HSFPConstants.RequestType.ResizeContent, [this.content, a, i]), l.commitAsync(r)
}
}
}
}, {

key: "adjustContentSize",
value: function(e) {

    var t = this.content.x,
    n = this.content.y,
    a = this.content.z,
    o = {

        x: this.content.XSize,
        y: this.content.YSize,
        z: this.content.ZSize
    },
i = this.originTransform,
r = i.x,
l = i.y,
s = i.z,
c = {

    x: i.XSize,
    y: i.YSize,
    z: i.ZSize
},
u = {

    x: t - r,
    y: n - l,
    z: a - s
};
if (!e  ||  !e.enableScale) return {

    newSize: o,
    oldSize: c,
    offsetPosition: u
};
var p = e.step,
d = {

    x: (o = {

        x: e.xSize.isScalable ? (0, y.getNumberWithStep)(o.x, p, e.xSize.range) : c.x,
        y: e.ySize.isScalable ? (0, y.getNumberWithStep)(o.y, p, e.ySize.range) : c.y,
        z: e.zSize.isScalable ? (0, y.getNumberWithStep)(o.z, p, e.zSize.range) : c.z
    }).x - c.x,
y: o.y - c.y,
z: o.z - c.z
},
g = this.getPositionOffset();
return g.multiply(d), g.applyMatrix4(this.contentRotMat), {

    newSize: o,
    oldSize: c,
    offsetPosition: u = {

        x: g.x,
        y: g.y,
        z: g.z
    }
}
}
}, {

key: "getPositionOffset",
value: function() {

    var e = new g.Vector3;
    return P(this.directionType, M.left) ? e.x = -.5 : P(this.directionType, M.right)  &&  (e.x = .5), P(this.directionType, M.front) ? e.y = -.5 : P(this.directionType, M.back)  &&  (e.y = .5), P(this.directionType, M.bottom)  &&  (e.z = -1), e
}
}, {

key: "onCancel",
value: function() {

    this.reset2Origin(), this.snapEdges = null
}
}, {

key: "onCleanup",
value: function() {

    this.content = null, this.snapEdges = null
}
}, {

key: "getSizeRangeDescription",
value: function() {

    var e = f.HSApp.Util.SizeVerifyUtil.getSizeRange(this.content);
    return this.content.Class   == =  h.HSConstants.ModelClass.MeshContent  &&  (e.width.editable = !0, e.depth.editable = !0, e.height.editable = !0), e
}
}, {

key: "initOldStates",
value: function() {

    var e = this,
    t = function(n) {

        var a = n.id,
        o = n.x,
        i = n.y,
        r = n.z,
        l = n.XScale,
        s = n.YScale,
        c = n.ZScale,
        u = n.XLength,
        p = n.YLength,
        d = n.ZLength,
        g = {

            entity: n,
            scale: {

                x: l  ||  1,
                y: s  ||  1,
                z: c  ||  1
            },
        position: {

            x: o,
            y: i,
            z: r
        },
    length: {

        x: u,
        y: p,
        z: d
    },
size: {

    x: n.XSize  ||  u,
    y: n.YSize  ||  p,
    z: n.ZSize  ||  d
}
};
e.oldStates[a] = g, n instanceof h.HSCore.Model.Group  &&  n.members.forEach((function(e) {

    t(e)
}))
};
(this.oldStates = {
}, Array.isArray(this.content)) ? this.content.forEach((function(e) {

t(e)
})): t(this.content)
}
}, {

key: "getContentTransform",
value: function() {

    return f.HSApp.Util.Entity.getEntityTransform(this.content)
}
}, {

key: "getRoomContentIn",
value: function() {

    return h.HSCore.Util.Room.getRoomContentIn(this.content)
}
}, {

key: "resize",
value: function(e) {

    ! function(e, t) {

        var n, a, o, i;
        n = e, a = t.x, o = t.y, i = t.z, n.XScale = a / n.XLength, n.YScale = o / n.YLength, n.ZScale = i / n.ZLength
    }(this.content, e);
var t = this.content;
return {

    x: t.XSize,
    y: t.YSize,
    z: t.ZSize
}
}
}, {

key: "moveOffset",
value: function(e) {

    var t = this.originTransform,
    n = t.x,
    a = t.y,
    o = t.z;
    this.content.x = n + e.x, this.content.y = a + e.y, this.content.z = o + e.z
}
}, {

key: "reset2Origin",
value: function() {

    Object.values(this.oldStates  ||  {
    }).forEach((function(e) {

    var t = e.entity,
    n = e.position,
    a = e.scale;
    t  &&  (t.__x = n.x, t.__y = n.y, t.__z = n.z, t.__XScale = a.x, t.__YScale = a.y, t.__ZScale = a.z, t.dirty())
}))
}
}, {

key: "getDirectionType",
value: function(e) {

    var t = 0,
    n = e.x,
    a = e.y,
    o = e.z;
    return h.HSCore.Util.Math.isZero(n)  ||  (n < 0 ? t |= M.left : n > 0  &&  (t |= M.right)), h.HSCore.Util.Math.isZero(a)  ||  (a < 0 ? t |= M.front : a > 0  &&  (t |= M.back)), h.HSCore.Util.Math.isZero(o)  ||  (o < 0 ? t |= M.bottom : o > 0  &&  (t |= M.top)), t
}
}, {

key: "computeOffsetValueBySnapping",
value: function(e, t) {

    if (t.multiply(e), t.applyMatrix4(this.contentRotMat), this.contentOutline = this.getOutlineWithDragOffsetValue(e, t.clone()), P(this.directionType, M.left | M.right | M.front | M.back)) {

        if (this.snapContours  ||  (this.snapContours = this.getSnapContours()), P(this.directionType, M.left | M.right)) {

            var n = this.directionType & (M.left | M.right);
            e.x = this.snap2Contours(this.snapContours, e.x, n)
        }
    if (P(this.directionType, M.front | M.back)) {

        var a = this.directionType & (M.front | M.back);
        e.y = this.snap2Contours(this.snapContours, e.y, a)
    }
}
if (P(this.directionType, M.bottom | M.top)) {

    var o = this.directionType & (M.bottom | M.top);
    e.z = this.snap2ZPlanes(e.z, o)
}
return e
}
}, {

key: "getSnapContours",
value: function() {

    var e = [];
    return e.push(this.getRoomContour()), e.push.apply(e, (0, i.default)(this.getContentContours())), e
}
}, {

key: "getRoomContour",
value: function() {

    var e = this.room;
    if (!e) return [];
    var t = f.HSApp.App.getApp().geometryManager.getGeometry(e);
    return t.floor ? t.floor : Array.isArray(t) ? t : []
}
}, {

key: "getContentContours",
value: function() {

    var e = this,
    t = [],
    n = f.HSApp.App.getApp().floorplan;
    return n.forEachContent((function(n) {

        n  &&  n.outline  &&  h.HSCore.Util.Room.isEntityInRoom(n, e.room)  &&  function(t) {

            if (t.id   == =  e.content.id) return !1;
            if (!t.outline) return !1;
            var n = e.originTransform,
            a = n.z,
            o = n.ZSize;
            return !!h.HSCore.Util.Math.getOverlappedRange(a, a + o, t.z, t.z + t.ZSize)  ||  !!h.HSCore.Util.Math.isPolygonOverlapped(e.contentOutline, t.outline)
        }(n)  &&  (n instanceof h.HSCore.Model.NCPBackgroundWallUnit ? t.push(n.getOutlineIncludeMolding()) : t.push(n.outline))
})), this.content instanceof h.HSCore.Model.NCPBackgroundWallBase  &&  (n.forEachOpening((function(n) {

if (n  &&  h.HSCore.Util.Room.isEntityInRoom(n, e.room)) {

    var a = e._getOpeningSnapOuterline(n);
    a  &&  t.push(a)
}
})), n.forEachParametricOpenings((function(n) {

if (n  &&  h.HSCore.Util.Room.isEntityInRoom(n, e.room)) {

    var a = e._getOpeningSnapOuterline(n);
    a  &&  t.push(a)
}
}))), t
}
}, {

key: "_getOpeningSnapOuterline",
value: function(e) {

    var t, n = this.content.host;
    if (e.getHost()  &&  n instanceof h.HSCore.Model.Face) {

        var a = null   == =  (t = f.HSApp.Util.NCustomizedFeatureModel.getWallFacePlane(n))  ||  void 0   == =  t ? void 0 : t.getNorm(),
        o = f.HSApp.Util.NCustomizedFeatureModel.getOpeningVerticalNorm(e);
        if (a  &&  o) {

            var i, r = e.getPocketSize();
            if (e instanceof h.HSCore.Model.Opening) {

                var l = 0;
                l = a.equals(o) ? (null  ==  r ? void 0 : r.bSize)  ||  0 : (null  ==  r ? void 0 : r.aSize)  ||  0, i = this._getOpeningOutlineIncludePocket(e, l)
            } else if (e instanceof h.HSCore.Model.ParametricOpening) {

            var s = e.contentType,
            c = 0;
            c = s.isTypeOf("corner bay window")  ||  s.isTypeOf("bay window")  ||  s.isTypeOf("corner window") ? (null  ==  r ? void 0 : r.size)  ||  0 : a.equals(o) ? (null  ==  r ? void 0 : r.aSize)  ||  0 : (null  ==  r ? void 0 : r.bSize)  ||  0;
            var u = e.getDiffShellInfos();
            if (!u  ||  !u.length) return;
            var p = u[0].topoFaces.find((function(e) {

                return !0   == =  e.isBottom
            }));
        if (!p) return;
        var d = p.path.outer,
        g = v.MathAlg.CalculateOffset.curve3dsByOffsets(d, c, 0).loops[0],
        m = [];
        g.forEach((function(e) {

            m.push.apply(m, [new v.Vector2(e.getStartPt().x, e.getStartPt().y), new v.Vector2(e.getEndPt().x, e.getEndPt().y)])
        })), i = new v.Loop(m).getAllPoints()
}
return i
}
}
}
}, {

key: "_getOpeningOutlineIncludePocket",
value: function(e, t) {

    var n, a = t  ||  0,
    o = e.x,
    i = e.y,
    r = e.rotation,
    l = e.host;
    if (e instanceof h.HSCore.Model.Opening) {

        var s = e.XSize,
        c = e.YSize,
        u = s / 2,
        p = c  >=  l.width ? c / 2 : l.width / 2;
        n = [new v.Vector2(-(u + a), -p), new v.Vector2(u + a, -p), new v.Vector2(u + a, p), new v.Vector2(-(u + a), p)]
    }
if (n) {

    var d = new v.Vector2,
    f = new v.Vector2(o, i),
    m = g.Math.degToRad(r  ||  0);
    return n.map((function(e) {

        var t = new v.Vector2(e.x, e.y);
        return t.rotate(d, -m), t.add(f), t
    }))
}
}
}, {

key: "getOutlineObjs",
value: function(e) {

    return [{

            id: e.id,
            outline: e.outline,
            bottom: e.z,
            top: e.z + e.ZSize
        }]
}
}, {

key: "snap2Contours",
value: function(e, t, n) {

    var a = this.getModelBoundLineExt(this.contentOutline, n),
    o = x(a[0]),
    i = x(a[1]),
    r = o.clone().add((new g.Vector3).subVectors(o, i).setLength(.01)),
    l = i.clone().add((new g.Vector3).subVectors(i, o).setLength(.01)),
    s = new Set,
    c = [];
    if (e.forEach((function(e) {

        if (e  &&  e.length  >=  3) {

            s.clear();
            for (var t = 0; t < e.length; t++)
            if (!s.has(t)) {

                var n = (t + 1) % e.length;
                if (h.HSCore.Util.Math.isParallel(a[0], a[1], e[t], e[n])) {

                    var o = x(e[t]),
                    i = x(e[n]);
                    h.HSCore.Util.Math.isSegmentsProjectionOverlapped(r, l, o, i)  &&  c.push({

                        point: o,
                        dist: h.HSCore.Util.Math.closestDistance(o, a[0], a[1])
                    }), s.add(n)
            } else {

            var u = h.HSCore.Util.Math.getPerpendicularIntersect(e[t], a[0], a[1]);
            h.HSCore.Util.Math.isPointOnLineSegment(u, a[0], a[1])  &&  c.push({

                point: e[t],
                dist: h.HSCore.Util.Math.closestDistance(e[t], a[0], a[1])
            })
    }
s.add(t)
}
}
})), c.length) {

c.sort((function(e, t) {

    return e.dist - t.dist
}));
var u = c[0],
p = u.point,
d = u.dist;
if (m.default.MathUtils.smallerOrEqual(d, .12)) return h.HSCore.Util.Math.isPoint2dLeft(p, a[0], a[1]) ? t - d : t + d
}
return t
}
}, {

key: "snap2ZPlanes",
value: function(e, t) {

    var n = this;
    if (!this.room) return e;
    var a = h.HSCore.Doc.getDocManager().activeDocument,
    o = [0, this.room.ceilingHeight3d  ||  0];
    a.forEachContent((function(e) {

        e.id  ! ==   n.content.id  &&  e  &&  e.outline  &&  h.HSCore.Util.Room.isEntityInRoom(e, n.room)  &&  n.getOutlineObjs(e).filter((function(e) {

            return h.HSCore.Util.Math.isPolygonOverlapped(n.contentOutline, e.outline)
        })).forEach((function(e) {

        var t = e.bottom,
        n = e.top;
        o.includes(t)  ||  o.push(t), o.includes(n)  ||  o.push(n)
    }))
}));
var i, r = this.originTransform,
l = (r.x, r.y, r.z),
s = (r.XSize, r.YSize, r.ZSize);
if (t   == =  M.bottom) i = l - e;
else {

    if (t  ! ==   M.top) return e;
    i = l + s + e
}
var c = o.reduce((function(e, t) {

    var n = t - i;
    return Math.abs(n) < Math.abs(e)  &&  (e = n), e
}), Number.MAX_SAFE_INTEGER);
return Math.abs(c) < .12 ? e + (t   == =  M.top ? c : -c) : e
}
}, {

key: "getModelBoundLineExt",
value: function(e, t) {

    switch (t) {

        case M.left:
        return [e[3], e[0]];
        case M.right:
        return [e[1], e[2]];
        case M.front:
        return [e[0], e[1]];
        case M.back:
        return [e[2], e[3]];
        default:
        return []
    }
}
}, {

key: "getOutlineWithDragOffsetValue",
value: function(e, t) {

    var n = this.originTransform,
    a = {

        x: 0,
        y: 0
    },
o = this.originTransform,
i = o.x,
r = o.y,
l = o.z,
s = o.XSize,
c = o.YSize,
u = (o.ZSize, {

    x: i,
    y: r,
    z: l
}),
p = c,
d = (s + e.x) / 2,
g = (p + e.y) / 2,
f = [{

        x: -d,
        y: -g
    }, {

    x: d,
    y: -g
}, {

x: d,
y: g
}, {

x: -d,
y: g
}];
return this.content instanceof h.HSCore.Model.NCPBackgroundWallUnit  &&  this.adjustNCPBackgroundWallUnitOutline(f), f.map((function(e) {

    return h.HSCore.Util.Math.rotatePointCW(a, e, n.rotation).add(u).add(t)
}))
}
}, {

key: "adjustNCPBackgroundWallUnitOutline",
value: function(e) {

    var t, n, a, o, i = this.content.findSelfMoldingByType("left"),
    r = this.content.findSelfMoldingByType("right"),
    l = 0,
    s = 0;
    i  &&  (l = null  ! ==   (t = i.parameters)  &&  void 0  ! ==   t  &&  t.offset ? (null   == =  (n = i.parameters)  ||  void 0   == =  n ? void 0 : n.offset) / 1e3 : 0);
    r  &&  (s = null  ! ==   (a = r.parameters)  &&  void 0  ! ==   a  &&  a.offset ? (null   == =  (o = r.parameters)  ||  void 0   == =  o ? void 0 : o.offset) / 1e3 : 0);
    e[0].x = e[0].x - l, e[1].x = e[1].x + s, e[2].x = e[2].x + s, e[3].x = e[3].x - l
}
}])
}())
}
