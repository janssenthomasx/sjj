/**
 * Module: module_484386
 * Original ID: 484386
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(194243)),
a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(690294));
n(912872),
n(830421);
var u = i(n(887048)),
d = i(n(230986)),
p = i(n(383383)),
h = n(678797),
f = n(538639),
g = i(n(526209));

function m(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
var y = n(337475),
b = n(515498),
_ = t.default = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = m(this, t, [e])).state = {

            products: [],
            total: 0,
            totalNumber: 0,
            offset: 0,
            isLoading: !1
        },
    n.reset = n.reset.bind(n),
    n.updateView = n.updateView.bind(n),
    n.handleNoResult = n.handleNoResult.bind(n),
    n.getCurrentPageNum = n.getCurrentPageNum.bind(n),
    n.jumpToPage = n.jumpToPage.bind(n),
    n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "getCurrentPageNum",
        value: function() {

            return Math.ceil(this.state.offset / this.props.limit) + 1
        }
}, {

key: "jumpToPage",
value: function(e) {

    this.reset(), this.updateView(this.props.searchText, this.props.targetCity, (e - 1) * this.props.limit, this.props.limit, this.props.bedRoomRange, this.props.grossAreaRange, this.props.isFullyMatching)
}
}, {

key: "updateView",
value: function(e, t) {

    var n = this,
    i = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 0,
    a = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : 16,
    r = arguments.length > 4  &&  void 0  ! ==   arguments[4] ? arguments[4] : "to",
    s = arguments.length > 5  &&  void 0  ! ==   arguments[5] ? arguments[5] : "to";
    if (e  ||  t) {

        var l = {

            targetCity: t
        };
    this.setState({

        isLoading: !0
    }), u.default.searchPublicTemplates(e, r, s, l, i, a).then((function(t) {

    if (n.props.searchText   == =  e  &&  n.props.targetCity   == =  l.targetCity) {

        var a = [];
        t.items.forEach((function(e) {

            var t;
            a.push({

                acs_asset_name: e.name,
                hs_design_id: e.id,
                imageUrl: e.meta  &&  e.meta.image2d  &&  e.meta.image2d.url ? e.meta.image2d.url : b,
                areaNum: e.area ? e.area.toFixed(2) : e.grossArea,
                grossAreaNum: e.grossArea,
                livingroomNum: e.livingroomNum,
                bedroomNum: e.bedroomNum,
                bathroomNum: e.bathroomNum,
                neighbor: (t = e.neighbor, "string"  ==  typeof t  ||  "object"   == =  (0, o.default)(t)  &&  t.name ? t : ""),
                provinceName: e.provinceName ? e.provinceName : "",
                cityName: e.cityName ? e.cityName : "",
                districtName: e.districtName ? e.districtName : ""
            })
    })), n.setState({

    products: a,
    total: t.total,
    totalNumber: t.totalNumber > 200 ? "200+" : t.totalNumber,
    offset: i,
    isLoading: !1
})
}
})).catch((function(e) {

return n.reset(), e  &&  e.ret  &&  e.ret[0].includes("FAIL_BIZ_SEARCH_APARTMENT_OVER") ? (n.props.onCloseHandler(), n.setState({

    isLoading: !1
}), void n.searchFPTimeLimitDialog()) : Promise.reject("Get floor plan collection failed in this frame")
})), this.refs.scrollContainer.setScrollTop(0)
} else this.reset()
}
}, {

key: "searchFPTimeLimitDialog",
value: function() {

    var e = ResourceManager.getString("plugin_fpCollection_search_limit_title"),
    t = ResourceManager.getString("messageDialog_OK"),
    n = ResourceManager.getString("plugin_fpCollection_search_limit_content");
    MessageBox.create(n, [t], 1, {

        title: e,
        disablemask: !0
    }).show()
}
}, {

key: "reset",
value: function() {

    this.setState({

        products: [],
        total: 0,
        isLoading: !1
    })
}
}, {

key: "handleNoResult",
value: function(e) {

    var t = HSApp.App.getApp();
    t.pluginManager.getPlugin("hsw.brand.ezhome.floorplancollection.Plugin").hide(), t.cmdManager.cancel(), hsw.plugin.underlayimg ? (adskUser.isLogin() ? hsw.plugin.underlayimg.UI.start() : (adskUser.openLoginWindow(), $("body").unbind(adskUser.EVENT_CALLBACK_FUN).bind(adskUser.EVENT_CALLBACK_FUN, (function() {

        hsw.plugin.underlayimg ? hsw.plugin.underlayimg.UI.start() : log("can't find underlayimg plugin")
    }))), e.stopPropagation()) : log("can't find underlayimg plugin")
}
}, {

key: "componentDidMount",
value: function() {

    this.props.doSearch  &&  this.updateView(this.props.searchText, this.props.targetCity, void 0, void 0, this.props.bedRoomRange, this.props.grossAreaRange, this.props.isFullyMatching)
}
}, {

key: "UNSAFE_componentWillReceiveProps",
value: function(e) {

    e.doSearch  &&  (this.reset(), this.updateView(e.searchText, e.targetCity, void 0, void 0, e.bedRoomRange, e.grossAreaRange, e.isFullyMatching))
}
}, {

key: "itemRender",
value: function(e, t, n) {

    return "prev"   == =  t ? React.createElement(h.IconfontView, {

        showType: "hs_xiao_danjiantou_zuo",
        hoverColor: "#396efe",
        customStyle: {

            fontSize: "12px",
            color: "#9B9FAB"
        }
}) : "next"   == =  t ? React.createElement(h.IconfontView, {

showType: "hs_xiao_danjiantou_you",
hoverColor: "#396efe",
customStyle: {

    fontSize: "12px",
    color: "#9B9FAB"
}
}) : n
}
}, {

key: "render",
value: function() {

    var e, t, n, i = [];
    if (!0   == =  this.state.isLoading) {

        e = HSApp.UI.LoadingWidget.getReactElement({

            panelclass: "panelcenter",
            covercolor: "rgba(255, 255, 255, 0.2)"
        })
} else {

var o = this.state.products;
o  &&  o.length  &&  o.forEach((function(e) {

    i.push(React.createElement(d.default, {

        key: e.hs_design_id,
        item: e
    }))
})), t = 0   == =  this.state.total ? "show" : "hide", n = 0   == =  this.state.total ? "hide" : "show"
}
return React.createElement("div", {

    id: "fpcollectionlistview-scrollContainer"
}, e, React.createElement("div", {

className: n,
id: "fpcollectionlistview"
}, React.createElement(p.default, {

className: !0,
ref: "scrollContainer"
}, i), React.createElement(f.Pagination, {

simple: !0,
hideOnSinglePage: !0,
className: "fpcollectionlistview-pagination",
current: this.getCurrentPageNum(),
total: this.state.total,
pageSize: this.props.limit,
onChange: this.jumpToPage,
itemRender: this.itemRender
})), React.createElement("div", {

id: "emptyView",
className: t
}, React.createElement("div", {

className: "hintView"
}, React.createElement("img", {

src: y,
alt: "noSearchResult"
}), React.createElement("p", null, ResourceManager.getString("plugin_fpCollection_no_result")), React.createElement("p", null, React.createElement("span", null, ResourceManager.getString("plugin_fpCollection_no_result_you_can")), React.createElement("a", {

onClick: this.handleNoResult
}, ResourceManager.getString("plugin_fpCollection_no_result_upload")), React.createElement("span", null, ResourceManager.getString("plugin_fpCollection_no_result_draw"))))), React.createElement("span", {

className: "total"
}, ResourceManager.getString("plugin_fpCollection_num_before"), React.createElement("span", {

className: "total-number"
}, this.state.totalNumber), ResourceManager.getString("plugin_fpCollection_num")))
}
}])
}(React.Component);
_.propTypes = {

    searchText: g.default.string.isRequired,
    targetCity: g.default.string,
    targetCityName: g.default.string,
    bedRoomRange: g.default.string,
    grossAreaRange: g.default.string
},
_.defaultProps = {

    searchText: "",
    limit: 16,
    doSearch: !0,
    bedRoomRange: "to",
    grossAreaRange: "to",
    isFullyMatching: !1
}
}
