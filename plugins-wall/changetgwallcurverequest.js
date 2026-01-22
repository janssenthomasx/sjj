/**
 * Module: ChangeTgWallCurveRequest
 * Original ID: 439182
 * Exports: ChangeTgWallCurveRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChangeTgWallCurveRequest = void 0;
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

function g(e, t, n, i) {

    var a = (0, s.default)((0, l.default)(1 & i ? e.prototype : e), t, n);
    return 2 & i  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.ChangeTgWallCurveRequest = function(e) {

    function t(e) {

        var n;
        (0, a.default)(this, t),
        (n = d(this, t))._wall = e;
        var i = u.HSCore.Util.Layer.getEntityLayer(n._wall);
        return u.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(i),
        n
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "onReceive",
        value: function(e, n) {

            return "change"  ! ==   e ? !!g(t, "onReceive", this, 3)([e, n]) : (this._wall.curve = n.curve, !0)
        }
}, {

key: "onCommit",
value: function() {

    u.HSCore.Util.TgWall.processWallsJoints([this._wall]);
    var e = u.HSCore.Util.Layer.getEntityLayer(this._wall),
    n = Object.values(e.walls);
    u.HSCore.Util.TgWall.updateLayerByWalls(n, e), u.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), g(t, "onCommit", this, 3)([])
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
