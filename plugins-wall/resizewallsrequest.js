/**
 * Module: ResizeWallsRequest
 * Original ID: 95419
 * Exports: ResizeWallsRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ResizeWallsRequest = void 0;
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
t.ResizeWallsRequest = function(e) {

    function t() {

        var e,
        n = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : [],
        i = arguments.length > 1 ? arguments[1] : void 0,
        o = arguments.length > 2 ? arguments[2] : void 0;
        (0, a.default)(this, t);
        var r = n.map((function(e) {

            return e.getUniqueParent()
        })).filter((function(e) {

        return !!e
    }));
return console.assert(1  ==  r.length, "walls should be on the same layer"),
(e = u(this, t, [r[0]]))._walls = n,
e._name = i,
e._value = o,
e._updatedFields = new Set,
HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(r),
e
}
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this._name,
            n = this._value;
            switch (e) {

                case "width":
                this._walls.forEach((function(e) {

                    e.width = n
                })), this._updatedFields.add("width");
            break;
            case "height":
            this._walls.forEach((function(e) {

                e.height3d = n
            })), this._updatedFields.add("height");
        break;
        default:
        console.assert(!1, "unsupported yet!")
    }
return HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), p(t, "onCommit", this, 3)([]), this._walls
}
}, {

key: "doRequest",
value: function() {

    if (this._walls.length) {

        var e = HSCore.Util.Wall.findConnectedWalls(this._walls);
        this._refreshWalls(e), HSCore.Util.Wall.updateWallsFaces(e), this._dirtySlabFaces(), p(t, "doRequest", this, 3)([])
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

    if (this._walls.length) {

        var e = HSCore.Util.Wall.findConnectedWalls(this._walls);
        this._refreshWalls(e)
    }
}
}, {

key: "_refreshWalls",
value: function(e) {

    e  &&  e.forEach((function(e) {

        e.dirtyGeometry()
    }))
}
}, {

key: "_dirtySlabFaces",
value: function() {

    if (this._updatedFields.has("width")) {

        var e = this._walls[0].getUniqueParent();
        HSCore.Util.Layer.dirtyLayerSlabFaces(e);
        var t = HSCore.Util.Layer.getNextLayer(e);
        HSCore.Util.Layer.dirtyLayerSlabFaces(t), HSCore.Util.Slab.updateLayersSlabAfterWallChanged(e)
    }
}
}, {

key: "getDescription",
value: function() {

    return "修改墙体大小"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Request.LayerStructureEditRequest)
}
