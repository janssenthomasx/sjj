/**
 * Module: module_946903
 * Original ID: 946903
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(690294)),
    c = n(603338),
    u = n(763259);

    function d(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
var g = function(e) {

    function t() {

        return (0, a.default)(this, t),
        d(this, t, [{

                name: "OneKey Decoration Plugin",
                description: "Choose content generate smartLayout accessories",
                dependencies: []
            }])
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e) {

            e.app.cmdManager.register([
                [HSFPConstants.CommandType.CmdSmartLayoutAccessories, c.CmdSmartLayoutAccessories]
            ]), this._handler = new u.SmartLayoutAccessoriesHandler
    }
}, {

key: "startSmartLayoutProcess",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "";
    this._handler.startSmartLayoutProcess(e, t)
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.SmartLayoutAccessories, g)
}
