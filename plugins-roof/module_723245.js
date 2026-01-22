/**
 * Module: module_723245
 * Original ID: 723245
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = a(n(796219)),
    o = a(n(751224)),
    i = a(n(684190)),
    s = a(n(999944)),
    l = a(n(126007)),
    u = a(n(474653)),
    c = a(n(690294)),
    d = a(n(826610));

    function p(e, t, n) {

        return t = (0, u.default)(t),
        (0, l.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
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
var g = function(e) {

    function t() {

        return (0, i.default)(this, t),
        p(this, t, [{

                name: "Migration service plugin",
                description: "migrate floorplan design to latest version",
                dependencies: []
            }])
}
return (0, c.default)(t, e),
(0, s.default)(t, [{

        key: "onActive",
        value: function(e) {

            this._app = e.app
        }
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "migrateDesign",
value: (n = (0, o.default)(r.default.mark((function e(t) {

    var n;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return n = this._app, e.next = 1, n.openDocument(t);
            case 1:
            return e.abrupt("return", n.saveDocument());
            case 2:
            case "end":
            return e.stop()
        }
}), e, this)
}))), function(e) {

return n.apply(this, arguments)
})
}, {

key: "migrateToV2",
value: function(e) {

    return new Promise((function(t) {

        var n = new d.default;
        n.onmessage = function(e) {

            n.terminate(), t(e.data)
        }, n.postMessage(e)
}))
}
}]);
var n
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.migrationService.Plugin", g)
}
