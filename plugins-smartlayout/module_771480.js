/**
 * Module: module_771480
 * Original ID: 771480
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(690294)),
    c = o(n(502183)),
    u = o(n(908531)),
    d = n(983459),
    p = o(n(256920)),
    g = o(n(685152));

    function m(e, t, n) {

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
        m(this, t, [{

                name: "selection",
                description: "process select related staff.",
                dependencies: []
            }])
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e) {

            e.app.cmdManager.register([
                [HSFPConstants.CommandType.DeleteSelection, c.default],
                [HSFPConstants.CommandType.DuplicateSelection, u.default],
                [HSFPConstants.CommandType.PointSelect, p.default],
                [HSFPConstants.CommandType.WindowSelect, g.default],
                [HSFPConstants.CommandType.ElevationSelect, d.CmdElevationSelect]
            ])
    }
}, {

key: "getCmdPointSelect",
value: function() {

    return p.default
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.Selection, f)
}
