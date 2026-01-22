/**
 * Module: SnapTo
 * Original ID: 664005
 * Exports: SnapToWall2D, SnapToGusset
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(713688)),
u = a(n(690294)),
p = n(704124),
d = function(e, t) {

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
}(n(815362)),
g = n(203706),
f = n(635589);

function m(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n, a, o) {

        var r;
        return (0, i.default)(this, t),
        (r = m(this, t))._content = e,
        r._requestType = n,
        r._targetSize = a,
        r._draggingGizmo = o,
        r.output = r._content,
        r._contents = {
        },
    r._xInitial = r._content.x,
    r._yInitial = r._content.y,
    r._initXSize = r._content.XSize,
    r._getBeginSize(e),
    r.signalResizeSnapped = new f.HSCore.Util.Signal,
    r
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onExecute",
        value: function() {

            this._contents = this._content.contents  ||  {
            }, this._content.contents = {
        };
    var e = this._content,
    t = this.context.transManager;
    if (this._session = t.startSession({

        undoRedo: !1
    }), this._contentBase = ["x", "y", "z", "XSize", "YSize", "ZSize"].reduce((function(t, n) {

    return t[n] = e[n], t
}), {
}), (this._content instanceof f.HSCore.Model.Opening  ||  this._content instanceof f.HSCore.Model.ParametricOpening)  &&  (this._content.getHost() instanceof f.HSCore.Model.NCustomizedParametricRoof ? this._openingRequest = t.createRequest(HSFPConstants.RequestType.MoveRoofOpening, [this._content, this._content.getHost(), this._content.getHostRoofFaceId(), void 0]) : this._openingRequest = t.createRequest(HSFPConstants.RequestType.MoveOpening, [this._content, !1, void 0, !0])), this._targetSize) return this._commitRequest((0, p.getTargetSize)(e, this._targetSize)), this._commitSession(), void this.mgr.complete(this);
if (!(this._content.getHost() instanceof f.HSCore.Model.NCustomizedParametricRoof)) {

    this.snappingHelper = new HSApp.Snapping.Helper(e);
    var n = this._getSnappingStrategies(this.snappingHelper);
    this.snappingHelper.strategies = n
}
}
}, {

key: "_getBeginSize",
value: function(e) {

    if (e instanceof f.HSCore.Model.Content) {

        var t = {

            x: e.XSize,
            y: e.YSize,
            z: e.ZSize
        };
    this.beginSizes = t
}
}
}, {

key: "_doSnappingCallback",
value: function(e) {

    var t = {

        x: 0,
        y: 0
    },
n = f.HSCore.Util.Math.rotatePointCW(t, {

    x: e[0],
    y: e[1]
}, -this._content.rotation);
n.x = this._draggingGizmo.x * (this._content.XLength * this._content.XScale - this._contentBase.XSize + this._draggingGizmo.x * n.x), n.y = this._draggingGizmo.y * (this._content.YLength * this._content.YScale - this._contentBase.YSize + this._draggingGizmo.y * n.y), n = f.HSCore.Util.Math.rotatePointCW(t, {

    x: n.x,
    y: n.y
}, this._content.rotation), e[0] = n.x, e[1] = n.y;
var a = this._getTargetSizeAndOffset(e),
o = a.targetSize,
i = a.offset;
this._commitRequest(o, i), 3   == =  e.length  &&  (this._content.z  +=  e[2])
}
}, {

key: "_contentVialidator",
value: function(e) {

    if (e.ID  ==  this._content.ID) return !1;
    var t = e.outline;
    if (t.length < 3) return !1;
    for (var n = f.HSCore.Util.Math.rotatePointCW({

        x: 0,
        y: 0
    }, {

    x: this._content.x,
    y: this._content.y
}, -this._content.rotation), a = this._poly(n, this._content), o = 0; o < a.length; o++)
if (f.HSCore.Util.Math.isPolygonOverlapped(t, a[o])) return !0;
return !1
}
}, {

key: "onCleanup",
value: function() {

    this._session  &&  this._session.abort(), this.snappingHelper = null, this._content.contents = this._contents
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "onReceive",
value: function(e, n) {

    var a, o, i, r, l, u = !0;
    switch (e) {

        case "dragmove":
        if (!n.offset) break;
        var p = this._getTargetSizeAndOffset(n.offset),
        d = p.targetSize,
        g = p.offset;
        this._commitRequest(d, g), this._doSnapping();
        break;
        case "dragend":
        var f = HSApp.Util.Entity.getEntityCustomizeSize(this._content.metadata);
        this._adjustContentSize(f), this.resizeParametricModel(), this._commitSession(), this.mgr.complete(this), u = !1;
        break;
        default:
        u = (a = t, o = "onReceive", i = this, r = 3, l = (0, c.default)((0, s.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof l ? function(e) {

            return l.apply(i, e)
        } : l)([e, n])
}
return u
}
}, {

key: "_commitSession",
value: function() {

    this._openingRequest  &&  this.context.transManager.commit(this._openingRequest), this._session.commit(), this._session = void 0
}
}, {

key: "_adjustContentSize",
value: function(e) {

    if (e  &&  e.enableScale) {

        var t = e.step,
        n = this._contentBase,
        a = this._draggingGizmo,
        o = this._content,
        i = {

            x: e.xSize.isScalable ? (0, p.getNumberWithStep)(o.XSize, t, e.xSize.range) : o.XLength,
            y: e.ySize.isScalable ? (0, p.getNumberWithStep)(o.YSize, t, e.ySize.range) : o.YLength,
            z: e.zSize.isScalable ? (0, p.getNumberWithStep)(o.ZSize, t, e.zSize.range) : o.ZLength
        },
    r = {

        x: a.x * (i.x ? i.x - n.XSize : 0),
        y: a.y * (i.y ? i.y - n.YSize : 0)
    },
l = f.HSCore.Util.Math.rotatePointCW({

    x: 0,
    y: 0
}, r, o.rotation);
["x", "y"].forEach((function(e) {

    l[e]  *=  .5, l[e]  +=  n[e] - o[e]
})), this._commitRequest(i, l)
}
}
}, {

key: "_poly",
value: function(e, t) {

    var n, a, o, i, r = {

        x: 0,
        y: 0
    },
l = [];
if (0  !=  this._draggingGizmo.x  &&  [n = e.x, o = e.y - t.YLength * t.YScale * .5, a = e.x + 500 * this._draggingGizmo.x, i = e.y + t.YLength * t.YScale * .5].every(f.HSCore.Util.Object.isValidNumber)) {

    for (var s = [{

            x: n,
            y: o
        }, {

        x: a,
        y: o
    }, {

    x: a,
    y: i
}, {

x: n,
y: i
}], c = 0; c < 4; c++) s[c] = f.HSCore.Util.Math.rotatePointCW(r, {

x: s[c].x,
y: s[c].y
}, this._content.rotation);
l.push(s)
}
if (0  !=  this._draggingGizmo.y  &&  [n = e.x - t.XLength * t.XScale * .5, o = e.y, a = e.x + t.XLength * t.XScale * .5, i = e.y + 500 * this._draggingGizmo.y].every(f.HSCore.Util.Object.isValidNumber)) {

    for (var u = [{

            x: n,
            y: o
        }, {

        x: a,
        y: o
    }, {

    x: a,
    y: i
}, {

x: n,
y: i
}], p = 0; p < 4; p++) u[p] = f.HSCore.Util.Math.rotatePointCW(r, {

x: u[p].x,
y: u[p].y
}, this._content.rotation);
l.push(u)
}
return l
}
}, {

key: "_isWallOpening",
value: function(e) {

    return f.HSCore.Util.Content.isWallOpening(e)
}
}, {

key: "_doSnapping",
value: function() {

    if (this.snappingHelper  &&  !this._isWallOpening(this._content)) {

        var e = new d.Vector2(this._draggingGizmo);
        Math.abs(this._content.rotation) > 1e-6  &&  e.transform(d.Matrix3.makeRotate({

            x: 0,
            y: 0
        }, -this._content.rotation * Math.PI / 180));
    var t = this.snappingHelper.doSnapping({

        snapOffset: .05,
        autoFitEnable: !1,
        ignoreSnapOffset: !0,
        notZ: !0,
        fixedZValue: this._content.z,
        draggingGizmo: e
    });
this.signalResizeSnapped.dispatch(t)
}
}
}, {

key: "_commitRequest",
value: function(e, t) {

    if (this._openingRequest) this._openingRequest.receive("resize", {

        x: e.x,
        y: e.y,
        z: e.z,
        ignoreValidate: !0
    }), this._openingRequest.receive("moveto", {

    position: new HSMath.Vector2(this._content.x, this._content.y).added(t),
    snap: !0
});
else {

    var n = this.context.transManager,
    a = n.createRequest(this._requestType, [this._content, e, t]);
    n.commit(a, !0)
}
}
}, {

key: "_getTargetSizeAndOffset",
value: function(e) {

    var t = this._content,
    n = this._draggingGizmo,
    a = this._contentBase,
    o = {

        x: 0,
        y: 0
    },
i = f.HSCore.Util.Math.rotatePointCW(o, {

    x: e[0],
    y: e[1]
}, -t.rotation),
r = {
},
l = n.x * i.x,
s = n.y * i.y,
c = null;
0   == =  n.x ? r.y = a.YSize + s : 0   == =  n.y ? r.x = a.XSize + l : l / a.XSize > s / a.YSize ? (r.x = a.XSize + l, c = ["x", "y"]) : (r.y = a.YSize + s, c = ["x", "y"]);
var u = (0, p.getTargetSize)(t, r, c);
if (t instanceof f.HSCore.Model.NCustomizedParametricStairs) {

    var d = t.getPropertyMap();
    if (void 0  ! ==   u.x) {

        var g = d.get(f.HSCore.Model.ParametricStairPropertyTypeEnum.WIDTH);
        if (g.minMax) {

            var m = .001 * g.minMax[0],
            h = .001 * g.minMax[1];
            u.x < m  &&  (u.x = m), u.x > h  &&  (u.x = h)
        }
}
if (void 0  ! ==   u.y) {

    var y = d.get(f.HSCore.Model.ParametricStairPropertyTypeEnum.LENGTH);
    if (y.minMax) {

        var v = .001 * y.minMax[0],
        C = .001 * y.minMax[1];
        u.y < v  &&  (u.y = v), u.y > C  &&  (u.y = C)
    }
}
}
var _ = {

    x: n.x * (u.x ? u.x - a.XSize : 0),
    y: n.y * (u.y ? u.y - a.YSize : 0)
},
S = f.HSCore.Util.Math.rotatePointCW(o, _, t.rotation);
return ["x", "y"].forEach((function(e) {

    S[e]  *=  .5, S[e]  +=  a[e] - t[e]
})), {

targetSize: u,
offset: S = this._getMoveOffsetRestrictForOpening(S, n, u)
}
}
}, {

key: "_getSnappingStrategies",
value: function(e) {

    var t = {
    },
n = this._content,
a = n.contentType,
o = [],
i = HSCatalog.ContentTypeEnum;
return a.isTypeOf(i.CornerWindow)  ||  a.isTypeOf(i.CornerFlatWindow)  ||  a.isTypeOf(i.Beam)  ||  (o.push(HSApp.Snapping.SnapToWall2D), t.SnapToWall2D = {

    doSnappingCallback: this._doSnappingCallback.bind(this)
}), n instanceof f.HSCore.Model.PAssembly  &&  (o.push(HSApp.Snapping.SnapToContent), t.snapToContent = {

doSnappingCallback: this._doSnappingCallback.bind(this),
vialidatorCallback: this._contentVialidator.bind(this)
}), a.isTypeOf(i.Beam)  &&  this._draggingGizmo.x * this._draggingGizmo.y  ==  0  &&  o.push(HSApp.Snapping.SnapToWallLines), a.isTypeOf(i.ext_ElectricalCeilingAppliances)  &&  (o.unshift(HSApp.Snapping.SnapToGusset), t.SnapToGusset = {

doSnappingCallback: this._doSnappingCallback.bind(this)
}), o.map((function(a) {

var o = t[a.ClassName] ? t[a.ClassName].doSnappingCallback : void 0,
i = t[a.ClassName] ? t[a.ClassName].vialidatorCallback : void 0;
return new a(n, e, o, i)
}))
}
}, {

key: "_getMoveOffsetRestrictForOpening",
value: function(e, t, n) {

    if (!HSApp.Util.Opening.isOpening(this._content)) return e;
    var a = HSApp.Util.Opening.getClosestAdjacentPointOnWall(this._content, HSApp.App.DimensionTypeEnum.inner);
    if (!a) return e;
    var o = a.start,
    i = a.end,
    r = f.HSCore.Util.Math.Vec2.fromCoordinate(o).subtract(i);
    r.normalize();
    var l = new f.HSCore.Util.Math.Line(o.x, o.y, i.x, i.y).getClosestPoint(this._content.x, this._content.y),
    s = new f.HSCore.Util.Math.Vec2(this._content.x, this._content.y),
    c = s.clone().subtract(l);
    if (o.add(c), i.add(c), 1   == =  t.x) {

        var u = r.clone().scale(-n.x / 2),
        p = f.HSCore.Util.Math.Vec2.fromCoordinate(s).add(u).subtract(i);
        if (f.HSCore.Util.Math.Vec2.dot(p, r) < 0) {

            var d = new f.HSCore.Util.Math.Vec2(this._xInitial, this._yInitial);
            d.add(r.scale(this._initXSize / 2)), n.x = f.HSCore.Util.Math.Vec2.distance(d, i), e = f.HSCore.Util.Math.Vec2.lerp(d, i, .5).subtract(s)
        }
} else if (-1   == =  t.x) {

var g = r.clone().scale(n.x / 2),
m = f.HSCore.Util.Math.Vec2.fromCoordinate(s).add(g).subtract(o);
if (f.HSCore.Util.Math.Vec2.dot(m, r) > 0) {

    var h = new f.HSCore.Util.Math.Vec2(this._xInitial, this._yInitial);
    h.subtract(r.scale(this._initXSize / 2)), n.x = f.HSCore.Util.Math.Vec2.distance(h, o), e = f.HSCore.Util.Math.Vec2.lerp(h, o, .5).subtract(s)
}
}
return e
}
}, {

key: "resizeParametricModel",
value: function() {

    var e = this._content,
    t = this.context.transManager;
    if (e instanceof f.HSCore.Model.NCustomizedParametricStairs) {

        var n = t.createRequest(HSFPConstants.RequestType.ResizeNCustomizedParametricStairs, [e, {

                x: this._contentBase.x,
                y: this._contentBase.y,
                z: this._contentBase.z
            }]);
    t.commit(n, !0)
} else if (e instanceof f.HSCore.Model.NCustomizedParametricModel) {

var a = t.createRequest(HSFPConstants.RequestType.ResizeNCustomizedParametricModel, [e, this.beginSizes]);
if (e instanceof f.HSCore.Model.NCPBackgroundWallBase) {

    var o = g.ClipTaskIntergration.getInstance();
    o.listenClipTaskSignal(), o.runClipTaskDefer((function() {

        return t.commit(a, !0)
    }), o.isNeedShowUI(e))
} else t.commit(a, !0)
}
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "2d视图下修改模型尺寸"
}
}, {

key: "getCurrentParams",
value: function() {

    return {

        activeSection: "contentResize",
        activeSectionName: "软装调整尺寸",
        clicksRatio: {

            id: "isOpening",
            name: "是否是门洞",
            subItem: {

                id: this._content instanceof f.HSCore.Model.Opening ? "yes" : "no",
                name: this._content instanceof f.HSCore.Model.Opening ? "是" : "否"
            }
    }
}
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
