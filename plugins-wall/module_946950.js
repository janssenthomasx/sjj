/**
 * Module: module_946950
 * Original ID: 946950
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = c(this, t, [e, n])).entity = e,
        i.wall = e,
        i.param = n,
        i
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "getCenterWallSagitta",
        value: function(e, t) {

            var n = .5 * HSCore.Util.Math.getDistance(e.from, e.to),
            i = t * t,
            a = -(t + 2 * (.5 * e.width)) * t,
            o = n * n,
            r = -o,
            l = HSCore.Util.Math.cubicRoots(i, a, o, r);
            return l.length > 0 ? t * l[0] : null
        }
}, {

key: "onExecute",
value: function() {

    var e = this,
    t = this.param,
    n = t.value,
    i = t.oldValue;
    (GeLib.MathUtils.smallerOrEqual(n, .05)  ||  GeLib.MathUtils.nearlyEqual(n, i))  &&  this.mgr.cancel(this);
    var a = this.context.transManager,
    o = function(t) {

        var n = a.createRequest(HSFPConstants.RequestType.ChangeTgWallCurve, [e.wall]),
        i = HSCore.Util.makeArcCurveByWallSagitta(e.wall, t);
        n.receive("change", {

            curve: i
        }), a.commit(n)
};
if (t.inner) {

    if (!HSApp.Util.Wall.hasIsolatedPoint(this.wall)) {

        this.mgr.cancel(this);
        var r = this.mgr.createCommand(HSFPConstants.CommandType.ToArcWall, [this.entity, t.value]);
        return void this.mgr.execute(r)
    }
null  ! ==   (n = this.getCenterWallSagitta(this.wall, this.param.value))  &&  o(n), this.mgr.complete(this)
} else o(t.value), this.mgr.complete(this)
}
}, {

key: "isInteractive",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "修改弧形墙内径"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Cmd.Command)
}
