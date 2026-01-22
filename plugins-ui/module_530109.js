/**
 * Module: module_530109
 * Original ID: 530109
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    o = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = i(n(684190)),
r = i(n(999944)),
s = i(n(126007)),
l = i(n(474653)),
c = i(n(690294)),
u = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    i = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        r,
        s = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  o(e)  &&  "function"  !=  typeof e) return s;
    if (a = t ? i : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, s)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((r = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (r.get  ||  r.set) ? a(s, l, r) : s[l] = e[l]);
return s
}(e, t)
}(n(304883)),
d = (i(n(526209)), n(948579)),
p = i(n(407385)),
h = i(n(639913)),
f = i(n(753130)),
g = n(579490);
n(151796);
var m = i(n(937837)),
v = i(n(373370));

function y(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, b() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function b() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (b = function() {

    return !!e
})()
}
var _ = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = y(this, t, [e])).state = {

            isShow: !1
        },
    n.addGroup = n.addGroup.bind(n),
    n.setCurrentFavgroup = n.setCurrentFavgroup.bind(n),
    n.showGroupListPanel = n.showGroupListPanel.bind(n),
    n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "componentDidMount",
        value: function() {

            if (!this.state.selectedId) {

                var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).getCurrentConfig(),
                t = this.props.groupItems.find((function(t) {

                    return t.fid   == =  e.fid
                }));
            this.setState({

                selectedVal: t ? t.name : ResourceManager.getString("favorite_all_group"),
                selectedId: e.fid,
                isShow: !1
            })
    }
}
}, {

key: "addGroup",
value: function(e) {

    var t = this.props.productGroupInfo ? this.props.productGroupInfo.seekId : "";
    this.props.dispatch((0, g.addGroup)(e, void 0, t))
}
}, {

key: "closePanel",
value: function() {

    var e = this.props.productGroupInfo ? this.props.productGroupInfo.seekId : "",
    t = this.props.productGroupInfo ? this.props.productGroupInfo.catagoryId : "",
    n = HSApp.App.getApp(),
    i = n.pluginManager.getPlugin(HSFPConstants.PluginType.Favorite);
    e  &&  !i.getFavoritesData().has(e)  &&  i.addFavorite(e, t, "default").then((function() {

        n.pluginManager.getPlugin(HSFPConstants.PluginType.Catalog).toggleFavTip(!0);
        var e = document.querySelector("#favGroup_panel_collection");
        ReactDOM.unmountComponentAtNode(e)
    }))
}
}, {

key: "setCurrentFavgroup",
value: function(e, t) {

    this.setState({

        selectedVal: e  ||  ResourceManager.getString("favorite_all_group"),
        selectedId: t,
        isShow: !1
    })
}
}, {

key: "showGroupListPanel",
value: function() {

    this.setState({

        isShow: !this.state.isShow
    })
}
}, {

key: "render",
value: function() {

    var e = this.props,
    t = e.citePosition,
    n = e.groupItems,
    i = e.productGroupInfo,
    o = "",
    a = "",
    r = "",
    s = !1,
    l = this.props.className;
    return t   == =  v.default.CATELOG_PRODUCT_ITEM  ||  t   == =  v.default.RIGHT_PROPERTY_BAR ? a = " hoverPanel" : t   == =  v.default.ALERT_POPUP ? (o = u.default.createElement("div", {

        className: "header"
    }, u.default.createElement("label", null, ResourceManager.getString("favorite_add_to_group")), u.default.createElement("span", {

    className: "closeBtn",
    onClick: this.closePanel.bind(this)
}, u.default.createElement("img", {

src: m.default,
alt: "closeButton"
}))), r = " popupPanel") : t   == =  v.default.GROUP_LIST_PANEL  &&  (s = !0, u.default.createElement("div", {

className: "selectedItem",
onClick: this.showGroupListPanel,
key: Math.random()
}, u.default.createElement("span", null, this.state.selectedVal), u.default.createElement("span", {

ref: function(e) {

    ! function(e) {

        ResourceManager.injectSVGImage(e)
    }(e)
},
"data-src": this.state.isShow ? f.default.parseURL("dropup.svg") : f.default.parseURL("dropdown.svg")
}))), u.default.createElement("div", {

className: "favGroup_panel_mask ".concat(r, " ").concat(l)
}, u.default.createElement("div", {

className: "favGroup_panel".concat(a)
}, o, s ? u.default.createElement(h.default, {

onAddClick: this.addGroup,
groupItems: n
}) : "", u.default.createElement("div", {

className: " show"
}, u.default.createElement(p.default, {

groupItems: n,
isFavoriteProductPage: s,
productGroupInfo: i,
setCurrentFavgroup: this.setCurrentFavgroup,
selectedId: this.state.selectedId
}), s ? "" : u.default.createElement(h.default, {

onAddClick: this.addGroup,
groupItems: n
}))))
}
}])
}(u.Component);
t.default = (0, d.connect)((function(e, t) {

    return {

        groupItems: e.groupItems
    }
}))(_)
}
