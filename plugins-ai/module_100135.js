/**
 * Module: module_100135
 * Original ID: 100135
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(797560)),
i = a(n(684190)),
r = a(n(999944)),
l = a(n(126007)),
s = a(n(474653)),
c = a(n(690294)),
u = a(n(304883)),
p = a(n(189947)),
d = a(n(336850)),
g = n(500992),
f = a(n(775403)),
m = a(n(686308));
n(662068);
var h = a(n(81990));

function y(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function v(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? y(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : y(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function C(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, _() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function _() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (_ = function() {

    return !!e
})()
}
var S = function(e) {

    return e.all = "",
    e.designType = "1",
    e.cityType = "2",
    e
}(S  ||  {
}),
b = function(e) {

    return e.all = "",
    e
}(b  ||  {
}),
M = function(e) {

    return e.all = "",
    e
}(M  ||  {
});
t.default = function(e) {

    function t(e) {

        var n;
        return (0, i.default)(this, t),
        (n = C(this, t, [e])).allModelSpecialTopUrl = HSApp.Config.ALL_MODEL_SPECIAL_TOPIC_URL,
        n.filterMap = new Map,
        n.state = {

            loading: !0,
            modelData: [],
            recItems: [],
            topicType: "",
            priceType: "",
            tagType: "",
            tabs: [{

                    value: S.designType,
                    label: ResourceManager.getString("catalog_model_design_topics")
                },
            {

                value: S.cityType,
                label: ResourceManager.getString("catalog_model_city_topics")
            }],
    filters: {

        allFilters: [],
        outerFilters: [],
        restFilters: []
    },
stylerMember: !1
},
n.handleTabChange = n.handleTabChange.bind(n),
n.handleFilterChange = n.handleFilterChange.bind(n),
n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.props.fromMyPaid ? this.getPaidPackageList() : "fp"   == =  HSApp.Config.TENANT ? this.getFpTopicListByType(S.all, b.all, M.all) : this.props.hideCityTopic  &&  this.getTopicListByType(S.designType)
        }
}, {

key: "componentDidUpdate",
value: function(e) {

    this.isPropChanged(e, "searchText")  &&  this.getFpTopicListByType(this.state.topicType, this.state.priceType, this.state.tagType)
}
}, {

key: "isPropChanged",
value: function(e, t) {

    return e[t]  ! ==   this.props[t]
}
}, {

key: "getPaidPackageList",
value: function() {

    var e = this;
    this.setState({

        loading: !0
    });
d.default.getPaidPackageList({

    pageNum: 1,
    pageSize: 500
}).then((function(t) {

var n = t.items,
a = void 0   == =  n ? [] : n;
e.setState({

    modelData: a,
    loading: !1
})
}))
}
}, {

key: "getFpTopicListByType",
value: function(e, t, n) {

    var a = this;
    this.setState({

        loading: !0
    });
var o = this.props.searchText,
i = {

    poolType: e.toString(),
    sellType: t.toString(),
    keyword: o,
    poolTag: n.toString()
};
"fp"   == =  HSApp.Config.TENANT  &&  (i.pageNum = 1, i.pageSize = 500), d.default.searchTopicList(i).then((function(t) {

    var n = t.data,
    o = void 0   == =  n ? [] : n,
    i = t.items,
    r = void 0   == =  i ? [] : i,
    l = t.stylerMember,
    s = void 0  ! ==   l  &&  l,
    c = t.recItems,
    u = void 0   == =  c ? [] : c,
    p = t.attributes,
    d = void 0   == =  p ? [] : p;
    a.setState({

        modelData: "fp"   == =  HSApp.Config.TENANT ? r : o,
        recItems: u,
        topicType: e,
        loading: !1,
        stylerMember: s,
        filters: {

            allFilters: d,
            outerFilters: d,
            restFilters: []
        }
});
var g = a.props.dataUpdata;
g  &&  g(s)
}))
}
}, {

key: "getTopicListByType",
value: function(e) {

    var t = this;
    this.setState({

        loading: !0
    });
var n = {

    poolType: e
};
"fp"   == =  HSApp.Config.TENANT  &&  (n.pageNum = 1, n.pageSize = 500), d.default.searchTopicList(n).then((function(n) {

    var a = n.data,
    o = void 0   == =  a ? [] : a,
    i = n.items,
    r = void 0   == =  i ? [] : i;
    t.setState({

        modelData: "fp"   == =  HSApp.Config.TENANT ? r : o,
        topicType: e,
        loading: !1
    })
}))
}
}, {

key: "handleTabChange",
value: function(e, t) {

    if (t  ! ==   this.state.topicType) {

        var n = this.props.cacheTabsValue;
        n  &&  n(t), this.getTopicListByType(t)
    }
}
}, {

key: "handleFilterChange",
value: function(e) {

    var t = this,
    n = JSON.parse(null  ==  e ? void 0 : e.trackFilters);
    this.setState(v(v({
    }, this.state), {
}, {

priceType: "",
topicType: "",
tagType: ""
}, n), (function() {

t.getFpTopicListByType(t.state.topicType, t.state.priceType, t.state.tagType)
}));
var a = this.props.cacheTabsValue;
a  &&  a(e)
}
}, {

key: "showNoDataView",
value: function() {

    var e = this.props,
    t = e.fromMyPaid,
    n = e.searchText,
    a = this.state,
    o = a.topicType,
    i = a.recItems,
    r = ResourceManager.getString("catalog_model_topic_no_data_new"),
    l = n ? "「".concat(n, "」") : "",
    s = i.length > 0 ? "".concat(r).concat(l) : ResourceManager.getString("catalog_model_topic_no_data");
    return "fp"   == =  HSApp.Config.TENANT  ||  o   == =  S.cityType ? u.default.createElement("div", {

        className: "no-result-area"
    }, u.default.createElement("img", {

    className: "no-data-img ".concat(i.length > 0  &&  "no-data-img-recommend"),
    src: f.default
}), u.default.createElement("span", {

className: "no-data-tip"
}, t ? ResourceManager.getString("catalog_model_topic_no_purchased") : s)) : null
}
}, {

key: "showModelApplyPanel",
value: function() {

    HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.catalogpopup.Plugin").showModelApplyPanel();
    var e = HSApp.Util.EventGroupEnum.Catalog;
    HSApp.Util.EventTrack.instance().track(e, "model_apply_entry", {
    })
}
}, {

key: "render",
value: function() {

    var e = this.state,
    t = e.modelData,
    n = e.topicType,
    a = e.tabs,
    o = e.filters,
    i = e.loading,
    r = e.stylerMember,
    l = e.recItems,
    s = this.props,
    c = s.tabsValue,
    d = s.specialTopicModelClick,
    f = s.hideCityTopic,
    y = s.fromMyPaid;
    return u.default.createElement("div", {

        className: "special-topic-list-page"
    }, "fp"   == =  HSApp.Config.TENANT  &&  !y  &&  !f  &&  u.default.createElement(p.default.FilterContainer, {

    filterSource: {
    },
filters: o,
filterMap: this.filterMap,
onFilterSearch: this.handleFilterChange
}), u.default.createElement("div", {

className: "special-topic-area"
}, !y  &&  (f ? u.default.createElement("div", {

className: "title"
}, ResourceManager.getString("catalog_model_topic_recommend")) : "fp"  ! ==   HSApp.Config.TENANT  &&  u.default.createElement(g.Tabs, {

className: "special-second-tabs",
tabs: a,
defaultValue: c,
onChange: this.handleTabChange
})), i ? u.default.createElement("div", {

className: "loading-wrapper"
}, u.default.createElement("img", {

src: m.default
})) : u.default.createElement("div", {

className: "special-topic-list"
}, t.length > 0 ? t.map((function(e) {

return u.default.createElement(h.default, {

    item: e,
    topicType: n,
    specialTopicModelClick: d,
    stylerMember: r,
    fromMyPaid: y
})
})) : this.showNoDataView(), l.length > 0  &&  u.default.createElement("div", {

className: "no-data-tip-recommend"
}, ResourceManager.getString("catalog_model_topic_no_data_recommend")), l.length > 0  &&  l.map((function(e) {

return u.default.createElement(h.default, {

    item: e,
    topicType: n,
    specialTopicModelClick: d,
    stylerMember: r,
    fromMyPaid: y
})
})))), "fp"  ! ==   HSApp.Config.TENANT ? t.length > 0  &&  n   == =  S.designType  &&  u.default.createElement("div", {

className: "link-to-model-special-topic"
}, u.default.createElement("a", {

className: "link-to-web",
href: this.allModelSpecialTopUrl,
target: "_blank"
}, ResourceManager.getString("catalog_model_topics_view_all_topics"), u.default.createElement(p.default.IconfontView, {

showType: "hs_xiao_danjiantou_you",
customStyle: {

    fontSize: "12px"
},
hoverColor: "#396EFE"
}))) : !y  &&  !i  &&  u.default.createElement("div", {

className: "no-relative-container"
}, u.default.createElement("div", {

className: "no-relative-model"
}, u.default.createElement("div", {

className: "no-result-tips"
}, u.default.createElement("span", {

className: "no-relative-model-text"
}, ResourceManager.getString("model_apply_tip"), " ", ResourceManager.getString("try"), u.default.createElement("span", {

className: "model-apply-tip",
onClick: this.showModelApplyPanel
}, " ", ResourceManager.getString("model_apply_entry"), " "), u.default.createElement("span", {

className: "no-relative-model-text no-relative-model-text-ba"
}, ResourceManager.getString("ba")))))))
}
}])
}(u.default.Component)
}
