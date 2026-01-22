/**
 * Module: module_579684
 * Original ID: 579684
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(684190)),
    o = i(n(999944)),
    r = i(n(126007)),
    l = i(n(474653)),
    s = i(n(690294)),
    c = i(n(244205)),
    u = i(n(44885)),
    d = i(n(759143)),
    p = i(n(103401));

    function g(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
var f = function(e) {

    function t() {

        return (0, a.default)(this, t),
        g(this, t, [{

                name: "underlay",
                description: "underlay related command",
                dependencies: []
            }])
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e) {

            e.app.cmdManager.register([
                [HSFPConstants.CommandType.MoveUnderlay, c.default],
                [HSFPConstants.CommandType.UpdateUnderlay, u.default]
            ]), e.app.transManager.register([
            [HSFPConstants.RequestType.UpdateUnderlay, d.default],
            [HSFPConstants.RequestType.DeleteUnderlay, p.default]
        ])
}
}, {

key: "onDeactive",
value: function() {
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.Underlay.Plugin", f)
}
