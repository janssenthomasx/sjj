/**
 * Module: RecommendListContainer
 * Original ID: 628145
 * Exports: RecommendListContainer
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RecommendListContainer = void 0;
var a = o(n(420799)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(690294)),
u = o(n(304883)),
d = n(151661),
p = o(n(189947));

function g(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
n(259373);
t.RecommendListContainer = function(e) {

    function t(e) {

        var n,
        o;
        (0, i.default)(this, t),
        (o = g(this, t, [e])).onCategoryClick = function(e) {

            var t,
            n = (null   == =  (t = o.props.modelData)  ||  void 0   == =  t ? void 0 : t.items)  ||  [],
            i = n.filter((function(t) {

                if (t.backendCategoryInfo.categoryId   == =  e) return !0
            }));
        o.setState({

            currentCategoryId: e,
            currentRecommendList: "all"   == =  e ? (0, a.default)(n) : (0, a.default)(i)
        }),
    HSApp.App.getApp().userTrackLogger.push("recommend.collocations.dialog", {

        activeSection: "recommend",
        activeSectionName: "智能推荐",
        description: "智能推荐-类目切换",
        clicksRatio: {

            id: "switchCategory",
            name: "点击切换类目"
        }
}, {
})
};
var r = (null  ==  e  ||  null   == =  (n = e.modelData)  ||  void 0   == =  n ? void 0 : n.items)  ||  [];
return o.state = {

    entityId: e.entityId,
    currentCategoryId: "all",
    currentRecommendList: r
},
o
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "componentWillReceiveProps",
        value: function(e) {

            var t, n;
            if ((null  ==  e  ||  null   == =  (t = e.modelData)  ||  void 0   == =  t ? void 0 : t.items)  ! ==   (null   == =  (n = this.state)  ||  void 0   == =  n ? void 0 : n.currentRecommendList)) {

                var o, a, i = this.state.currentCategoryId,
                r = null  ==  e  ||  null   == =  (o = e.modelData)  ||  void 0   == =  o ? void 0 : o.items.filter((function(e) {

                    return "all"   == =  i  ||  (e.backendCategoryInfo.categoryId   == =  i  ||  void 0)
                }));
            if (e.entityId  ! ==   this.props.entityId) r = null  ==  e  ||  null   == =  (a = e.modelData)  ||  void 0   == =  a ? void 0 : a.items, i = "all";
            this.setState({

                currentCategoryId: i,
                currentRecommendList: r
            })
    }
}
}, {

key: "render",
value: function() {

    var e = this.props.modelData,
    t = this.state.currentRecommendList,
    n = (0, a.default)(t);
    return u.default.createElement("div", {

        className: "recommend-container"
    }, u.default.createElement("div", {

    className: "filters-area"
}, u.default.createElement(p.default.CatalogFilter, {

data: (null  ==  e ? void 0 : e.filters)  ||  [],
onCatalogClick: this.onCategoryClick,
changeHeight: function() {
}
})), u.default.createElement(d.SmallRecommendList, {

recommendList: n
}))
}
}])
}(u.default.Component)
}
