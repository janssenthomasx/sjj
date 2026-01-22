/**
 * Module: SmallRecommendList
 * Original ID: 151661
 * Exports: SmallRecommendList
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SmallRecommendList = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = o(n(304883)),
u = n(500992),
d = n(538639),
p = o(n(189947));

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
n(624913);
t.SmallRecommendList = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = g(this, t, [e]))._onItemClick = void 0,
        n._onItemClick = n.onItemClick.bind(n),
        n.afterChange = n.afterChange.bind(n),
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onItemClick",
        value: function(e, t) {

            HSApp.Catalog.BaseApiManager.getInstance().eventsManager.handleItemClick(e, t), HSApp.App.getApp().userTrackLogger.push("recommend.collocations.dialog", {

                activeSection: "recommend",
                activeSectionName: "智能推荐",
                description: "智能推荐-模型添加",
                clicksRatio: {

                    id: "modelClick",
                    name: "智能推荐模型添加",
                    seekId: t.id
                }
        }, {
    })
}
}, {

key: "afterChange",
value: function(e) {

    HSApp.App.getApp().userTrackLogger.push("recommend.collocations.dialog", {

        activeSection: "recommend",
        activeSectionName: "智能推荐",
        description: "智能推荐-翻页",
        clicksRatio: {

            id: "switchPage",
            name: "翻页"
        }
}, {
})
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.recommendList,
    n = Math.ceil(t.length / 6),
    o = new Array(n).fill(0),
    a = c.default.createElement("div", null, c.default.createElement(u.IconfontView, {

        customClass: "recommend-carousel-prev",
        customStyle: {

            fontSize: "12px"
        },
    hoverBgColor: "#D8D8D8",
    showType: "hs_xiao_danjiantou_zuo"
})),
i = c.default.createElement("div", null, c.default.createElement(u.IconfontView, {

    customClass: "recommend-carousel-next",
    customStyle: {

        fontSize: "12px"
    },
hoverBgColor: "#D8D8D8",
showType: "hs_xiao_danjiantou_you"
}));
return c.default.createElement("div", {

    className: "recommend-container-small"
}, c.default.createElement(d.Carousel, {

arrows: !0,
infinite: !1,
prevArrow: a,
nextArrow: i,
afterChange: function(t) {

    e.afterChange(t)
}
}, o.map((function(n, o) {

var a = o,
i = t.slice(6 * a, 6 * a + 6);
return a  >=  6 ? null : c.default.createElement("div", {

    className: "recommand-list-small"
}, i.map((function(t) {

var n;
return c.default.createElement(p.default.ProductItemContainer, {

    className: "product-item-recommend-small",
    item: t,
    onItemClick: e._onItemClick,
    stylerMember: null   == =  (n = adskUser)  ||  void 0   == =  n  ||  null   == =  (n = n.memberInfo)  ||  void 0   == =  n ? void 0 : n.stylerMember
})
})))
}))))
}
}])
}(c.default.Component)
}
