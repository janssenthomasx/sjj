/**
 * Module: ChangeTGWallTypeRequest
 * Original ID: 156013
 * Exports: ChangeTGWallTypeRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeTGWallTypeRequest = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(713688)),
c = i(n(690294)),
u = n(635589);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.ChangeTGWallTypeRequest = function(e) {

    function t(e, n) {

        var i;
        (0, a.default)(this, t),
        (i = d(this, t))._wall = void 0,
        i._data = void 0,
        i._wall = e,
        i._data = n;
        var o = u.HSCore.Util.Layer.getEntityLayer(e);
        return u.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(o),
        i
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "_getLayerHeight",
        value: function() {

            var e = this._wall.getUniqueParent();
            return e ? e.height : u.HSConstants.Constants.LAYER_HEIGHT
        }
}, {

key: "onCommit",
value: function() {

    var e = this._wall,
    n = this._data;
    if (void 0  ! ==   n.wallType  &&  (e.wallType = n.wallType), void 0  ! ==   n.isLoadBearing  &&  (e.isLoadBearing = n.isLoadBearing), void 0  ! ==   n.heightEditable) {

        var i = this._getLayerHeight();
        n.heightEditable ? (e.setFlagOn(u.HSCore.Model.WallFlagEnum.heightEditable), e.isLoadBearing = !1, Math.abs(e.height3d - u.HSConstants.Constants.DEFAULT_PARTIAL_WALL_3D_HEIGHT) > 1e-6  &&  (e.height3d = u.HSConstants.Constants.DEFAULT_PARTIAL_WALL_3D_HEIGHT)) : (e.setFlagOff(u.HSCore.Model.WallFlagEnum.heightEditable), e.height3d = i)
    }
var a, o, r, c, d, p = this._wall.getUniqueParent(),
g = Object.values(p.walls);
u.HSCore.Util.TgWall.updateLayerByWalls(g, p), u.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), (a = t, o = "onCommit", r = this, c = 3, d = (0, s.default)((0, l.default)(1 & c ? a.prototype : a), o, r), 2 & c  &&  "function"  ==  typeof d ? function(e) {

    return d.apply(r, e)
} : d)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "修改墙体类型"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
