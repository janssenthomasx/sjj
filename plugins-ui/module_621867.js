/**
 * Module: module_621867
 * Original ID: 621867
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = i(n(684190)),
    a = i(n(999944)),
    r = i(n(126007)),
    s = i(n(474653)),
    l = i(n(690294)),
    c = i(n(125963)),
    u = i(n(124190)),
    d = i(n(483223)),
    p = i(n(802579)),
    h = n(518193),
    f = i(n(942095)),
    g = i(n(544485)),
    m = i(n(420833));

    function v(e, t, n) {

        return t = (0, s.default)(t),
        (0, r.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
    }

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
var b = function(e) {

    function t() {

        return (0, o.default)(this, t),
        v(this, t, [{

                name: "group editing",
                description: "Process group edit commands.",
                dependencies: []
            }])
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "onActive",
        value: function(e) {

            e.app.cmdManager.register([
                [HSFPConstants.CommandType.AddGroup, c.default],
                [HSFPConstants.CommandType.RemoveGroup, u.default],
                [HSFPConstants.CommandType.DeleteGroup, d.default],
                [HSFPConstants.CommandType.FlipGroup, p.default],
                [HSFPConstants.CommandType.DistributionContents, h.HSApp.Cmd.Implement.CmdDistributionContents],
                [HSFPConstants.CommandType.IncludeMember, f.default],
                [HSFPConstants.CommandType.ExcludeMember, g.default]
            ]), e.app.transManager.register([
            [HSFPConstants.RequestType.FlipGroup, m.default]
        ])
}
}, {

key: "onDeactive",
value: function() {
}
}])
}(h.HSApp.Plugin.IPlugin);
h.HSApp.Plugin.registerPlugin("hsw.plugin.Group.Plugin", b)
}
