/**
 * Module: MergeWallOnPointRequest
 * Original ID: 439503
 * Exports: MergeWallOnPointRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MergeWallOnPointRequest = void 0;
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
t.MergeWallOnPointRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = u(this, t, [n])).point = e,
        i._layer = n,
        i._preLayerSlabInfo = HSCore.Util.Slab.getLayerSlabAutoRegions(n),
        i
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "doRequest",
        value: function() {

            var e = HSCore.Util.Point.getParentWalls(this.point);
            e = HSCore.Util.Wall.findConnectedWalls(e, !0);
            var n = HSCore.Util.Point.tryMergeWallOnPoint(this.point, !0);
            if (n) {

                var i, a, o, r, c, u = this._layer;
                if (u) {

                    e = e.filter((function(e) {

                        return !!e.getUniqueParent()
                    }));
                var d = Object.values(u.walls);
                HSCore.Util.Wall.cleanUpAssociations(e, d), e.forEach((function(e) {

                    return e.dirtyGeometry()
                })), HSCore.Util.Wall.updateWallsFaces([n]), HSCore.Util.Slab.updateLayersSlabAfterWallChanged(u, this._preLayerSlabInfo), HSCore.Util.Layer.dirtyLayerInfo(u)
        }
    for (var p = 0, g = Object.values(n.contents); p < g.length; p++) {

        var h = g[p];
        h.instanceOf(HSConstants.ModelClass.NgCornerWindow)  &&  h.assignTo(n)
    }(i = t, a = "doRequest", o = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? i.prototype : i), a, o), 2 & r  &&  "function"  ==  typeof c ? function(e) {

    return c.apply(o, e)
} : c)([])
}
}
}, {

key: "getDescription",
value: function() {

    return "连接墙体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Request.LayerStructureEditRequest)
}
