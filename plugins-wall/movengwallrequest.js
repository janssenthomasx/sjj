/**
 * Module: MoveNGWallRequest
 * Original ID: 265166
 * Exports: MoveNGWallRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MoveNGWallRequest = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}

function p(e, t, n, i) {

    var a = (0, s.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.MoveNGWallRequest = function(e) {

    function t(e, n, i, o, r, l) {

        var s;
        (0, a.default)(this, t),
        (s = u(this, t, [e]))._wall = n,
        s._beforeData = i,
        s._preLayerSlabInfo = o,
        s._fromPointConstraint = r,
        s._toPointConstraint = l,
        s._miniWallLen = .05,
        s.insertedWalls = [],
        s.roomInfos = [];
        var c = Object.values(s._layer.walls),
        d = new Map;
        return c.forEach((function(e) {

            if (!d.get(e.id)) {

                var t = e.from,
                n = e.to;
                d.set(e.id, {

                    from: new THREE.Vector3(t.x, t.y, t.z),
                    to: new THREE.Vector3(n.x, n.y, n.z)
                })
        }
})),
s.wallPointsMap = d,
HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(e),
s
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onActivate",
        value: function() {

            p(t, "onActivate", this, 3)([]), this._computeWallRooms(), this._tryInsertNewWalls()
        }
}, {

key: "onReceive",
value: function(e, n) {

    if ("move"  ! ==   e) return p(t, "onReceive", this, 3)([e, n]);
    var i = n.offset;
    return this.move(i.x, i.y), this._dirtyConnectWalls(!0), !0
}
}, {

key: "onCommit",
value: function() {

    this._onComplete();
    var e = this._getChangedWalls();
    return e = HSCore.Util.Wall.cleanUpInvalidWalls(e), HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), p(t, "onCommit", this, 3)([]), e
}
}, {

key: "_onComplete",
value: function() {

    var e = this._getWallMovedPolygon();
    this.handleCornerWindow();
    var t = this._getChangedWalls();
    t = HSCore.Util.Wall.cleanUpInvalidWalls(t);
    var n = new HSCore.Util.Wall.WallsSplitter(t, this._layer);
    n.execute();
    var i = n.getDirtyWalls(),
    a = Object.values(this._layer.walls);
    HSCore.Util.Wall.cleanUpAssociations(i, a), i.forEach((function(e) {

        if (e.dirtyGeometry(), e.openings)
        for (var t in e.openings) {

            e.openings[t].dirtyGeometry()
        }
})), HSCore.Util.Wall.updateWallsFaces(i), HSCore.Util.Slab.updateLayersSlabAfterWallChanged(this._layer, this._preLayerSlabInfo), HSCore.Util.Layer.dirtyLayerSlabFaces(this._layer, [e]), HSCore.Util.Layer.dirtyLayerInfo(this._layer), HSCore.Util.Opening.reassignOpeningHost(this._layer, Object.values(this._layer.walls), this.wallPointsMap), this.dirtyFaceOfOpening()
}
}, {

key: "move",
value: function(e, t) {

    var n = this._beforeData.from,
    i = this._beforeData.to;
    if (n  &&  i) {

        var a = {

            x: n.x + e,
            y: n.y + t
        },
    o = {

        x: i.x + e,
        y: i.y + t
    };
this._move(a, o);
var r = {

    x: .5 * (n.x + i.x),
    y: .5 * (n.y + i.y)
},
l = this._wall.middle.x - r.x,
s = this._wall.middle.y - r.y;
for (var c in this._wall.openings) {

    var u = this._wall.openings[c],
    d = this._beforeData.openings[u.id];
    u.x = d.x + l, u.y = d.y + s
}
for (var p in this._wall.contents) {

    var g = this._wall.contents[p],
    h = this._beforeData.contents[g.id];
    g.x = h.x + l, g.y = h.y + s
}
} else {

a = {

    x: this._wall.from.x + e,
    y: this._wall.from.y + t
}, o = {

x: this._wall.to.x + e,
y: this._wall.to.y + t
};
for (var c in this._move(a, o), this._wall.openings) {

    u = this._wall.openings[c], d = this._beforeData.openings[u.id];
    u.x = d.x + e, u.y = d.y + t
}
for (var p in this._wall.contents) {

    g = this._wall.contents[p], h = this._beforeData.contents[g.id];
    g.x = h.x + e, g.y = h.y + t
}
}
}
}, {

key: "_move",
value: function(e, t) {

    var n = this._wall.from,
    i = this._wall.to;
    if (this.useFreeMove()) {

        n.set(e.x, e.y, void 0, !1), i.set(t.x, t.y, void 0, !1), n.dirtyPreview(), i.dirtyPreview(), HSApp.App.getApp().associationManager.updateAssociation(this._wall, void 0, !1)
    } else {

    var a = e,
    o = t;
    if (this._fromPointConstraint) {

        var r = this._fromPointConstraint.constraintLine;
        a = HSCore.Util.Math.lineLineIntersection(r[0], r[1], e, t)
    }
if (this._toPointConstraint) {

    var l = this._toPointConstraint.constraintLine;
    o = HSCore.Util.Math.lineLineIntersection(l[0], l[1], e, t)
}
if (!a  ||  !o) return;
if (HSCore.Util.Math.getDistance(a, o) < this._miniWallLen) return;
if (HSCore.Util.Math.Vec2.dot(HSCore.Util.Math.Vec2.difference(n, i), HSCore.Util.Math.Vec2.difference(a, o)) < 0) return;
if (isNaN(a.x)  ||  isNaN(a.x)  ||  isNaN(o.y)  ||  isNaN(o.y)  ||  !isFinite(a.x)  ||  !isFinite(a.x)  ||  !isFinite(o.y)  ||  !isFinite(o.y)) return void console.assert(!1, "bad calculation");
n.set(a.x, a.y, void 0, !1), i.set(o.x, o.y, void 0, !1);
var s = HSApp.App.getApp().associationManager;
s.updateAssociation(this._wall, void 0, !1), s.updateAssociation(this._wall.from, void 0, !1), this._wall.from.dirtyPreview(), s.updateAssociation(this._wall.to, void 0, !1), this._wall.to.dirtyPreview(), Object.values(this._layer.floorSlabs).concat(Object.values(this._layer.ceilingSlabs)).forEach((function(e) {

    e.dirtyPreview()
}))
}
}
}, {

key: "_getWallMovedPolygon",
value: function() {

    var e = this._wall,
    t = this._beforeData.from,
    n = this._beforeData.to;
    if (t  &&  n) {

        var i = GeLib.VectorUtils.toTHREEVector3(t),
        a = GeLib.VectorUtils.toTHREEVector3(n),
        o = GeLib.VectorUtils.toTHREEVector3(e.from);
        return [i, a, GeLib.VectorUtils.toTHREEVector3(e.to), o]
    }
return [e.from, e.to, e.from, e.to]
}
}, {

key: "handleCornerWindow",
value: function() {

    var e = HSCore.Util.Wall.getAssociatedCornerWindow(this._wall);
    e  &&  e.forEach((function(e) {

        e.parameters = Object.assign({
        }, e.parameters)
}))
}
}, {

key: "_dirtyConnectWalls",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0];
    this._getChangedWalls().forEach((function(t) {

        t.dirtyGeometry(), e  &&  t.dirtyPreview()
    }))
}
}, {

key: "_getChangedWalls",
value: function() {

    var e = new Set,
    t = this.insertedWalls.concat([this._wall]),
    n = HSCore.Util.Wall.findConnectedWalls(t, !1);
    for (n.forEach((function(t) {

        return e.add(t)
    })); n.length > 0;) {

    (n = HSCore.Util.Wall.getWallsAssociatedToWalls(n).filter((function(t) {

        return !e.has(t)
    }))).forEach((function(t) {

    return e.add(t)
}))
}
return Array.from(e)
}
}, {

key: "dirtyFaceOfOpening",
value: function() {

    for (var e in this._wall.openings) {

        var t = this._wall.openings[e];
        t instanceof HSCore.Model.Opening  &&  t.forEachFace((function(e) {

            e.dirtyGeometry()
        }))
}
}
}, {

key: "useFreeMove",
value: function() {

    return !this._fromPointConstraint  &&  !this._toPointConstraint
}
}, {

key: "getDescription",
value: function() {

    return "移动墙体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}, {

key: "_tryInsertNewWalls",
value: function() {

    this._fromPointConstraint  &&  (this._fromPointConstraint.isNeedCreateWall ? this._insertWallAtPoint(this._wall.from) : this._fromPointConstraint.isNeedSplitPoint  &&  this._splitWallPoint(this._wall.from, this._fromPointConstraint.associatedWall)), this._toPointConstraint  &&  (this._toPointConstraint.isNeedCreateWall ? this._insertWallAtPoint(this._wall.to) : this._toPointConstraint.isNeedSplitPoint  &&  this._splitWallPoint(this._wall.to, this._toPointConstraint.associatedWall))
}
}, {

key: "_insertWallAtPoint",
value: function(e) {

    var t = this;
    if (this._wall) {

        var n = this._wall.from   == =  e,
        i = HSCore.Model.Vertex.create(e.x, e.y, e.z),
        a = n ? e : i,
        o = n ? i : e,
        r = this._wall;
        HSCore.Util.Point.getParentWalls(e).filter((function(e) {

            return e  ! ==   t._wall
        })).forEach((function(e) {

        t.roomInfos.some((function(t) {

            return t.wallFaces.walls.includes(e)
        }))  &&  (r = e)
}), this);
var l = HSCore.Model.Wall.create(a, o, r.width, r.height3d);
r.isFlagOn(HSCore.Model.WallFlagEnum.heightEditable) ? l.setFlagOn(HSCore.Model.WallFlagEnum.heightEditable) : l.setFlagOff(HSCore.Model.WallFlagEnum.heightEditable), n ? this._wall.from = l.to : this._wall.to = l.from, this._layer.addChild(l), this.insertedWalls.push(l);
var s = new Set;
this.roomInfos.forEach((function(i) {

    var r = i.floor.getUniqueParent(),
    l = {

        x: e.x,
        y: e.y,
        z: r.thickness / 2
    };
t._tryInsertZeroLengthEdge(l, a, o, i.floor.outerLoop, n), s.add(r)
}), this), s.forEach((function(i) {

t._tryInsertZeroLengthEdge(e, a, o, i.baseProfile, n)
}))
}
}
}, {

key: "_splitWallPoint",
value: function(e, t) {

    if (this._wall  &&  t) {

        var n = this._wall.from   == =  e,
        i = HSCore.Model.Vertex.create(e.x, e.y);
        n ? this._wall.from = i : this._wall.to = i, HSApp.App.getApp().associationManager.addAssociation(t, i, HSConstants.ModelClass.PointOnLineAssociation)
    }
}
}, {

key: "_tryInsertZeroLengthEdge",
value: function(e, t, n, i, a) {

    var o, r = this._wall;
    if (i.forEachCoEdge((function(e) {

        HSCore.Util.Math.isSegmentsOverlapped(r.from, r.to, e.from, e.to)  &&  (o = e)
    })), !o) return !1;
if (!HSCore.Util.Math.isSameDirection(o.direction, r.direction)) {

    var l = t;
    t = n, n = l
}
if (HSCore.Util.Math.isSamePoint(e, o.from)) {

    var s = HSCore.Util.Edge.insertEdgeAtFromToPoint(o, !0).newCoEdge;
    return HSCore.Util.Point.setAssociateEntity(s.from, t), void HSCore.Util.Point.setAssociateEntity(s.to, n)
}
if (HSCore.Util.Math.isSamePoint(e, o.to)) {

    var c = HSCore.Util.Edge.insertEdgeAtFromToPoint(o, !1).newCoEdge;
    return HSCore.Util.Point.setAssociateEntity(c.from, t), void HSCore.Util.Point.setAssociateEntity(c.to, n)
}
if (HSCore.Util.Edge.isPointOnCoEdge(o, e)) {

    var u = HSCore.Util.Edge.insertPointsOnCoEdge(o, [e, e], a).newVertices;
    return HSCore.Util.Point.setAssociateEntity(u[0], t), void HSCore.Util.Point.setAssociateEntity(u[1], n)
}
}
}, {

key: "_computeWallRooms",
value: function() {

    var e = HSApp.App.getApp().floorplan.geometryManager;
    this.roomInfos = e.getWallRoomsInfo(this._wall)
}
}])
}(HSApp.Request.LayerStructureEditRequest)
}
