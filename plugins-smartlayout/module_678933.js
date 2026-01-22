/**
 * Module: module_678933
 * Original ID: 678933
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(690294)),
    c = o(n(532347)),
    u = o(n(955862)),
    d = o(n(453688)),
    p = o(n(217378)),
    g = o(n(330370)),
    m = n(483536),
    h = n(611760),
    f = o(n(849934)),
    v = o(n(764838)),
    y = o(n(694993)),
    b = o(n(366737));

    function _(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, S() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function S() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (S = function() {

    return !!e
})()
}
var w = function(e) {

    function t() {

        return (0, a.default)(this, t),
        _(this, t, [{

                name: "room editing",
                description: "Process room edit commands.",
                dependencies: []
            }])
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e) {

            e.app.cmdManager.register([
                [HSFPConstants.CommandType.ChangeGlobalHeight, c.default],
                [HSFPConstants.CommandType.ChangeGlobalWidth, u.default],
                [HSFPConstants.CommandType.ToggleCeilingStatus, p.default],
                [HSFPConstants.CommandType.ToggleCeilingVisibility, m.CmdToggleCeilingVisibility],
                [HSFPConstants.CommandType.ChangeWallFreezed, d.default],
                [HSFPConstants.CommandType.ChangeGlobalAreaType, y.default]
            ]), e.app.transManager.register([
            [HSFPConstants.RequestType.ToggleCeilingStatus, g.default],
            [HSFPConstants.RequestType.ToggleCeilingVisibility, h.ToggleCeilingVisibilityRequest],
            [HSFPConstants.RequestType.ChangeGlobalWidth, f.default],
            [HSFPConstants.RequestType.FreezeWall, v.default],
            [HSFPConstants.RequestType.ChangeGlobalAreaType, b.default]
        ])
}
}, {

key: "onDeactive",
value: function() {
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.RoomEdit.Plugin", w)
}
