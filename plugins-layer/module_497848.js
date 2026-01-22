/**
 * Module: module_497848
 * Original ID: 497848
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
r = i(n(999944)),
o = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
u = i(n(7793)),
c = i(n(891833)),
d = n(518193);

function p(e, t, n) {

    return t = (0, s.default)(t),
    (0, o.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
var h = function(e) {

    function t(e) {

        return (0, a.default)(this, t),
        p(this, t, [e, u.default])
    }
return (0, l.default)(t, e),
(0, r.default)(t, [{

        key: "pushLog",
        value: function(e) {

            e  &&  e.forEach((function(e) {

                d.HSApp.Logger.userTrackLogger.push(e.name, e.params, {

                    sendNow: e.sendNow,
                    triggerType: e.triggerType,
                    enableNotes: e.enableNotes,
                    endParamsCallback: e.endParamsCallback,
                    currentTime: e.currentTime,
                    performanceCurrentTime: e.performanceCurrentTime
                })
        }))
}
}])
}(c.default);
t.default = h
}
