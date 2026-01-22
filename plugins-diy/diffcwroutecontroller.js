/**
 * Module: DiffCWRouteController
 * Original ID: 82794
 * Exports: DiffCWRouteController
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DiffCWRouteController = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(518193);

function d(e, t, n) {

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
t.DiffCWRouteController = function(e) {

    function t() {

        return (0, o.default)(this, t),
        d(this, t, arguments)
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onclick",
        value: function(e) {

            var t = this._cmdMgr.current;
            if (!t) {

                var n = c.HSApp.Util.Selection.isMultiSelectKey(e.event);
                return t = this._cmdMgr.createCommand(HSFPConstants.CommandType.PointSelect), this._cmdMgr.execute(t, this.entity, n, e), !0
            }
        return !1
    }
}])
}(c.HSApp.View.Base.DisplayController)
}
