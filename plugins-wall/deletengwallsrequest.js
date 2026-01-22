/**
 * Module: DeleteNGWallsRequest
 * Original ID: 984655
 * Exports: DeleteNGWallsRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DeleteNGWallsRequest = void 0;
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
t.DeleteNGWallsRequest = function(e) {

    function t(e) {

        var n,
        i;
        return (0, a.default)(this, t),
        e.forEach((function(e) {

            i = e.getUniqueParent()
        })),
    i  ||  (i = HSCore.Util.Layer.getActiveLayer()),
    (n = u(this, t, [i])).walls = e,
    n._oldWallPolys = e.map(HSCore.Util.Wall.unshelveredWallGeometry),
    n._preLayerSlabInfo = HSCore.Util.Slab.getLayerSlabAutoRegions(i),
    n
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "_removeFromParent",
        value: function(e) {

            if (e) {

                var t = e.getUniqueParent();
                if (t) {

                    var n = [e.from, e.to];
                    t.removeChild(e), n.forEach((function(e) {

                        HSCore.Util.Point.tryMergeWallOnPoint(e)
                    }))
            }
    }
}
}, {

key: "doRequest",
value: function() {

    var e = this,
    n = this._layer,
    i = HSCore.Util.Wall.getRemovableTrivialWalls(this.walls),
    a = this.walls;
    i  &&  (a = a.concat(i));
    var o = HSCore.Util.Wall.findConnectedWalls(a, !0);
    a.forEach((function(t) {

        e._removeFromParent(t)
    }), this), o = o.filter((function(e) {

    return !!e.getUniqueParent()
}));
var r, c, u, d, p, g = Object.values(n.walls);
HSCore.Util.Wall.cleanUpAssociations(o, g), o.forEach((function(e) {

    e.dirtyGeometry()
})), HSCore.Util.Wall.updateWallsFaces(o), HSCore.Util.Slab.updateLayersSlabAfterWallChanged(n, this._preLayerSlabInfo), HSCore.Util.Layer.dirtyLayerSlabFaces(this._layer, this._oldWallPolys), HSCore.Util.Layer.dirtyLayerInfo(this._layer), (r = t, c = "doRequest", u = this, d = 3, p = (0, s.default)((0, l.default)(1 & d ? r.prototype : r), c, u), 2 & d  &&  "function"  ==  typeof p ? function(e) {

return p.apply(u, e)
} : p)([])
}
}, {

key: "getDescription",
value: function() {

    return "删除多处墙体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Request.LayerStructureEditRequest)
}
