/**
 * Module: module_329180
 * Original ID: 329180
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
c = n(518193),
d = i(n(891833)),
p = n(985785),
f = i(n(375717)),
h = n(280069);

function g(e, t) {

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

function y(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? g(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : g(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function v(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = v(this, t, [e, f.default])).timeTaskHandle = void 0,
        n.timeTaskHandle = h.TimeTaskHandle.getTimeTaskHandle(),
        n.canvasZoom(e),
        n
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "canvasZoom",
        value: function(e) {

            var t, n, i = !1;
            null  ==  e  ||  null   == =  (t = e.getMain2DView())  ||  void 0   == =  t  ||  null   == =  (t = t.signalZoom)  ||  void 0   == =  t  ||  t.listen((function() {

                i ? (clearTimeout(n), n = void 0) : (i = !0, c.HSApp.Logger.performanceLogger.push("canvas.zoom", {

                    description: "2D画布缩放"
                }, {

                triggerType: p.LogTriggerType.START,
                notSend: !0,
                actionTypeSuffix: ""
            })), n = window.setTimeout((function() {

            c.HSApp.Logger.performanceLogger.push("canvas.zoom", {

                description: "2D画布缩放"
            }, {

            triggerType: p.LogTriggerType.END,
            actionTypeSuffix: ""
        }), clearTimeout(n), n = void 0, i = !1
}), 1e3)
}))
}
}, {

key: "pushLog",
value: function(e) {

    var t = this;
    e  &&  e.forEach((function(e) {

        e.options.actionTypeSuffix = "", e.options.triggerType   == =  p.LogTriggerType.START ? t.timeTaskHandle.start(e) : e.options.triggerType   == =  p.LogTriggerType.END ? t.timeTaskHandle.end(e) : c.HSApp.Logger.performanceLogger.push(e.actionType, e.params, y(y({
        }, e.options), {
    }, {

    actionTypeSuffix: ""
}))
}))
}
}])
}(d.default)
}
