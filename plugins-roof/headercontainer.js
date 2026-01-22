/**
 * Module: HeaderContainer
 * Original ID: 228419
 * Exports: UI, HeaderContainer
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UI = t.HeaderContainer = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(304883),
s = n(22563),
l = (t.UI = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e)
    }), null, [{

        key: "render",
        value: function(e) {

            ReactDOM.render(React.createElement(l, {

                items: e
            }), document.querySelector("#header"))
    }
}])
}(), t.HeaderContainer = function(e) {

var t = HSApp.App.getApp(),
n = e.items.slice(0).sort((function(e, t) {

    return (e.order  ||  0) - (t.order  ||  0)
}));
(0, i.useEffect)((function() {

    t.layoutMgr.register("pageHeader", document.querySelector("#page-header"))
}), []);
var a = n.filter((function(e) {

    return "left"   == =  e.posType
})).map((function(e) {

return React.createElement(s.HeaderItem, {

    key: e.name,
    dataModel: e,
    tip: e.tip
})
})),
r = n.filter((function(e) {

    return "right"   == =  e.posType
})).map((function(e) {

return React.createElement(s.HeaderItem, {

    key: e.name,
    dataModel: e,
    tip: e.tip
})
})),
o = t.appParams.getParam("coupon"),
l = o ? o.alias : "",
u = HSApp.App.getApp().activeEnvironment.id,
c = [HSFPConstants.Environment.TPZZCabinet];
u   == =  t.defaultEnvironmentId  ||  u   == =  HSFPConstants.Environment.CustomizedPM ? t.cmdManager.current  &&  t.cmdManager.current.type   == =  HSFPConstants.CommandType.CustomizedTiles  &&  HSApp.PaintPluginHelper.Kernel.CustomizedTilesPluginHandler.multiColorMode  ||  (l  +=  " in-default-env") : HSApp.App.getApp().environmentManager.isWallCeilingPlatformEnv(u) ? l  +=  " customizedFeatureModel-page-header" : c.includes(u)  &&  (l  +=  " customizedCabinet-page-header");
var d = "fp"   == =  HSApp.Config.TENANT ? 6 : 4;
return React.createElement("header", {

    id: "page-header",
    className: l
}, React.createElement("ul", {

key: "header-logo",
className: "operates"
}, a), React.createElement("ul", {

key: "header-right",
className: "operates right ".concat(r.length   == =  d ? "large" : "")
}, r))
})
}
