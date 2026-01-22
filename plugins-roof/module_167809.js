/**
 * Module: module_167809
 * Original ID: 167809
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
    d = n(593780),
    p = n(143881);

    function f(e, t, n) {

        return t = (0, u.default)(t),
        (0, l.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
    }

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
var h = function(e) {

    function t() {

        var e;
        return (0, i.default)(this, t),
        (e = f(this, t, [{

                name: "layer editing",
                description: "Process layer edit commands and its gizmos.",
                dependencies: [HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.PropertyBar, HSFPConstants.PluginType.LeftMenu, HSFPConstants.PluginType.RightMenu, HSFPConstants.PluginType.PageHeader, HSFPConstants.PluginType.ParametricRoof]
            }]))._handler = void 0,
    e
}
return (0, c.default)(t, e),
(0, s.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this._handler = new d.Handler, this._handler.init(e.app, t)
        }
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "enterRoofsDrawing",
value: function(e) {

    this._handler.enterEnvironment(e)
}
}, {

key: "exitRoofsDrawing",
value: function() {

    this._handler.exitEnvironment()
}
}, {

key: "canDrawRoofs",
value: function() {

    return this._handler.canDrawRoofs()
}
}, {

key: "showLayerChooseDialog",
value: function() {

    return this._handler.showLayerChooseDialog()
}
}, {

key: "getSelectedRoof",
value: function() {

    var e = this._handler.getSelectedRoofRegion();
    return e ? e.roof : this._handler.getSelectedRoof()
}
}, {

key: "checkEnterRights",
value: (l = (0, o.default)(r.default.mark((function e() {

    var t, n = arguments;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return t = n.length > 0  &&  void 0  ! ==   n[0]  &&  n[0], e.abrupt("return", p.NWTKUser.instance().checkEnterRights(t));
            case 1:
            case "end":
            return e.stop()
        }
}), e)
}))), function() {

return l.apply(this, arguments)
})
}, {

key: "payTrialCost",
value: (a = (0, o.default)(r.default.mark((function e() {

    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return e.abrupt("return", p.NWTKUser.instance().payTrialCost());
            case 1:
            case "end":
            return e.stop()
        }
}), e)
}))), function() {

return a.apply(this, arguments)
})
}, {

key: "showRoofsDrawingMarketModal",
value: (n = (0, o.default)(r.default.mark((function e() {

    var t;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return t = new Promise((function(e, t) {

                var n, a = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.MarketingBadge);
                a ? null   == =  (n = a.showMarketModal)  ||  void 0   == =  n  ||  n.call(a, "render", "roofs_drawing", {

                    onClose: function() {

                        e(!0)
                    }
            }) : e(!0)
    })), e.abrupt("return", t);
case 1:
case "end":
return e.stop()
}
}), e)
}))), function() {

return n.apply(this, arguments)
})
}]);
var n,
a,
l
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.RoofsDrawing, h)
}
