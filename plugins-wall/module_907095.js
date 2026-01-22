/**
 * Module: module_907095
 * Original ID: 907095
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(420799)),
o = i(n(684190)),
r = i(n(999944)),
l = i(n(126007)),
s = i(n(474653)),
c = i(n(713688)),
u = i(n(690294)),
d = n(635589);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n) {

        var i;
        if ((0, o.default)(this, t), (i = p(this, t))._walls = [], i._isAutoConnect = !0, i._walls = e, i._isAutoConnect = n, e.length > 0) {

            var a = d.HSCore.Util.Layer.getEntityLayer(e[0]);
            d.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(a)
        }
    return i
}
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, i, o, r, l = this,
            u = HSApp.App.getApp().floorplan.wallJointManager;
            this._walls.forEach((function(e) {

                var t = d.HSCore.Model.WallFlagEnum.disableAutoConnect;
                if (l._isAutoConnect  &&  e.isFlagOn(t)) e.setFlagOff(t), d.HSCore.Util.TgWall.createWallJoints(e), d.HSCore.Util.TgWall.processWallsJoints([e]);
                else if (!l._isAutoConnect  &&  !e.isFlagOn(t)) {

                    e.setFlagOn(t);
                    var n = d.HSCore.Util.TgWall.getWallConnectedWalls(e);
                    u.getWallJoints(e).forEach((function(e) {

                        return e.destroy()
                    })), d.HSCore.Util.TgWall.processWallsJoints([e].concat((0, a.default)(n)))
            }
    })), this._updateWalls(), this._walls.length > 0  &&  d.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), (e = t, n = "onCommit", i = this, o = 3, r = (0, c.default)((0, s.default)(1 & o ? e.prototype : e), n, i), 2 & o  &&  "function"  ==  typeof r ? function(e) {

    return r.apply(i, e)
} : r)([])
}
}, {

key: "_updateWalls",
value: function() {

    var e = this._walls[0];
    if (e) {

        var t = e.getUniqueParent();
        t instanceof d.HSCore.Model.Layer  &&  d.HSCore.Util.TgWall.updateLayerByWalls(Object.values(t.walls), t)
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

    return "".concat(this._isAutoConnect ? "开启墙体自动连接" : "关闭墙体自动连接")
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(d.HSCore.Transaction.Common.StateRequest)
}
