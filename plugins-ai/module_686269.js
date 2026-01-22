/**
 * Module: module_686269
 * Original ID: 686269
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
c = a(n(304883)),
u = n(500992),
p = a(n(747533));
n(956585);
var d = a(n(579514));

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
var m,
h = "whole-product",
y = {

    my_styler_template: "catalog.myTemplateRoom.inspiration",
    enterprise_styler_template_page: "catalog.enterpriseTemplateRoom.inspiration"
};
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = g(this, t, [e]))._canHandleFavorite = void 0,
        n.state = {

            hovering: !1,
            showFavorite: e.favorite  &&  e.favorite.showFavorite  ||  !1,
            isFavorite: e.favorite  &&  e.favorite.isFavorite  ||  !1
        },
    n.onItemClick = n.onItemClick.bind(n),
    n.onFavoriteClick = n.onFavoriteClick.bind(n),
    n.onItemMouseEnter = n.onItemMouseEnter.bind(n),
    n.onItemMouseLeave = n.onItemMouseLeave.bind(n),
    n.onCheckHelpDoc = n.onCheckHelpDoc.bind(n),
    n._canHandleFavorite = !0,
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentWillReceiveProps",
        value: function(e) {

            e.favorite  &&  e.favorite.isFavorite  ! ==   this.state.isFavorite  &&  this.setState({

                isFavorite: e.favorite.isFavorite  ||  !1
            })
    }
}, {

key: "_getProductTop",
value: function() {

    var e = this.refs.productRef;
    if (e) return e.getBoundingClientRect().top
}
}, {

key: "onItemClick",
value: function(e) {

    if (clearTimeout(m), !e  ||  "mousedown"  ! ==   e.type  ||  0   == =  e.button) {

        var t = this.props.clickItem;
        t  &&  t(e, this._getProductTop())
    }
}
}, {

key: "onItemMouseEnter",
value: function(e) {

    var t = this;
    clearTimeout(m), m = setTimeout((function() {

        t.onItemClick(e), t.setState({

            hovering: !0
        })
}), 300)
}
}, {

key: "onItemMouseLeave",
value: function() {

    clearTimeout(m), this.setState({

        hovering: !1
    })
}
}, {

key: "renderItemFooter",
value: function(e, t, n) {

    return c.default.createElement("div", {

        className: "".concat(h, "-content-info")
    }, c.default.createElement("div", {

    className: "".concat(h, "-text-content")
}, c.default.createElement("div", {

className: "".concat(h, "-text-container")
}, c.default.createElement("div", {

className: "".concat(h, "-title"),
title: e
}, e)), t  &&  c.default.createElement("div", {

className: "".concat(h, "-text-container")
}, c.default.createElement("div", {

className: "".concat(h, "-second-title"),
title: t
}, t))), c.default.createElement("div", {

className: "".concat(h, "-icon-info")
}, n))
}
}, {

key: "onFavoriteClick",
value: function(e) {

    var t = this;
    if (e.preventDefault(), e.stopPropagation(), this._canHandleFavorite) {

        this._canHandleFavorite = !1;
        var n = !this.state.isFavorite;
        "function"  ==  typeof this.props.favorite.onFavoriteClick  &&  this.props.favorite.onFavoriteClick({

            isFavorite: n,
            favoriteCallBackData: this.props.favorite.favoriteCallBackData
        }).then((function(e) {

        t._canHandleFavorite = !0, e.isSucceed  &&  t.setState({

            isFavorite: n
        })
})).catch((function(e) {

t._canHandleFavorite = !0
}))
}
}
}, {

key: "onCheckHelpDoc",
value: function(e) {

    var t;
    e.stopPropagation();
    var n = HSApp.App.getApp(),
    a = y[this.props.type];
    null   == =  (t = n.signalCustomFunctionStart)  ||  void 0   == =  t  ||  t.dispatch({

        key: a
    })
}
}, {

key: "render",
value: function() {

    var e, t = this.props,
    n = t.type,
    a = t.realIndex,
    o = t.realPage,
    i = t.data,
    r = t.title,
    l = t.secondtitle,
    s = t.operations,
    g = (t.isPano, t.hasPano),
    f = t.imgSrc,
    m = t.supportSelect,
    y = t.payInfo,
    v = i.customizedRoom,
    C = (void 0   == =  v ? {
    } : v).authorInfo,
_ = void 0   == =  C ? {
} : C,
S = _.nickName,
b = _.firstName,
M = _.lastName,
P = _.avatar,
x = this.state,
w = x.hovering,
T = x.showFavorite,
H = x.isFavorite,
k = {

    fontSize: "14px",
    color: H ? "#FFB739" : "#9B9FAB"
},
E = [];
y  &&  y.needPay  &&  (y.isVip ? E.push(c.default.createElement(u.IconfontView, {

    showType: "hs_zhanshi_styler",
    customStyle: {

        fontSize: "20px",
        opacity: .8
    }
})) : y.paid  ||  E.push(c.default.createElement("img", {

className: "icon-badge-symbol",
src: d.default
}))), g  &&  E.push(c.default.createElement(u.IconfontView, {

showType: "hs_mian_quanjing",
customStyle: {

    color: "rgba(255, 255, 255, 0.8)"
}
}));
var R = null   == =  (e = adskUser.getBenefitMeta("whiteLabel", "hideHomestylerText"))  ||  void 0   == =  e ? void 0 : e.autoStylerAvatar,
A = S  ||  "".concat(b  ||  "", " ").concat(M  ||  "");
return null  !=  R  &&  R.hide ? A = "" : null  !=  R  &&  R.text  &&  (A = null  ==  R ? void 0 : R.text), c.default.createElement("div", {

    className: "".concat(h, "-wrapper"),
    "data-index": a,
    "data-page": o
}, c.default.createElement("div", {

ref: "productRef",
className: "".concat(h, "-container")
}, c.default.createElement("div", {

className: "".concat(h, "-content-image-wrapper"),
onClick: this.onItemClick,
onMouseEnter: this.onItemMouseEnter,
onMouseLeave: this.onItemMouseLeave
}, c.default.createElement("div", null, c.default.createElement(p.default, {

key: "imageNormal",
dataSrc: f,
classes: "".concat(h, "-content-image")
})), T  &&  w  &&  c.default.createElement("span", {

className: "".concat(h, "-favorite-icon"),
onClick: this.onFavoriteClick
}, c.default.createElement(u.IconfontView, {

showType: "hs_mian_shoucang",
clickColor: "#FFB739",
customStyle: k,
hoverColor: H ? "#FFB739" : "#60646f"
})), E.length > 0  &&  c.default.createElement("span", {

className: "".concat(h, "-icons-block")
}, E), ["my_styler_template", "enterprise_styler_template_page"].includes(n)  &&  !m  &&  "fp"  ! ==   HSApp.Config.TENANT  &&  w  &&  c.default.createElement("div", {

className: "".concat(h, "-no-selection")
}, c.default.createElement("span", {

className: "".concat(h, "-no-selection-desc")
}, ResourceManager.getString("autostyler_no_selection")), c.default.createElement("span", {

className: "".concat(h, "-no-selection-link"),
onClick: this.onCheckHelpDoc
}, ResourceManager.getString("autostyler_no_selection_check_help_doc"))), "public_styler_template_page"   == =  this.props.type  &&  A  &&  c.default.createElement("div", {

className: "author-info"
}, c.default.createElement("div", {

className: "avatar"
}, c.default.createElement("img", {

src: P
})), c.default.createElement("div", {

className: "user-name"
}, A))), this.renderItemFooter(r, l, s)))
}
}])
}(c.default.Component)
}
