/**
 * Module: SparkPicImagePlugin
 * Original ID: 688448
 * Exports: SparkPicImagePlugin
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SparkPicImagePlugin = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = n(857405),
u = n(518193);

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
var g = t.SparkPicImagePlugin = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = d(this, t, [{

                name: "Spark Pic Image Plugin",
                description: "spark pic image plugin",
                dependencies: [HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.ResizeWidget, HSFPConstants.PluginType.SingleRoom, HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.LeftMenu, HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.PropertyBar, HSFPConstants.PluginType.PageHeader, HSFPConstants.PluginType.LayerEdit, HSFPConstants.PluginType.TeachingAbility, HSFPConstants.PluginType.UserInfo, "hsw.plugin.persistence.Plugin", HSFPConstants.PluginType.Feedback].filter((function(e) {

                    return !!e
                }))
        }]))._handler = void 0,
e._handler = new c.Handler,
e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this._handler.init(t)
        }
}, {

key: "onDeactive",
value: function() {

    this._handler.onDeactive()
}
}, {

key: "openImageList",
value: function() {

    this._handler.openImageList()
}
}, {

key: "imageBrowserLite",
value: function(e) {

    return this._handler.imageBrowserLite(e)
}
}])
}(u.HSApp.Plugin.IPlugin);
u.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.SparkPicImage, g)
}
