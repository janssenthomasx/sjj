/**
 * Module: CreateFreeformNGWallRequest
 * Original ID: 785261
 * Exports: CreateFreeformNGWallRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CreateFreeformNGWallRequest = void 0;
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
n(815362),
t.CreateFreeformNGWallRequest = function(e) {

    function t(e, n, i) {

        var o;
        return (0, a.default)(this, t),
        (o = u(this, t, [n]))._fp = e,
        o._creationData = i,
        o._preLayerSlabInfo = HSCore.Util.Slab.getLayerSlabAutoRegions(n),
        o._affectedWallIds = void 0,
        o
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "_createWallsFromPath",
        value: function(e, t, n, i, a, o, r) {

            for (var l = this, s = this._layer.height, c = [], u = 0, d = e.length; u < d - 1; u++) 0  ==  u  &&  n ? c.push({

                width: n,
                arcInfo: e[u].arcInfo,
                height: s
            }) : u  ==  d - 2  &&  i ? c.push({

            width: i,
            arcInfo: e[u].arcInfo,
            height: s
        }) : c.push({

        width: t,
        arcInfo: e[u].arcInfo,
        height: s
    });
var p = HSCore.Util.Wall.insertWallsByPath(e, c, a, o);
return p.forEach((function(e) {

    r  &&  (e.__isLoadBearing = r.bearing), l._layer.addChild(e)
})), p
}
}, {

key: "createWalls",
value: function(e, t, n, i, a) {

    for (var o = this._layer, r = new HSCore.Util.WallPathResolver(t, n, e, i, [], o).execute(), l = [], s = 0, c = r.length; s < c; s++) {

        var u = r[s],
        d = this._createWallsFromPath(u.path, i, u.firstSegWidth, u.lastSegWidth, u.firstConnectWall, u.lastConnectWall, a);
        l = l.concat(d)
    }
return l
}
}, {

key: "updateAffectedItems",
value: function(e) {

    var t = this._layer;
    HSCore.Util.Slab.updateLayersSlabAfterWallChanged(t, this._preLayerSlabInfo);
    var n = e.map(HSCore.Util.Wall.unshelveredWallGeometry);
    HSCore.Util.Layer.dirtyLayerSlabFaces(this._layer, n);
    var i = HSCore.Util.Wall.findConnectedWalls(e, !0);
    return HSCore.Util.Wall.updateWallsFaces(i), i
}
}, {

key: "doRequest",
value: function() {

    var e = this,
    n = Object.values(this._layer.walls),
    i = new Map;
    n.forEach((function(e) {

        if (!i.get(e.id)) {

            var t = e.from,
            n = e.to;
            i.set(e.id, {

                from: new THREE.Vector3(t.x, t.y, t.z),
                to: new THREE.Vector3(n.x, n.y, n.z)
            })
    }
}));
var a = [];
this._creationData.forEach((function(t, n) {

    var i = e.createWalls(t.wallPath, t.firstWall, t.lastWall, t.wallWidth, t.extentionInfo);
    a = a.concat(i)
}), this);
var o = this.updateAffectedItems(a);
HSCore.Util.Layer.dirtyLayerInfo(this._layer), HSCore.Util.Opening.reassignOpeningHost(this._layer, o, i), o.forEach((function(e) {

    e.dirtyGeometry()
})), this._affectedWallIds = o.map((function(e) {

return e.id
})), p(t, "doRequest", this, 3)([])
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

    var e = this;
    if (this._affectedWallIds) {

        var t = [];
        this._affectedWallIds.forEach((function(n) {

            var i = e._layer.children[n];
            i  &&  t.push(i)
        }));
    for (var n = 0, i = t; n < i.length; n++) {

        i[n].dirtyGeometry()
    }
}
}
}, {

key: "getDescription",
value: function() {

    return "画墙操作"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Request.LayerStructureEditRequest)
}
