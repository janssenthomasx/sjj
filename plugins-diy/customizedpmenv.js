/**
 * Module: CustomizedPmEnv
 * Original ID: 728732
 * Exports: CustomizedPmEnv
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizedPmEnv = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(327377);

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
t.CustomizedPmEnv = function(e) {

    function t(e) {

        return (0, o.default)(this, t),
        d(this, t, [e])
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActivate",
        value: function() {
        }
}, {

key: "onDeactivate",
value: function() {
}
}, {

key: "getToolbarId",
value: function() {

    return ""
}
}, {

key: "onActivateToolbar",
value: function(e) {

    return !0
}
}, {

key: "resume",
value: function() {

    c.MessageHandler.instance().resumeDIY()
}
}])
}(HSApp.Environment.CommonEnvironment)
}
