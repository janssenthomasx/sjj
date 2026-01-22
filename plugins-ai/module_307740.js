/**
 * Module: module_307740
 * Original ID: 307740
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
c = a(n(304883));
n(321928);
var u = n(500992),
p = a(n(919383));

function d(e, t, n) {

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
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = d(this, t, [e])).showModelTopic = void 0,
        n.eventTrackManager = void 0,
        n.clickSearchBoxIcon = function() {

            var e = !n.state.showSearchBox;
            n.setState({

                showSearchBox: e
            }),
        e  ||  n.eventTrackManager.signalCatalogToLog({

            logType: "search",
            targetType: "model",
            action: "end",
            area: "specialTopicPage",
            searchType: "text"
        })
},
n.state = {

    categories: [],
    modelData: [],
    showSearchBox: !1
},
n.showModelTopic = ["ezhome",
    "fp"].includes(HSApp.Config.TENANT),
n.searchProducts = n.searchProducts.bind(n),
n.onPageScroll = n.onPageScroll.bind(n),
n.eventTrackManager = HSApp.Catalog.EventTrackManager.getInstance(),
n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "searchProducts",
        value: function(e) {

            Object.assign(e, {

                categoriesIds: ""
            }), this.props.searchProducts(e), this.eventTrackManager.signalCatalogToLog({

            logType: "search",
            targetType: "model",
            action: "start",
            area: "specialTopPage",
            searchType: "text",
            text: e.text
        })
}
}, {

key: "onPageScroll",
value: function(e) {

    HSApp.Catalog.BaseApiManager.getInstance().eventsManager.listenMouseEvent({

        type: "scroll"
    })
}
}, {

key: "getEnvIsTpzz",
value: function() {

    return HSApp.App.getApp().environmentManager.activeEnvironmentId   == =  HSFPConstants.Environment.TPZZ
}
}, {

key: "getEnvIsIHome",
value: function() {

    return "ihomeDecoration"   == =  HSApp.Util.Url.getQueryStrings().env
}
}, {

key: "render",
value: function() {

    var e = this.state.showSearchBox,
    t = HSApp.Catalog.Manager.getHSCatalogLib(),
    n = this.props,
    a = n.specialTopicModelClick,
    o = n.entryText,
    i = n.onHeaderBack;
    return c.default.createElement("div", {

        className: "special-topic-landing-page"
    }, c.default.createElement("div", {

    className: "special-topic-header"
}, c.default.createElement(t.BackHeader, {

onBack: i,
title: o
}), e  &&  c.default.createElement(t.SearchBox, {

placeholder: ResourceManager.getString("save_defaultTitle_placeholder"),
setSearchConfig: this.searchProducts,
backIconType: "delete",
handleBack: this.clickSearchBoxIcon,
showSearchPicture: !0
})), c.default.createElement(u.Scroll, {

className: "model-area",
onScrollY: this.onPageScroll,
scrollYTip: !0,
options: {

    suppressScrollX: !0
}
}, this.showModelTopic  &&  c.default.createElement(p.default, {

specialTopicModelClick: a
})))
}
}])
}(c.default.Component)
}
