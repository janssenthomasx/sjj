/**
 * Module: module_674937
 * Original ID: 674937
 */

(e, t, a) => {

    "use strict";
    var n = a(283673),
    r = n(a(194243)),
    o = n(a(684190)),
    i = n(a(999944)),
    l = n(a(126007)),
    c = n(a(474653)),
    s = n(a(690294)),
    u = n(a(891586)),
    d = n(a(356632)),
    p = a(509890),
    f = n(a(327378)),
    m = n(a(427138)),
    g = n(a(812902)),
    h = n(a(774818));

    function y(e, t, a) {

        return t = (0, c.default)(t),
        (0, l.default)(e, v() ? Reflect.construct(t, a  ||  [], (0, c.default)(e).constructor) : t.apply(e, a))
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
var b = (0, d.default)("aplus"),
_ = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        e = y(this, t, [{

                name: "Analytics plugin",
                description: "collects analytics data",
                dependencies: []
            }]),
    Object.defineProperty(e, b, {

        writable: !0,
        value: void 0
    }),
e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            var a = HSApp.Config.EVENTTRACKTYPE;
            !0  ! ==   window.DEBUG  &&  a.GA  &&  (new f.default).start();
            a.ALI  &&  (new m.default).start();
            HSApp.Config.ENABLE_ARMS  &&  (new g.default).start();
            a.APLUS  &&  ((0, u.default)(this, b)[b] = new h.default, (0, u.default)(this, b)[b].start())
        }
}, {

key: "combine",
value: function(e) {

    if ("object"   == =  (0, r.default)(e))
    for (var t in e) e.hasOwnProperty(t)  &&  !(t in p.AplusMapping)  &&  (p.AplusMapping[t] = e[t])
}
}, {

key: "sendAplusUV",
value: function(e, t) {

    var a;
    null   == =  (a = (0, u.default)(this, b)[b])  ||  void 0   == =  a  ||  a.sendUV(e, t)
}
}, {

key: "onDeactive",
value: function() {
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.Analytics, _)
}
