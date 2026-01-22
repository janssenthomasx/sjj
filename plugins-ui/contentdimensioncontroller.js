/**
 * Module: ContentDimensionController
 * Original ID: 497520
 * Exports: DimensionFaceType, ContentDimensionController
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.DimensionFaceType = t.ContentDimensionController = void 0;
var a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(367441),
p = g(n(390715)),
h = n(635589),
f = g(n(815362));

function g(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return (g = function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a, r, s = {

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
})(e, t)
}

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
var b = t.DimensionFaceType = {

    centerTop: "centerTop",
    centerBottom: "centerBottom",
    centerLeft: "centerLeft",
    centerRight: "centerRight",
    centerBack: "centerBack",
    centerFront: "centerFront"
},
_ = (t.default = function(e) {

    function t(e, n, i, o, r) {

        var s;
        (0, a.default)(this, t), r  ||  (r = new _(i, e)), (s = m(this, t, [e, n, void 0, r])).getContentOffsetOutLineLoop = function(e, t) {

            var n = e.outline;
            return f.MathAlg.PolygonOffset.execute(new f.Polygon(n), t).offsetPolygon
        }, s.checkContentCollision = function(e, t) {

        var n = h.HSCore.Util.Collision.ClipPolygon([e], [t], {

            operation: h.HSCore.Util.Collision.ClipType.inter
        });
    return !(!n  ||  0   == =  n.length)  &&  !((n = h.HSCore.Util.Collision.ClipPolygon([s.content.outline], [t], {

        operation: h.HSCore.Util.Collision.ClipType.inter
    }))  &&  n.length > 0)
};
var l = e.application;
return s.isEnabled = l.appSettings.getViewItem("contentPrecisionLocation3d"), s.accordingFace = o, s.transManager = l.transManager, s.content = i, s._updateContentRoom(), s.pointMarkers = s._initPointMarkers(e, n, i), s.lineDimensions = new Map, s.setConfig(), s._initChildenGizmo(e, n, i), s._roomContents = [], s._refreshContentBound(), s
}
return (0, u.default)(t, e), (0, r.default)(t, [{

        key: "onCleanup",
        value: function() {

            this.lineDimensions.forEach((function(e) {

                e.cleanup()
            })), this.lineDimensions.clear(), this.pointMarkers.forEach((function(e) {

            e.cleanup()
        })), this.pointMarkers.clear(), this.unlistenAllEvents(), y(t, "onCleanup", this, 3)([])
}
}, {

key: "onActivate",
value: function() {

    this.signalHook.listen(this.content.signalFieldChanged, this._onContentFieldChange), this.signalHook.listen(this.content.signalDirty, this._onContentFieldChange), this.signalHook.listen(this.context.application.appSettings.signalValueChanged, this._onSettingChanged), this.signalHook.listen(this.context.application.signalViewActivated, this._onViewActivated), this.context.signalCanvasRectChanged.listen(this._onContentFieldChange, this), this.context.signalCameraChanged.listen(this._onContentFieldChange, this)
}
}, {

key: "onDeactivate",
value: function() {

    this.signalHook.unlistenAll()
}
}, {

key: "_onViewActivated",
value: function(e) {

    e.data.newView   == =  this.canvas ? this.show() : this.hide()
}
}, {

key: "setConfig",
value: function(e) {

    var t = {

        intOnly: !1,
        fixedUnitType: void 0,
        fixedDisplayDigits: void 0
    };
if (e) {

    var n = e.getPrecisionConfig();
    t.fixedUnitType = n.dimUnitType, t.fixedDisplayDigits = n.dimPrecisionDigits, t.intOnly = n.isIntType, this._config = n
}
this._rules = t
}
}, {

key: "forEachCollisionContent",
value: function(e) {

    var t = this,
    n = this.content.host;
    (this.content.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_WallAttached)  &&  n instanceof h.HSCore.Model.Face  &&  n.getMaster() instanceof h.HSCore.Model.Wall  &&  n.openings.forEach((function(t) {

        e(t)
    })), this._roomContents.length > 0) ? this._roomContents.forEach((function(t) {

    return e(t)
})): this.context.application.floorplan.forEachContent((function(n) {

n instanceof h.HSCore.Model.Opening  ||  !n.isContentInRoom(t.room)  ||  (e(n), t._roomContents.push(n))
}))
}
}, {

key: "_onSettingChanged",
value: function(e) {

    var t = e.data;
    "contentPrecisionLocation3d"   == =  t.fieldName  &&  t.oldValue  ! ==   t.value  &&  (this.isEnabled = t.value, this.isEnabled ? this.show() : this.hide())
}
}, {

key: "createPointMarker",
value: function(e, t) {

    var n, i = HSApp.View.T3d.Constants.CONTENT_POINT_MARKER_WIDTH;
    return t.map((function(t) {

        return (n = t.subtract(e).normalize()).scaleInPlace(i), e.add(n)
    }))
}
}, {

key: "_updatePointMarkers",
value: function(e) {

    var t = this.getContentBoundingPoints(this.content),
    n = t[1],
    i = t[3],
    o = t[5],
    a = t[7],
    r = t[0],
    s = t[2],
    l = t[4],
    c = e.get(p.WebGLPointMarkerType.upLeftTop);
    c  &&  c.init(n, this.createPointMarker(n, [i, o, r]));
    var u = e.get(p.WebGLPointMarkerType.upRightTop);
    u  &&  u.init(o, this.createPointMarker(o, [n, a, l]));
    var d = e.get(p.WebGLPointMarkerType.downLeftTop);
    d  &&  d.init(r, this.createPointMarker(r, [s, l, n]));
    var h = e.get(this.accordingFace);
    h  &&  h.init(this.getDimensionFaceCenter(this.accordingFace), void 0)
}
}, {

key: "_updateContentRoom",
value: function() {

    this.room = this._getRoomContentIn(this.content)
}
}, {

key: "_initPointMarkers",
value: function(e, t, n) {

    var i, o = new Map;
    return this.accordingFace ? (i = new p.default(e, t, n, this.accordingFace), o.set(i.type, i)) : (i = new p.default(e, t, n, p.WebGLPointMarkerType.upLeftTop), o.set(i.type, i), i = new p.default(e, t, n, p.WebGLPointMarkerType.upRightTop), o.set(i.type, i), i = new p.default(e, t, n, p.WebGLPointMarkerType.downLeftTop), o.set(i.type, i)), this._updatePointMarkers(o), o
}
}, {

key: "_initChildenGizmo",
value: function(e, t, n) {

    var i = this,
    o = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.top, void 0, void 0, this._rules, this._config);
    this.lineDimensions.set(o.type, o), this.addChildGizmo(o), o = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.bottom, void 0, void 0, this._rules, this._config), this.lineDimensions.set(o.type, o), this.addChildGizmo(o), o = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.back, void 0, void 0, this._rules, this._config), this.lineDimensions.set(o.type, o), this.addChildGizmo(o), this.accordingFace  &&  (o = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.front, void 0, void 0, this._rules, this._config), this.lineDimensions.set(o.type, o), this.addChildGizmo(o)), o = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.left, void 0, void 0, this._rules, this._config), this.lineDimensions.set(o.type, o), this.addChildGizmo(o), o = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.right, void 0, void 0, this._rules, this._config), this.lineDimensions.set(o.type, o), this.addChildGizmo(o), this.lineDimensions.forEach((function(e) {

        i.signalHook.listen(e.valueChanged, i.onValueChanged)
    })), this.pointMarkers.forEach((function(e) {

    i.addChildGizmo(e)
}))
}
}, {

key: "_refreshContentBound",
value: function() {

    this.forEachCollisionContent((function(e) {

        e.refreshBoundInternal()
    }))
}
}, {

key: "_getCollisionContents",
value: function(e) {

    var t = this,
    n = new Array;
    return this.forEachCollisionContent((function(i) {

        if (i.ID  ! ==   t.content.ID) {

            if (t.content.z + t.content.ZSize < i.z  ||  t.content.z > i.z + i.ZSize) return;
            if (i.outline  &&  i.outline.length > 0) {

                var o = i.outline;
                i instanceof h.HSCore.Model.Opening  &&  (o = t.getContentOffsetOutLineLoop(i, 1e-4).toPaths()[0]), t.checkContentCollision(e, o)  &&  n.push(i)
            }
    }
})), n
}
}, {

key: "_isPerpendicular",
value: function(e, t) {

    var n = this._getBoundingPoints(e);
    return h.HSCore.Util.Math.isParallel(n.leftTop, n.leftBottom, t.start, t.end)  ||  h.HSCore.Util.Math.isParallel(n.leftTop, n.rightTop, t.start, t.end)
}
}, {

key: "_getClosestCollisionLine",
value: function(e, t) {

    var n = this,
    i = Number.MAX_SAFE_INTEGER,
    o = void 0;
    return e.forEach((function(e) {

        var a = e.outline[e.outline.length - 1],
        r = e.outline.map((function(e) {

            var t = new d.Vector3(e.x, e.y, 0),
            n = new d.Vector3(a.x, a.y, 0);
            return a = e, new d.Line3(n, t)
        })),
    s = n._isPerpendicular(e, t);
    r.forEach((function(n) {

        var a = T3Dx.Three2T3d.convertT3DLine3ToThree(t),
        r = T3Dx.Three2T3d.convertT3DLine3ToThree(n),
        l = GeLib.LineUtils.getIntersectionInfo2(a, r);
        if (l  &&  l.intersect  &&  l.param1  >=  1 - h.HSCore.Util.Math.defaultTolerance  &&  l.param1 < i) {

            if (!s  &&  !h.HSCore.Util.Math.isInRange(l.param2, 0, 1)) return;
            i = l.param1, o = {

                intersect: (new d.Vector3).copyFrom(l.intersect),
                line: n,
                param1: l.param1,
                param2: l.param2,
                type: "content",
                content: e
            }
    }
}))
})), o
}
}, {

key: "_getCollisionPointToWall",
value: function(e) {

    var t = void 0;
    if (this.room) {

        var n = Number.MAX_SAFE_INTEGER,
        i = this.context.application.geometryManager.getGeometry(this.room),
        o = i.floor ? i.floor : Array.isArray(i) ? i : [],
        a = o[o.length - 1],
        r = new d.Vector3(a.x, a.y, 0);
        o.forEach((function(i) {

            var o = new d.Vector3(i.x, i.y, 0),
            a = new d.Line3(r, o),
            s = T3Dx.Three2T3d.convertT3DLine3ToThree(e),
            l = T3Dx.Three2T3d.convertT3DLine3ToThree(a),
            c = GeLib.LineUtils.getIntersectionInfo2(s, l);
            c  &&  c.intersect  &&  c.param1  >=  1 - h.HSCore.Util.Math.defaultTolerance  &&  h.HSCore.Util.Math.isInRange(c.param2, 0, 1)  &&  n > c.param1  &&  (n = c.param1, t = {

                intersect: (new d.Vector3).copyFrom(c.intersect),
                param1: c.param1,
                line: a,
                param2: c.param2,
                type: "wall"
            }), r = o.clone()
    }))
}
return t
}
}, {

key: "_getRoomHeight",
value: function(e) {

    return h.HSCore.Util.Layer.getEntityLayer(e).height
}
}, {

key: "_getRoomContentIn",
value: function(e, t) {

    return h.HSCore.Util.Room.getRoomContentIn(e, t)
}
}, {

key: "_getBoundingPoints",
value: function(e) {

    var t = e.XSize / 2,
    n = e.YSize / 2;
    return {

        leftTop: e.localSpaceToModelSpace({

            x: -t,
            y: n
        }),
    leftBottom: e.localSpaceToModelSpace({

        x: -t,
        y: -n
    }),
rightTop: e.localSpaceToModelSpace({

    x: t,
    y: n
}),
rightBottom: e.localSpaceToModelSpace({

    x: t,
    y: -n
})
}
}
}, {

key: "getContentBoundingPoints",
value: function(e) {

    for (var t = h.HSCore.Util.Layer.getEntityBaseHeight(e), n = e.XSize / 2, i = e.YSize / 2, o = e.z + t, a = o + e.ZSize, r = [{

            x: -n,
            y: i,
            z: o
        }, {

        x: -n,
        y: i,
        z: a
    }, {

    x: -n,
    y: -i,
    z: o
}, {

x: -n,
y: -i,
z: a
}, {

x: n,
y: i,
z: o
}, {

x: n,
y: i,
z: a
}, {

x: n,
y: -i,
z: o
}, {

x: n,
y: -i,
z: a
}], s = [], l = 0; l < r.length; l++) {

var c = e.localSpaceToModelSpace({

    x: r[l].x,
    y: r[l].y
}),
u = new d.Vector3(c.x, c.y, r[l].z);
s.push(u)
}
return s
}
}, {

key: "getContentScreenBound",
value: function(e) {

    for (var t = this.getContentBoundingPoints(e), n = 1 / 0, i = -1 / 0, o = 1 / 0, a = -1 / 0, r = 0; r < t.length; r++) {

        var s = t[r],
        l = HSApp.View.T3d.Util.modelSpaceToScreenSpace(s, this.context);
        l.x < n ? n = l.x : l.x > i  &&  (i = l.x), l.y < o ? o = l.y : l.y > a  &&  (a = l.y)
    }
return {

    xMin: n,
    xMax: i,
    yMin: o,
    yMax: a
}
}
}, {

key: "getDimensionFaceCenter",
value: function(e) {

    var t = this.getContentBoundingPoints(this.content);
    switch (e) {

        case b.centerTop:
        return this._getCenterPoint(t[3], t[5]);
        case b.centerBottom:
        return this._getCenterPoint(t[2], t[4]);
        case b.centerLeft:
        return this._getCenterPoint(t[0], t[3]);
        case b.centerRight:
        return this._getCenterPoint(t[4], t[7]);
        case b.centerBack:
        return this._getCenterPoint(t[1], t[4]);
        case b.centerFront:
        return this._getCenterPoint(t[3], t[6]);
        default:
        return null
    }
}
}, {

key: "getLinearDimensionDataByType",
value: function(e) {

    var t, n, i, o, a, r, s, l, c, u, p, f = this,
    g = {

        start: void 0,
        end: void 0,
        intersect: void 0,
        line: void 0,
        param2: void 0
    },
m = this.content.XSize / 2,
v = this.content.YSize / 2,
y = this.getDimensionFaceCenter(this.accordingFace);
switch (e) {

    case HSApp.View.T3d.LinearDimensionType.top:
    this.room  &&  (l = this.content.localSpaceToModelSpace({

        x: -m,
        y: v
    }), t = y ? new d.Vector3(y.x, y.y, y.z) : new d.Vector3(l.x, l.y, this.content.z + this.content.ZSize), n = new d.Vector3(t.x, t.y, this._getRoomHeight(this.room)));
break;
case HSApp.View.T3d.LinearDimensionType.bottom:
l = this.content.localSpaceToModelSpace({

    x: -m,
    y: v
}), t = y ? new d.Vector3(y.x, y.y, y.z) : new d.Vector3(l.x, l.y, this.content.z), n = new d.Vector3(t.x, t.y, 0);
break;
case HSApp.View.T3d.LinearDimensionType.left:
if (i = this.content.localSpaceToModelSpace({

    x: -m,
    y: v
}), a = this.content.localSpaceToModelSpace({

x: m,
y: v
}), t = y ? new d.Vector3(y.x, y.y, y.z) : new d.Vector3(i.x, i.y, this.content.z + this.content.ZSize), r = y ? new d.Line3(new d.Vector3(t.x, t.y, 0), new d.Vector3(t.x - 1, t.y, 0)) : new d.Line3(new d.Vector3(a.x, a.y, 0), new d.Vector3(i.x, i.y, 0)), !(u = this._getCollisionPointToWall(r))) break;
y  ||  (c = (c = [{

        x: -HSFPConstants.Constants.MAX_INPUT_INTEGER,
        y: v
    }, {

    x: -m,
    y: v
}, {

x: -m,
y: -v
}, {

x: -HSFPConstants.Constants.MAX_INPUT_INTEGER,
y: -v
}]).map((function(e) {

return f.content.localSpaceToModelSpace(e)
})), s = this._getCollisionContents(c), (p = this._getClosestCollisionLine(s, r))  &&  p.param1 < u.param1  &&  (u = p), g.collisionType = u.type, g.line = u.line, g.param2 = u.param2, g.content = u.content), n = new d.Vector3(u.intersect.x, u.intersect.y, t.z);
break;
case HSApp.View.T3d.LinearDimensionType.back:
if (i = this.content.localSpaceToModelSpace({

    x: -m,
    y: v
}), o = this.content.localSpaceToModelSpace({

x: -m,
y: -v
}), t = y ? new d.Vector3(y.x, y.y, y.z) : new d.Vector3(i.x, i.y, this.content.z), r = y ? new d.Line3(new d.Vector3(t.x, t.y, 0), new d.Vector3(t.x, t.y - 1, 0)) : new d.Line3(new d.Vector3(o.x, o.y, 0), new d.Vector3(i.x, i.y, 0)), !(u = this._getCollisionPointToWall(r))) break;
n = new d.Vector3(u.intersect.x, u.intersect.y, t.z);
break;
case HSApp.View.T3d.LinearDimensionType.front:
if (i = this.content.localSpaceToModelSpace({

    x: -m,
    y: v
}), o = this.content.localSpaceToModelSpace({

x: -m,
y: -v
}), t = y ? new d.Vector3(y.x, y.y, y.z) : new d.Vector3(i.x, i.y, this.content.z), r = y ? new d.Line3(new d.Vector3(t.x, t.y, 0), new d.Vector3(t.x, t.y + 1, 0)) : new d.Line3(new d.Vector3(i.x, i.y, 0), new d.Vector3(o.x, o.y, 0)), !(u = this._getCollisionPointToWall(r))) break;
n = new d.Vector3(u.intersect.x, u.intersect.y, t.z);
break;
case HSApp.View.T3d.LinearDimensionType.right:
if (i = this.content.localSpaceToModelSpace({

    x: -m,
    y: v
}), a = this.content.localSpaceToModelSpace({

x: m,
y: v
}), t = y ? new d.Vector3(y.x, y.y, y.z) : new d.Vector3(a.x, a.y, this.content.z + this.content.ZSize), r = y ? new d.Line3(new d.Vector3(t.x, t.y, 0), new d.Vector3(t.x + 1, t.y, 0)) : new d.Line3(new d.Vector3(i.x, i.y, 0), new d.Vector3(a.x, a.y, 0)), !(u = this._getCollisionPointToWall(r))) break;
y  ||  (c = (c = [{

        x: m,
        y: v
    }, {

    x: HSFPConstants.Constants.MAX_INPUT_INTEGER,
    y: v
}, {

x: HSFPConstants.Constants.MAX_INPUT_INTEGER,
y: -v
}, {

x: m,
y: -v
}]).map((function(e) {

return f.content.localSpaceToModelSpace(e)
})), s = this._getCollisionContents(c), (p = this._getClosestCollisionLine(s, r))  &&  p.param1 < u.param1  &&  (u = p), g.collisionType = u.type, g.line = u.line, g.param2 = u.param2, g.content = u.content), n = new d.Vector3(u.intersect.x, u.intersect.y, t.z)
}
var b = h.HSCore.Util.Layer.getEntityBaseHeight(this.content);
return t  &&  n  &&  (t.z  +=  b, n.z  +=  b, g.start = t, g.end = n), g
}
}, {

key: "onValueChanged",
value: function(e) {

    this.controller.dispatch(e)
}
}, {

key: "updateDimensionData",
value: function() {

    var e = this,
    t = this.getContentScreenBound(this.content);
    this.lineDimensions.forEach((function(n, i) {

        var o = e.getLinearDimensionDataByType(i);
        o  &&  (o.bound = t, n.updateDimensionData(o))
    }))
}
}, {

key: "update",
value: function() {

    this.dirty = !0
}
}, {

key: "show",
value: function() {

    this.context ? this.isEnabled  &&  (this._updateContentRoom(), this.updateDimensionData(), y(t, "show", this, 3)([]), this.context.needsRendering = !0) : log.warning("".concat(this.constructor.name, ".hide(): undefined context!"), "View.Error")
}
}, {

key: "hide",
value: function() {

    y(t, "hide", this, 3)([]), this.context ? this.context.needsRendering = !0 : log.warning("".concat(this.constructor.name, ".hide(): undefined context!"), "View.Error")
}
}, {

key: "_onContentFieldChange",
value: function() {

    this.dirty = !0
}
}, {

key: "draw",
value: function() {

    var e = this.context.application.getActive3DView().displayList[this.content.id];
    e  &&  e.node  &&  !e.node.getVisible() ? this.hide() : this.isEnabled  &&  this.dirty  &&  this.context.isActive  &&  this.context.application.selectionManager.selected()[0]   == =  this.content  &&  (this._updateContentRoom(), this.updateDimensionData(), this.lineDimensions.forEach((function(e, t) {

        e.onContentFieldChange()
    })), this._updatePointMarkers(this.pointMarkers), this.pointMarkers.forEach((function(e) {

    return e.updateMesh()
})))
}
}, {

key: "_getCenterPoint",
value: function(e, t) {

    return new d.Vector3((e.x + t.x) / 2, (e.y + t.y) / 2, (e.z + t.z) / 2)
}
}])
}(HSApp.View.Base.Gizmo), t.ContentDimensionController = function(e) {

function t(e, n) {

    var i;
    return (0, a.default)(this, t), (i = m(this, t, [e, n])).content = e, i
}
return (0, u.default)(t, e), (0, r.default)(t, [{

        key: "_move",
        value: function(e) {

            var t = this.context.application.cmdManager,
            n = t.createCommand(HSFPConstants.CommandType.MoveContent, [this.content]);
            t.execute(n), t.receive("moveto", {

                position: e
            }), t.complete()
    }
}, {

key: "targetWithDimValue",
value: function(e, t) {

    var n = h.HSCore.Util.Math.scalePoint(e.end, e.start, t),
    i = (new THREE.Vector3).subVectors(new THREE.Vector3(n.x, n.y, e.start.z), e.start);
    return {

        x: this.content.x + i.x,
        y: this.content.y + i.y
    }
}
}, {

key: "_getRoomHeight",
value: function(e) {

    return h.HSCore.Util.Layer.getEntityLayer(e).height
}
}, {

key: "dispatch",
value: function(e) {

    if (!h.HSCore.Util.Math.nearlyEquals(e.data.value, e.data.oldValue)) {

        var t = e.data.value,
        n = e.data.dim;
        if (n) {

            var i = void 0;
            switch (n.type) {

                case HSApp.View.T3d.LinearDimensionType.top:
                var o = h.HSCore.Util.Room.getRoomContentIn(this.content);
                i = {

                    z: this._getRoomHeight(o) - t - this.content.ZSize
                };
            break;
            case HSApp.View.T3d.LinearDimensionType.bottom:
            i = {

                z: t
            };
        break;
        case HSApp.View.T3d.LinearDimensionType.back:
        case HSApp.View.T3d.LinearDimensionType.left:
        case HSApp.View.T3d.LinearDimensionType.right:
        case HSApp.View.T3d.LinearDimensionType.front:
        i = this.targetWithDimValue(n, t)
    }
this._move(i)
}
}
}
}])
}(HSApp.View.Base.DisplayController))
}
