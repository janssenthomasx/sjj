/**
 * Module: module_921071
 * Original ID: 921071
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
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
h = n(635589);

function f(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}

function m(e, t, n, i) {

    var o = (0, c.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.default = function(e) {

    function t(e, n, i) {

        var o;
        (0, a.default)(this, t),
        o = f(this, t, [e, n, i, new v(i, e)]);
        var r = e.application;
        o.isEnabled = !0,
        o.transManager = r.transManager,
        o.content = i,
        o.host = o.content.getHost();
        var s = o.content.getUniqueParent()  ||  r.floorplan.scene.activeLayer;
        return o.room = h.HSCore.Util.Room.getRoomContentIn(o.content, s),
        o.pointMarkers = o._initPointMarkers(e, n, i),
        o.lineDimensions = new Map,
        o._initChildenGizmo(e, n, i),
        o
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onCleanup",
        value: function() {

            m(t, "onCleanup", this, 3)([]), this.lineDimensions.forEach((function(e) {

                e.cleanup()
            })), this.lineDimensions.clear(), this.pointMarkers.forEach((function(e) {

            e.cleanup()
        })), this.pointMarkers.clear(), this.unlistenAllEvents()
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

    var t = this.host instanceof h.HSCore.Model.Face ? this.host : void 0;
    if (t) {

        var n = t.parent;
        if (n.contents)
        for (var i in n.contents) {

            var o = n.contents[i];
            if (o.ID  ! ==   this.content.ID  &&  o.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_Wainscot)) {

                var a = o.getHost();
                a instanceof h.HSCore.Model.Face  &&  t   == =  a  &&  e(o)
            }
    }
if (t.openings)
for (var r in t.openings) {

    var s = t.openings[r];
    this.content.getHost()   == =  s.getHost()  &&  e(s)
}
}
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

    var t = HSApp.Util.Content.getContentPosSize(e),
    n = t.XSize / 2,
    i = t.YSize / 2,
    o = function(n) {

        var i = n.x  ||  0,
        o = n.y  ||  0,
        a = n.z  ||  0,
        r = h.HSCore.Util.Math.rotatePointCW({

            x: 0,
            y: 0
        }, {

        x: i,
        y: o
    }, e.rotation);
return {

    x: t.x + r.x,
    y: t.y + r.y,
    z: t.z + a
}
},
a = o({

    x: -n,
    y: i
}),
r = o({

    x: -n,
    y: -i
}),
s = o({

    x: n,
    y: i
}),
l = o({

    x: n,
    y: -i
}),
c = this.content.getUniqueParent(),
u = 0;
return c instanceof h.HSCore.Model.Layer  &&  (u = h.HSCore.Util.Layer.getAltitude(c)), {

    leftTop: a,
    leftBottom: r,
    rightTop: s,
    rightBottom: l,
    upZ: t.z + t.ZSize + u,
    downZ: t.z + u
}
}
}, {

key: "_updatePointMarkers",
value: function(e) {

    var t = this._getBoundingPoints(this.content),
    n = new d.Vector3(t.leftTop.x, t.leftTop.y, t.upZ),
    i = new d.Vector3(t.leftBottom.x, t.leftBottom.y, t.upZ),
    o = new d.Vector3(t.rightTop.x, t.rightTop.y, t.upZ),
    a = new d.Vector3(t.rightBottom.x, t.rightBottom.y, t.upZ),
    r = new d.Vector3(t.leftTop.x, t.leftTop.y, t.downZ),
    s = new d.Vector3(t.leftBottom.x, t.leftBottom.y, t.downZ),
    l = new d.Vector3(t.rightTop.x, t.rightTop.y, t.downZ),
    c = function(e, t) {

        var n, i = HSApp.View.T3d.Constants.CONTENT_POINT_MARKER_WIDTH;
        return t.map((function(t) {

            return n = (n = t.subtract(e).normalize()).scaleInPlace(i), e.add(n)
        }))
},
u = e.get(p.WebGLPointMarkerType.upLeftTop);
u  &&  u.init(n, c(n, [i, o, r]));
var h = e.get(p.WebGLPointMarkerType.upRightTop);
h  &&  h.init(o, c(o, [n, a, l]));
var f = e.get(p.WebGLPointMarkerType.downLeftTop);
f  &&  f.init(r, c(r, [s, l, n]))
}
}, {

key: "_initPointMarkers",
value: function(e, t, n) {

    var i = new Map,
    o = new p.default(e, t, n, p.WebGLPointMarkerType.upLeftTop);
    return i.set(o.type, o), o = new p.default(e, t, n, p.WebGLPointMarkerType.upRightTop), i.set(o.type, o), o = new p.default(e, t, n, p.WebGLPointMarkerType.downLeftTop), i.set(o.type, o), this._updatePointMarkers(i), i
}
}, {

key: "_initChildenGizmo",
value: function(e, t, n) {

    var i, o = this;
    i = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.top), this.lineDimensions.set(i.type, i), this.addChildGizmo(i), i = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.bottom), this.lineDimensions.set(i.type, i), this.addChildGizmo(i), i = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.left), this.lineDimensions.set(i.type, i), this.addChildGizmo(i), i = new HSApp.View.T3d.LinearDimension(e, t, n, HSApp.View.T3d.LinearDimensionType.right), this.lineDimensions.set(i.type, i), this.addChildGizmo(i), this.lineDimensions.forEach((function(e) {

        o.signalHook.listen(e.valueChanged, o.onValueChanged)
    })), this.content  &&  this.content.refreshBoundInternal(), this.room  &&  this.forEachCollisionContent((function(e) {

    e.refreshBoundInternal()
})), this.pointMarkers.forEach((function(e) {

o.addChildGizmo(e)
}))
}
}, {

key: "_getCollisionContents",
value: function(e) {

    var t = this,
    n = new Array;
    return this.forEachCollisionContent((function(e) {

        t.content.z + t.content.ZSize < e.z  ||  t.content.z > e.z + e.ZSize  ||  e.parameters  &&  "windowHole"   == =  e.parameters.type  ||  n.push(e)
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

        if (e.outline) {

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
}
})), o
}
}, {

key: "_getCollisionPointToWall",
value: function(e) {

    var t = void 0;
    if (this.room) {

        var n = Number.MAX_SAFE_INTEGER,
        i = this.context.application.geometryManager.getGeometry(this.room),
        o = i[i.length - 1],
        a = T3Dx.Three2T3d.convertT3DLine3ToThree(e);
        i.forEach((function(e) {

            var i = new d.Vector3(o.x, o.y, 0),
            r = new d.Vector3(e.x, e.y, 0),
            s = new d.Line3(i, r),
            l = T3Dx.Three2T3d.convertT3DLine3ToThree(s),
            c = GeLib.LineUtils.getIntersectionInfo2(a, l);
            c  &&  c.intersect  &&  c.param1  >=  1 - h.HSCore.Util.Math.defaultTolerance  &&  h.HSCore.Util.Math.isInRange(c.param2, 0, 1)  &&  n > c.param1  &&  (n = c.param1, t = {

                intersect: (new d.Vector3).copyFrom(c.intersect),
                param1: c.param1,
                line: s,
                param2: c.param2,
                type: "wall"
            }), i = r.clone()
    }))
}
return t
}
}, {

key: "getLinearDimensionDataByType",
value: function(e) {

    var t, n, i, o, a, r, s, l, c, u, p = {

        start: void 0,
        end: void 0,
        intersect: void 0,
        line: void 0,
        param2: void 0,
        endToWall: void 0
    },
f = this._getBoundingPoints(this.content),
g = this.content.getUniqueParent(),
m = 0;
switch (g instanceof h.HSCore.Model.Layer  &&  (m = h.HSCore.Util.Layer.getAltitude(g)), e) {

    case HSApp.View.T3d.LinearDimensionType.top:
    l = f.leftTop, t = new d.Vector3(l.x, l.y, f.upZ), n = new d.Vector3(t.x, t.y, this.content.getUniqueParent().height + m);
    break;
    case HSApp.View.T3d.LinearDimensionType.bottom:
    l = f.leftTop, t = new d.Vector3(l.x, l.y, f.downZ), n = new d.Vector3(l.x, l.y, m);
    break;
    case HSApp.View.T3d.LinearDimensionType.left:
    if (i = f.leftTop, a = f.rightTop, t = new d.Vector3(i.x, i.y, f.upZ), r = new d.Line3(new d.Vector3(a.x, a.y, 0), new d.Vector3(i.x, i.y, 0)), s = this._getCollisionContents(), !(c = this._getCollisionPointToWall(r))) break;
    (u = this._getClosestCollisionLine(s, r))  &&  u.param1 < c.param1  &&  (p.endToWall = new d.Vector3(c.intersect.x, c.intersect.y, t.z), c = u), p.collisionType = c.type, p.line = c.line, p.param2 = c.param2, p.content = c.content, n = new d.Vector3(c.intersect.x, c.intersect.y, t.z);
    break;
    case HSApp.View.T3d.LinearDimensionType.back:
    if (i = f.leftTop, o = f.leftBottom, t = new d.Vector3(i.x, i.y, f.downZ), r = new d.Line3(new d.Vector3(o.x, o.y, 0), new d.Vector3(i.x, i.y, 0)), !(c = this._getCollisionPointToWall(r))) break;
    n = new d.Vector3(c.intersect.x, c.intersect.y, t.z);
    break;
    case HSApp.View.T3d.LinearDimensionType.right:
    if (i = f.leftTop, a = f.rightTop, t = new d.Vector3(a.x, a.y, f.upZ), r = new d.Line3(new d.Vector3(i.x, i.y, 0), new d.Vector3(a.x, a.y, 0)), s = this._getCollisionContents(), !(c = this._getCollisionPointToWall(r))) break;
    (u = this._getClosestCollisionLine(s, r))  &&  u.param1 < c.param1  &&  (p.endToWall = new d.Vector3(c.intersect.x, c.intersect.y, t.z), c = u), p.collisionType = c.type, p.line = c.line, p.param2 = c.param2, p.content = c.content, n = new d.Vector3(c.intersect.x, c.intersect.y, t.z)
}
return p.start = t, p.end = n, p
}
}, {

key: "onValueChanged",
value: function(e) {

    this.controller.dispatch(e)
}
}, {

key: "updateDimensionData",
value: function() {

    var e = this;
    this.lineDimensions.forEach((function(t, n) {

        var i = e.getLinearDimensionDataByType(n);
        i  &&  t.updateDimensionData(i)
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

    if (this.isEnabled) {

        var e = this.content.getUniqueParent()  ||  this.context.application.floorplan.scene.activeLayer;
        this.room = h.HSCore.Util.Room.getRoomContentIn(this.content, e), this.room  &&  (this.updateDimensionData(), m(t, "show", this, 3)([]), this.context.needsRendering = !0)
    }
}
}, {

key: "hide",
value: function() {

    m(t, "hide", this, 3)([]), this.context.needsRendering = !0
}
}, {

key: "_onContentFieldChange",
value: function() {

    this.dirty = !0
}
}, {

key: "draw",
value: function() {

    if (this.context.application.isActiveView(this.canvas)  &&  this.isEnabled  &&  this.dirty  &&  this.context.application.selectionManager.selected()[0]   == =  this.content) {

        var e = this.content.getUniqueParent()  ||  this.context.application.floorplan.scene.activeLayer;
        this.room = h.HSCore.Util.Room.getRoomContentIn(this.content, e), this.room ? (this.updateDimensionData(), this.lineDimensions.forEach((function(e, t) {

            e.onContentFieldChange()
        }))) : this.hide(), this._updatePointMarkers(this.pointMarkers), this.pointMarkers.forEach((function(e) {

        return e.updateMesh()
    }))
}
}
}])
}(HSApp.View.Base.Gizmo);
var v = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = f(this, t, [e, n])).content = e,
        i
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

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

key: "dispatch",
value: function(e) {

    if (!h.HSCore.Util.Math.nearlyEquals(e.data.value, e.data.oldValue)) {

        var t = e.data.value,
        n = e.data.dim;
        if (n) {

            var i = void 0;
            switch (n.type) {

                case HSApp.View.T3d.LinearDimensionType.top:
                i = {

                    z: HSApp.App.getApp().floorplan.scene.activeLayer.height - t - this.content.ZSize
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
        i = this.targetWithDimValue(n, t)
    }
this._move(i)
}
}
}
}])
}(HSApp.View.Base.DisplayController)
}
