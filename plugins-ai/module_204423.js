/**
 * Module: module_204423
 * Original ID: 204423
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    o = a(n(684190)),
    i = a(n(999944)),
    r = a(n(126007)),
    l = a(n(474653)),
    s = a(n(713688)),
    c = a(n(690294)),
    u = a(n(146614));

    function p(e, t, n) {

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
var g = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = p(this, t, [{

                name: "content part material plugin",
                description: "support content part reset material",
                dependencies: [HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.LeftMenu, HSFPConstants.PluginType.ViewSwitch, HSFPConstants.PluginType.PageHeader, HSFPConstants.PluginType.PropertyBar, HSFPConstants.PluginType.ResizeWidget, HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.SingleRoom]
            }])).handler = void 0,
    e.signalHook = void 0,
    e.handler = new u.default,
    e
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var a, o, i, r, c;
            (a = t, o = "onActive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? a.prototype : a), o, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

                return c.apply(i, e)
            } : c)([e]), "ihomexmerchant"   == =  e.app.appParams.env  &&  this.handler.init({

            dependencies: n,
            context: e
        })
}
}, {

key: "startPartMaterialReplace",
value: function(e) {

    this.handler.startStyler(e)
}
}, {

key: "getContentPartMaterial",
value: function(e, t) {

    return this.handler.getPartMaterialList(e, t)
}
}, {

key: "getSelectedEntity",
value: function() {

    return this.handler.getSelectedEntity()
}
}, {

key: "getSelectedMeshName",
value: function() {

    return this.handler.getSelectMeshName()
}
}, {

key: "getContentPartIds",
value: function() {

    return this.handler.getContentPartIds()
}
}, {

key: "onDeactive",
value: function() {

    this.handler = void 0
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.CustomizedProductPlugin, g)
}
