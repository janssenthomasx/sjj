/**
 * Module: MergeWallRequest
 * Original ID: 644658
 * Exports: MergeWallRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MergeWallRequest = void 0;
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
t.MergeWallRequest = function(e) {

    function t(e, n) {

        var i;
        (0, a.default)(this, t),
        (i = d(this, t))._srcWall = e,
        i._dstWall = n;
        var o = u.HSCore.Util.Layer.getEntityLayer(e);
        return u.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(o),
        i
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this,
            n = Object.values(this._dstWall.contents);
            this._srcWall.merge(this._dstWall);
            var i, a, o, r, c, d = this._srcWall.getUniqueParent(),
            p = Object.values(d.walls);
            u.HSCore.Util.TgWall.updateLayerByWalls(p, d, {

                preHoleBuild: function() {

                    for (var t = 0, i = n; t < i.length; t++) {

                        var a = i[t];
                        a instanceof u.HSCore.Model.Opening ? a.assignTo(e._srcWall) : a instanceof u.HSCore.Model.ParametricOpening  &&  new u.HSCore.Util.OpeningSnapHelper(a, void 0).snapToWall()
                    }
            }
    }), u.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), (i = t, a = "onCommit", o = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? i.prototype : i), a, o), 2 & r  &&  "function"  ==  typeof c ? function(e) {

    return c.apply(o, e)
} : c)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "合并墙体操作"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
