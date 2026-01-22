/**
 * Module: module_630807
 * Original ID: 630807
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.wardrobePointMarkerType = t.wardrobeLinearDimensionType = t.default = void 0;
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
}(n(390715)),
h = n(289659),
f = n(770439),
g = n(449406),
m = i(n(209886));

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

function b(e, t, n, i) {

    var o = (0, c.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
var _ = t.wardrobePointMarkerType = {

    upLeftTop: "upLeftTop",
    upRightTop: "upRightTop",
    downLeftTop: "downLeftTop",
    downRightTop: "downRightTop",
    upLeftBottom: "upLeftBottom",
    upRightBottom: "upRightBottom",
    downLeftBottom: "downLeftBottom",
    downRightBottom: "downRightBottom"
},
C = t.wardrobeLinearDimensionType = {

    centerTop: "centerTop",
    centerBottom: "centerBottom",
    centerLeft: "centerLeft",
    centerRight: "centerRight",
    centerFront: "centerFront",
    centerBack: "centerBack"
},
k = (t.default = function(e) {

    function t(e, n, i) {

        var o;
        (0, a.default)(this, t), o = v(this, t, [e, n, void 0, new k(i, e)]);
        var r = e.application;
        return o.isEnabled = r.appSettings.getViewItem("contentPrecisionLocation3d"), o.transManager = r.transManager, o.content = i, o.room = HSCore.Util.Room.getRoomContentIn(o.content), o.pointMarkers = o._initPointMarkers(e, n, i), o.lineDimensions = new Map, o._initChildenGizmo(e, n, i), o.room  &&  r.isActiveView(o.canvas)  &&  (o.updateDimensionData(), o.show()), o
    }
return (0, u.default)(t, e), (0, r.default)(t, [{

        key: "onCleanup",
        value: function() {

            this.lineDimensions.forEach((function(e) {

                e.cleanup()
            })), this.lineDimensions.clear(), this.pointMarkers.forEach((function(e) {

            e.cleanup()
        })), this.pointMarkers.clear(), this.unlistenAllEvents(), b(t, "onCleanup", this, 3)([])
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

key: "forEachCollisionContent",
value: function(e) {

    this.context.application.floorplan.scene.activeLayer.forEachContent((function(t) {

        t instanceof HSCore.Model.Obstacle  &&  e(t)
    }))
}
}, {

key: "_onSettingChanged",
value: function(e) {

    var t = e.data;
    "contentPrecisionLocation3d"   == =  t.fieldName  &&  t.oldValue  ! ==   t.value  &&  (this.isEnabled = t.value, this.isEnabled ? this.show() : this.hide())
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

key: "_getBoundingCenterPoints",
value: function(e) {

    var t = e.XSize / 2,
    n = e.YSize / 2;
    return {

        centerLeft: e.localSpaceToModelSpace({

            x: -t,
            y: 0
        }),
    centerRight: e.localSpaceToModelSpace({

        x: t,
        y: 0
    }),
centerTop: e.localSpaceToModelSpace({

    x: 0,
    y: n
}),
centerBottom: e.localSpaceToModelSpace({

    x: 0,
    y: -n
}),
center: e.localSpaceToModelSpace({

    x: 0,
    y: 0
})
}
}
}, {

key: "_updatePointMarkers",
value: function(e) {

    var t = this,
    n = this._getBoundingPoints(this.content),
    i = this.content.z + this.content.ZSize,
    o = this.content.z,
    a = new d.Vector3(n.leftTop.x, n.leftTop.y, i),
    r = new d.Vector3(n.leftBottom.x, n.leftBottom.y, i),
    s = new d.Vector3(n.rightTop.x, n.rightTop.y, i),
    l = new d.Vector3(n.rightBottom.x, n.rightBottom.y, i),
    c = new d.Vector3(n.leftTop.x, n.leftTop.y, o),
    u = new d.Vector3(n.leftBottom.x, n.leftBottom.y, o),
    h = new d.Vector3(n.rightBottom.x, n.rightBottom.y, o),
    f = new d.Vector3(n.rightTop.x, n.rightTop.y, o),
    g = function(e, n) {

        var i, o = t.content.XSize / 4,
        a = t.content.YSize / 4,
        r = t.content.ZSize / 4;
        return n.map((function(t, n) {

            var s;
            return 0   == =  n ? s = o : 1   == =  n ? s = r : 2   == =  n  &&  (s = a), i = (i = t.subtract(e).normalize()).scaleInPlace(s), e.add(i)
        }))
},
m = e.get(p.WebGLPointMarkerType.upLeftTop);
m  &&  m.init(a, g(a, [s, c, r]));
var v = e.get(p.WebGLPointMarkerType.upRightTop);
v  &&  v.init(s, g(s, [a, f, l]));
var y = e.get(p.WebGLPointMarkerType.downRightTop);
y  &&  y.init(f, g(f, [c, s, h]));
var b = e.get(p.WebGLPointMarkerType.downLeftTop);
b  &&  b.init(c, g(c, [f, a, u]));
var _ = e.get(p.WebGLPointMarkerType.upLeftBottom);
_  &&  _.init(r, g(r, [l, u, a]));
var k = e.get(p.WebGLPointMarkerType.upRightBottom);
k  &&  k.init(l, g(l, [r, h, s]));
var x = e.get(p.WebGLPointMarkerType.downLeftBottom);
x  &&  x.init(u, g(u, [h, r, c]));
var S = e.get(p.WebGLPointMarkerType.downRightBottom);
S  &&  S.init(h, g(h, [u, l, f])), Object.values(C).forEach((function(n) {

    var i = e.get(n),
    o = t._getCenterPoints(t.content, n);
    i.init(new d.Vector3(o.x, o.y, o.z))
}))
}
}, {

key: "_initPointMarkers",
value: function(e, t, n) {

    var i = new Map;
    return Object.values(_).forEach((function(o) {

        var a = new p.default(e, t, n, o);
        i.set(a.type, a)
    })), Object.values(C).forEach((function(o) {

    var a = new p.default(e, t, n, o);
    i.set(a.type, a)
})), this._updatePointMarkers(i), i
}
}, {

key: "_initChildenGizmo",
value: function(e, t, n) {

    var i = this,
    o = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.top);
    this.lineDimensions.set(o.type, o), this.addChildGizmo(o), o = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.bottom), this.lineDimensions.set(o.type, o), this.addChildGizmo(o), o = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.back), this.lineDimensions.set(o.type, o), this.addChildGizmo(o), o = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.left), this.lineDimensions.set(o.type, o), this.addChildGizmo(o), o = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.right), this.lineDimensions.set(o.type, o), this.addChildGizmo(o), Object.values(C).forEach((function(a) {

        o = new HSApp.View.T3d.LinearDimension(e, t, n, a), i.lineDimensions.set(o.type, o), i.addChildGizmo(o)
    })), this.lineDimensions.forEach((function(e) {

    i.signalHook.listen(e.valueChanged, i.onValueChanged)
})), this.room  &&  this.forEachCollisionContent((function(e) {

!e.instanceOf(HSConstants.ModelClass.NgOpening)  &&  e.isContentInRoom(i.room)  &&  e.refreshBoundInternal()
}))
}
}, {

key: "_getCollisionContents",
value: function(e) {

    var t = this;
    if (this.room) {

        var n = new Array;
        return this.forEachCollisionContent((function(i) {

            if (!i.instanceOf(HSConstants.ModelClass.NgOpening)  &&  i.isContentInRoom(t.room)  &&  i.ID  ! ==   t.content.ID) {

                if (t.content.z + t.content.ZSize < i.z  ||  t.content.z > i.z + i.ZSize) return;
                if (i.outline  &&  i.outline.length > 0) {

                    var o = HSCore.Util.Collision.ClipPolygon([e], [i.outline], {

                        operation: HSCore.Util.Collision.ClipType.inter
                    });
                if (!o  ||  0   == =  o.length) return;
                if ((o = HSCore.Util.Collision.ClipPolygon([t.content.outline], [i.outline], {

                    operation: HSCore.Util.Collision.ClipType.inter
                }))  &&  o.length > 0) return;
            n.push(i)
        }
}
})), n
}
return []
}
}, {

key: "_isPerpendicular",
value: function(e, t) {

    var n = this._getBoundingPoints(e);
    return HSCore.Util.Math.isParallel(n.leftTop, n.leftBottom, t.start, t.end)  ||  HSCore.Util.Math.isParallel(n.leftTop, n.rightTop, t.start, t.end)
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
        if (l  &&  l.intersect  &&  l.param1  >=  1 - HSCore.Util.Math.defaultTolerance  &&  l.param1 < i) {

            if (!s  &&  !HSCore.Util.Math.isInRange(l.param2, 0, 1)) return;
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
        o = i.floor[i.floor.length - 1],
        a = new THREE.Vector3(o.x, o.y, 0);
        i.floor.forEach((function(i) {

            var o = new THREE.Vector3(i.x, i.y, 0),
            r = new THREE.Line3(a, o),
            s = T3Dx.Three2T3d.convertT3DLine3ToThree(e),
            l = T3Dx.Three2T3d.convertT3DLine3ToThree(r),
            c = GeLib.LineUtils.getIntersectionInfo2(s, l);
            c  &&  c.intersect  &&  c.param1  >=  1 - HSCore.Util.Math.defaultTolerance  &&  HSCore.Util.Math.isInRange(c.param2, 0, 1)  &&  n > c.param1  &&  (n = c.param1, t = {

                intersect: (new d.Vector3).copyFrom(c.intersect),
                param1: c.param1,
                line: r,
                param2: c.param2,
                type: "wall"
            }), a = o.clone()
    }))
}
return t
}
}, {

key: "getLinearDimensionDataByType",
value: function(e) {

    var t, n, i, o, a, r, s, l, c, u, p, h = this,
    f = {

        start: void 0,
        end: void 0,
        intersect: void 0,
        line: void 0,
        param2: void 0
    },
g = this.content.XSize / 2,
m = this.content.YSize / 2;
switch (e) {

    case HSApp.View.T3d.LinearDimensionType.top:
    l = this.content.localSpaceToModelSpace({

        x: -g,
        y: m
    }), t = new d.Vector3(l.x, l.y, this.content.z + this.content.ZSize), n = new d.Vector3(t.x, t.y, this.room.ceilingHeight3d);
break;
case HSApp.View.T3d.LinearDimensionType.bottom:
l = this.content.localSpaceToModelSpace({

    x: -g,
    y: m
}), t = new d.Vector3(l.x, l.y, this.content.z), n = new d.Vector3(l.x, l.y, 0);
break;
case HSApp.View.T3d.LinearDimensionType.left:
if (i = this.content.localSpaceToModelSpace({

    x: -g,
    y: m
}), a = this.content.localSpaceToModelSpace({

x: g,
y: m
}), t = new d.Vector3(i.x, i.y, this.content.z + this.content.ZSize), r = new d.Line3(new d.Vector3(a.x, a.y, 0), new d.Vector3(i.x, i.y, 0)), c = (c = [{

    x: -HSFPConstants.Constants.MAX_INPUT_INTEGER,
    y: m
}, {

x: -g,
y: m
}, {

x: -g,
y: -m
}, {

x: -HSFPConstants.Constants.MAX_INPUT_INTEGER,
y: -m
}]).map((function(e) {

return h.content.localSpaceToModelSpace(e)
})), s = this._getCollisionContents(c), !(u = this._getCollisionPointToWall(r))) break;
(p = this._getClosestCollisionLine(s, r))  &&  p.param1 < u.param1  &&  (u = p), f.collisionType = u.type, f.line = u.line, f.param2 = u.param2, f.content = u.content, n = new d.Vector3(u.intersect.x, u.intersect.y, t.z);
break;
case HSApp.View.T3d.LinearDimensionType.back:
if (i = this.content.localSpaceToModelSpace({

    x: -g,
    y: m
}), o = this.content.localSpaceToModelSpace({

x: -g,
y: -m
}), t = new d.Vector3(i.x, i.y, this.content.z), r = new d.Line3(new d.Vector3(o.x, o.y, 0), new d.Vector3(i.x, i.y, 0)), !(u = this._getCollisionPointToWall(r))) break;
n = new d.Vector3(u.intersect.x, u.intersect.y, t.z);
break;
case HSApp.View.T3d.LinearDimensionType.right:
if (i = this.content.localSpaceToModelSpace({

    x: -g,
    y: m
}), a = this.content.localSpaceToModelSpace({

x: g,
y: m
}), t = new d.Vector3(a.x, a.y, this.content.z + this.content.ZSize), r = new d.Line3(new d.Vector3(i.x, i.y, 0), new d.Vector3(a.x, a.y, 0)), c = (c = [{

    x: g,
    y: m
}, {

x: HSFPConstants.Constants.MAX_INPUT_INTEGER,
y: m
}, {

x: HSFPConstants.Constants.MAX_INPUT_INTEGER,
y: -m
}, {

x: g,
y: -m
}]).map((function(e) {

return h.content.localSpaceToModelSpace(e)
})), s = this._getCollisionContents(c), !(u = this._getCollisionPointToWall(r))) break;
(p = this._getClosestCollisionLine(s, r))  &&  p.param1 < u.param1  &&  (u = p), f.collisionType = u.type, f.line = u.line, f.param2 = u.param2, f.content = u.content, n = new d.Vector3(u.intersect.x, u.intersect.y, t.z);
break;
case C.centerTop:
var v = this._getCenterPoints(this.content, C.centerTop),
y = this._getCollisionInfo(this.content, this.content._host, v, "top");
if (!y  ||  !y.point  ||  !v) return;
t = new d.Vector3(v.x, v.y, v.z), n = new d.Vector3(y.point.x, y.point.y, y.point.z);
break;
case C.centerBottom:
var b = this._getCenterPoints(this.content, C.centerBottom),
_ = this._getCollisionInfo(this.content, this.content._host, b, "bottom");
if (!_  ||  !_.point  ||  !_) return;
t = new d.Vector3(b.x, b.y, b.z), n = new d.Vector3(_.point.x, _.point.y, _.point.z);
break;
case C.centerLeft:
var k = this._getCenterPoints(this.content, C.centerLeft),
x = this._getCollisionInfo(this.content, this.content._host, k, "left");
if (!x  ||  !x.point  ||  !x) return;
t = new d.Vector3(k.x, k.y, k.z), n = new d.Vector3(x.point.x, x.point.y, x.point.z);
break;
case C.centerRight:
var S = this._getCenterPoints(this.content, C.centerRight),
w = this._getCollisionInfo(this.content, this.content._host, S, "right");
if (!w  ||  !w.point  ||  !w) return;
t = new d.Vector3(S.x, S.y, S.z), n = new d.Vector3(w.point.x, w.point.y, w.point.z);
break;
case C.centerBack:
var T = this._getCenterPoints(this.content, C.centerBack),
M = this._getCollisionInfo(this.content, this.content._host, T, "back");
if (!M  ||  !M.point  ||  !M) return;
t = new d.Vector3(T.x, T.y, T.z), n = new d.Vector3(M.point.x, M.point.y, M.point.z);
break;
case C.centerFront:
var P = this._getCenterPoints(this.content, C.centerFront),
E = this._getCollisionInfo(this.content, this.content._host, P, "front");
if (!E  ||  !E.point  ||  !E) return;
t = new d.Vector3(P.x, P.y, P.z), n = new d.Vector3(E.point.x, E.point.y, E.point.z)
}
return f.start = t, f.end = n, f
}
}, {

key: "_getCollisionInfo",
value: function(e, t, n, i) {

    if (n) {

        var o = this,
        a = [],
        r = new Map;
        Object.values(t.children).forEach((function(t) {

            (t instanceof HSCore.Model.PBox  ||  t instanceof HSCore.Model.PExtruding)  &&  t  ! ==   e  &&  a.push(t), Object.values(t.children).forEach((function(t) {

                (t instanceof HSCore.Model.PBox  ||  t instanceof HSCore.Model.PExtruding)  &&  t  ! ==   e  &&  a.push(t)
            }))
    }));
var s = [],
l = [],
c = this.canvas.displayList;
a.forEach((function(e) {

    s.push(c[e.ID])
})), s.forEach((function(e) {

e.node  &&  (l = l.concat(e.node.mChildren), e.node.mChildren.forEach((function(t) {

    r.set(t, e)
})))
}));
var u, p, h, f, g, m = this.content.rotation,
v = n.x,
y = n.y,
b = n.z,
_ = new d.Vector3(v, y, b),
C = HSApp.View.T3d.Util.ModelSpaceToViewSpace(_),
k = new d.Vector3(C.x, C.y, C.z);
switch (i) {

    case "top":
    u = (g = x("top")).entity, p = g.point, h = g.distance;
    break;
    case "bottom":
    u = (g = x("bottom")).entity, p = g.point, h = g.distance;
    break;
    case "left":
    u = (g = x("left")).entity, p = g.point, h = g.distance;
    break;
    case "right":
    u = (g = x("right")).entity, p = g.point, h = g.distance;
    break;
    case "back":
    u = (g = x("back")).entity, p = g.point, h = g.distance;
    break;
    case "front":
    u = (g = x("front")).entity, p = g.point, h = g.distance
}
return {

    entity: u,
    point: p,
    distance: h
}
}

function x(e) {

    var t, n = {

        entity: null,
        point: null,
        distance: null
    };
"top"   == =  e ? t = new d.Vector3(v, y, b + .01) : "bottom"   == =  e ? t = new d.Vector3(v, y, b - .01) : "left"   == =  e ? t = new d.Vector3(v - .01, y, b) : "right"   == =  e ? t = new d.Vector3(v + .01, y, b) : "front"   == =  e ? t = new d.Vector3(v, y - .01, b) : "back"   == =  e  &&  (t = new d.Vector3(v, y + .01, b));
var i, a = o.directionInView(_, t, m, k);
if (f = o.getDetectedEntity(k, a, l, r)) {

    for (var s = 0; s < f.length; s++)
    if (f[s].distance > 1e-4) {

        i = f[s];
        break
    }
i  &&  (n.entity = r.get(i.node).entity, n.point = HSApp.View.T3d.Util.ViewSpaceToModelSpace(i.point), n.distance = i.distance)
}
return n
}
}
}, {

key: "directionInView",
value: function(e, t, n, i) {

    var o = HSCore.Util.Math.rotatePointCW({

        x: e.x,
        y: e.y
    }, t, n);
o.z = t.z;
var a = new d.Vector3(o.x, o.y, o.z).subtractInPlace(e).normalize(),
r = HSApp.View.T3d.Util.ModelSpaceToViewSpace(a);
return new d.Vector3(r.x, r.y, r.z)
}
}, {

key: "getDetectedEntity",
value: function(e, t, n, i) {

    var o = new d.Raycaster({

        origin: e,
        direction: t.normalize()
    }).hitNodes(n);
if (o.length > 0) return o
}
}, {

key: "_getCenterPoints",
value: function(e, t) {

    var n = this._getBoundingCenterPoints(this.content),
    i = this.content.z + this.content.ZSize,
    o = this.content.z;
    switch (t) {

        case C.centerTop:
        return {

            x: n.center.x,
            y: n.center.y,
            z: i
        };
    case C.centerBottom:
    return {

        x: n.center.x,
        y: n.center.y,
        z: o
    };
case C.centerLeft:
return {

    x: n.centerLeft.x,
    y: n.centerLeft.y,
    z: this.content.ZSize / 2 + o
};
case C.centerRight:
return {

    x: n.centerRight.x,
    y: n.centerRight.y,
    z: this.content.ZSize / 2 + o
};
case C.centerBack:
return {

    x: n.centerTop.x,
    y: n.centerTop.y,
    z: this.content.ZSize / 2 + o
};
case C.centerFront:
return {

    x: n.centerBottom.x,
    y: n.centerBottom.y,
    z: this.content.ZSize / 2 + o
}
}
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
    t = function(e, t) {

        return e.filter((function(e) {

            if (e instanceof t) return !0
        }))
},
n = t(this.canvas.gizmoManager._items, m.default);
if (n.length > 0) {

    var i = Array.from(n[0].childItems);
    t(i, f.ContentMovement), t(i, h.ContentLift), t(i, g.ContentRotation);
    this.lineDimensions.forEach((function(t, n) {

        if (e.content._host instanceof HSCore.Model.PAssembly)
        if (e.isDimenssionInOutCabinetType(C, n)) {

            var i = e.getLinearDimensionDataByType(n);
            i ? t.updateDimensionData(i) : t.hide()
        } else e.isDimenssionInOutCabinetType(HSApp.View.T3d.LinearDimensionType, n)  &&  t.hide()
}))
}
}
}, {

key: "isDimenssionInOutCabinetType",
value: function(e, t) {

    for (var n = Object.values(e), i = 0; i < n.length; i++)
    if (t   == =  n[i]) return !0;
    return !1
}
}, {

key: "update",
value: function() {

    this.dirty = !0
}
}, {

key: "show",
value: function() {

    this.isEnabled  &&  (this.room = HSCore.Util.Room.getRoomContentIn(this.content), this.room  &&  (this.updateDimensionData(), b(t, "show", this, 3)([]), this.context.needsRendering = !0))
}
}, {

key: "hide",
value: function() {

    b(t, "hide", this, 3)([]), this.context.needsRendering = !0
}
}, {

key: "_onContentFieldChange",
value: function() {

    this.dirty = !0
}
}, {

key: "draw",
value: function() {

    var e = this;
    this.isEnabled  &&  this.dirty  &&  this.context.application.selectionManager.selected()[0]   == =  this.content  &&  (this.room = HSCore.Util.Room.getRoomContentIn(this.content), this.room ? (this.updateDimensionData(), this.lineDimensions.forEach((function(t, n) {

        e.content._host instanceof HSCore.Model.PAssembly  &&  (e.isDimenssionInOutCabinetType(C, n) ? e.getLinearDimensionDataByType(n) ? t.onContentFieldChange() : t.hide() : e.isDimenssionInOutCabinetType(HSApp.View.T3d.LinearDimensionType, n)  &&  t.hide())
    }))) : this.hide(), this._updatePointMarkers(this.pointMarkers), this.pointMarkers.forEach((function(t) {

    e.content._host instanceof HSCore.Model.PAssembly  &&  (e.isDimenssionInOutCabinetType(C, t.type) ? e.getLinearDimensionDataByType(t.type) ? t.show() : t.hide() : (t.updateMesh(), t.htmlPoint.style.visibility = "hidden"))
})))
}
}])
}(HSApp.View.Base.Gizmo), function(e) {

function t(e, n) {

    var i;
    return (0, a.default)(this, t), (i = v(this, t, [e, n])).content = e, i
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

    var n = HSCore.Util.Math.scalePoint(e.end, e.start, t),
    i = (new THREE.Vector3).subVectors(new THREE.Vector3(n.x, n.y, e.start.z), e.start);
    return {

        x: this.content.x + i.x,
        y: this.content.y + i.y
    }
}
}, {

key: "dispatch",
value: function(e) {

    if (!HSCore.Util.Math.nearlyEquals(e.data.value, e.data.oldValue)) {

        var t = e.data.value,
        n = e.data.dim;
        if (n) {

            var i = void 0;
            switch (n.type) {

                case HSApp.View.T3d.LinearDimensionType.top:
                i = {

                    z: HSCore.Util.Room.getRoomContentIn(this.content).ceilingHeight3d - t - this.content.ZSize
                };
            break;
            case HSApp.View.T3d.LinearDimensionType.bottom:
            i = {

                z: t
            };
        break;
        case C.centerBottom:
        i = {

            z: this.content.z + (e.data.value - e.data.oldValue)
        };
    break;
    case C.centerTop:
    i = {

        z: this.content.z - (e.data.value - e.data.oldValue)
    };
break;
case HSApp.View.T3d.LinearDimensionType.back:
case HSApp.View.T3d.LinearDimensionType.left:
case HSApp.View.T3d.LinearDimensionType.right:
case C.centerLeft:
case C.centerRight:
case C.centerFront:
case C.centerBack:
i = this.targetWithDimValue(n, t)
}
this._move(i)
}
}
}
}])
}(HSApp.View.Base.DisplayController))
}
