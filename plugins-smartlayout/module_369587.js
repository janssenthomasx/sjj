/**
 * Module: module_369587
 * Original ID: 369587
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = o(n(796219)),
    i = o(n(751224)),
    r = o(n(684190)),
    l = o(n(999944)),
    s = o(n(126007)),
    c = o(n(474653)),
    u = o(n(713688)),
    d = o(n(690294)),
    p = n(518193);

    function g(e, t, n) {

        return t = (0, c.default)(t),
        (0, s.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
    }

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
var h = function(e) {

    function t() {

        return (0, r.default)(this, t),
        g(this, t, [{

                name: "share viewer",
                dependencies: [HSFPConstants.PluginType.Persistence]
            }])
}
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "onActive",
        value: function(e, n) {

            var o, a, i, r, l;
            (o = t, a = "onActive", i = this, r = 3, l = (0, u.default)((0, c.default)(1 & r ? o.prototype : o), a, i), 2 & r  &&  "function"  ==  typeof l ? function(e) {

                return l.apply(i, e)
            } : l)([e, n])
    }
}, {

key: "jumpToShareViewer",
value: function(e) {

    var t = this.getShareViewerUrl(e);
    window.open(t, "_blank")
}
}, {

key: "getShareViewerUrl",
value: function(e) {

    e = e  ||  p.HSApp.App.getApp().designMetadata.get("designId");
    var t = adskUser.getBenefitMeta("whiteLabel", "shareViewerUrl"),
    n = p.HSApp.Config.SHARE_VIEWER_URL;
    return "string"  ==  typeof(null  ==  t ? void 0 : t.link)  &&  null  !=  t  &&  t.link  &&  (n = t.link), "".concat(n, "?assetId=").concat(e, "&lang=").concat(p.HSApp.App.getApp().appParams.locale)
}
}, {

key: "ensureSaved",
value: (o = (0, i.default)(a.default.mark((function e() {

    var t, n, o;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (t = p.HSApp.App.getApp(), n = t.designMetadata.get("designId"), !t.isFloorplanDirty  &&  n) {

                e.next = 1;
                break
            }
        return o = t.pluginManager.getPlugin("hsw.plugin.persistence.Plugin"), e.next = 1, o.save(!1, !0, !0).then((function(e) {

            return !!e
        }));
    case 1:
    return e.next = 2, this.updateSceneUrl();
    case 2:
    return e.abrupt("return", !0);
    case 3:
    case "end":
    return e.stop()
}
}), e, this)
}))), function() {

return o.apply(this, arguments)
})
}, {

key: "updateSceneUrl",
value: (n = (0, i.default)(a.default.mark((function e(t) {

    var n, o, i, r;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return o = p.HSApp.App.getApp(), t = t  ||  o.designMetadata.get("designId"), e.next = 1, NWTK.mtop.Design.sceneJsonUrl({

                data: {

                    designId: t
                }
        });
    case 1:
    if (i = e.sent, r = null  ==  i  ||  null   == =  (n = i.data)  ||  void 0   == =  n ? void 0 : n.aclUrl) {

        e.next = 2;
        break
    }
return e.abrupt("return", !1);
case 2:
return e.next = 3, o.pluginManager.getPlugin("hsw.plugin.render.Plugin").getHandler().uploadSceneData(r, {

    oss: {

        headers: {

            "x-oss-object-acl": "public-read",
            "Content-Type": "application/json;
            charset=UTF-8"
        }
}
});
case 3:
return e.abrupt("return", !0);
case 4:
case "end":
return e.stop()
}
}), e)
}))), function(e) {

return n.apply(this, arguments)
})
}]);
var n,
o
}(p.HSApp.Plugin.IPlugin);
p.HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.ShareViewer, h)
}
