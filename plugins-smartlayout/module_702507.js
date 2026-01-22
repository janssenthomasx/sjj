/**
 * Module: module_702507
 * Original ID: 702507
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(690294)),
    c = o(n(641018));

    function u(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
    }

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
var p = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = u(this, t, [{

                name: "status bar Plugin",
                discription: "status bar",
                dependencies: []
            }]))._handler = new c.default,
    e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            var n = e.app;
            this._handler.init_(n, t)
        }
}, {

key: "onDeactive",
value: function() {

    this._handler.uninit_()
}
}, {

key: "addItem",
value: function(e, t) {

    this._handler.addItem(e, t)
}
}, {

key: "getItemById",
value: function(e) {

    this._handler.getItemById(e)
}
}, {

key: "update",
value: function(e, t, n) {

    this._handler.update(e, t, n)
}
}, {

key: "show",
value: function(e) {

    this._handler.show(e)
}
}, {

key: "hide",
value: function() {

    this._handler.hide()
}
}, {

key: "clear",
value: function() {

    this._handler.clear()
}
}, {

key: "handleResize",
value: function() {

    this._handler.handleResize()
}
}, {

key: "disableStatusBar",
value: function(e) {

    this._handler.disableStatusBarByType(e)
}
}, {

key: "enableStatusBar",
value: function(e) {

    this._handler.enableStatusBarByType(e)
}
}, {

key: "isDisabled",
value: function(e) {

    return this._handler.isDisabled(e)
}
}, {

key: "showStatusBar",
value: function(e, t) {

    this._handler.showStatusBar(e, t)
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.StatusBar, p)
}
