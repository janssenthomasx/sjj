/**
 * Module: DeleteNGWallRequest
 * Original ID: 498571
 * Exports: DeleteNGWallRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DeleteNGWallRequest = void 0;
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
t.DeleteNGWallRequest = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t);
        var i = e.getUniqueParent()  ||  HSCore.Util.Layer.getActiveLayer();
        return (n = u(this, t, [i])).wall = e,
        n._oldWallPolys = [e].map(HSCore.Util.Wall.unshelveredWallGeometry),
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
    i = HSCore.Util.Wall.getRemovableTrivialWalls([this.wall]),
    a = [this.wall];
    i  &&  (a = a.concat(i));
    var o = HSCore.Util.Wall.findConnectedWalls(a, !0);
    a.forEach((function(t) {

        e._removeFromParent(t)
    }), this), o = o.filter((function(e) {

    return !!e.getUniqueParent()
}));
var r = Object.values(n.walls);
HSCore.Util.Wall.cleanUpAssociations(o, r), o.forEach((function(e) {

    e.dirtyGeometry()
})), HSCore.Util.Wall.updateWallsFaces(o), HSCore.Util.Slab.updateLayersSlabAfterWallChanged(n, this._preLayerSlabInfo), HSCore.Util.Layer.dirtyLayerSlabFaces(this._layer, this._oldWallPolys), HSCore.Util.Layer.dirtyLayerInfo(n), p(t, "doRequest", this, 3)([])
}
}, {

key: "onCommit",
value: function() {

    var e = HSApp.App.getApp();
    return e.activeView  &&  e.activeView.pixiContext  &&  (e.activeView.pixiContext.dirty = !0), p(t, "onCommit", this, 3)([])
}
}, {

key: "getDescription",
value: function() {

    return "删除墙体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Request.LayerStructureEditRequest)
}
