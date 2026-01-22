/**
 * Module: FurnitureDimension
 * Original ID: 908236
 * Exports: FurnitureDimension
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FurnitureDimension = void 0;
var a = i(n(420799)),
r = i(n(684190)),
s = i(n(999944)),
l = i(n(126007)),
c = i(n(474653)),
u = i(n(690294)),
d = function(e, t) {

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
}(n(815362)),
p = n(635589),
h = n(518193),
f = n(279861);

function g(e, t, n) {

    return t = (0, c.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
t.FurnitureDimension = function(e) {

    function t(e, n, i) {

        var o;
        (0, r.default)(this, t),
        (o = g(this, t, [e, n, i])).type = "hsw.view.svg.gizmo.FurnitureDimension",
        o.accordingToBound = !0,
        o._room = void 0,
        o._parallelWalls = [],
        o._orthoWalls = [],
        o._parallelDirty = !0,
        o._orthoDirty = !0,
        o.angle_tolerance = 3;
        var a = e.application.appSettings;
        return o.isEnable = a.getViewItem("contentPrecisionLocation"),
        o.accordingToBound = !0,
        o._room = void 0,
        o._parallelWalls = [],
        o._orthoWalls = [],
        o._parallelDirty = !0,
        o._orthoDirty = !0,
        o
    }
return (0, u.default)(t, e),
(0, s.default)(t, [{

        key: "_onSettingChanged",
        value: function(e) {

            var t = e.data;
            "contentPrecisionLocation"   == =  t.fieldName  &&  t.oldValue  ! ==   t.value  &&  (this.isEnable = t.value, this.update())
        }
}, {

key: "roomUtil",
get: function() {

    return p.HSCore.Util.Room
}
}, {

key: "setAccordingToBound",
value: function(e) {

    this.accordingToBound = e
}
}, {

key: "computeChildGizmoInfo",
value: function() {

    var e, t = [],
    n = this.context.auxOptions;
    if (n  &&  n.isCeilingEnv) {

        var i = this.entity.getUniqueParent(),
        o = p.HSCore.Util.Content.getCeilingContentIn(this.entity, i),
        a = o ? h.HSApp.App.getApp().geometryManager.getFaceRoomInfo(o) : void 0;
        e = a ? a.floor : void 0
    } else e = this.roomUtil.getRoomContentIn(this.entity);
if (this._room  &&  e  &&  this._room.id   == =  e.id  ||  (this._room = e, this._parallelWalls = [], this._orthoWalls = [], this._parallelDirty = !0, this._orthoDirty = !0), e  &&  (this._parallelDirty ? (this._parallelWalls = this._parallelWalls  ||  [], e.forEachWall((function(e) {

    this._isParallel(this.entity, e)  &&  (t.push(e), this._parallelWalls.push(e))
}), this), this._parallelDirty = !1) : this._parallelWalls.forEach((function(e) {

t.push(e)
})), this._isContentOrtho(this.entity)  ||  0   == =  t.length  ||  this._computeParallelWallDimension(t), 0   == =  this.linearDimensionGizmoDatas.length)) {

this._isContentOrtho(this.entity)  ||  this.boxHelpLineData.push(this.entity), t = [], this._orthoDirty ? (e.forEachWall((function(e) {

    e instanceof p.HSCore.Model.Wall  &&  h.HSApp.Util.Wall.isOrtho(e)  &&  (t.push(e), this._orthoWalls.push(e))
}), this), this._orthoDirty = !1) : this._orthoWalls.forEach((function(e) {

t.push(e)
}));
var r = this._findCandidateContents(e);
t = t.concat(r), this._computeTotalEntityGizmoInfo(t)
}
}
}, {

key: "_computeParallelWallDimension",
value: function(e) {

    e.filter((function(e) {

        return e instanceof p.HSCore.Model.Wall
    })).forEach((function(e) {

    if (!(this.entity.z > e.height3d)) {

        var t = p.HSCore.Util.Math.getPerpendicularIntersect(this.entity, e.from, e.to);
        if (p.HSCore.Util.Math.isPointInLineSegment(t, e.from, e.to)) {

            var n = new THREE.Vector2(t.x - this.entity.x, t.y - this.entity.y),
            i = n.length(),
            o = (new THREE.Vector2).copy(n);
            o = {

                x: (o = o.setLength(this.entity.YSize / 2).add(this.entity)).x,
                y: o.y
            };
        var a = n.setLength(i - e.width / 2).add(this.entity),
        r = new THREE.Vector2(a.x - o.x, a.y - o.y).length();
        if (this._isLegalValue(r)) this.linearDimensionGizmoDatas.find((function(e) {

            return p.HSCore.Util.Math.isSamePoint(e.startPoint, o)  &&  p.HSCore.Util.Math.isSamePoint(e.endPoint, a)
        }))  ||  this.linearDimensionGizmoDatas.push({

        startPoint: o,
        endPoint: a
    })
}
}
}), this)
}
}, {

key: "_isContentOrtho",
value: function(e) {

    var t = (e.rotation + 180) % 90;
    return p.HSCore.Util.Math.nearlyEquals(t, 0, this.angle_tolerance)  ||  p.HSCore.Util.Math.nearlyEquals(t, 90, this.angle_tolerance)
}
}, {

key: "_isParallel",
value: function(e, t) {

    var n = (e.rotation + 180) % 180,
    i = (t.rotation + 180) % 180;
    return p.HSCore.Util.Math.nearlyEquals(n, i, this.angle_tolerance)
}
}, {

key: "_computeTotalEntityGizmoInfo",
value: function(e) {

    var t, n, i, o, a = this,
    r = this.entity,
    s = this._getContentBox(r),
    l = [{

            x: s[0].y,
            y: r.z
        }, {

        x: s[1].y,
        y: r.z
    }, {

    x: s[1].y,
    y: r.z + r.ZSize
}, {

x: s[0].y,
y: r.z + r.ZSize
}],
c = [{

        x: s[0].x,
        y: r.z
    }, {

    x: s[3].x,
    y: r.z
}, {

x: s[3].x,
y: r.z + r.ZSize
}, {

x: s[0].x,
y: r.z + r.ZSize
}],
u = Number.MAX_VALUE,
d = Number.MAX_VALUE,
h = Number.MAX_VALUE,
f = Number.MAX_VALUE;
e.forEach((function(e) {

    var g, m, v = e instanceof p.HSCore.Model.Wall,
    y = v ? a._getWallBox(e) : a._getContentBox(e),
    b = v ? 0 : e.z,
    _ = v ? e.height3d : e.ZSize,
    C = v ? p.HSCore.Util.Math.Vec2.lerp(e.from, e.to, .5) : e,
    k = [{

            x: y[0].y,
            y: b
        }, {

        x: y[1].y,
        y: b
    }, {

    x: y[1].y,
    y: b + _
}, {

x: y[0].y,
y: b + _
}],
x = [{

        x: y[0].x,
        y: b
    }, {

    x: y[3].x,
    y: b
}, {

x: y[3].x,
y: b + _
}, {

x: y[0].x,
y: b + _
}],
S = new SAT.Response,
w = new SAT.Response,
T = p.HSCore.Util.Collision.outlineIntersect(k, l, S),
M = p.HSCore.Util.Collision.outlineIntersect(x, c, w);
T  &&  !p.HSCore.Util.Math.isZero(S.overlap)  &&  (C.x < r.x ? (g = (a.accordingToBound ? s[0].x : r.x) - y[3].x)  >=  0  &&  u > g  &&  (u = g, t = e) : (g = y[0].x - (a.accordingToBound ? s[3].x : r.x))  >=  0  &&  d > g  &&  (d = g, n = e));
M  &&  !p.HSCore.Util.Math.isZero(w.overlap)  &&  (C.y < r.y ? (m = (a.accordingToBound ? s[1].y : r.y) - y[0].y)  >=  0  &&  h > m  &&  (h = m, i = e) : (m = y[1].y - (a.accordingToBound ? s[0].y : r.y))  >=  0  &&  f > m  &&  (f = m, o = e))
})), this._dealHorizontalInfo(t, u, n, d), this._dealVerticalInfo(o, f, i, h)
}
}, {

key: "_dealHorizontalInfo",
value: function(e, t, n, i) {

    var o, a, r, s = this.entity;
    if (e  &&  this._isLegalValue(t)) {

        this.boxHelpLineData.push(e), r = this._getContentBox(e);
        var l = {

            x: this.accordingToBound ? s.x - s.bound.width / 2 : s.x,
            y: s.y
        },
    c = {

        x: l.x - t,
        y: s.y
    };
c.y > r[3].y ? (o = {

    x: c.x,
    y: r[3].y
}, a = {

x: c.x,
y: c.y + this.DEFULT_LINEAR_EXTENDS_LENGTHS
}, this.extendsHelperLinearData.push({

start: o,
end: a
})) : c.y < r[2].y  &&  (o = {

x: c.x,
y: r[2].y
}, a = {

x: c.x,
y: c.y - this.DEFULT_LINEAR_EXTENDS_LENGTHS
}, this.extendsHelperLinearData.push({

start: o,
end: a
})), this.linearDimensionGizmoDatas.push({

startPoint: l,
endPoint: c,
entity: e
})
}
if (n  &&  this._isLegalValue(i)) {

    this.boxHelpLineData.push(n);
    var u = {

        x: this.accordingToBound ? s.x + s.bound.width / 2 : s.x,
        y: s.y
    },
d = {

    x: u.x + i,
    y: s.y
};
this.linearDimensionGizmoDatas.push({

    startPoint: u,
    endPoint: d,
    entity: n
}), r = this._getContentBox(n), d.y > r[3].y ? (o = {

x: d.x,
y: r[3].y
}, a = {

x: d.x,
y: d.y + this.DEFULT_LINEAR_EXTENDS_LENGTHS
}, this.extendsHelperLinearData.push({

start: o,
end: a
})) : d.y < r[2].y  &&  (o = {

x: d.x,
y: r[2].y
}, a = {

x: d.x,
y: d.y - this.DEFULT_LINEAR_EXTENDS_LENGTHS
}, this.extendsHelperLinearData.push({

start: o,
end: a
}))
}
}
}, {

key: "_dealVerticalInfo",
value: function(e, t, n, i) {

    var o, a, r, s = this.entity;
    if (e  &&  this._isLegalValue(t)) {

        this.boxHelpLineData.push(e);
        var l = {

            x: s.x,
            y: this.accordingToBound ? s.y + s.bound.height / 2 : s.y
        },
    c = {

        x: l.x,
        y: l.y + t
    };
this.linearDimensionGizmoDatas.push({

    startPoint: l,
    endPoint: c,
    entity: e
}), r = this._getContentBox(e), c.x > r[3].x ? (o = {

x: r[3].x,
y: c.y
}, a = {

x: c.x + this.DEFULT_LINEAR_EXTENDS_LENGTHS,
y: c.y
}, this.extendsHelperLinearData.push({

start: o,
end: a
})) : c.x < r[0].x  &&  (o = {

x: r[0].x,
y: c.y
}, a = {

x: c.x - this.DEFULT_LINEAR_EXTENDS_LENGTHS,
y: c.y
}, this.extendsHelperLinearData.push({

start: o,
end: a
}))
}
if (n  &&  this._isLegalValue(i)) {

    this.boxHelpLineData.push(n);
    var u = {

        x: s.x,
        y: this.accordingToBound ? s.y - s.bound.height / 2 : s.y
    },
d = {

    x: u.x,
    y: u.y - i
};
this.linearDimensionGizmoDatas.push({

    startPoint: u,
    endPoint: d,
    entity: n
}), r = this._getContentBox(n), d.x > r[3].x ? (o = {

x: r[3].x,
y: d.y
}, a = {

x: d.x + this.DEFULT_LINEAR_EXTENDS_LENGTHS,
y: d.y
}, this.extendsHelperLinearData.push({

start: o,
end: a
})) : d.x < r[0].x  &&  (o = {

x: r[0].x,
y: d.y
}, a = {

x: d.x - this.DEFULT_LINEAR_EXTENDS_LENGTHS,
y: d.y
}, this.extendsHelperLinearData.push({

start: o,
end: a
}))
}
}
}, {

key: "_getHostWallInfo",
value: function(e) {

    var t = this,
    n = [],
    i = [],
    o = Object.values(e.leftFaces)[0],
    r = Object.values(e.rightFaces)[0];
    if (i.push.apply(i, (0, a.default)(this._getFacePathPoints(o))), i.push.apply(i, (0, a.default)(this._getFacePathPoints(r))), !(i.length < 4)) {

        n.push(GeLib.LineUtils.toTHREELine3(i[0], i[1])), n.push(GeLib.LineUtils.toTHREELine3(i[2], i[3]));
        var s = new THREE.Vector3(this.entity.x, this.entity.y, 0),
        l = p.HSCore.Util.Math.getClosestDistLineToPoint(s, n),
        c = p.HSCore.Util.Math.getPerpendicularIntersect(this.entity, l.start, l.end),
        u = new THREE.Vector2(s.x - c.x, s.y - c.y);
        if (!(u.length() > this.entity.YSize + .01)) {

            for (var d = [{

                    point: u.clone().add(l.start),
                    update: !1
                }, {

                point: u.clone().add(l.end),
                update: !1
            }], h = Object.values(l), f = function() {

        var e = t.linearDimensionGizmoDatas[g],
        n = e.startPoint,
        i = e.endPoint;
        d.forEach((function(e, o) {

            if (!e.update) {

                var a = e.point,
                r = new THREE.Vector2(a.x - n.x, a.y - n.y),
                s = new THREE.Vector2(i.x - n.x, i.y - n.y);
                r.dot(s) > 0  &&  (p.HSCore.Util.Math.nearlyEquals(a.x, i.x, .001)  &&  r.length() < s.length() ? (i.y = a.y, t.extendsHelperLinearData.push({

                    start: h[o],
                    end: a
                })) : p.HSCore.Util.Math.nearlyEquals(a.y, i.y, .001)  &&  r.length() < s.length()  &&  (i.x = a.x, t.extendsHelperLinearData.push({

                start: h[o],
                end: a
            })), e.update = !0)
    }
}))
}, g = 0; g < this.linearDimensionGizmoDatas.length; g++) f();
d.forEach((function(e, n) {

    if (!e.update) {

        var i = e.point,
        o = {

            x: t.entity.x,
            y: t.entity.y
        };
    if (t.accordingToBound) {

        var a = new THREE.Vector2(i.x - t.entity.x, i.y - t.entity.y);
        o = {

            x: (o = (o = (new THREE.Vector2).copy(a)).setLength(t.entity.XSize / 2).add(t.entity)).x,
            y: o.y
        }
}
t.linearDimensionGizmoDatas.push({

    startPoint: o,
    endPoint: i
}), t.extendsHelperLinearData.push({

start: h[n],
end: i
})
}
}))
}
}
}
}, {

key: "_getFacePathPoints",
value: function(e) {

    if (!e) return [];
    var t = h.HSApp.App.getApp().floorplan.geometryManager.getFaceGeomInfo(e).faceGeomPath;
    return t ? t.filter((function(e) {

        return 0   == =  e.z
    })) : []
}
}, {

key: "_computeHorizontalEntityGizmoInfo",
value: function(e) {

    var t, n, i, o, a, r = this._getContentBox(this.entity),
    s = [{

            x: r[0].y,
            y: this.entity.z
        }, {

        x: r[1].y,
        y: this.entity.z
    }, {

    x: r[1].y,
    y: this.entity.z + this.entity.ZSize
}, {

x: r[0].y,
y: this.entity.z + this.entity.ZSize
}],
l = Number.MAX_VALUE,
c = Number.MAX_VALUE;
if (e.forEach((function(e) {

    var i, o = this._getContentBox(e),
    a = e instanceof p.HSCore.Model.Wall,
    u = a ? 0 : e.z,
    d = a ? e.height3d : e.ZSize,
    h = a ? p.HSCore.Util.Math.Vec2.lerp(e.from, e.to, .5) : e,
    f = [{

            x: o[0].y,
            y: u
        }, {

        x: o[1].y,
        y: u
    }, {

    x: o[1].y,
    y: u + d
}, {

x: o[0].y,
y: u + d
}],
g = new SAT.Response;
p.HSCore.Util.Collision.outlineIntersect(f, s, g)  &&  !p.HSCore.Util.Math.isZero(g.overlap)  &&  (h.x < this.entity.x ? (i = r[0].x - o[3].x) > 0  &&  l > i  &&  (l = i, t = e) : (i = o[0].x - r[3].x) > 0  &&  c > i  &&  (c = i, n = e))
}), this), t  &&  this._isLegalValue(l)) {

this.boxHelpLineData.push(t), a = this._getContentBox(t);
var u = {

    x: this.entity.x - this.entity.bound.width / 2,
    y: this.entity.y
},
d = {

    x: u.x - l,
    y: this.entity.y
};
d.y > a[3].y ? (i = {

    x: d.x,
    y: a[3].y
}, o = {

x: d.x,
y: d.y + this.DEFULT_LINEAR_EXTENDS_LENGTHS
}, this.extendsHelperLinearData.push({

start: i,
end: o
})) : d.y < a[2].y  &&  (i = {

x: d.x,
y: a[2].y
}, o = {

x: d.x,
y: d.y - this.DEFULT_LINEAR_EXTENDS_LENGTHS
}, this.extendsHelperLinearData.push({

start: i,
end: o
})), this.linearDimensionGizmoDatas.push({

startPoint: u,
endPoint: d,
entity: t
})
}
if (n  &&  this._isLegalValue(c)) {

    this.boxHelpLineData.push(n);
    var h = {

        x: this.entity.x + this.entity.bound.width / 2,
        y: this.entity.y
    },
f = {

    x: h.x + c,
    y: this.entity.y
};
this.linearDimensionGizmoDatas.push({

    startPoint: h,
    endPoint: f,
    entity: n
}), a = this._getContentBox(n), f.y > a[3].y ? (i = {

x: f.x,
y: a[3].y
}, o = {

x: f.x,
y: f.y + this.DEFULT_LINEAR_EXTENDS_LENGTHS
}, this.extendsHelperLinearData.push({

start: i,
end: o
})) : f.y < a[2].y  &&  (i = {

x: f.x,
y: a[2].y
}, o = {

x: f.x,
y: f.y - this.DEFULT_LINEAR_EXTENDS_LENGTHS
}, this.extendsHelperLinearData.push({

start: i,
end: o
}))
}
}
}, {

key: "_computeVerticalEntityGizmoInfo",
value: function(e) {

    var t, n, i, o, a, r = this._getContentBox(this.entity),
    s = [{

            x: r[0].x,
            y: this.entity.z
        }, {

        x: r[3].x,
        y: this.entity.z
    }, {

    x: r[3].x,
    y: this.entity.z + this.entity.ZSize
}, {

x: r[0].x,
y: this.entity.z + this.entity.ZSize
}],
l = Number.MAX_VALUE,
c = Number.MAX_VALUE;
if (e.filter((function(e) {

    var i, o = this._getContentBox(e),
    a = e instanceof p.HSCore.Model.Wall,
    u = a ? 0 : e.z,
    d = a ? e.height3d : e.ZSize,
    h = a ? p.HSCore.Util.Math.Vec2.lerp(e.from, e.to, .5) : e,
    f = [{

            x: o[0].x,
            y: u
        }, {

        x: o[3].x,
        y: u
    }, {

    x: o[3].x,
    y: u + d
}, {

x: o[0].x,
y: u + d
}],
g = new SAT.Response;
p.HSCore.Util.Collision.outlineIntersect(f, s, g)  &&  !p.HSCore.Util.Math.isZero(g.overlap)  &&  (h.y < this.entity.y ? (i = r[1].y - o[0].y) > 0  &&  l > i  &&  (l = i, t = e) : (i = o[1].y - r[0].y) > 0  &&  c > i  &&  (c = i, n = e))
}), this), n  &&  this._isLegalValue(c)) {

this.boxHelpLineData.push(n);
var u = {

    x: this.entity.x,
    y: this.entity.y + this.entity.bound.height / 2
},
d = {

    x: u.x,
    y: u.y + c
};
this.linearDimensionGizmoDatas.push({

    startPoint: u,
    endPoint: d,
    entity: n
}), a = this._getContentBox(n), d.x > a[3].x ? (i = {

x: a[3].x,
y: d.y
}, o = {

x: d.x + this.DEFULT_LINEAR_EXTENDS_LENGTHS,
y: d.y
}, this.extendsHelperLinearData.push({

start: i,
end: o
})) : d.x < a[0].x  &&  (i = {

x: a[0].x,
y: d.y
}, o = {

x: d.x - this.DEFULT_LINEAR_EXTENDS_LENGTHS,
y: d.y
}, this.extendsHelperLinearData.push({

start: i,
end: o
}))
}
if (t  &&  this._isLegalValue(l)) {

    this.boxHelpLineData.push(t);
    var h = {

        x: this.entity.x,
        y: this.entity.y - this.entity.bound.height / 2
    },
f = {

    x: h.x,
    y: h.y - l
};
this.linearDimensionGizmoDatas.push({

    startPoint: h,
    endPoint: f,
    entity: t
}), a = this._getContentBox(t), f.x > a[3].x ? (i = {

x: a[3].x,
y: f.y
}, o = {

x: f.x + this.DEFULT_LINEAR_EXTENDS_LENGTHS,
y: f.y
}, this.extendsHelperLinearData.push({

start: i,
end: o
})) : f.x < a[0].x  &&  (i = {

x: a[0].x,
y: f.y
}, o = {

x: f.x - this.DEFULT_LINEAR_EXTENDS_LENGTHS,
y: f.y
}, this.extendsHelperLinearData.push({

start: i,
end: o
}))
}
}
}, {

key: "_getWallBox",
value: function(e) {

    var t = h.HSApp.App.getApp().geometryManager.getWallBorderGeometry(e),
    n = new d.Box2(t);
    return [{

            x: n.min.x,
            y: n.max.y
        }, {

        x: n.min.x,
        y: n.min.y
    }, {

    x: n.max.x,
    y: n.max.y
}, {

x: n.max.x,
y: n.max.y
}]
}
}, {

key: "_getContentBox",
value: function(e) {

    var t = e.bound;
    return [{

            x: t.left,
            y: t.top + t.height
        }, {

        x: t.left,
        y: t.top
    }, {

    x: t.left + t.width,
    y: t.top
}, {

x: t.left + t.width,
y: t.top + t.height
}]
}
}, {

key: "_findCandidateContents",
value: function(e) {

    var t = this.context.auxOptions,
    n = function(e) {

        return !(e.isFlagOn(p.HSCore.Model.EntityFlagEnum.removed)  ||  e.isFlagOn(p.HSCore.Model.EntityFlagEnum.hidden)  ||  t  &&  !t.canCreateEntity(e))  &&  (0  !=  Object.values(e.parents).length  &&  !e.metadata.contentType.isTypeOf(p.HSCatalog.ContentTypeEnum.ext_opening))
    },
i = [];
return e.forEachContent((function(e) {

    e  ! ==   this.entity  &&  (n(e)  &&  (p.HSCore.Util.Collision.outlineIntersect(this._getContentBox(e), this._getContentBox(this.entity))  ||  i.push(e)))
}), this), e.forEachStructureFace((function(t) {

t.forEachContent((function(t) {

    t  ! ==   this.entity  &&  (n(t)  &&  t.getParentRoom()   == =  e  &&  (p.HSCore.Util.Collision.outlineIntersect(this._getContentBox(t), this._getContentBox(this.entity))  ||  i.push(t)))
}), this)
}), this), i
}
}, {

key: "_isLegalValue",
value: function(e) {

    return e  <=  t.MAX_DIMENSION_LENGTHS  &&  e  >=  t.MIN_DIMENSION_LENGTHS
}
}])
}(f.ContentDimension)
}
