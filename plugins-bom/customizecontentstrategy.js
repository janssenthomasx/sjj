/**
 * Module: CustomizeContentStrategy
 * Original ID: 71192
 * Exports: CustomizeContentStrategy
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CustomizeContentStrategy = void 0;
var r = n(a(420799)),
o = n(a(684190)),
i = n(a(999944)),
l = n(a(126007)),
c = n(a(474653)),
s = n(a(690294)),
u = a(84868);

function d(e, t, a) {

    return t = (0, c.default)(t),
    (0, l.default)(e, p() ? Reflect.construct(t, a  ||  [], (0, c.default)(e).constructor) : t.apply(e, a))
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
t.CustomizeContentStrategy = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = d(this, t))._customizedProductPlugin = void 0,
        e._customizedProductPlugin = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.CustomizedProducts),
        e
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "getFlatEntityIdsAndCategory",
        value: function(e) {

            var t = e.instanceId,
            a = e.room;
            return this.getFlatEntityIdsByCustomizedProductsInfo(t, a.customizedProducts_info)
        }
}, {

key: "getFlatEntityIdsByCustomizedProductsInfo",
value: function(e, t) {

    var a = this,
    n = {

        flatEntityIds: []
    };
if (!t) return n;
var o, i = t.dModelIds;
if ((null  ==  i ? void 0 : i.length) > 0) {

    var l, c = i.find((function(t) {

        return t.some((function(t) {

            return t   == =  e
        }))
}))  ||  [];
(l = n.flatEntityIds).push.apply(l, (0, r.default)(c))
}
n.flatEntityIds.length > 0  &&  ((null   == =  (o = t.libraryIds)  ||  void 0   == =  o ? void 0 : o.length) > 0  &&  t.libraryIds.every((function(e) {

    return a._customizedProductPlugin.isVerifyLibraryId(e)
}))  ||  (n.reason = "autostyler_no_selection_customized_products", n.flatEntityIds.length = 0));
return n
}
}])
}(u.Strategy)
}
