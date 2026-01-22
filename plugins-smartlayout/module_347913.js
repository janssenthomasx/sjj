/**
 * Module: module_347913
 * Original ID: 347913
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(684190)),
    i = o(n(999944)),
    r = o(n(126007)),
    l = o(n(474653)),
    s = o(n(713688)),
    c = o(n(690294));
    n(430002);
    var u = n(992972),
    d = n(497514);

    function p(e, t, n) {

        return t = (0, l.default)(t),
        (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
var m = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = p(this, t, [{

                name: "share case",
                description: "share current case url",
                dependencies: []
            }])).handler = void 0,
    e.handler = new u.Handler,
    e
}
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var o, a, i, r, c;
            (o = t, a = "onActive", i = this, r = 3, c = (0, s.default)((0, l.default)(1 & r ? o.prototype : o), a, i), 2 & r  &&  "function"  ==  typeof c ? function(e) {

                return c.apply(i, e)
            } : c)([e, n])
    }
}, {

key: "hideShareCaseDialog",
value: function() {

    this.handler.hideShareCaseView()
}
}, {

key: "showShareCaseDialog",
value: function() {

    this.handler.showShareCaseView()
}
}, {

key: "copyDesignLink",
value: function() {

    var e = HSApp.App.getApp().designMetadata.get("designId"),
    t = "fp"   == =  HSApp.Config.TENANT ? "".concat(HSApp.PartnerConfig.USERCENTER_URL, "/openShared?assetId=").concat(e) : window.location.href;
    return d.ClipboardUtil.copyText(t)
}
}, {

key: "shareCase",
value: function() {

    this.handler.shareCase()
}
}])
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.ShareCase, m)
}
