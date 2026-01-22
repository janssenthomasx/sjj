/**
 * Module: FreeCutWallRequest
 * Original ID: 764322
 * Exports: FreeCutWallRequest
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FreeCutWallRequest = void 0;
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
t.FreeCutWallRequest = function(e) {

    function t(e, n, i) {

        var o;
        return (0, a.default)(this, t),
        (o = u(this, t, [e]))._layer = e,
        o._wall = n,
        o._lerp = i,
        o.splitPoint = void 0,
        o
    }
return (0, c.default)(t, e),
(0, o.default)(t, [{

        key: "doRequest",
        value: function() {

            if (this._wall) {

                var e = this._wall.splitByLerpNumber(this._lerp, !1);
                e  &&  (this.splitPoint = e.point)
            }
        var n, i, a, o, r;
        (n = t, i = "doRequest", a = this, o = 3, r = (0, s.default)((0, l.default)(1 & o ? n.prototype : n), i, a), 2 & o  &&  "function"  ==  typeof r ? function(e) {

            return r.apply(a, e)
        } : r)([])
}
}, {

key: "getDescription",
value: function() {

    return "切割墙体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.WallOperation
}
}])
}(HSApp.Request.LayerStructureEditRequest)
}
