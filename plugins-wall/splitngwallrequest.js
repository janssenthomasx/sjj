/**
 * Module: SplitNGWallRequest
 * Original ID: 771581
 * Exports: SplitNGWallRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SplitNGWallRequest = void 0;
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
t.SplitNGWallRequest = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t);
        var i = e.getUniqueParent()  ||  HSCore.Util.Layer.getActiveLayer();
        return (n = u(this, t, [i])).wall = e,
        n.splitPoint = void 0,
        n.splitWalls = void 0,
        n._preLayerSlabInfo = HSCore.Util.Slab.getLayerSlabAutoRegions(i),
        n
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "_findPointOnTheWall",
        value: function(e, t) {

            var n = this,
            i = [];
            return e.forEachWall((function(e) {

                if (e.id  ! ==   n.wall.id) {

                    if (HSCore.Util.Math.isSamePoint(n.wall.from, e.from)  ||  HSCore.Util.Math.isSamePoint(n.wall.to, e.from)  ||  HSCore.Util.Math.isSamePoint(n.wall.from, e.to)  ||  HSCore.Util.Math.isSamePoint(n.wall.to, e.to)) return;
                    var a = GeLib.VectorUtils.toTHREEVector3(e.from),
                    o = GeLib.LineUtils.isPointOnLineSegment(a, t);
                    if (o) i.push(e.from);
                    else {

                        var r = GeLib.VectorUtils.toTHREEVector3(e.to);
                        (o = GeLib.LineUtils.isPointOnLineSegment(r, t))  &&  i.push(e.to)
                    }
            }
    })), i
}
}, {

key: "doRequest",
value: function() {

    var e = Object.values(this._layer.walls),
    n = new Map;
    e.forEach((function(e) {

        if (!n.get(e.id)) {

            var t = e.from,
            i = e.to;
            n.set(e.id, {

                from: new THREE.Vector3(t.x, t.y, t.z),
                to: new THREE.Vector3(i.x, i.y, i.z)
            })
    }
}));
var i = new THREE.Line3(GeLib.VectorUtils.toTHREEVector3(this.wall.from), GeLib.VectorUtils.toTHREEVector3(this.wall.to)),
a = this._findPointOnTheWall(this._layer, i);
if (0   == =  a.length) {

    var o = this.wall.splitByLerpNumber(.5, !1);
    if (!o) return;
    this.splitWalls = o.walls, this.splitPoint = o.point
} else {

if (this.splitWalls = this.wall.splitByPoints(a), !this.splitWalls) return;
this.splitPoint = a[0]
}
this._modifyBaseProfile(i), HSCore.Util.Layer.dirtyLayerInfo(this._layer);
var r, c, u, d, p, g = [this.wall];
g = g.concat(this.splitWalls), HSCore.Util.Opening.reassignOpeningHost(this._layer, g, n), (r = t, c = "doRequest", u = this, d = 3, p = (0, s.default)((0, l.default)(1 & d ? r.prototype : r), c, u), 2 & d  &&  "function"  ==  typeof p ? function(e) {

    return p.apply(u, e)
} : p)([])
}
}, {

key: "_modifyBaseProfile",
value: function(e) {

    var t = this._layer,
    n = HSCore.Util.Wall.findConnectedWalls(this.splitWalls, !1);
    n.push(this.wall);
    var i = Object.values(t.walls);
    HSCore.Util.Wall.cleanUpAssociations(n, i), n.forEach((function(e) {

        return e.dirtyGeometry()
    })), HSCore.Util.Wall.updateWallsFaces(n), HSCore.Util.Slab.updateLayersSlabAfterWallChanged(t, this._preLayerSlabInfo)
}
}, {

key: "getDescription",
value: function() {

    return "拆分墙体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Request.LayerStructureEditRequest)
}
