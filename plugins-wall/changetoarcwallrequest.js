/**
 * Module: ChangeToArcWallRequest
 * Original ID: 247665
 * Exports: ChangeToArcWallRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeToArcWallRequest = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294));
n(815362);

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
t.ChangeToArcWallRequest = function(e) {

    function t(e, n) {

        var i;
        (0, a.default)(this, t);
        var o = e.getUniqueParent();
        return (i = u(this, t, [o])).entity = e,
        i.params = n,
        i.sagitta = i.params.sagitta,
        i.contentInfoMap = new Map,
        i.molding = [],
        i._preLayerSlabInfo = HSCore.Util.Slab.getLayerSlabAutoRegions(o),
        i
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "_getWallCenterArcInfo",
        value: function(e, t, n) {

            var i, a = GeLib.VectorUtils.toTHREEVector3(e),
            o = GeLib.VectorUtils.toTHREEVector3(t),
            r = GeLib.VectorUtils.toTHREEVector3(n.center),
            l = n.radius,
            s = GeLib.ArcUtils.getSagitta(a, o, r, l, n.clockwise);
            return i = n.clockwise ? GeLib.ArcUtils.getCenterRadiusBySagitta(o, a, s) : GeLib.ArcUtils.getCenterRadiusBySagitta(a, o, s), {

                center: new THREE.Vector3(i.center.x, i.center.y, 0),
                radius: i.radius,
                clockwise: n.clockwise
            }
    }
}, {

key: "doRequest",
value: function() {

    var e, n, i = this.entity,
    a = HSCore.Util.Layer.getEntityLayer(i),
    o = [];
    if (GeLib.MathUtils.isZero(this.sagitta)) e = t._getPathForWall(i);
    else {

        var r = t._getPathForArcWall(i, this.sagitta);
        e = r.path, n = r.arcInfo
    }
var l = HSCore.Util.Point.getParentWalls(i.from).filter((function(e) {

    return i  ! ==   e
}));
l = this._searchPotentialIntersectWalls(l, i.from);
var s = HSCore.Util.Point.getParentWalls(i.to).filter((function(e) {

    return i  ! ==   e
}));
s = this._searchPotentialIntersectWalls(s, i.to), this._storeOpeningPosition();
var c = new HSCore.Util.WallPathResolver(l, s, e, i.width, [i], a),
u = c.execute();
if (!(u.length < 1)) {

    var d, g, h = b(l),
    f = b(s),
    m = [],
    v = u[0],
    y = v.path,
    A = this._getWallStartIndexInPath(y, c.firstSegWidth);
    A > 0  &&  (d = y[A]), A + 1 < y.length - 1  &&  (g = y[A + 1]);
    var C = n  &&  this._getWallCenterArcInfo(d  ||  i.from, g  ||  i.to, n);
    if (o.push(HSCore.Util.Wall.unshelveredWallGeometry(i)), d)
    if (P(d, l)) h  &&  i.from.set(d.x, d.y);
    else {

        i.from = HSCore.Model.Vertex.create(d.x, d.y, 0);
        var S = y.slice(0, A + 1);
        m.push(this.createWallsFromPath(S, i.width, i.height3d, v.firstSegWidth, i.width))
    }
if (C ? i.changeToArcWall(C.center, C.clockwise) : i.curve = void 0, m.push(i), g)
if (P(g, s)) f  &&  i.to.set(g.x, g.y);
else {

    i.to = HSCore.Model.Vertex.create(g.x, g.y, 0);
    var w = y.slice(A + 1, y.length);
    m.push(this.createWallsFromPath(w, i.width, i.height3d, i.width, v.lastSegWidth))
}
o.push(HSCore.Util.Wall.unshelveredWallGeometry(i));
var _ = HSCore.Util.Wall.findConnectedWalls(m, !0);
_ = _.filter((function(e) {

    return !!e.getUniqueParent()
})), HSCore.Util.Wall.cleanUpInvalidWalls(_);
var M = HSApp.App.getApp().associationManager;
HSCore.Util.Wall.getWallsPoints(_).forEach((function(e) {

    M.updateAssociation(e)
})), _.forEach((function(e) {

return e.dirtyGeometry()
})), HSCore.Util.Wall.updateWallsFaces(_), HSCore.Util.Layer.dirtyLayerSlabFaces(a, o), HSCore.Util.Slab.updateLayersSlabAfterWallChanged(a, this._preLayerSlabInfo), this._restoreOpeningPosition(), p(t, "doRequest", this, 3)([])
}

function b(e) {

    if (e.length < 2) return !0;
    if (2  ==  e.length) {

        var t = e[0],
        n = e[1];
        if (HSCore.Util.Math.isParallel(t.from, t.to, n.from, n.to)) return !0
    }
return !1
}

function P(e, t) {

    return t.some((function(t) {

        return HSCore.Util.Wall.isPointOnWall(t, e)
    }))
}
}
}, {

key: "createWallsFromPath",
value: function(e, t, n, i, a) {

    for (var o = this, r = [], l = 0, s = e.length; l < s - 1; l++) 0  ==  l  &&  i ? r.push({

        width: i,
        height: n,
        arcInfo: e[l].arcInfo
    }) : l  ==  s - 2  &&  a ? r.push({

    width: a,
    height: n,
    arcInfo: e[l].arcInfo
}) : r.push({

width: t,
height: n,
arcInfo: e[l].arcInfo
});
var c = HSCore.Util.Wall.insertWallsByPath(e, r);
return c.forEach((function(e) {

    o._layer.addChild(e)
}), this), c
}
}, {

key: "_getWallStartIndexInPath",
value: function(e, t) {

    if (void 0  ! ==   t) return 1;
    var n = e.findIndex((function(e) {

        return e.arcInfo
    }));
return -1  ==  n  &&  (n = 0), n
}
}, {

key: "_searchPotentialIntersectWalls",
value: function(e, t) {

    return e.reduce(function(e, n) {

        return this._getPotentialIntersectWalls(n, t).forEach((function(t) {

            e.push(t)
        })), e
}.bind(this), [])
}
}, {

key: "_getPotentialIntersectWalls",
value: function(e, t) {

    var n = new Set,
    i = function(e) {

        var t = HSCore.Util.Point.getParentWalls(e);
        t = t.filter(function(e) {

            return e  ! ==   this.entity  &&  !n.has(e)
        }.bind(this));
    var a = [];
    return t.forEach(function(t) {

        if (n.add(t), HSCore.Util.Wall.getWallWrapInfo(t).isWrapped) {

            var o = i(e   == =  t.from ? t.to : t.from);
            a = a.concat(o)
        }
}.bind(this)), a.length > 0  &&  (t = t.concat(a)), t
}.bind(this),
a = GeLib.VectorUtils.toTHREEVector3(t),
o = GeLib.VectorUtils.toTHREEVector3(e.from),
r = GeLib.VectorUtils.toTHREEVector3(e.to),
l = o.distanceToSquared(a),
s = r.distanceToSquared(a),
c = GeLib.MathUtils.smallerOrEqual(l, s) ? e.from : e.to;
return i(c)
}
}, {

key: "_storeOpeningPosition",
value: function() {

    var e = this,
    t = this.entity,
    n = Object.values(t.openings),
    i = HSCore.Util.Wall.toTHREECurve(t);
    n.forEach((function(e) {

        if (!e.instanceOf(HSConstants.ModelClass.NgParametricWindowHole)) {

            var t = GeLib.VectorUtils.toTHREEVector3(e);
            t.z = 0;
            var n = this._getCurveParameter(i, t),
            a = this._getCurvePointAxis(i, n);
            this.contentInfoMap.set(e, {

                param: n,
                pointAxis: a
            })
    }
}), this), Object.values(t.contents).forEach((function(t) {

var n = GeLib.VectorUtils.toTHREEVector3(t);
n.z = 0;
var a = e._getCurveParameter(i, n),
o = e._getCurvePointAxis(i, a);
e.contentInfoMap.set(t, {

    param: a,
    pointAxis: o
})
}))
}
}, {

key: "_restoreOpeningPosition",
value: function() {

    var e = this.entity;
    if (e) {

        e.refreshBoundInternal();
        var t = HSCore.Util.Wall.toTHREECurve(e);
        this.contentInfoMap.forEach((function(n, i) {

            var a = this._getCurvePointAxis(t, n.param),
            o = function(e, t) {

                function n(e) {

                    var t = e.uPoint,
                    n = e.uTangent,
                    i = new THREE.Vector2(-n.y, n.x),
                    a = new THREE.Matrix3;
                    return a.set(t.x, t.y, 1, n.x, n.y, 0, i.x, i.y, 0), a.transpose(), a
                }
            var i = n(e),
            a = n(t);
            return (new THREE.Matrix3).multiplyMatrices(a, (new THREE.Matrix3).getInverse(i))
        }(n.pointAxis, a),
    r = new THREE.Vector2(i.x, i.y).applyMatrix3(o);
    i.x = r.x, i.y = r.y, HSCore.Util.Content.autoFitToWall(e, i), i.assignTo(e), (i instanceof HSCore.Model.POrdinaryWindow  ||  i instanceof HSCore.Model.BayWindow)  &&  i.buildPartsInfo()
}), this)
}
}
}, {

key: "_getCurveParameter",
value: function(e, t) {

    return e instanceof THREE.ArcCurve ? GeLib.ArcUtils.getParameter(e, t) : e.closestPointToPointParameter(t)
}
}, {

key: "_getCurvePointAxis",
value: function(e, t) {

    var n, i;
    return e instanceof THREE.ArcCurve ? (n = e.getPoint(t), i = e.getTangent(t)) : (n = new THREE.Vector3, e.at(t, n), i = (new THREE.Vector3).subVectors(e.end, e.start).normalize()), {

        uPoint: n,
        uTangent: i
    }
}
}, {

key: "onUndo",
value: function() {

    p(t, "onUndo", this, 3)([]), this._dirtyModifiedWalls()
}
}, {

key: "onRedo",
value: function() {

    p(t, "onRedo", this, 3)([]), this._dirtyModifiedWalls()
}
}, {

key: "_dirtyModifiedWalls",
value: function() {

    var e = HSCore.Util.Wall.findConnectedWalls([this.entity], !0);
    (e = e.filter((function(e) {

        return !!e.getUniqueParent()
    }))).forEach((function(e) {

    e.dirtyGeometry()
}))
}
}, {

key: "getDescription",
value: function() {

    return "转直墙或者弧形墙操作"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}], [{

key: "_getPathForArcWall",
value: function(e, t) {

    var n = HSCore.Util.Geometry.getWallGeometryInfo(e);
    if (n) {

        var i = n.innerFrom,
        a = n.innerTo,
        o = !1;
        i.arcInfo  &&  (o = i.arcInfo.clockwise);
        var r = o ? GeLib.ArcUtils.getCenterRadiusBySagitta(a, i, t) : GeLib.ArcUtils.getCenterRadiusBySagitta(i, a, t),
        l = r.center,
        s = {

            center: l,
            radius: r.radius + e.width / 2,
            clockwise: o
        },
    c = i,
    u = a,
    d = c.clone().sub(l).normalize().multiplyScalar(e.width / 2);
    c = c.clone().add(d);
    var p = u.clone().sub(l).normalize().multiplyScalar(e.width / 2);
    u = u.clone().add(p);
    var g = GeLib.VectorUtils.toTHREEVector3(e.direction);
    if ((new THREE.Vector3).subVectors(a, i).dot(g) < 0) {

        s.clockwise = !s.clockwise;
        var h = [u, c];
        c = h[0], u = h[1]
    }
var f = [c, u];
return f[0].arcInfo = s, {

    path: f,
    arcInfo: s
}
}
}
}, {

key: "_getPathForArcWallCenter",
value: function(e, t) {

    var n = e.from,
    i = e.to,
    a = GeLib.ArcUtils.getCenterRadiusBySagitta(n, i, t),
    o = a.center,
    r = {

        center: o,
        radius: a.radius,
        clockwise: !1
    },
l = innerFrom,
s = innerTo,
c = l.clone().sub(o).normalize().multiplyScalar(e.width / 2);
l = l.clone().add(c);
var u = s.clone().sub(o).normalize().multiplyScalar(e.width / 2);
return s = s.clone().add(u), l.arcInfo = r, [l, s]
}
}, {

key: "_getPathForWall",
value: function(e) {

    var t = HSCore.Util.Geometry.getWallGeometryInfo(e);
    if (t) {

        var n = t.innerFrom,
        i = t.innerTo,
        a = n,
        o = i,
        r = GeLib.VectorUtils.toTHREEVector3(e.direction),
        l = (new THREE.Vector3).subVectors(i, n).dot(r) < 0,
        s = HSCore.Util.Wall.getWallSideNormal(e, l ? HSCore.Model.WallFaceType.right : HSCore.Model.WallFaceType.left);
        s.negate(), s.normalize();
        var c = s.clone().multiplyScalar(e.width / 2);
        a = a.clone().add(c);
        var u = (o = o.clone().add(c)).clone().sub(a).normalize(),
        d = function(e) {

            if (HSCore.Util.Wall.isArcWall(e)) return !1;
            var t = HSCore.Util.Wall.getWallDirection(e, 0);
            return !!GeLib.VectorUtils.isNormalParallel(u, t)
        },
    p = HSCore.Util.Point.getParentWalls(e.from).filter((function(t) {

        return t  ! ==   e
    })).find(d);
if (p  ||  (p = HSCore.Util.Point.getParentWalls(e.to).filter((function(t) {

    return t  ! ==   e
})).find(d)), p) {

var g = GeLib.VectorUtils.toTHREEVector3(p.from),
h = GeLib.VectorUtils.toTHREEVector3(p.to),
f = new THREE.Line3(g, h);
a = f.closestPointToPoint(a), o = f.closestPointToPoint(o)
}
if (l) {

    var m = [o, a];
    a = m[0], o = m[1]
}
return [a, o]
}
}
}])
}(HSApp.Request.LayerStructureEditRequest)
}
