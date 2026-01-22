/**
 * Module: module_803213
 * Original ID: 803213
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(797560)),
r = i(n(684190)),
s = i(n(999944)),
l = i(n(126007)),
c = i(n(474653)),
u = i(n(713688)),
d = i(n(690294)),
p = n(635589),
h = n(518193),
f = n(815362),
g = n(366053),
m = n(367441),
v = C(n(390715)),
y = C(n(497520)),
b = i(n(493837)),
_ = n(112198);

function C(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return (C = function(e, t) {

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

function k(e, t, n) {

    return t = (0, c.default)(t),
    (0, l.default)(e, x() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function x() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (x = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n, i, o) {

        return (0, r.default)(this, t),
        k(this, t, [e, n, i, void 0, new S(i, e, o)])
    }
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "tubePosition",
        get: function() {

            return this.controller.contentPosition
        }
}, {

key: "tubeOutline",
get: function() {

    return b.default.getTubeOutline(this.context, this.content)
}
}, {

key: "tubeBoundingBox",
get: function() {

    return b.default.getTubeBoundBox(this.context, this.content)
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

key: "getLinearDimensionDataByType",
value: function(e) {

    var t, n, i, o, r, s = {

        start: void 0,
        end: void 0,
        intersect: void 0,
        line: void 0,
        param2: void 0
    },
l = new m.Vector3(this.tubePosition.x, this.tubePosition.y, this.tubePosition.z);
switch (e) {

    case h.HSApp.View.T3d.LinearDimensionType.top:
    case h.HSApp.View.T3d.LinearDimensionType.bottom:
    var c = p.HSCore.Util.Layer.getEntityBaseHeight(this.room),
    u = this._getRoomHeight(this.room),
    d = e   == =  h.HSApp.View.T3d.LinearDimensionType.top ? c + u : c;
    t = new m.Vector3(l.x, l.y, d), i = this._getCollisionContents(this.tubeBoundingBox, e), n = new m.Line3(l, t), (o = this._getClosestCollisionLine(i, n, e))  &&  (t = new m.Vector3(o.intersect.x, o.intersect.y, o.intersect.z));
    break;
    case h.HSApp.View.T3d.LinearDimensionType.left:
    case h.HSApp.View.T3d.LinearDimensionType.right:
    case h.HSApp.View.T3d.LinearDimensionType.back:
    case h.HSApp.View.T3d.LinearDimensionType.front:
    if (t = (0, a.default)((0, a.default)((0, a.default)((0, a.default)({
    }, h.HSApp.View.T3d.LinearDimensionType.left, new m.Vector3(l.x, l.y - .001, l.z)), h.HSApp.View.T3d.LinearDimensionType.right, new m.Vector3(l.x, l.y + .001, l.z)), h.HSApp.View.T3d.LinearDimensionType.back, new m.Vector3(l.x - .001, l.y, l.z)), h.HSApp.View.T3d.LinearDimensionType.front, new m.Vector3(l.x + .001, l.y, l.z))[e], n = new m.Line3(new m.Vector3(l.x, l.y, 0), new m.Vector3(t.x, t.y, 0)), !(o = this._getCollisionPointToWall(n))) {

    t = void 0;
    break
}
i = this._getCollisionContents(this.tubeBoundingBox, e), (r = this._getClosestCollisionLine(i, n, e))  &&  r.param1 < o.param1  &&  (o = r), t = new m.Vector3(o.intersect.x, o.intersect.y, l.z)
}
return l  &&  t  &&  (s.start = l, s.end = t), s
}
}, {

key: "draw",
value: function() {

    var e = this.context.application.getActive3DView().displayList[this.content.id];
    e  &&  e.node  &&  !e.node.getVisible() ? this.hide() : this.isEnabled  &&  this.dirty  &&  this.context.isActive  &&  this.context.application.selectionManager.selected()[0]   == =  this.content  &&  (this._updateContentRoom(), this.room ? (this.updateDimensionData(), this.onDimensionUpdate()) : this.hide(), this._updatePointMarkers(this.pointMarkers), this.pointMarkers.forEach((function(e) {

        return e.updateMesh()
    })))
}
}, {

key: "forEachCollisionContent",
value: function(e) {
}
}, {

key: "_initChildenGizmo",
value: function(e, t, n) {

    var i = this;
    if (1   == =  n.route.length) {

        var o = b.default.getTubeAxisDir(n);
        if (o) {

            var a = o.axisX,
            r = o.axisY,
            s = o.axisZ;
            Object.keys(h.HSApp.View.T3d.LinearDimensionType).map((function(o) {

                var l = a  &&  (o   == =  h.HSApp.View.T3d.LinearDimensionType.front  ||  o   == =  h.HSApp.View.T3d.LinearDimensionType.back),
                c = r  &&  (o   == =  h.HSApp.View.T3d.LinearDimensionType.left  ||  o   == =  h.HSApp.View.T3d.LinearDimensionType.right),
                u = s  &&  (o   == =  h.HSApp.View.T3d.LinearDimensionType.top  ||  o   == =  h.HSApp.View.T3d.LinearDimensionType.bottom);
                if (l  ||  c  ||  u) {

                    var d = new _.TubeLinearDimension(e, t, n, o);
                    i.signalHook.listen(d.valueChanged, i.onValueChanged), i.lineDimensions.set(d.type, d), i.addChildGizmo(d)
                }
        })), this.pointMarkers.forEach((function(e) {

        i.addChildGizmo(e)
    }))
}
}
}
}, {

key: "_initPointMarkers",
value: function(e, t, n) {

    this._updateContentRoom();
    var i = new Map,
    o = new v.default(e, t, n, v.WebGLPointMarkerType.upLeftTop);
    return i.set(o.type, o), this._updatePointMarkers(i), i
}
}, {

key: "_updatePointMarkers",
value: function(e) {

    var t = this.tubePosition,
    n = e.get(v.WebGLPointMarkerType.upLeftTop);
    if (n) {

        var i = new m.Vector3(t.x, t.y, t.z),
        o = function(e, t) {

            var n, i = h.HSApp.View.T3d.Constants.CONTENT_POINT_MARKER_WIDTH;
            return t.map((function(t) {

                return (n = t.subtract(e).normalize()).scaleInPlace(i), e.add(n)
            }))
    }(i, []);
n.init(i, o)
}
}
}, {

key: "_getCollisionContents",
value: function(e, t) {

    var n = this,
    i = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 1e-6;
    if (this.room  &&  e  &&  t) {

        var o = [],
        r = (0, a.default)((0, a.default)((0, a.default)((0, a.default)((0, a.default)((0, a.default)({
        }, h.HSApp.View.T3d.LinearDimensionType.top, this.tubeOutline), h.HSApp.View.T3d.LinearDimensionType.bottom, this.tubeOutline), h.HSApp.View.T3d.LinearDimensionType.right, [{

            x: e.square.maxX,
            y: e.square.minY
        }, {

        x: HSFPConstants.Constants.MAX_INPUT_INTEGER,
        y: e.square.minY
    }, {

    x: e.square.maxX,
    y: e.square.maxY
}, {

x: HSFPConstants.Constants.MAX_INPUT_INTEGER,
y: e.square.maxY
}]), h.HSApp.View.T3d.LinearDimensionType.left, [{

x: e.square.minX,
y: e.square.minY
}, {

x: -HSFPConstants.Constants.MAX_INPUT_INTEGER,
y: e.square.minY
}, {

x: e.square.minX,
y: e.square.maxY
}, {

x: -HSFPConstants.Constants.MAX_INPUT_INTEGER,
y: e.square.maxY
}]), h.HSApp.View.T3d.LinearDimensionType.back, [{

x: e.square.minX,
y: e.square.minY
}, {

x: e.square.maxX,
y: e.square.minY
}, {

x: e.square.minX,
y: -HSFPConstants.Constants.MAX_INPUT_INTEGER
}, {

x: e.square.maxX,
y: -HSFPConstants.Constants.MAX_INPUT_INTEGER
}]), h.HSApp.View.T3d.LinearDimensionType.front, [{

x: e.square.minX,
y: e.square.maxY
}, {

x: e.square.maxX,
y: HSFPConstants.Constants.MAX_INPUT_INTEGER
}, {

x: e.square.minX,
y: e.square.maxY
}, {

x: e.square.maxX,
y: HSFPConstants.Constants.MAX_INPUT_INTEGER
}])[t];
return this.forEachCollisionContent((function(a) {

    if (a.id  ! ==   n.content.id  &&  a instanceof p.HSCore.Model.ConcealedWorkTube) {

        var s = e.square.minZ,
        l = e.square.maxZ,
        c = b.default.getTubeBoundBox(n.context, a),
        u = b.default.getTubeOutline(n.context, n.content);
        if (!c  ||  !u) return;
        var d = c.square.minZ,
        f = c.square.maxZ;
        switch (t) {

            case h.HSApp.View.T3d.LinearDimensionType.top:
            if (f < l) return;
            break;
            case h.HSApp.View.T3d.LinearDimensionType.bottom:
            if (d > s) return;
            break;
            default:
            if (s > f  ||  l < d) return
        }
    if (u.findIndex((function(e) {

        return p.HSCore.Util.Math.isPointOnPolygon(e, r, i)
    })) > -1) o.push(a);
else {

    var g = p.HSCore.Util.Collision.ClipPolygon([r], [u], {

        operation: p.HSCore.Util.Collision.ClipType.inter
    });
if (!g  ||  0   == =  g.length) return;
if (o.push(a), t   == =  h.HSApp.View.T3d.LinearDimensionType.top  ||  t   == =  h.HSApp.View.T3d.LinearDimensionType.bottom) o.push(a);
else {

    if ((g = p.HSCore.Util.Collision.ClipPolygon([n.tubeOutline], [u], {

        operation: p.HSCore.Util.Collision.ClipType.inter
    }))  &&  g.length > 0) return;
o.push(a)
}
o.push(a)
}
}
})), o
}
return []
}
}, {

key: "_getClosestCollisionLine",
value: function(e, t, n) {

    var i = this,
    o = Number.MAX_SAFE_INTEGER,
    a = void 0;
    return e.forEach((function(e) {

        ! function(e) {

            var r = [];
            if (e instanceof p.HSCore.Model.ConcealedWorkTube) {

                var s = b.default.getTubeOutline(i.context, e),
                l = e.route[0].getStartPt(),
                c = e.route[0].getEndPt();
                if (n   == =  h.HSApp.View.T3d.LinearDimensionType.top  ||  n   == =  h.HSApp.View.T3d.LinearDimensionType.bottom) r.push(new m.Line3(new m.Vector3(l.x, l.y, l.z), new m.Vector3(c.x, c.y, c.z)));
                else {

                    var u = i.content.route[0].getStartPt(),
                    d = i.content.route[0].getEndPt(),
                    f = function(e, t) {

                        return e.x   == =  t.x  &&  e.y   == =  t.y  &&  e.z   == =  t.z
                    };
                if (f(u, l)  ||  f(u, c)  ||  f(d, l)  ||  f(d, c)) return;
                var g = s[s.length - 1];
                r = s.map((function(e) {

                    var t = new m.Vector3(e.x, e.y, 0),
                    n = new m.Vector3(g.x, g.y, 0);
                    return g = e, new m.Line3(n, t)
                }))
        }
}
var v = T3Dx.Three2T3d.convertT3DLine3ToThree(t);
r.forEach((function(i) {

    var r = p.HSCore.Util.Math.isParallel(i.start, i.end, t.start, t.end),
    s = T3Dx.Three2T3d.convertT3DLine3ToThree(i),
    l = GeLib.LineUtils.getIntersectionInfo2(v, s);
    if (l  &&  l.intersect  &&  !(l.param1 > o)) {

        if (n   == =  h.HSApp.View.T3d.LinearDimensionType.top  ||  n   == =  h.HSApp.View.T3d.LinearDimensionType.bottom) {

            if (!GeLib.LineUtils.isPointOnLineSegment(l.intersect, t)) return
        } else if (l.param1 < 1 - p.HSCore.Util.Math.defaultTolerance) return;
    GeLib.LineUtils.isPointOnLineSegment(l.intersect, i)  &&  (r  ||  p.HSCore.Util.Math.isInRange(l.param2, 0, 1))  &&  (o = l.param1, a = {

        intersect: (new m.Vector3).copyFrom(l.intersect),
        line: i,
        param1: l.param1,
        param2: l.param2,
        type: "content",
        content: e
    })
}
}))
}(e)
})), a
}
}, {

key: "_onSettingChanged",
value: function(e) {

    var t = e.data;
    "contentPrecisionLocation3d"   == =  t.fieldName  &&  t.oldValue  ! ==   t.value  &&  (this.isEnabled = t.value, this.isEnabled ? (this.show(), this.lineDimensions.forEach((function(e) {

        e.show()
    }))) : (this.hide(), this.lineDimensions.forEach((function(e) {

    e.hide()
}))))
}
}, {

key: "_refreshContentBound",
value: function() {

    var e, n, i, o, a;
    this.content instanceof p.HSCore.Model.ConcealedWorkTube  ||  (e = t, n = "_refreshContentBound", i = this, o = 3, a = (0, u.default)((0, c.default)(1 & o ? e.prototype : e), n, i), 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(i, e)
    } : a)([])
}
}, {

key: "_getRoomContentIn",
value: function(e) {

    if (p.HSCore.Util.Math.isValidPoint(e)) {

        var t = h.HSApp.App.getApp().floorplan.scene,
        n = p.HSCore.Util.Layer.getFloorLayerByHeight(e.z, t);
        if (n) return h.HSApp.Util.Layer.getRoomPointIn(e, n)
    }
}
}, {

key: "_updateContentRoom",
value: function() {

    this.room = this._getRoomContentIn(this.tubePosition)
}
}, {

key: "onDimensionUpdate",
value: function() {

    var e = this;
    this.lineDimensions.forEach((function(t, n) {

        e._needFilterDimType(n) ? t.hide() : (t.visible  ||  t.show(), t.onContentFieldChange())
    }))
}
}, {

key: "_needFilterDimType",
value: function(e) {

    if (this.context.application.viewMode3D  ! ==   h.HSApp.View.ViewModeEnum.Elevation) return !1;
    var t = h.HSApp.App.getApp().floorplan.active_camera,
    n = new f.Vector3(t.target_x - t.x, t.target_y - t.y, t.target_z - t.z),
    i = this.lineDimensions.get(e);
    if (!i.start  ||  !i.end) return !1;
    var o = new f.Vector3(i.end.x - i.start.x, i.end.y - i.start.y, i.end.z - i.start.z);
    return n.isParallel(o, g.HSCWSDK.TubeParallelTolerance)
}
}])
}(y.default);
var S = function(e) {

    function t(e, n, i) {

        var o;
        (0, r.default)(this, t),
        (o = k(this, t, [e, n])).tubePickOffset = void 0;
        var a = e.getCenter();
        return o.tubePickOffset = {

            x: i.x - a.x,
            y: i.y - a.y,
            z: i.z - a.z
        },
    o.tubePosition = i,
    o
}
return (0, d.default)(t, e),
(0, s.default)(t, [{

        key: "_move",
        value: function(e) {

            if (e) {

                var t, n = p.HSCore.Util.Object.isValidNumber,
                i = this.content.getCenter();
                n(e.z) ? (t = {

                    x: 0,
                    y: 0,
                    z: e.z - i.z
                }, this.tubePosition.z = e.z) : (n(e.x)  ||  n(e.y))  &&  (t = {

                x: e.x - i.x,
                y: e.y - i.y,
                z: 0
            }, this.tubePosition.x = e.x, this.tubePosition.y = e.y);
        var o = this.context.application.cmdManager,
        a = o.createCommand("hsw.plugin.concealedworkv2.MoveTube", [this.content, t]);
        o.execute(a), o.receive("move", {

            offset: t
        }), o.receive("dragend", {
    }), o.complete()
}
}
}, {

key: "contentPosition",
get: function() {

    var e = this.content.getCenter();
    return this.tubePickOffset ? new THREE.Vector3(e.x + this.tubePickOffset.x, e.y + this.tubePickOffset.y, e.z + this.tubePickOffset.z) : e
}
}, {

key: "targetWithDimValue",
value: function(e, t) {

    var n = this.content.getCenter(),
    i = p.HSCore.Util.Math.scalePoint(e.end, e.start, t),
    o = (new THREE.Vector3).subVectors(new THREE.Vector3(i.x, i.y, e.start.z), e.start);
    return {

        x: n.x + o.x,
        y: n.y + o.y
    }
}
}, {

key: "dispatch",
value: function(e) {

    if (!p.HSCore.Util.Math.nearlyEquals(e.data.value, e.data.oldValue)) {

        var t = e.data.value,
        n = e.data.dim;
        if (n) {

            var i = void 0;
            switch (n.type) {

                case h.HSApp.View.T3d.LinearDimensionType.top:
                var o = h.HSApp.App.getApp().floorplan.scene.activeLayer,
                a = h.HSApp.Util.Layer.getRoomPointIn(this.tubePosition, o);
                a  &&  a.ceilingHeight3d  &&  (i = {

                    z: a.ceilingHeight3d - t
                });
            break;
            case h.HSApp.View.T3d.LinearDimensionType.bottom:
            i = {

                z: t
            };
        break;
        case h.HSApp.View.T3d.LinearDimensionType.back:
        case h.HSApp.View.T3d.LinearDimensionType.front:
        case h.HSApp.View.T3d.LinearDimensionType.left:
        case h.HSApp.View.T3d.LinearDimensionType.right:
        i = this.targetWithDimValue(n, t)
    }
this._move(i)
}
}
}
}])
}(y.ContentDimensionController)
}
