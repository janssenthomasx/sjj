/**
 * Module: module_485155
 * Original ID: 485155
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = n(304883),
d = a(n(383383));

function u(e, t, n) {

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

    function t(e) {

        var n;
        (0, o.default)(this, t),
        (n = u(this, t, [e])).catalogPlugin = void 0;
        var a = HSApp.App.getApp();
        return n.catalogPlugin = a.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog),
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "render",
        value: function() {

            var e = this.props.pageData,
            t = this.catalogPlugin.getHouseTypePanel();
            return React.createElement("div", {

                className: "mixpaint-draw-page"
            }, React.createElement(d.default, {

            className: "scroll-area"
        }, React.createElement("div", {

        className: "panelContent"
    }, e.map((function(e) {

    return React.createElement(t, {

        key: e.type,
        type: e.type,
        isSettingVisible: e.isSettingVisible,
        values: e.values
    })
})))))
}
}])
}(c.Component);
t.default = g
}
