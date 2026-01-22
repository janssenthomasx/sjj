/**
 * Module: module_892828
 * Original ID: 892828
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(797560)),
r = i(n(684190)),
o = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
u = i(n(690294)),
c = i(n(727461)),
d = i(n(891833)),
p = n(518193),
f = n(635589);

function h(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var i = Object.getOwnPropertySymbols(e);
        t  &&  (i = i.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, i)
}
return n
}

function g(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? h(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : h(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function y(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
var m = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = y(this, t, [e, c.default])).signalError = void 0,
        n.signalError = new f.HSCore.Util.Signal(n),
        n.signalErrorListen = n.signalErrorListen.bind(n),
        n.signalError.listen(n.signalErrorListen, n),
        n
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "signalErrorListen",
        value: function(e) {

            var t = e.data;
            if (t) {

                t.group  ||  (t.group = "customizeError");
                var n = g(g({

                    errorStack: t.errorStack
                }, t.params  ||  {
            }), {
        }, {

        description: t.description
    });
p.HSApp.Logger.errorLogger.push(t.errorName, n, {

    sendNow: !0
})
}
}
}, {

key: "pushLog",
value: function(e) {

    e  &&  e.forEach((function(e) {

        e.params  ||  (e.params = {

            description: "需要添加描述"
        }), p.HSApp.Logger.errorLogger.push(e.name, g({

        group: "customizeError"
    }, e.params), {

    sendNow: e.sendNow,
    currentTime: e.currentTime,
    performanceCurrentTime: e.performanceCurrentTime
})
}))
}
}])
}(d.default);
t.default = m
}
