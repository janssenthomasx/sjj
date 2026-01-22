/**
 * Module: module_526557
 * Original ID: 526557
 */

(e, t, n) => {

    "use strict";
    var a = n(283673),
    r = a(n(684190)),
    o = a(n(999944)),
    i = a(n(126007)),
    s = a(n(474653)),
    l = a(n(713688)),
    u = a(n(690294)),
    c = a(n(641232)),
    d = a(n(339304));

    function p(e, t, n) {

        return t = (0, s.default)(t),
        (0, i.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

        var e;
        return (0, r.default)(this, t),
        (e = p(this, t, [{

                name: "mygroup Plugin",
                description: "provide functions to save/reuse customized group",
                dependencies: [HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.Catalog, HSFPConstants.PluginType.PropertyBar]
            }]))._handler = new c.default,
    e
}
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var a, r, o, i, u;
            (a = t, r = "onActive", o = this, i = 3, u = (0, l.default)((0, s.default)(1 & i ? a.prototype : a), r, o), 2 & i  &&  "function"  ==  typeof u ? function(e) {

                return u.apply(o, e)
            } : u)([e]), this._handler.init({

            app: e.app,
            dependencies: n
        })
}
}, {

key: "showEditGroupPanel",
value: function(e, t) {

    this._handler.showEditGroupPanel(e, t)
}
}, {

key: "showSaveGroupPanel",
value: function(e, t, n) {

    return this._handler.showSaveGroupPanel(e, t, n)
}
}, {

key: "showProductRename",
value: function(e) {

    this._handler.showProductRename(e)
}
}, {

key: "uploadGroup",
value: function(e) {

    this._handler.uploadGroup(e)
}
}, {

key: "onDeactive",
value: function() {

    this._handler.uninit()
}
}, {

key: "addToMyGroup",
value: function(e) {

    (new d.default).addToMyGroup(e)
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin("hsw.plugin.mygroup.Plugin", g)
}
