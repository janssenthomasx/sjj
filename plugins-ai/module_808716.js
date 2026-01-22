/**
 * Module: module_808716
 * Original ID: 808716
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
n(662068);
var u = n(915963),
p = n(500992),
d = a(n(100135));

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e) {

        var n;
        (0, o.default)(this, t),
        (n = g(this, t, [e])).showModelTopic = void 0,
        n.poolData = void 0,
        n._inICBUEnv = void 0,
        n.eventTrackManager = void 0,
        n.clickSearchBoxIcon = function() {

            var e = !n.state.showSearchBox;
            n.setState({

                showSearchBox: e
            }),
        n.eventTrackManager,
        HSApp.Catalog.BaseApiManager.getInstance(),
        e  ||  n.eventTrackManager.signalCatalogToLog({

            logType: "search",
            targetType: "model",
            action: "end",
            area: "specialTopicPage",
            searchType: "text"
        })
},
n.dataUpdata = function(e) {

    n.setState({

        stylerMember: e
    })
},
n.searchModelPackage = function(e) {

    n.setState({

        searchText: e
    })
},
n.resetListPageParams = function() {

    n.setState({

        searchText: ""
    })
},
n.handleSearchBack = function() {

    n.resetListPageParams()
},
n.state = {

    categories: [],
    modelData: [],
    showSearchBox: !1,
    stylerMember: !1,
    searchText: ""
},
n.showModelTopic = ["ezhome",
    "fp"].includes(HSApp.Config.TENANT),
n.poolData = HSApp.PartnerConfig.MODEL_LIBRARY_POOL;
var a = HSApp.Util.Url.getQueryStrings();
return n._inICBUEnv = "icbu"   == =  a.env,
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
            }), this.eventTrackManager, HSApp.Catalog.BaseApiManager.getInstance(), this.props.searchProducts(e)
    }
}, {

key: "onPoolClick",
value: function(e) {

    this.props.onPoolClick(e)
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

    var e = this,
    t = this.state,
    n = t.showSearchBox,
    a = t.stylerMember,
    o = t.searchText,
    i = HSApp.Catalog.Manager.getHSCatalogLib(),
    r = this.getEnvIsTpzz(),
    l = this.getEnvIsIHome(),
    s = r  ||  l,
    g = this.props,
    f = g.specialTopicModelClick,
    m = g.fromMyPaid,
    h = g.entryText,
    y = g.title,
    v = g.cacheTabsValue,
    C = g.tabsValue,
    _ = "fp"   == =  HSApp.Config.TENANT;
    return c.default.createElement("div", {

        className: "special-topic-landing-page"
    }, c.default.createElement("div", {

    className: "special-topic-header"
}, !n  &&  c.default.createElement(i.PageTitle, {

mainTitle: h,
secondTitle: y,
stylerMember: a,
tooltipContent: {

    icon: "hs_shuxingmianban_xiangqing",
    iconHover: "hs_shuxingmianban_xiangqinghover",
    tooltipTitle: _ ? ResourceManager.getString("catalog_model_tips") : ""
}
}), !_  &&  !n  &&  c.default.createElement(i.IconfontRadiusView, {

showType: "hs_xian_sousuo",
customClass: "special-search-icon",
background: {

    width: "25px",
    height: "25px",
    borderRadius: "25px",
    background: "#efefef"
},
iconOnclick: this.clickSearchBoxIcon
}), !n  &&  c.default.createElement(i.SearchBox, {

placeholder: ResourceManager.getString("search_model_package_in_model_library"),
useDiyPlaceholder: !0,
backIconType: "back",
notNeedAutoSuggest: !0,
notNeedHotWords: !0,
showBackIcon: !!o,
defaultSearchKey: o,
handleBack: this.handleSearchBack,
handleSearch: this.searchModelPackage
})), c.default.createElement(p.Scroll, {

className: "model-area",
onScrollY: this.onPageScroll,
scrollYTip: !0,
options: {

    suppressScrollX: !0
}
}, !this._inICBUEnv  &&  "ezhome"   == =  HSApp.Config.TENANT  &&  this.poolData ? c.default.createElement("div", {

className: "model-pool-area"
}, c.default.createElement("div", {

className: "title"
}, ResourceManager.getString("catalog_model_recommend")), c.default.createElement("div", {

className: "model-pool high-quality-pool",
onClick: function() {

    e.onPoolClick(u.PoolEnum.HighQualityPool)
}
}), c.default.createElement("div", {

className: "model-pool ".concat(s ? "high-commission-pool-hide" : "high-commission-pool"),
onClick: function() {

    e.onPoolClick(u.PoolEnum.HighCommissionPool)
}
})) : null, this.showModelTopic  &&  c.default.createElement(d.default, {

specialTopicModelClick: f,
tabsValue: C,
searchText: o,
fromMyPaid: m,
hideCityTopic: s,
cacheTabsValue: v,
dataUpdata: this.dataUpdata
})))
}
}])
}(c.default.Component)
}
