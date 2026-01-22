/**
 * Module: ChangeWallCurveRequest
 * Original ID: 848547
 * Exports: ChangeWallCurveRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeWallCurveRequest = void 0;
var o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(635589),
p = i(n(565274)),
g = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? i : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? o(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(336612));

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

    var a = (0, c.default)((0, s.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.ChangeWallCurveRequest = function(e) {

    function t(e, n) {

        var i;
        (0, o.default)(this, t);
        var a = e.getUniqueParent();
        (i = h(this, t, [a])).wall = void 0,
        i.curve = void 0,
        i.wall = e,
        i.curve = n,
        i.contentInfoMap = new Map,
        i._preLayerSlabInfo = d.HSCore.Util.Slab.getLayerSlabAutoRegions(a),
        i._storeOpeningPosition(),
        i.dirtyAreas = [];
        var r = d.HSCore.Util.Wall.unshelveredWallGeometry(e);
        return r  &&  i.dirtyAreas.push(r),
        i
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "setCurve",
        value: function(e) {

            this.curve = e
        }
}, {

key: "doRequest",
value: function() {

    this.wall.curve = this.curve;
    var e = d.HSCore.Util.Wall.unshelveredWallGeometry(this.wall);
    e  &&  this.dirtyAreas.push(e);
    var n = d.HSCore.Util.Wall.findConnectedWalls([this.wall], !0);
    n = n.filter((function(e) {

        return !!e.getUniqueParent()
    })), d.HSCore.Util.Wall.cleanUpInvalidWalls(n);
var i = HSApp.App.getApp().associationManager;
d.HSCore.Util.Wall.getWallsPoints(n).forEach((function(e) {

    i.updateAssociation(e)
})), n.forEach((function(e) {

return e.dirtyGeometry()
})), d.HSCore.Util.Wall.updateWallsFaces(n);
var a = this.wall.getUniqueParent();
d.HSCore.Util.Layer.dirtyLayerSlabFaces(a, this.dirtyAreas), d.HSCore.Util.Slab.updateLayersSlabAfterWallChanged(a, this._preLayerSlabInfo), this._restoreOpeningPosition(), this._dirtyFaceOfOpening(), m(t, "doRequest", this, 3)([])
}
}, {

key: "_storeOpeningPosition",
value: function() {

    var e = this,
    t = this.wall,
    n = Object.values(t.openings),
    i = d.HSCore.Util.Wall.toTHREECurve(t);
    n.forEach((function(e) {

        if (!e.instanceOf(d.HSConstants.ModelClass.NgParametricWindowHole)) {

            var t = p.default.VectorUtils.toTHREEVector3(e);
            t.z = 0;
            var n = this._getCurveParameter(i, t),
            a = this._getCurvePointAxis(i, n);
            this.contentInfoMap.set(e, {

                param: n,
                pointAxis: a
            })
    }
}), this), Object.values(t.contents).forEach((function(t) {

var n = p.default.VectorUtils.toTHREEVector3(t);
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

    var e = this.wall;
    if (e) {

        e.refreshBoundInternal();
        var t = d.HSCore.Util.Wall.toTHREECurve(e);
        this.contentInfoMap.forEach((function(n, i) {

            var a = this._getCurvePointAxis(t, n.param),
            o = function(e, t) {

                function n(e) {

                    var t = e.uPoint,
                    n = e.uTangent,
                    i = new g.Vector2(-n.y, n.x),
                    a = new g.Matrix3;
                    return a.set(t.x, t.y, 1, n.x, n.y, 0, i.x, i.y, 0), a.transpose(), a
                }
            var i = n(e),
            a = n(t);
            return (new g.Matrix3).multiplyMatrices(a, (new g.Matrix3).getInverse(i))
        }(n.pointAxis, a),
    r = new g.Vector2(i.x, i.y).applyMatrix3(o);
    i.x = r.x, i.y = r.y, d.HSCore.Util.Content.autoFitToWall(e, i), i.assignTo(e), (i instanceof d.HSCore.Model.POrdinaryWindow  ||  i instanceof d.HSCore.Model.BayWindow)  &&  i.buildPartsInfo()
}), this)
}
}
}, {

key: "_getCurveParameter",
value: function(e, t) {

    return e instanceof g.ArcCurve ? p.default.ArcUtils.getParameter(e, t) : e.closestPointToPointParameter(t)
}
}, {

key: "_getCurvePointAxis",
value: function(e, t) {

    var n, i;
    return e instanceof g.ArcCurve ? (n = e.getPoint(t), i = e.getTangent(t)) : (n = new g.Vector3, e.at(t, n), i = (new g.Vector3).subVectors(e.end, e.start).normalize()), {

        uPoint: n,
        uTangent: i
    }
}
}, {

key: "_dirtyModifiedWalls",
value: function() {

    var e = d.HSCore.Util.Wall.findConnectedWalls([this.wall], !0);
    (e = e.filter((function(e) {

        return !!e.getUniqueParent()
    }))).forEach((function(e) {

    e.dirtyGeometry()
}))
}
}, {

key: "_dirtyFaceOfOpening",
value: function() {

    for (var e in this.wall.openings) {

        var t = this.wall.openings[e];
        t instanceof d.HSCore.Model.Opening  &&  t.forEachFace((function(e) {

            e.dirtyGeometry()
        }))
}
}
}, {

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

key: "getDescription",
value: function() {

    return "弧形墙操作"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Request.LayerStructureEditRequest)
}
