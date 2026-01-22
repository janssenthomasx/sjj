/**
 * Module: module_919383
 * Original ID: 919383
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
d = a(n(916482)),
g = a(n(686308));
n(321928);
var f = a(n(24278));

function m(e, t) {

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

function h(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? m(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : m(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function y(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
var C = function(e) {

    return e.all = "",
    e.designType = "1",
    e.cityType = "2",
    e
}(C  ||  {
}),
_ = function(e) {

    return e.all = "",
    e.paid = "1",
    e.point = "2",
    e.free = "3",
    e
}(_  ||  {
});
t.default = function(e) {

    function t(e) {

        var n;
        return (0, i.default)(this, t),
        (n = y(this, t, [e])).allModelSpecialTopUrl = HSApp.Config.ALL_MODEL_SPECIAL_TOPIC_URL,
        n.state = {

            loading: !0,
            modelData: [],
            topicType: "1",
            priceType: "",
            filters: {

                allFilters: [{

                        count: 2,
                        id: "topicType",
                        name: ResourceManager.getString("catalog_model_filter_category"),
                        values: [{

                                id: C.designType,
                                name: ResourceManager.getString("catalog_model_filter_collection")
                            },
                        {

                            id: C.cityType,
                            name: ResourceManager.getString("catalog_model_filter_package")
                        }]
            },
        {

            count: 3,
            id: "priceType",
            name: ResourceManager.getString("catalog_model_filter_price"),
            values: [{

                    id: _.free,
                    name: ResourceManager.getString("catalog_model_filter_fitlerfree")
                },
            {

                id: _.paid,
                name: ResourceManager.getString("catalog_model_filter_fitlerpaid")
            },
        {

            id: _.point,
            name: ResourceManager.getString("catalog_model_filter_point")
        }]
}],
outerFilters: [{

        count: 2,
        id: "topicType",
        name: ResourceManager.getString("catalog_model_filter_category"),
        values: [{

                id: C.designType,
                name: ResourceManager.getString("catalog_model_filter_collection")
            },
        {

            id: C.cityType,
            name: ResourceManager.getString("catalog_model_filter_package")
        }]
},
{

    count: 3,
    id: "priceType",
    name: ResourceManager.getString("catalog_model_filter_price"),
    values: [{

            id: _.free,
            name: ResourceManager.getString("catalog_model_filter_fitlerfree")
        },
    {

        id: _.paid,
        name: ResourceManager.getString("catalog_model_filter_fitlerpaid")
    },
{

    id: _.point,
    name: ResourceManager.getString("catalog_model_filter_point")
}]
}],
restFilters: []
},
stylerMember: !1
},
n.handleFilterChange = n.handleFilterChange.bind(n),
n.handleStylerClick = n.handleStylerClick.bind(n),
n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "componentDidMount",
        value: function() {

            "fp"   == =  HSApp.Config.TENANT ? this.getFpTopicListByType(C.all, _.all) : this.getTopicListByType(C.designType)
        }
}, {

key: "handleStylerClick",
value: function() {

    HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.ModelChannel, "styler_member_promotion")
}
}, {

key: "getFpTopicListByType",
value: function(e, t) {

    var n = this;
    this.setState({

        loading: !0
    });
var a = {

    poolType: "1",
    sellType: t.toString()
};
"fp"   == =  HSApp.Config.TENANT  &&  (a.pageNum = 1, a.pageSize = 500), d.default.searchTopicList(a).then((function(e) {

    var t = e.data,
    a = void 0   == =  t ? [] : t,
    o = e.items,
    i = void 0   == =  o ? [] : o,
    r = e.stylerMember,
    l = void 0  ! ==   r  &&  r;
    n.setState({

        modelData: "fp"   == =  HSApp.Config.TENANT ? i : a,
        topicType: "1",
        loading: !1,
        stylerMember: l
    })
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

    poolType: "1"
};
"fp"   == =  HSApp.Config.TENANT  &&  (n.pageNum = 1, n.pageSize = 500), d.default.searchTopicList(n).then((function(e) {

    var n = e.data,
    a = void 0   == =  n ? [] : n,
    o = e.items,
    i = void 0   == =  o ? [] : o;
    t.setState({

        modelData: "fp"   == =  HSApp.Config.TENANT ? i : a,
        topicType: "1",
        loading: !1
    })
}))
}
}, {

key: "handleFilterChange",
value: function(e) {

    var t = this,
    n = JSON.parse(null  ==  e ? void 0 : e.trackFilters);
    this.setState(h(h({
    }, this.state), {
}, {

priceType: "",
topicType: "1"
}, n), (function() {

t.getFpTopicListByType(t.state.topicType, t.state.priceType)
}))
}
}, {

key: "render",
value: function() {

    var e = this.state,
    t = e.modelData,
    n = e.topicType,
    a = (e.filters, e.loading),
    o = this.props.specialTopicModelClick;
    new Map;
    return u.default.createElement("div", {

        className: "special-topic-list-page"
    }, u.default.createElement("div", {

    className: "special-topic-area"
}, a ? u.default.createElement("div", {

className: "loading-wrapper"
}, u.default.createElement("img", {

src: g.default
})) : u.default.createElement("div", {

className: "special-topic-list"
}, t.length > 0 ? t.map((function(e) {

return u.default.createElement(f.default, {

    item: e,
    topicType: n,
    specialTopicModelClick: o
})
})) : null)), u.default.createElement("div", {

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
}))))
}
}])
}(u.default.Component)
}
