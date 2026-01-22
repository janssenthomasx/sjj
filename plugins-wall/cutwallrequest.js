/**
 * Module: CutWallRequest
 * Original ID: 627770
 * Exports: CutWallRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CutWallRequest = void 0;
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
t.CutWallRequest = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = d(this, t))._wall = e,
        i._position = n,
        i
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this,
            n = u.HSCore.Util.Layer.getEntityLayer(this._wall);
            u.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(n);
            var i = Object.values(this._wall.contents),
            a = i.filter((function(e) {

                return e instanceof u.HSCore.Model.Opening
            })),
        o = i.filter((function(e) {

            return e instanceof u.HSCore.Model.ParametricOpening
        })),
    r = this._wall.splitByPoint(this._position);
    if (r) {

        var c, d, p, g, h, f = Object.values(n.walls);
        return u.HSCore.Util.TgWall.updateLayerByWalls(f, n, {

            preHoleBuild: function() {

                var t = e._wall.curve;
                a.forEach((function(e) {

                    var n = t.getProjectedPtBy(e);
                    t.containsPoint(n)  ||  e.assignTo(r)
                })), o.forEach((function(e) {

                new u.HSCore.Util.OpeningSnapHelper(e, void 0).snapToWall()
            }))
    },
cutWallOption: {

    wallId: this._wall.id
}
}), u.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), (c = t, d = "onCommit", p = this, g = 3, h = (0, s.default)((0, l.default)(1 & g ? c.prototype : c), d, p), 2 & g  &&  "function"  ==  typeof h ? function(e) {

return h.apply(p, e)
} : h)([]), r
}
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "拆分墙体操作"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
