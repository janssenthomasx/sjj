/**
 * Module: MoveNGWallPointRequest
 * Original ID: 692772
 * Exports: MoveNGWallPointRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MoveNGWallPointRequest = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(815362),
d = n(635589);

function p(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return g(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? g(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var i = 0,
a = function() {
};
return {

    s: a,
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
f: a
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
r = !0,
l = !1;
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

    l = !0,
    o = e
},
f: function() {

    try {

        r  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (l) throw o
}
}
}
}

function g(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
    return i
}

function h(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}

function m(e, t, n, i) {

    var a = (0, s.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.MoveNGWallPointRequest = function(e) {

    function t(e, n, i) {

        var o;
        (0, a.default)(this, t),
        (o = h(this, t, [e])).point = n,
        o.moveRule = i,
        o.moveBeginPosition = {

            x: o.point.x,
            y: o.point.y
        },
    o._overlapVectorInfos = o._calcOverlapWallVectorInfos();
    var r = o._getChangedWalls();
    for (var l in o._oldPolygons = r.map(d.HSCore.Util.Wall.unshelveredWallGeometry), o._preLayerSlabInfo = d.HSCore.Util.Slab.getLayerSlabAutoRegions(o._layer), o.wallAttachments = [], o.point.parents) {

        var s = o.point.parents[l];
        for (var c in s.openings) {

            var u = s.openings[c];
            o.wallAttachments.push({

                point: o.point,
                wall: s,
                content: u
            })
    }
for (var p in s.contents) {

    var g = s.contents[p];
    o.wallAttachments.push({

        point: o.point,
        wall: s,
        content: g
    })
}
}
return o
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onUndo",
        value: function() {

            m(t, "onUndo", this, 3)([]), this._dirtyModifiedWalls()
        }
}, {

key: "onRedo",
value: function() {

    m(t, "onRedo", this, 3)([]), this._dirtyModifiedWalls()
}
}, {

key: "onReceive",
value: function(e, n) {

    if ("gizmo.mousemove"  ! ==   e) return m(t, "onReceive", this, 3)([e, n]);
    var i = n.offset;
    if (i) {

        var a = this._applyMoveRule(i);
        a = this._adjustMovePosition(a);
        this.point.set(a.x, a.y, void 0, !1), this.point.dirtyPreview();
        for (var o = 0, r = this.wallAttachments.length; o < r; ++o) {

            var l = this.wallAttachments[o];
            this._moveWallAttachmentItem(l)
        }
    this._updateModifiedEntities(!0), this.getModifiedWalls().forEach((function(e) {

        HSApp.App.getApp().associationManager.updateAssociation(e, void 0, !1)
    })), HSApp.App.getApp().associationManager.updateAssociation(this.point, void 0, !1), Object.values(this._layer.floorSlabs).concat(Object.values(this._layer.ceilingSlabs)).forEach((function(e) {

    e.dirtyPreview()
}))
}
return !0
}
}, {

key: "onCommit",
value: function() {

    this.handleCornerWindow(), this.snapToWall();
    var e, n = p(d.HSCore.Util.Wall.getLayerWallsPoints(this._layer));
    try {

        for (n.s(); !(e = n.n()).done;) {

            var i = e.value;
            i  ! ==   this.point  &&  (d.HSCore.Util.Math.isSamePoint(i, this.point)  &&  d.HSCore.Util.Point.replace(i, this.point))
        }
} catch (e) {

n.e(e)
} finally {

n.f()
}
var a = this._getChangedWalls(),
o = a.map(d.HSCore.Util.Wall.unshelveredWallGeometry);
a = (a = d.HSCore.Util.Wall.cleanUpInvalidWalls(a)).filter((function(e) {

    return !!e.getUniqueParent()
}));
var r = new d.HSCore.Util.Wall.WallsSplitter(a, this._layer);
r.execute();
var l = r.getDirtyWalls(),
s = Object.values(this._layer.walls);
d.HSCore.Util.Wall.cleanUpAssociations(l, s), l.forEach((function(e) {

    e.dirtyGeometry()
})), d.HSCore.Util.Wall.updateWallsFaces(l), d.HSCore.Util.Slab.updateLayersSlabAfterWallChanged(this._layer, this._preLayerSlabInfo), d.HSCore.Util.Layer.dirtyLayerSlabFaces(this._layer, o.concat(this._oldPolygons));
for (var c = 0, u = this.wallAttachments.length; c < u; ++c) {

    var g = this.wallAttachments[c];
    g.content instanceof d.HSCore.Model.Opening  &&  g.content.forEachFace((function(e) {

        e.dirtyGeometry()
    }))
}
return m(t, "onCommit", this, 3)([]), a
}
}, {

key: "handleCornerWindow",
value: function() {

    this._getChangedWalls().forEach((function(e) {

        var t = d.HSCore.Util.Wall.getAssociatedCornerWindow(e);
        t  &&  t.forEach((function(e) {

            e.parameters = Object.assign({
            }, e.parameters)
    }), this)
}), this)
}
}, {

key: "_applyMoveRule",
value: function(e) {

    var t = {

        x: this.moveBeginPosition.x + e.x,
        y: this.moveBeginPosition.y + e.y
    };
return this.moveRule  &&  this.moveRule.pointType   == =  d.HSCore.Model.VertexMoveTypeEnum.T ? d.HSCore.Util.Math.getClosestSegmentPoint(t, this.moveRule.pointone, this.moveRule.pointtwo) : t
}
}, {

key: "_adjustMovePosition",
value: function(e) {

    for (var t, n, i = 3 * Math.PI / 180, a = GeLib.VectorUtils.toTHREEVector3(e), o = new THREE.Vector3(0, 0, 1), r = 0, l = this._overlapVectorInfos.length; r < l; r++) {

        for (var s = this._overlapVectorInfos[r], c = GeLib.VectorUtils.toTHREEVector3(s.point), u = a.clone().sub(c), d = 0, p = s.dirs.length; d < p; d++) {

            var g = s.dirs[d],
            h = GeLib.VectorUtils.angleToIn2PI(u, g, o);
            if (GeLib.MathUtils.smaller(h, i)  ||  GeLib.MathUtils.larger(h, 2 * Math.PI - i)) {

                t = g, h, n = s.point;
                break
            }
    }
if (t) break
}
if (!t) return e;
c = GeLib.VectorUtils.toTHREEVector3(n);
var f = a.clone().sub(c),
m = GeLib.VectorUtils.getPerpendicularVector(t, o);
GeLib.MathUtils.smaller(h, Math.PI)  &&  m.negate();
var v = f.length() * Math.sin(i),
y = m.multiplyScalar(v),
A = f.dot(t),
C = t.clone().multiplyScalar(A);
return c.clone().add(C).add(y)
}
}, {

key: "_calcOverlapWallVectorInfos",
value: function() {

    for (var e = d.HSCore.Util.Point.getParentWalls(this.point), t = e.map((function(e) {

        return e.from  ==  this.point ? e.to : e.from
    }), this), n = [], i = 0, a = t.length; i < a; i++) {

    var o = t[i],
    r = d.HSCore.Util.Point.getParentWalls(o),
    l = [];
    r.forEach((function(t) {

        if (!e.includes(t)  &&  !d.HSCore.Util.Wall.isArcWall(t)) {

            var n = d.HSCore.Util.Wall.getWallDirection(t, t.from   == =  o ? 1 : 0);
            t.from  ! ==   o  &&  n.negate(), l.push(n)
        }
}), this);
for (var s = GeLib.VectorUtils.toTHREEVector3(o), c = 0; c < a; c++)
if (c  ! ==   i) {

    var u = t[c],
    p = GeLib.VectorUtils.toTHREEVector3(u),
    g = s.clone().sub(p).normalize();
    GeLib.MathUtils.larger(g.length(), 0)  &&  l.push(g)
}
n.push({

    point: o,
    dirs: l
})
}
return n
}
}, {

key: "_moveWallAttachmentItem",
value: function(e) {

    var t = e.wall,
    n = e.content,
    i = e.point;
    if (t  &&  n  &&  i) {

        if (n instanceof d.HSCore.Model.CustomizedBackgroundWall  ||  n instanceof d.HSCore.Model.NCustomizedBackgroundWall) {

            var a = n.sketch.convert3dMatrix,
            o = (new u.Matrix4).fromArray(a.toArray()).decomposeTRS()[1],
            r = new u.Euler;
            r.setFromRotationMatrix(o, r.order), n.rotation = d.HSCore.Util.Math.getNearestParallelAngle(n.rotation, t.rotation + THREE.Math.radToDeg(r.z))
        } else n.rotation = d.HSCore.Util.Math.getNearestParallelAngle(n.rotation, t.rotation);
    this._beforeData  ||  (this._beforeData = {
    }), this._beforeData[n.id]  ||  (this._beforeData[n.id] = {

    point: {

        id: i.id,
        x: i.x,
        y: i.y,
        z: i.z
    },
content: {

    id: n.id,
    x: n.x,
    y: n.y,
    z: n.z
}
});
var l = this._beforeData[n.id].point,
s = this._beforeData[n.id].content,
c = t.from.id   == =  i.id ? t.to : t.from,
p = d.HSCore.Util.Math.getLerpNumber(c, l, s),
g = new d.HSCore.Util.Math.Vec2(i.x - l.x, i.y - l.y).scale(p);
n.x = s.x + g.x, n.y = s.y + g.y
}
}
}, {

key: "_updateModifiedEntities",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0];
    this.getModifiedWalls().forEach((function(t) {

        (t.dirtyGeometry(), d.HSCore.Util.Wall.dirtyConnectedWalls(t), e)  &&  (t.dirtyPreview(), d.HSCore.Util.Wall.getConnectedWalls(t).forEach((function(e) {

            e.dirtyPreview()
        })))
}))
}
}, {

key: "getModifiedWalls",
value: function() {

    var e = [],
    t = function(t) {

        var n = d.HSCore.Util.Point.getParentWalls(t);
        for (var i in n) {

            var a = n[i];
            e.includes(a)  ||  e.push(a)
        }
},
n = d.HSCore.Util.Point.getParentWalls(this.point);
for (var i in n) {

    var a = n[i];
    a  &&  a.isValid()  &&  (t(a.from), t(a.to))
}
return e
}
}, {

key: "_getChangedWalls",
value: function() {

    var e = new Set,
    t = d.HSCore.Util.Point.getParentWalls(this.point);
    for (t.forEach((function(t) {

        return e.add(t)
    })); t.length > 0;) {

    (t = d.HSCore.Util.Wall.getWallsAssociatedToWalls(t).filter((function(t) {

        return !e.has(t)
    }))).forEach((function(t) {

    return e.add(t)
}))
}
return Array.from(e)
}
}, {

key: "snapToWall",
value: function() {

    var e = this,
    t = HSApp.Util.Wall.findConnectedWallsByPoints([this.point], !0),
    n = Object.values(this._layer.walls).filter((function(e) {

        return !t.includes(e)
    })).find((function(t) {

    var n = d.HSCore.Util.Wall.unshelveredWallGeometry(t);
    if (n) return d.HSCore.Util.Math.isPointInPolygon(e.point, n) ? t : void 0
}));
if (n) {

    var i = d.HSCore.Util.Point.getParentWalls(this.point);
    if (1   == =  i.length) {

        var a = i[0],
        o = d.HSCore.Util.Math.lineSegmentIntersection(a.from, a.to, n.from, n.to);
        if (o) return this.point.x = o.x, void(this.point.y = o.y)
    }
var r = GeLib.VectorUtils.toTHREEVector3(n.from),
l = GeLib.VectorUtils.toTHREEVector3(n.to),
s = new THREE.Line3(r, l),
c = GeLib.LineUtils.getClosestPointOfSegment(s, this.point);
c  &&  (this.point.x = c.x, this.point.y = c.y)
}
}
}, {

key: "_dirtyModifiedWalls",
value: function() {

    var e = [],
    t = function(t) {

        var n = d.HSCore.Util.Point.getParentWalls(t);
        for (var i in n) {

            var a = n[i];
            e.includes(a)  ||  e.push(a)
        }
},
n = d.HSCore.Util.Point.getParentWalls(this.point);
for (var i in n) {

    var a = n[i];
    a  &&  a.isValid()  &&  (t(a.from), t(a.to))
}
for (var o = 0, r = e; o < r.length; o++) {

    r[o].dirtyGeometry()
}
}
}, {

key: "getDescription",
value: function() {

    return "通过墙体连接点移动墙体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Request.LayerStructureEditRequest)
}
