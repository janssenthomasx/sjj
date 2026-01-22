/**
 * Module: CreateTgWallRequest
 * Original ID: 463892
 * Exports: CreateTgWallRequest
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CreateTgWallRequest = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294)),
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
t.CreateTgWallRequest = function(e) {

    function t(e, n, o, i) {

        var r;
        return (0, a.default)(this, t),
        (r = d(this, t))._curve = e,
        r._wallWidth = n,
        r._wallMode = o,
        r._isBearing = i,
        r
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, o, a, i, r = HSApp.App.getApp().floorplan.scene.activeLayer,
            c = u.HSCore.Model.Wall.create(this._curve, this._wallWidth, r.height, void 0, void 0, this._isBearing, this._wallMode);
            u.HSCore.Util.TgWall.createWallJoints(c), u.HSCore.Util.TgWall.processWallsJoints([c]), r.addChild(c), u.HSCore.Util.TgWall.updateLayer(r), (e = t, n = "onCommit", o = this, a = 3, i = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), n, o), 2 & a  &&  "function"  ==  typeof i ? function(e) {

                return i.apply(o, e)
            } : i)([])
    }
}, {

key: "canTransactField",
value: function() {

    return !0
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
}(u.HSCore.Transaction.Common.StateRequest)
}
