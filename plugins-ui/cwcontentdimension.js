/**
 * Module: CWContentDimension
 * Original ID: 505268
 * Exports: CWContentDimension
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CWContentDimension = void 0;
var a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(367441),
p = n(223720),
h = n(635589),
f = n(518193),
g = function(e, t) {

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
}(n(497520)),
m = n(815362);

function v(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return y(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? y(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
o = function() {
};
return {

    s: o,
    n: function() {

        return i  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[i++]
    }
},
e: function(e) {

    throw e
},
f: o
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var a,
r = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return r = e.done,
    e
},
e: function(e) {

    s = !0,
    a = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw a
}
}
}
}

function y(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function b(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, _() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function _() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (_ = function() {

    return !!e
})()
}

function C(e, t, n, i) {

    var o = (0, c.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.CWContentDimension = function(e) {

    function t(e, n, i) {

        var o;
        return (0, a.default)(this, t),
        o = i.contentType.isTypeOf(p.ContentTypeEnum.SocketGroundSocket) ? g.DimensionFaceType.centerBottom : g.DimensionFaceType.centerBack,
        b(this, t, [e, n, i, o, new k(i, e)])
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onActivate",
        value: function() {

            C(t, "onActivate", this, 3)([]), this.signalHook.listen(this.context.application.signalPrimaryViewModeChanged, this._onPrimaryViewModeChanged)
        }
}, {

key: "_onPrimaryViewModeChanged",
value: function(e) {

    if (!this._disposed) {

        var t = e.data,
        n = t.newViewMode,
        i = t.oldViewMode;
        n  ! ==   f.HSApp.View.ViewModeEnum.Elevation  &&  i  ! ==   f.HSApp.View.ViewModeEnum.Elevation  ||  (this._refreshPointMarkers(), this.update())
    }
}
}, {

key: "_getAlginType",
value: function() {

    var e = [h.HSCatalog.ContentTypeEnum.ColdHotWater, h.HSCatalog.ContentTypeEnum.ColdWater, h.HSCatalog.ContentTypeEnum.HotWater, h.HSCatalog.ContentTypeEnum.ColdWaterValve, h.HSCatalog.ContentTypeEnum.WaterSupply];
    return this.content.contentType.isTypeOf(e) ? 0 : adskUser.customizedSetting.concealedWorkDimensionType
}
}, {

key: "_updateContentRoom",
value: function() {

    var e = this,
    t = h.HSCore.Util.Layer.getEntityLayer(this.content);
    this.room = this._getRoomContentIn(this.content, t);
    var n = f.HSApp.App.getApp().floorplan;
    this._roomContents = [], n.forEachContent((function(t) {

        t.id   == =  e.content.id  ||  t instanceof h.HSCore.Model.Opening  ||  !t.isContentInRoom(e.room)  ||  e._roomContents.push(t)
    }))
}
}, {

key: "_updatePointMarkers",
value: function(e) {

    1   == =  this._getAlginType()  &&  this.context.application.viewMode3D   == =  f.HSApp.View.ViewModeEnum.Elevation  &&  e.delete(f.HSApp.View.T3d.PointMarkerType.centerBack);
    var t, n = this.getContentBoundingPoints(this.content),
    i = v(e);
    try {

        for (i.s(); !(t = i.n()).done;) {

            var o = t.value;
            switch (o[0]) {

                case f.HSApp.View.T3d.PointMarkerType.leftMidBottom:
                var a = this._getCenterPoint(n[0], n[2]);
                o[1].init(a, void 0);
                break;
                case f.HSApp.View.T3d.PointMarkerType.rightMidBottom:
                var r = this._getCenterPoint(n[4], n[6]);
                o[1].init(r, void 0);
                break;
                case f.HSApp.View.T3d.PointMarkerType.frontMidBottom:
                var s = this._getCenterPoint(n[2], n[6]);
                o[1].init(s, void 0);
                break;
                case f.HSApp.View.T3d.PointMarkerType.backMidBottom:
                var l = this._getCenterPoint(n[0], n[4]);
                o[1].init(l, void 0);
                break;
                case f.HSApp.View.T3d.PointMarkerType.upMidBack:
                var c = this._getCenterPoint(n[1], n[5]);
                o[1].init(c, void 0);
                break;
                case f.HSApp.View.T3d.PointMarkerType.downMidBack:
                var u = this._getCenterPoint(n[0], n[4]);
                o[1].init(u, void 0);
                break;
                case f.HSApp.View.T3d.PointMarkerType.leftMidBack:
                var d = this._getCenterPoint(n[0], n[1]);
                o[1].init(d, void 0);
                break;
                case f.HSApp.View.T3d.PointMarkerType.rightMidBack:
                var p = this._getCenterPoint(n[4], n[5]);
                o[1].init(p, void 0);
                break;
                case f.HSApp.View.T3d.PointMarkerType.centerBottom:
                case f.HSApp.View.T3d.PointMarkerType.centerBack:
                default:
                o[1].init(this.getDimensionFaceCenter(this.accordingFace), void 0)
            }
    }
} catch (e) {

i.e(e)
} finally {

i.f()
}
}
}, {

key: "_getAllPointMarkerTypes",
value: function() {

    var e = [],
    t = this._getAlginType();
    switch (this.accordingFace) {

        case g.DimensionFaceType.centerBottom:
        e.push(f.HSApp.View.T3d.PointMarkerType.centerBottom), 1   == =  t  &&  (e.push(f.HSApp.View.T3d.PointMarkerType.leftMidBottom), e.push(f.HSApp.View.T3d.PointMarkerType.rightMidBottom), e.push(f.HSApp.View.T3d.PointMarkerType.frontMidBottom), e.push(f.HSApp.View.T3d.PointMarkerType.backMidBottom));
        break;
        case g.DimensionFaceType.centerBack:
        default:
        e.push(f.HSApp.View.T3d.PointMarkerType.centerBack), e.push(f.HSApp.View.T3d.PointMarkerType.upMidBack), e.push(f.HSApp.View.T3d.PointMarkerType.downMidBack), 1   == =  t  &&  (e.push(f.HSApp.View.T3d.PointMarkerType.leftMidBack), e.push(f.HSApp.View.T3d.PointMarkerType.rightMidBack))
    }
return e
}
}, {

key: "_initPointMarkers",
value: function(e, t, n) {

    var i = new Map,
    o = this._getAllPointMarkerTypes();
    return this.pointMarkers  &&  0  ! ==   this.pointMarkers.size ? (this.pointMarkers.forEach((function(e, t) {

        var n = o.indexOf(t);
        n > -1  &&  (i.set(t, e), o.splice(n, 1))
    })), o.length > 0  &&  o.forEach((function(o) {

    var a = new f.HSApp.View.T3d.PointMarker(e, t, n, o);
    i.set(a.type, a)
}))) : o.forEach((function(o) {

var a = new f.HSApp.View.T3d.PointMarker(e, t, n, o);
i.set(a.type, a)
})), this._updatePointMarkers(i), i
}
}, {

key: "_refreshPointMarkers",
value: function() {

    var e = this,
    t = this._initPointMarkers(this.context, this.layer, this.content);
    this.pointMarkers.forEach((function(n, i) {

        t.has(i)  ||  (e.removeChildGizmo(n), n.cleanup())
    })), this.pointMarkers = t, this.pointMarkers.forEach((function(t) {

    e.childItems.has(t)  ||  e.addChildGizmo(t)
}))
}
}, {

key: "_onSettingChanged",
value: function(e) {

    "concealedWorkDimensionType"   == =  e.data.fieldName ? (this._refreshPointMarkers(), this.update()) : C(t, "_onSettingChanged", this, 3)([e])
}
}, {

key: "getLinearDimensionDataByType",
value: function(e) {

    var t = this,
    n = {

        start: void 0,
        end: void 0,
        intersect: void 0,
        line: void 0,
        param2: void 0,
        content: void 0,
        collisionType: void 0
    };
if (!this.room) return n;
if (this.context.application.viewMode3D   == =  f.HSApp.View.ViewModeEnum.Elevation  &&  (e   == =  f.HSApp.View.T3d.LinearDimensionType.back  ||  e   == =  f.HSApp.View.T3d.LinearDimensionType.front)) return n;
var i, o, a, r, s, l, c, u, p = this.getDimensionFaceCenter(this.accordingFace);
if (!p) return n;
var m = new d.Vector3(p.x, p.y, p.z),
v = this.content.XSize / 2,
y = this.content.YSize / 2,
b = this.getContentBoundingPoints(this.content);
i = new d.Vector3(p.x, p.y, p.z);
var _ = h.HSCore.Util.Layer.getEntityBaseHeight(this.content),
C = this._getAlginType();
switch (e) {

    case f.HSApp.View.T3d.LinearDimensionType.top:
    if (this.accordingFace   == =  g.DimensionFaceType.centerBottom) break;
    this.accordingFace   == =  g.DimensionFaceType.centerBack  &&  (i = this._getCenterPoint(b[1], b[5])), o = a = new d.Vector3(m.x, m.y, this._getRoomHeight(this.room) + _), s = this._getCollisionContents(this.content.outline, e), r = new d.Line3(m, a), (c = this._getClosestLine(s, r, e))  &&  (o = new d.Vector3(c.intersect.x, c.intersect.y, c.intersect.z));
    break;
    case f.HSApp.View.T3d.LinearDimensionType.bottom:
    if (this.accordingFace   == =  g.DimensionFaceType.centerTop) break;
    this.accordingFace   == =  g.DimensionFaceType.centerBack  &&  (i = this._getCenterPoint(b[0], b[4])), o = a = new d.Vector3(m.x, m.y, _), s = this._getCollisionContents(this.content.outline, e), r = new d.Line3(m, a), (c = this._getClosestLine(s, r, e))  &&  (o = new d.Vector3(c.intersect.x, c.intersect.y, c.intersect.z));
    break;
    case f.HSApp.View.T3d.LinearDimensionType.left:
    switch (this.accordingFace) {

        case g.DimensionFaceType.centerBottom:
        var k = this._getCenterPoint(b[0], b[2]);
        1   == =  C  &&  (i = k), a = k;
        break;
        case g.DimensionFaceType.centerBack:
        default:
        var x = this._getCenterPoint(b[0], b[1]);
        1   == =  C  &&  (i = x), a = x
    }
if (r = new d.Line3(new d.Vector3(m.x, m.y, 0), new d.Vector3(a.x, a.y, 0)), !(c = this._getCollisionPointToWall(r))) break;
l = (l = [{

        x: -HSFPConstants.Constants.MAX_INPUT_INTEGER,
        y
    }, {

    x: -v,
    y
}, {

x: -v,
y: -y
}, {

x: -HSFPConstants.Constants.MAX_INPUT_INTEGER,
y: -y
}]).map((function(e) {

return t.content.localSpaceToModelSpace(e)
})), s = this._getCollisionContents(l, e), (u = this._getClosestLine(s, r, e))  &&  u.param1 < c.param1  &&  (c = u), o = new d.Vector3(c.intersect.x, c.intersect.y, i.z);
break;
case f.HSApp.View.T3d.LinearDimensionType.right:
switch (this.accordingFace) {

    case g.DimensionFaceType.centerBottom:
    var S = this._getCenterPoint(b[4], b[6]);
    1   == =  C  &&  (i = S), a = S;
    break;
    case g.DimensionFaceType.centerBack:
    default:
    var w = this._getCenterPoint(b[4], b[5]);
    1   == =  C  &&  (i = w), a = w
}
if (r = new d.Line3(new d.Vector3(m.x, m.y, 0), new d.Vector3(a.x, a.y, 0)), !(c = this._getCollisionPointToWall(r))) break;
l = (l = [{

        x: v,
        y
    }, {

    x: HSFPConstants.Constants.MAX_INPUT_INTEGER,
    y
}, {

x: HSFPConstants.Constants.MAX_INPUT_INTEGER,
y: -y
}, {

x: v,
y: -y
}]).map((function(e) {

return t.content.localSpaceToModelSpace(e)
})), s = this._getCollisionContents(l, e), (u = this._getClosestLine(s, r, e))  &&  u.param1 < c.param1  &&  (c = u), o = new d.Vector3(c.intersect.x, c.intersect.y, i.z);
break;
case f.HSApp.View.T3d.LinearDimensionType.back:
switch (this.accordingFace) {

    case g.DimensionFaceType.centerBottom:
    var T = this._getCenterPoint(b[0], b[4]);
    1   == =  C  &&  (i = T), a = T;
    break;
    case g.DimensionFaceType.centerBack:
    default:
    var M = this._getCenterPoint(b[3], b[6]),
    P = i.subtract(M).normalize().scale(.001);
    a = i.add(P)
}
if (r = new d.Line3(new d.Vector3(m.x, m.y, 0), new d.Vector3(a.x, a.y, 0)), !(c = this._getCollisionPointToWall(r))) break;
this.accordingFace  ! ==   g.DimensionFaceType.centerTop  &&  this.accordingFace  ! ==   g.DimensionFaceType.centerBottom  ||  (l = (l = [{

        x: -v,
        y: HSFPConstants.Constants.MAX_INPUT_INTEGER
    }, {

    x: -v,
    y
}, {

x: v,
y
}, {

x: v,
y: HSFPConstants.Constants.MAX_INPUT_INTEGER
}]).map((function(e) {

return t.content.localSpaceToModelSpace(e)
})), s = this._getCollisionContents(l, e), (u = this._getClosestLine(s, r, e))  &&  u.param1 < c.param1  &&  (c = u)), o = new d.Vector3(c.intersect.x, c.intersect.y, i.z);
break;
case f.HSApp.View.T3d.LinearDimensionType.front:
switch (this.accordingFace) {

    case g.DimensionFaceType.centerBottom:
    var E = this._getCenterPoint(b[2], b[6]);
    1   == =  C  &&  (i = E), a = E;
    break;
    case g.DimensionFaceType.centerBack:
    default:
    a = this._getCenterPoint(b[3], b[6])
}
if (r = new d.Line3(new d.Vector3(m.x, m.y, 0), new d.Vector3(a.x, a.y, 0)), !(c = this._getCollisionPointToWall(r))) break;
this.accordingFace  ! ==   g.DimensionFaceType.centerTop  &&  this.accordingFace  ! ==   g.DimensionFaceType.centerBottom  ||  (l = (l = [{

        x: -v,
        y: -HSFPConstants.Constants.MAX_INPUT_INTEGER
    }, {

    x: -v,
    y: -y
}, {

x: v,
y: -y
}, {

x: v,
y: -HSFPConstants.Constants.MAX_INPUT_INTEGER
}]).map((function(e) {

return t.content.localSpaceToModelSpace(e)
})), s = this._getCollisionContents(l, e), (u = this._getClosestLine(s, r, e))  &&  u.param1 < c.param1  &&  (c = u)), o = new d.Vector3(c.intersect.x, c.intersect.y, i.z)
}
return i  &&  o  &&  (c  &&  (c.type  &&  (n.collisionType = c.type), n.line = c.line, n.param2 = c.param2, n.content = c.content), n.start = i, n.end = o), n
}
}, {

key: "_getClosestLine",
value: function(e, t, n) {

    var i = this,
    o = Number.MAX_SAFE_INTEGER,
    a = void 0,
    r = this._isWallHost(this.content),
    s = this._getAlginType();
    return e.forEach((function(e) {

        ! function(e) {

            var l, c, u, p = [],
            g = f.HSApp.Util.Opening.isOpening(e),
            m = h.HSCore.Util.Layer.getEntityBaseHeight(i.content);
            if (h.HSCore.Util.Content.isCWUniqueContent(e)) {

                if (u = e.outline, 0   == =  s) switch (n) {

                    case f.HSApp.View.T3d.LinearDimensionType.top:
                    case f.HSApp.View.T3d.LinearDimensionType.bottom:
                    p.push(new d.Line3(new d.Vector3(u[2].x, u[2].y, e.z + e.ZSize / 2 + m), new d.Vector3(u[3].x, u[3].y, e.z + e.ZSize / 2 + m)));
                    break;
                    case f.HSApp.View.T3d.LinearDimensionType.left:
                    case f.HSApp.View.T3d.LinearDimensionType.right:
                    l = i._getCenterPoint(u[0], u[1]), c = i._getCenterPoint(u[3], u[2]), p.push(new d.Line3(new d.Vector3(l.x, l.y, 0), new d.Vector3(c.x, c.y, 0)));
                    break;
                    case f.HSApp.View.T3d.LinearDimensionType.front:
                    case f.HSApp.View.T3d.LinearDimensionType.back:
                    l = i._getCenterPoint(u[0], u[3]), c = i._getCenterPoint(u[1], u[2]), p.push(new d.Line3(new d.Vector3(l.x, l.y, 0), new d.Vector3(c.x, c.y, 0)))
                } else if (1   == =  s) switch (n) {

                case f.HSApp.View.T3d.LinearDimensionType.top:
                p.push(new d.Line3(new d.Vector3(u[2].x, u[2].y, e.z + m), new d.Vector3(u[3].x, u[3].y, e.z + m)));
                break;
                case f.HSApp.View.T3d.LinearDimensionType.bottom:
                p.push(new d.Line3(new d.Vector3(u[2].x, u[2].y, e.z + e.ZSize + m), new d.Vector3(u[3].x, u[3].y, e.z + e.ZSize + m)));
                break;
                case f.HSApp.View.T3d.LinearDimensionType.left:
                p.push(new d.Line3(new d.Vector3(u[1].x, u[1].y, 0), new d.Vector3(u[2].x, u[2].y, 0)));
                break;
                case f.HSApp.View.T3d.LinearDimensionType.right:
                p.push(new d.Line3(new d.Vector3(u[0].x, u[3].y, 0), new d.Vector3(u[0].x, u[3].y, 0)));
                break;
                case f.HSApp.View.T3d.LinearDimensionType.front:
                case f.HSApp.View.T3d.LinearDimensionType.back:
                l = i._getCenterPoint(u[0], u[3]), c = i._getCenterPoint(u[1], u[2]), p.push(new d.Line3(new d.Vector3(l.x, l.y, 0), new d.Vector3(c.x, c.y, 0)))
            }
    } else {

    u = g  &&  r ? f.HSApp.Util.Opening.computeWallOpeningHole(e, i.content.host) : e.outline;
    var v = 0;
    switch (n) {

        case f.HSApp.View.T3d.LinearDimensionType.top:
        v = e.z + m;
        break;
        case f.HSApp.View.T3d.LinearDimensionType.bottom:
        v = e.z + e.ZSize + m
    }
var y = u[u.length - 1];
p = u.map((function(e) {

    var t = new d.Vector3(e.x, e.y, v),
    n = new d.Vector3(y.x, y.y, v);
    return y = e, new d.Line3(n, t)
}))
}
var b = i._isPerpendicular(e, t);
p.forEach((function(i) {

    var r = T3Dx.Three2T3d.convertT3DLine3ToThree(t),
    s = T3Dx.Three2T3d.convertT3DLine3ToThree(i),
    l = GeLib.LineUtils.getIntersectionInfo2(r, s);
    !l  ||  !l.intersect  ||  l.param1 > o  ||  (n  ! ==   f.HSApp.View.T3d.LinearDimensionType.top  &&  n  ! ==   f.HSApp.View.T3d.LinearDimensionType.bottom  ||  GeLib.LineUtils.isPointOnLineSegment(l.intersect, t))  &&  ((n   == =  f.HSApp.View.T3d.LinearDimensionType.left  ||  n   == =  f.HSApp.View.T3d.LinearDimensionType.right)  &&  l.param1 < 1 - h.HSCore.Util.Math.defaultTolerance  ||  (b  ||  h.HSCore.Util.Math.isInRange(l.param2, 0, 1))  &&  (o = l.param1, a = {

        intersect: (new d.Vector3).copyFrom(l.intersect),
        line: i,
        param1: l.param1,
        param2: l.param2,
        type: "content",
        content: e
    }))
}))
}(e)
})), a
}
}, {

key: "_getCollisionContents",
value: function(e, t) {

    var n = this,
    i = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 1e-6;
    if (!this.room) return [];
    var o = [],
    a = this._isWallHost(this.content);
    return this.forEachCollisionContent((function(r) {

        if (r.id  ! ==   n.content.id) {

            var s = f.HSApp.Util.Opening.isOpening(r);
            if ((f.HSApp.Util.Content.isCustomModel(r)  ||  h.HSCore.Util.Content.isCWUniqueContent(r)  ||  s)  &&  (!h.HSCore.Util.Content.isCWUniqueContent(r)  ||  r.isContentInRoom(n.room))) {

                switch (t) {

                    case f.HSApp.View.T3d.LinearDimensionType.top:
                    if (n.content.z + n.content.ZSize > r.z) return;
                    break;
                    case f.HSApp.View.T3d.LinearDimensionType.bottom:
                    if (n.content.z < r.z + r.ZSize) return;
                    break;
                    default:
                    if (n.content.z + n.content.ZSize < r.z  ||  n.content.z > r.z + r.ZSize) return
                }
            var l = s  &&  a ? f.HSApp.Util.Opening.computeWallOpeningHole(r, n.content.host) : r.outline;
            if (l  &&  0  ! ==   l.length)
            if (l.findIndex((function(t) {

                return h.HSCore.Util.Math.isPointOnPolygon(t, e, i)
            })) > -1  ||  e.findIndex((function(e) {

            return h.HSCore.Util.Math.isPointOnPolygon(e, l, i)
        })) > -1) o.push(r);
    else {

        var c = h.HSCore.Util.Collision.ClipPolygon([e], [l], {

            operation: h.HSCore.Util.Collision.ClipType.inter
        });
    if (!c  ||  0   == =  c.length) return;
    if (t   == =  f.HSApp.View.T3d.LinearDimensionType.top  ||  t   == =  f.HSApp.View.T3d.LinearDimensionType.bottom) o.push(r);
    else {

        if ((c = h.HSCore.Util.Collision.ClipPolygon([n.content.outline], [l], {

            operation: h.HSCore.Util.Collision.ClipType.inter
        }))  &&  c.length > 0) return;
    o.push(r)
}
}
}
}
})), Array.from(new Set(o))
}
}, {

key: "_refreshContentBound",
value: function() {

    this.room  &&  this.forEachCollisionContent((function(e) {

        0   == =  e.outline.length  &&  e.bound.isValid()
    }))
}
}, {

key: "_isWallHost",
value: function(e) {

    return e.host instanceof h.HSCore.Model.Face  &&  e.host.getLinkStructure().some((function(e) {

        return e instanceof h.HSCore.Model.Wall
    }))
}
}, {

key: "forEachCollisionContent",
value: function(e) {

    C(t, "forEachCollisionContent", this, 3)([e]), this.room.forEachWall((function(t) {

        t.forEachContent((function(t) {

            f.HSApp.Util.Opening.isOpening(t)  &&  e(t)
        }))
}))
}
}, {

key: "updateDimensionData",
value: function() {

    var e = this,
    t = this.getContentScreenBound(this.content);
    this.lineDimensions.forEach((function(n, i) {

        var o = e.getLinearDimensionDataByType(i);
        n.updateDimensionData({

            start: o.start,
            end: o.end,
            bound: t,
            midSnapLineData: o.content  &&  e._getMidLineData(o.content)
        })
}))
}
}, {

key: "_getMidLineData",
value: function(e) {

    if (!h.HSCore.Util.Content.isCWUniqueContent(e)) return [];
    var t = this.content.outline,
    n = new d.Vector3((t[2].x + t[3].x) / 2, (t[2].y + t[3].y) / 2, this.content.z + this.content.ZSize / 2),
    i = this._getContentLines(e),
    o = i.hMidLine,
    a = i.vMidLine,
    r = o.closestPointToPoint(n, !1),
    s = r.distance(n),
    l = a.closestPointToPoint(n, !1),
    c = l.distance(n),
    u = [],
    p = h.HSCore.Util.Layer.getEntityLayer(this.content),
    f = h.HSCore.Util.Layer.getEntityBaseHeight(p),
    g = new d.Vector3(0, 0, f);
    return m.MathUtil.isNearlyEqual(s, 0)  &&  (m.MathUtil.isNearlyBigger(r.distance(o.start), r.distance(o.end)) ? u.push({

        start: r.add(g),
        end: o.start.add(g)
    }) : u.push({

    start: r.add(g),
    end: o.end.add(g)
})), m.MathUtil.isNearlyEqual(c, 0)  &&  (m.MathUtil.isNearlyBigger(l.distance(a.start), l.distance(a.end)) ? u.push({

start: l.add(g),
end: a.start.add(g)
}) : u.push({

start: l.add(g),
end: a.end.add(g)
})), u
}
}, {

key: "_getContentLines",
value: function(e) {

    var t = e.bound  &&  e.outline,
    n = e.z,
    i = e.z + e.ZSize,
    o = [{

            x: t[3].x,
            y: t[3].y,
            z: n
        }, {

        x: t[2].x,
        y: t[2].y,
        z: n
    }, {

    x: t[2].x,
    y: t[2].y,
    z: i
}, {

x: t[3].x,
y: t[3].y,
z: i
}],
a = new d.Vector3((o[0].x + o[3].x) / 2, (o[0].y + o[3].y) / 2, (o[0].z + o[3].z) / 2),
r = new d.Vector3((o[1].x + o[2].x) / 2, (o[1].y + o[2].y) / 2, (o[1].z + o[2].z) / 2),
s = new d.Line3(a, r),
l = new d.Vector3((o[0].x + o[1].x) / 2, (o[0].y + o[1].y) / 2, (o[0].z + o[1].z) / 2),
c = new d.Vector3((o[2].x + o[3].x) / 2, (o[2].y + o[3].y) / 2, (o[2].z + o[3].z) / 2);
return {

    hMidLine: s,
    vMidLine: new d.Line3(l, c)
}
}
}])
}(g.default);
var k = function(e) {

    function t(e, n) {

        return (0, a.default)(this, t),
        b(this, t, [e, n])
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "dispatch",
        value: function(e) {

            if (!h.HSCore.Util.Math.nearlyEquals(e.data.value, e.data.oldValue)) {

                var t = e.data.dim;
                if (t) {

                    var n = void 0,
                    i = e.data.value;
                    switch (t.type) {

                        case f.HSApp.View.T3d.LinearDimensionType.top:
                        var o = h.HSCore.Util.Layer.getEntityLayer(this.content);
                        if (!h.HSCore.Util.Room.getRoomContentIn(this.content, o)) break;
                        n = {

                            z: this.content.z + (e.data.oldValue - e.data.value)
                        };
                    break;
                    case f.HSApp.View.T3d.LinearDimensionType.bottom:
                    n = {

                        z: this.content.z - (e.data.oldValue - e.data.value)
                    };
                break;
                case f.HSApp.View.T3d.LinearDimensionType.back:
                case f.HSApp.View.T3d.LinearDimensionType.left:
                case f.HSApp.View.T3d.LinearDimensionType.right:
                case f.HSApp.View.T3d.LinearDimensionType.front:
                n = this.targetWithDimValue(t, i)
            }
        this._move(n)
    }
}
}
}])
}(g.ContentDimensionController)
}
