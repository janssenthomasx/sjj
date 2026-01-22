/**
 * Module: module_946590
 * Original ID: 946590
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(684190)),
    r = i(n(999944)),
    o = i(n(126007)),
    s = i(n(474653)),
    l = i(n(713688)),
    u = i(n(690294)),
    c = i(n(497848)),
    d = i(n(892828)),
    p = i(n(329180));

    function f(e, t, n) {

        return t = (0, s.default)(t),
        (0, o.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
    }

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
var g = function(e) {

    function t() {

        var e;
        (0, a.default)(this, t);
        for (var n = arguments.length, i = new Array(n), r = 0; r < n; r++) i[r] = arguments[r];
        return (e = f(this, t, [].concat(i))).userTrackLoggerEvent = void 0,
        e.ErrorLoggerEvent = void 0,
        e.signalError = void 0,
        e.PerformanceLoggerEvent = void 0,
        e
    }
return (0, u.default)(t, e),
(0, r.default)(t, [{

        key: "onActive",
        value: function(e) {

            var n, i, a, r, o;
            (n = t, i = "onActive", a = this, r = 3, o = (0, l.default)((0, s.default)(1 & r ? n.prototype : n), i, a), 2 & r  &&  "function"  ==  typeof o ? function(e) {

                return o.apply(a, e)
            } : o)([e]);
        var u = e.app;
        this.userTrackLoggerEvent = new c.default(u), this.ErrorLoggerEvent = new d.default(u), this.PerformanceLoggerEvent = new p.default(u), this.signalError = this.ErrorLoggerEvent.signalError
    }
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.logger.Plugin", g)
}
