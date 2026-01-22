/**
 * Module: ResizeOpeningProfileRequest
 * Original ID: 591207
 * Exports: ResizeOpeningProfileRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ResizeOpeningProfileRequest = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(635589),
u = n(105693);

function p(e, t, n) {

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
var g = log.logger(u.PerformanceLogCategory.Operation);
t.ResizeOpeningProfileRequest = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = p(this, t))._opening = e,
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "canTransactField",
        value: function() {

            return !0
        }
}, {

key: "onReceive",
value: function(e, t) {

    if ("archHeight"   == =  e) {

        g.time(u.PerformanceOperationTypes.OpeningProfileResize);
        var n = t - this._opening.archHeight;
        this._opening.updateByPM(void 0, this._opening.ZLength + n, t), this._opening.build(), g.timeEnd(u.PerformanceOperationTypes.OpeningProfileResize, !0)
    }
return !0
}
}, {

key: "getDescription",
value: function() {

    return (c.HSCore.Util.Content.isWallNiche(this._opening) ? "墙龛" : "门洞") + "拱高设置"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
