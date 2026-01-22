/**
 * Module: DeleteTGWallRequest
 * Original ID: 540732
 * Exports: DeleteTGWallRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DeleteTGWallRequest = void 0;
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
t.DeleteTGWallRequest = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t),
        (n = d(this, t))._wall = void 0,
        n._wall = e;
        var i = u.HSCore.Util.Layer.getEntityLayer(e);
        return u.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(i),
        n
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, i, a, o, r = this._wall.getUniqueParent(),
            c = u.HSCore.Util.TgWall.getWallConnectedWalls(this._wall);
            return u.HSCore.Util.Joint.getPointLinkedJoints([this._wall]).forEach((function(e) {

                return e.destroy()
            })), this._wall.remove(), c.forEach((function(e) {

            u.HSCore.Util.TgWall.createWallJoints(e), u.HSCore.Util.TgWall.processWallsJoints([e])
        })), u.HSCore.Util.TgWall.updateLayerByWalls(Object.values(r.walls), r), u.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), (e = t, n = "onCommit", i = this, a = 3, o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), n, i), 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(i, e)
    } : o)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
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
}(u.HSCore.Transaction.Common.StateRequest)
}
