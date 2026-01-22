/**
 * Module: CmdResizeInHardDecoration
 * Original ID: 472611
 * Exports: DirectionType, CmdResizeInHardDecoration
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DirectionType = t.CmdResizeInHardDecoration = void 0;
var o = a(n(420799)),
i = a(n(416996)),
r = a(n(684190)),
l = a(n(999944)),
s = a(n(126007)),
c = a(n(474653)),
u = a(n(713688)),
p = a(n(690294)),
d = n(815362),
g = n(518193),
f = n(635589),
m = n(704124),
h = n(944200),
y = n(934901);

function v(e, t, n) {

    return t = (0, c.default)(t),
    (0, s.default)(e, C() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function C() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (C = function() {

    return !!e
})()
}

function _(e, t, n, a) {

    var o = (0, u.default)((0, c.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
var S = t.DirectionType = {

    none: 0,
    left: 2,
    right: 4,
    bottom: 8,
    top: 16,
    front: 32,
    back: 64
};
t.CmdResizeInHardDecoration = function(e) {

    function t(e, n, a, o) {

        var i;
        return (0, r.default)(this, t),
        (i = v(this, t))._contents = void 0,
        i._firstContent = void 0,
        i._resizeRange = void 0,
        i._saved = void 0,
        i._direction = void 0,
        i._directionType = void 0,
        i._contentRotMat = void 0,
        i._baseLength = void 0,
        i._position = void 0,
        i._resizeRequest = void 0,
        i.snappingHelper = void 0,
        i.contentOutline = void 0,
        i.snapContours = void 0,
        i.room = void 0,
        i._is2D = void 0,
        i._showOutOfRangeTip = void 0,
        i._contents = Array.isArray(e) ? e : [e],
        i._firstContent = i._contents[0],
        i._direction = n,
        i._saved = [],
        i._is2D = !1,
        i._baseLength = a,
        i._position = o,
        i._directionType = i._getDirectionType(),
        i._showOutOfRangeTip = !1,
        i
    }
return (0, p.default)(t, e),
(0, l.default)(t, [{

        key: "onExecute",
        value: function() {

            this._saveOriginalData(), this._initSnapping(), this._resizeRange = h.WallFaceAssemblyUtil.getLimitScale(this._contents), this._createMoveRequest(), this.room = f.HSCore.Util.Room.getRoomContentIn(this._firstContent)
        }
}, {

key: "_createMoveRequest",
value: function() {

    this._resizeRequest = this.context.transManager.createRequest(HSFPConstants.RequestType.TransformInHardDecoration, [this._saved])
}
}, {

key: "_checkParamValid",
value: function(e) {

    return !!e.offset
}
}, {

key: "_resize",
value: function(e) {

    var t = this._getOffsetValue(e);
    if (1   == =  this._contents.length) {

        var n = this.resizeByScale(t);
        this._resizeRequest  &&  this._resizeRequest.onReceive(y.OptionTypeEnum.TransformAlone, {

            trans: [n]
        }), this._doSnapping(e)
} else {

var a = this.updateMultipleByScale(t);
this._resizeRequest  &&  this._resizeRequest.onReceive(y.OptionTypeEnum.TransformAlone, {

    trans: a
})
}
}
}, {

key: "_getFirstOriginData",
value: function() {

    var e = this;
    return this._saved.find((function(t) {

        return t.content   == =  e._firstContent
    }))
}
}, {

key: "_getDirectionType",
value: function() {

    var e = this._direction;
    return e.isParallel(d.Vector3.readonlyX()) ? e.x > 0 ? S.right : S.left : e.isParallel(d.Vector3.readonlyY()) ? e.y > 0 ? S.back : S.front : e.isParallel(d.Vector3.readonlyZ()) ? e.z > 0 ? S.top : S.bottom : S.none
}
}, {

key: "resetFirstContent2Origin",
value: function() {

    var e = this._getFirstOriginData();
    this._firstContent.x = e.position.x, this._firstContent.y = e.position.y, this._firstContent.z = e.position.z, this._firstContent.XScale = e.scale.x, this._firstContent.YScale = e.scale.y, this._firstContent.ZScale = e.scale.z
}
}, {

key: "_terminateCmd",
value: function() {

    var e = this.adjustContentSize();
    if (e) this._resizeRequest  &&  this._resizeRequest.onReceive(y.OptionTypeEnum.TransformAlone, {

        trans: [e]
    });
else {

    var t = [{

            content: this._firstContent,
            position: new d.Vector3(this._firstContent),
            scale: new d.Vector3(this._firstContent.XScale, this._firstContent.YScale, this._firstContent.ZScale)
        }];
this.resetFirstContent2Origin(), this._resizeRequest  &&  this._resizeRequest.onReceive(y.OptionTypeEnum.TransformAlone, {

    trans: t
})
}
var n = g.HSApp.App.getApp().transManager;
this._resizeRequest  &&  n.commit(this._resizeRequest), this.mgr.complete(this)
}
}, {

key: "onReceive",
value: function(e, n) {

    switch (e) {

        case "dragstart":
        break;
        case "sliderdragstart":
        return this._directionType = S.none, !1;
        case "sliderdragmove":
        case "dragmove":
        return !this._checkParamValid(n)  ||  (this._resize(n), !0);
        case "sliderdragend":
        case "mouseup":
        case "dragend":
        return this._terminateCmd(), !1;
        default:
        return !!_(t, "onReceive", this, 3)([e, n])
    }
return !!_(t, "onReceive", this, 3)([e, n])
}
}, {

key: "_doSnapping",
value: function(e) {

    var t;
    this.snappingHelper  &&  this.snappingHelper.doSnapping({

        snapOffset: .05,
        autoFitEnable: !1,
        ignoreSnapOffset: !0,
        notZ: !0,
        freeMove: null   == =  (t = e.event)  ||  void 0   == =  t ? void 0 : t.ctrlKey,
        manipulationType: f.HSCore.Util.Math.isZero(this._direction.z) ? void 0 : "contentResizeZ"
    })
}
}, {

key: "isTurnOn",
value: function(e, t) {

    return 0  !=  (e & t)
}
}, {

key: "adjustContentSize",
value: function() {

    if (1   == =  this._contents.length) {

        var e = g.HSApp.Util.Entity.getEntityCustomizeSize(this._firstContent.metadata);
        if (e  &&  e.enableScale) {

            var t = this._getFirstOriginData(),
            n = {

                x: t.length.x * t.scale.x,
                y: t.length.y * t.scale.y,
                z: t.length.z * t.scale.z
            },
        a = {

            x: this._firstContent.XSize,
            y: this._firstContent.YSize,
            z: this._firstContent.ZSize
        },
    o = e.step,
    i = (a = {

        x: e.xSize.isScalable ? (0, m.getNumberWithStep)(a.x, o, e.xSize.range) : n.x,
        y: e.ySize.isScalable ? (0, m.getNumberWithStep)(a.y, o, e.ySize.range) : n.y,
        z: e.zSize.isScalable ? (0, m.getNumberWithStep)(a.z, o, e.zSize.range) : n.z
    }).x - n.x,
r = a.y - n.y,
l = a.z - n.z,
s = this._getPositionOffset();
s.x  *=  i, s.y  *=  r, s.z  *=  l, s.transform(this._contentRotMat);
var c = {

    x: s.x,
    y: s.y,
    z: s.z
};
return {

    content: this._firstContent,
    scale: new d.Vector3(a.x / t.length.x, a.y / t.length.y, a.z / t.length.z),
    position: this._position.add(c)
}
}
}
}
}, {

key: "_getPositionOffset",
value: function() {

    var e = new d.Vector3;
    return this.isTurnOn(this._directionType, S.left) ? e.x = -.5 : this.isTurnOn(this._directionType, S.right)  &&  (e.x = .5), this.isTurnOn(this._directionType, S.front) ? e.y = -.5 : this.isTurnOn(this._directionType, S.back)  &&  (e.y = .5), this.isTurnOn(this._directionType, S.bottom)  &&  (e.z = -1), e
}
}, {

key: "getOffsetValue",
value: function(e) {

    var t = function(e) {

        return e < 0 ? -1 : e > 0 ? 1 : 0
    };
return new d.Vector3(e.x * t(this._direction.x), e.y * t(this._direction.y), e.z * t(this._direction.z))
}
}, {

key: "resizeByScale",
value: function(e) {

    var t = this._getPositionOffset(),
    n = this.getOffsetValue(e);
    this._computeOffsetValueBySnapping(n, t.clone());
    var a = this._getFirstOriginData(),
    o = a.length,
    i = a.scale,
    r = o.x * i.x,
    l = o.y * i.y,
    s = o.z * i.z,
    c = !1;
    if (this._resizeRange) {

        var u = function(e, t, n, a) {

            var o = a[0],
            i = a[1],
            r = t * n,
            l = (e + r) / t;
            return d.MathUtil.isNearlySmaller(l, o) ? (c = !0, o * t - r) : d.MathUtil.isNearlyBigger(l, i) ? (c = !0, i * t - r) : e
        };
    n.x = this._resizeRange.xScale ? u(n.x, o.x, i.x, this._resizeRange.xScale) : 0, n.y = this._resizeRange.yScale ? u(n.y, o.y, i.y, this._resizeRange.yScale) : 0, n.z = this._resizeRange.zScale ? u(n.z, o.z, i.z, this._resizeRange.zScale) : 0
}
this._showTips(c);
var p = {

    x: r + n.x,
    y: l + n.y,
    z: s + n.z
};
return p.x = f.HSCore.Util.Math.toPersistentPrecision(p.x), p.y = f.HSCore.Util.Math.toPersistentPrecision(p.y), p.z = f.HSCore.Util.Math.toPersistentPrecision(p.z), n.x = p.x - r, n.y = p.y - l, n.z = p.z - s, t.x  *=  n.x, t.y  *=  n.y, t.z  *=  n.z, t.transform(this._contentRotMat), {

    content: this._firstContent,
    scale: new d.Vector3(p.x / o.x, p.y / o.y, p.z / o.z),
    position: a.position.added(t)
}
}
}, {

key: "updateMultipleByScale",
value: function(e) {

    var t = this,
    n = this._getPositionOffset(),
    a = this.getOffsetValue(e);
    this._computeOffsetValueBySnapping(a, n.clone());
    var o = this._baseLength,
    i = (o.x + a.x) / o.x,
    r = (o.y + a.y) / o.y,
    l = (o.z + a.z) / o.z,
    s = new d.Vector3(i, r, l),
    c = !1;
    if (this._resizeRange) {

        var u = function(e, t) {

            var n = t[0],
            a = t[1];
            return d.MathUtil.isNearlySmaller(e, n) ? (c = !0, n) : d.MathUtil.isNearlyBigger(e, a) ? (c = !0, a) : e
        },
    p = this._saved.map((function(e) {

        var n = e.scale.x * i,
        a = e.scale.y * r,
        o = e.scale.z * l;
        return n = t._resizeRange.xScale ? u(n, t._resizeRange.xScale) : 1, a = t._resizeRange.yScale ? u(a, t._resizeRange.yScale) : 1, o = t._resizeRange.zScale ? u(o, t._resizeRange.zScale) : 1, {

            x: n / e.scale.x,
            y: a / e.scale.y,
            z: o / e.scale.z
        }
}));
this._showTips(c);
for (var g = p[0], m = 1; m < p.length; m++)(a.x > 0  &&  p[m].x < g.x  ||  a.x < 0  &&  p[m].x > g.x)  &&  (g.x = p[m].x), (a.y > 0  &&  p[m].y < g.y  ||  a.y < 0  &&  p[m].y > g.y)  &&  (g.y = p[m].y), (a.z > 0  &&  p[m].z < g.z  ||  a.z < 0  &&  p[m].z > g.z)  &&  (g.z = p[m].z);
s.copy(g)
}
return s.x = f.HSCore.Util.Math.toPersistentPrecision(s.x), s.y = f.HSCore.Util.Math.toPersistentPrecision(s.y), s.z = f.HSCore.Util.Math.toPersistentPrecision(s.z), n.x  *=  s.x * o.x - o.x, n.y  *=  s.y * o.y - o.y, n.z  *=  s.z * o.z - o.z, this._saved.map((function(e) {

    var a = e.position.subtracted(t._position);
    a.transform(t._contentRotMat.inversed());
    var o = a.x * s.x + n.x,
    i = a.y * s.y + n.y,
    r = a.z * s.z + n.z,
    l = new d.Vector3(o, i, r).transform(t._contentRotMat).add(t._position);
    return {

        content: e.content,
        scale: s,
        position: l
    }
}))
}
}, {

key: "_getOffsetValue",
value: function(e) {

    var t = e.offset  ||  [],
    n = (0, i.default)(t, 3),
    a = n[0],
    o = void 0   == =  a ? 0 : a,
    r = n[1],
    l = void 0   == =  r ? 0 : r,
    s = n[2],
    c = void 0   == =  s ? 0 : s;
    if (this._is2D) {

        var u = g.HSApp.Util.Entity.getEntityTransform(this._contents),
        p = f.HSCore.Util.Math.rotatePointCW({

            x: 0,
            y: 0
        }, {

        x: o,
        y: l
    }, -u.rotation);
return new d.Vector3(p.x, p.y, 0)
}
return new d.Vector3(o, l, c)
}
}, {

key: "_saveOriginalData",
value: function() {

    var e = this;
    this._contents.forEach((function(t) {

        e._saved.push({

            content: t,
            position: new d.Vector3(t),
            scale: new d.Vector3(t.XScale, t.YScale, t.ZScale),
            rotation: new d.Vector3(t.XRotation, t.YRotation, t.ZRotation),
            length: new d.Vector3(t.XLength, t.YLength, t.ZLength)
        })
}));
var t = this._contents[0],
n = (new d.Quaternion).setFromEuler(new d.Euler(d.MathUtil.degreeToRadius(-t.XRotation), d.MathUtil.degreeToRadius(-t.YRotation), d.MathUtil.degreeToRadius(-t.ZRotation), 5));
this._contentRotMat = d.Matrix4.makeRotateFromQuaternion(n)
}
}, {

key: "_showTips",
value: function(e) {

    e  &&  !this._showOutOfRangeTip ? (LiveHint.show(ResourceManager.getString("plugin_wallface_assembly_backgroundwall_outofrange"), 2e3, void 0, {

        canclose: !0
    }), this._showOutOfRangeTip = !0) : e  ||  (this._showOutOfRangeTip = !1)
}
}, {

key: "_initSnapping",
value: function() {

    this.snappingHelper = new g.HSApp.Snapping.Helper(this._contents);
    var e = this._getSnappingStrategies(this.snappingHelper);
    this.snappingHelper.strategies = e
}
}, {

key: "_getSnappingStrategies",
value: function(e) {

    var t = {
    },
n = this._contents[0];
return [].map((function(a) {

    var o = t[a.ClassName] ? t[a.ClassName].doSnappingCallback : void 0;
    return new a(n, e, o)
}))
}
}, {

key: "_computeOffsetValueBySnapping",
value: function(e, t) {

    if (t.x  *=  e.x, t.y  *=  e.y, t.z  *=  e.z, t.transform(this._contentRotMat), this.contentOutline = this.getOutlineWithDragOffsetValue(e, t.clone()), this.isTurnOn(this._directionType, S.left | S.right | S.front | S.back)) {

        if (this.snapContours  ||  (this.snapContours = this._getSnapContours()), this.isTurnOn(this._directionType, S.left | S.right)) {

            var n = this._directionType & (S.left | S.right);
            e.x = this._snap2Contours(this.snapContours, e.x, n)
        }
    if (this.isTurnOn(this._directionType, S.front | S.back)) {

        var a = this._directionType & (S.front | S.back);
        e.y = this._snap2Contours(this.snapContours, e.y, a)
    }
}
if (this.isTurnOn(this._directionType, S.bottom | S.top)) {

    var o = this._directionType & (S.bottom | S.top);
    e.z = this.snap2ZPlanes(e.z, o)
}
return e
}
}, {

key: "_getModelBoundLineExt",
value: function(e, t) {

    switch (t) {

        case S.left:
        return [e[3], e[0]];
        case S.right:
        return [e[1], e[2]];
        case S.front:
        return [e[0], e[1]];
        case S.back:
        return [e[2], e[3]];
        default:
        return []
    }
}
}, {

key: "_snap2Contours",
value: function(e, t, n) {

    var a = this._getModelBoundLineExt(this.contentOutline, n),
    o = a[0],
    i = a[1],
    r = i.subtracted(o).normalize(),
    l = o.added(r.multiplied(-.01)),
    s = i.added(r.multiplied(.01)),
    c = new d.Line2d(l, s),
    u = c.getRange(),
    p = new Set,
    g = [];
    if (e.forEach((function(e) {

        if (e  &&  e.length  >=  3) {

            p.clear();
            for (var t = 0; t < e.length; t++) {

                var n = e[t];
                if (n.isLine())
                if (r.isParallel(n.getDirection())) {

                    var a = d.MathAlg.CalculateProject.line1ToLine2(n, c);
                    if (a.max < u.min  ||  a.min > u.max) continue;
                    var o = n.getStartPt();
                    g.push({

                        point: o,
                        dist: d.MathAlg.Distance.pointToCurve2d(o, c)
                    })
            } else {

            var i = n.getStartPt();
            c.containsProjectedPt(i)  &&  g.push({

                point: i,
                dist: d.MathAlg.Distance.pointToCurve2d(i, c)
            })
    }
}
}
})), g.length) {

g.sort((function(e, t) {

    return e.dist - t.dist
}));
var m = g[0],
h = m.point,
y = m.dist;
if (d.MathUtil.isNearlySmallerOrEqual(y, .12)) return f.HSCore.Util.Math.isPoint2dLeft(h, a[0], a[1]) ? t - y : t + y
}
return t
}
}, {

key: "snap2ZPlanes",
value: function(e, t) {

    var n = this;
    if (!this.room) return e;
    var a, o = f.HSCore.Doc.getDocManager().activeDocument,
    i = [0, this.room.ceilingHeight3d  ||  0];
    if (o.forEachContent((function(e) {

        e.id  ! ==   n._firstContent.id  &&  e  &&  e.outline  &&  f.HSCore.Util.Room.isEntityInRoom(e, n.room)  &&  f.HSCore.Util.Math.isPolygonOverlapped(n.contentOutline, e.outline)  &&  (i.includes(e.z)  ||  i.push(e.z), i.includes(e.z + e.ZSize)  ||  i.push(e.z + e.ZSize))
    })), t   == =  S.bottom) a = this._position.z - e;
else {

    if (t  ! ==   S.top) return e;
    a = this._position.z + this._baseLength.z + e
}
var r = i.reduce((function(e, t) {

    var n = t - a;
    return Math.abs(n) < Math.abs(e)  &&  (e = n), e
}), Number.MAX_SAFE_INTEGER);
return Math.abs(r) < .12 ? e + (t   == =  S.top ? r : -r) : e
}
}, {

key: "getOutlineWithDragOffsetValue",
value: function(e, t) {

    var n = this,
    a = this._getFirstOriginData(),
    o = this._baseLength.x,
    i = this._baseLength.y,
    r = o + e.x,
    l = i + e.y;
    return new d.Box2([{

            x: -r / 2,
            y: -l / 2
        }, {

        x: r / 2,
        y: l / 2
    }]).getCornerPts().map((function(e) {

return e.vecRotate(-a.rotation.z * Math.PI / 180).add(n._position).add(t)
}))
}
}, {

key: "_getSnapContours",
value: function() {

    var e = [];
    return e.push(this._getRoomContour()), e.push.apply(e, (0, o.default)(this._getContentContours())), e
}
}, {

key: "_getRoomContour",
value: function() {

    var e = this.room;
    return e  &&  e.roomInfos.length ? e.roomInfos[0].path.outer : []
}
}, {

key: "_getContentContours",
value: function() {

    var e = this,
    t = [],
    n = g.HSApp.App.getApp().floorplan;
    return n.forEachContent((function(n) {

        n  &&  n.outline  &&  f.HSCore.Util.Room.isEntityInRoom(n, e.room)  &&  function(t) {

            if (t.id   == =  e._firstContent.id) return !1;
            if (!t.outline) return !1;
            var n = e._getFirstOriginData(),
            a = n.position.z,
            o = n.length.z * n.scale.z;
            return !!f.HSCore.Util.Math.getOverlappedRange(a, a + o, t.z, t.z + t.ZSize)  ||  !!f.HSCore.Util.Math.isPolygonOverlapped(e.contentOutline, t.outline)
        }(n)  &&  (n instanceof f.HSCore.Model.NCPBackgroundWallUnit ? t.push(n.getOutlineIncludeMolding()) : t.push(n.outline))
})), this._firstContent instanceof f.HSCore.Model.NCPBackgroundWallBase  &&  (n.forEachOpening((function(n) {

if (n  &&  f.HSCore.Util.Room.isEntityInRoom(n, e.room)) {

    var a = e._getOpeningSnapOuterline(n);
    a  &&  t.push(a)
}
})), n.forEachParametricOpenings((function(n) {

if (n  &&  f.HSCore.Util.Room.isEntityInRoom(n, e.room)) {

    var a = e._getOpeningSnapOuterline(n);
    a  &&  t.push(a)
}
}))), t.map((function(e) {

return new d.Loop(e).getAllCurves()
}))
}
}, {

key: "_getOpeningSnapOuterline",
value: function(e) {

    var t, n = this._firstContent.host;
    if (e.getHost()  &&  n instanceof f.HSCore.Model.Face) {

        var a = null   == =  (t = g.HSApp.Util.NCustomizedFeatureModel.getWallFacePlane(n))  ||  void 0   == =  t ? void 0 : t.getNorm(),
        o = g.HSApp.Util.NCustomizedFeatureModel.getOpeningVerticalNorm(e);
        if (a  &&  o) {

            var i, r = e.getPocketSize();
            if (e instanceof f.HSCore.Model.Opening) {

                var l = 0;
                l = a.equals(o) ? (null  ==  r ? void 0 : r.bSize)  ||  0 : (null  ==  r ? void 0 : r.aSize)  ||  0, i = this._getOpeningOutlineIncludePocket(e, l)
            } else if (e instanceof f.HSCore.Model.ParametricOpening) {

            var s = e.contentType,
            c = 0;
            c = s.isTypeOf("corner bay window")  ||  s.isTypeOf("bay window")  ||  s.isTypeOf("corner window") ? (null  ==  r ? void 0 : r.size)  ||  0 : a.equals(o) ? (null  ==  r ? void 0 : r.aSize)  ||  0 : (null  ==  r ? void 0 : r.bSize)  ||  0;
            var u = e.shellInfos.diffs[0].topoFaces.find((function(e) {

                return !0   == =  e.isBottom
            }));
        if (!u) return;
        var p = u.path.outer,
        m = d.MathAlg.CalculateOffset.curve3dsByOffsets(p, c, 0).loops[0],
        h = [];
        m.forEach((function(e) {

            h.push.apply(h, [new d.Vector2(e.getStartPt().x, e.getStartPt().y), new d.Vector2(e.getEndPt().x, e.getEndPt().y)])
        })), i = new d.Loop(h).getAllPoints()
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
    if (e instanceof f.HSCore.Model.Opening) {

        var s = e.XSize,
        c = e.YSize,
        u = s / 2,
        p = c  >=  l.width ? c / 2 : l.width / 2;
        n = [new d.Vector2(-(u + a), -p), new d.Vector2(u + a, -p), new d.Vector2(u + a, p), new d.Vector2(-(u + a), p)]
    }
if (n) {

    var g = new d.Vector2,
    m = new d.Vector2(o, i),
    h = THREE.Math.degToRad(r  ||  0);
    return n.map((function(e) {

        var t = new d.Vector2(e.x, e.y);
        return t.rotate(g, -h), t.add(m), t
    }))
}
}
}, {

key: "getDescription",
value: function() {

    return "3d视图下修改硬装模型尺寸"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(g.HSApp.Cmd.Command)
}
