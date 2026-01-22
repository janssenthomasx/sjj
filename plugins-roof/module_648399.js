/**
 * Module: module_648399
 * Original ID: 648399
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(797560)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(690294)),
c = a(n(304883)),
d = a(n(276033)),
p = n(500992),
f = n(678797);

function g(e, t) {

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
    t % 2 ? g(Object(n), !0).forEach((function(t) {

        (0, r.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : g(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function v(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
n(99186);
t.default = function(e) {

    function t(e) {

        var n;
        (0, o.default)(this, t),
        n = v(this, t, [e]);
        var a = e.data;
        return n.state = {

            src: a.src,
            color: void 0,
            text: void 0,
            meta: null,
            hoverOnImage: !1
        },
    n
}
return (0, u.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e = this.props.data;
            this.asyncUpdateParam(e), e.meta ? this.setState({

                meta: h({
                }, e.meta)
        }) : e.seekId  &&  this.setMetaBySeekId(e.seekId)
}
}, {

key: "UNSAFE_componentWillReceiveProps",
value: function(e) {

    var t = e.data;
    t.src  ! ==   this.state.src  &&  this.setState({

        src: t.src
    }), this.asyncUpdateParam(t), t.meta ? this.setState({

    meta: h({
    }, t.meta)
}) : t.seekId ? this.setMetaBySeekId(t.seekId) : this.setState({

meta: null
})
}
}, {

key: "asyncUpdateParam",
value: function(e) {

    var t = this;
    e.asyncParam instanceof Promise  &&  e.asyncParam.then((function(e) {

        e  &&  e.imgSrc  &&  t.setState({

            src: e.imgSrc
        })
})), e.asyncTextParam instanceof Promise  &&  e.asyncTextParam.then((function(e) {

e  &&  e.text  &&  t.setState({

    text: e.text
})
}))
}
}, {

key: "setMetaBySeekId",
value: function(e) {

    if (e  &&  "local"  ! ==   e  &&  "generated"  ! ==   e) {

        var t = this,
        n = HSApp.App.getApp(),
        a = n.materialManager.getMetaData(e);
        a ? t.setState({

            meta: h({
            }, a)
    }) : n.catalogManager.getProductBySeekId(e).then((function(e) {

    t.setState({

        meta: h({
        }, e)
})
})).catch((function(e) {
}))
} else this.setState({

meta: null
})
}
}, {

key: "showDetailsPanel",
value: function() {

    var e = this.state.meta;
    if (e) {

        var t = this.props.data,
        n = t.jid,
        a = t.materialId,
        r = t.categoryId;
        t.customizedLargeViewData  &&  Object.assign(e, {

            customizedLargeViewData: t.customizedLargeViewData
        }), t.getCustomizedLargeViewData  &&  Object.assign(e, {

        getCustomizedLargeViewData: t.getCustomizedLargeViewData
    }), Object.assign(e, {

    categoryId: r,
    jid: n,
    materialId: a
});
var o = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Guide);
if (!o  ||  !o.showGuide()) {

    var i = HSApp.App.getApp().layoutMgr.getPosition("PropertyBar"),
    s = d.default.findDOMNode(this).getBoundingClientRect().top,
    l = i.left,
    u = {

        top: s,
        right: document.documentElement.offsetWidth - l + 8
    };
LargeView.showLargeView(e, u, !1)
}
}
}
}, {

key: "hideDetailsPanel",
value: function() {

    this.state.meta  &&  LargeView.hideLargeView()
}
}, {

key: "handleClick",
value: function(e) {

    var t = this.props.data,
    n = t.disabled,
    a = void 0  ! ==   n  &&  n,
    r = t.onClick;
    !a  &&  r  &&  r(e)
}
}, {

key: "handleIconClick",
value: function(e) {

    var t = this.props.data.onIconClick;
    t  &&  t(e)
}
}, {

key: "handelMaterialResetClick",
value: function(e) {

    e.stopPropagation(), this.props.data.materialResetClick  &&  this.props.data.materialResetClick(e)
}
}, {

key: "handelMaterialEditClick",
value: function(e) {

    this.props.data.materialEditClick  &&  this.props.data.materialEditClick(e)
}
}, {

key: "getNameFromMeta",
value: function(e) {

    return e  &&  e.name ? e.name : ""
}
}, {

key: "getSrcFromMeta",
value: function(e) {

    return e  &&  e.iconSmallURI ? e.iconSmallURI : ""
}
}, {

key: "renderCornerIcon",
value: function() {

    var e = this.props.data,
    t = e.disabled,
    n = e.cornerIcon,
    a = "property-bar-image-triangle-container",
    r = "property-bar-image-triangle",
    o = "hs_xiao_shijiantou_tuozhan";
    return n  &&  (a  +=  "-cornericon", o = n.icon, n.status  &&  (r  +=  " property-bar-image-triangle_".concat(n.status))), t  &&  (a  +=  "_disabled", o = "hs_xiao_jinyong"), c.default.createElement("div", {

        className: a
    }, c.default.createElement("div", {

    className: r
}, c.default.createElement(f.Icons, {

type: o
})))
}
}, {

key: "renderLabel",
value: function() {

    var e = this.props.data,
    t = e.labelIcon,
    n = e.label,
    a = this.state.meta,
    r = (null  ==  t ? void 0 : t.style)  ||  {

        color: "#f5aea3"
    },
o = null  ==  t ? void 0 : t.type,
i = n  ||  this.getNameFromMeta(a);
return c.default.createElement("div", {

    className: "property-bar-image-button-label-text-container"
}, o  &&  c.default.createElement(f.Icons, {

type: o,
style: r
}), c.default.createElement(p.SmartText, {

className: "property-bar-image-button-label-text",
placement: "right"
}, i))
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.id,
    a = t.data,
    r = a.className,
    o = void 0   == =  r ? "" : r,
    i = a.disabled,
    s = void 0  ! ==   i  &&  i,
    l = a.titleLabel,
    u = a.size,
    d = a.disableIcon,
    g = void 0   == =  d  ||  d,
    h = a.icon,
    v = void 0   == =  h ? "hs_shuxingmianban_xuanzhuan45" : h,
    m = a.tooltipEle,
    y = a.materialEditIcon,
    S = a.resetable,
    b = this.state,
    _ = b.text,
    C = b.meta,
    k = this.state,
    P = k.src,
    w = k.color,
    M = "";
    if (g  ||  y ? !g  &&  y  &&  (M = "mini-label") : M = "short-label", !(P = P  ||  (C  &&  C.iconSmallURI ? C.iconSmallURI : void 0))  &&  (w = w  ||  (null  ==  C ? void 0 : C.color)  ||  (null  ==  a ? void 0 : a.color)  ||  void 0)) {

        var x = ("string"  ==  typeof w ? parseInt(w) : w).toString(16);
        w = x = "#".concat(new Array(6 - x.length + 1).join("0")).concat(x)
    }
P = P  ||  this.getSrcFromMeta(C);
var H = w ? {

    backgroundColor: w
} : {
},
R = c.default.createElement("div", {

    className: "property-bar-image-button-area"
}, c.default.createElement("div", {

className: "property-bar-image-panel",
onMouseEnter: function() {

    e.showDetailsPanel(), e.setState({

        hoverOnImage: !0
    })
},
onMouseLeave: function() {

    e.hideDetailsPanel(), e.setState({

        hoverOnImage: !1
    })
},
onClick: function(t) {

    e.handleClick(t)
}
}, c.default.createElement("div", {

className: "property-bar-image-button-image"
}, c.default.createElement("div", {

className: "property-bar-image-wrap",
style: H
}, P  &&  c.default.createElement("img", {

src: HSApp.Util.Url.getCNameURL(P, 5),
alt: ""
})), c.default.createElement("span", {

className: "property-bar-image-text"
}, _), this.state.hoverOnImage  &&  !s  &&  c.default.createElement("div", {

className: "property-bar-image-hover-icon"
}, c.default.createElement(f.Icons, {

type: "replace"
})), this.renderCornerIcon()), c.default.createElement("div", {

className: "property-bar-image-button-label ".concat(M)
}, l  &&  c.default.createElement(p.SmartText, {

className: "property-bar-image-button-title-label",
placement: "right"
}, l), this.renderLabel(), u  &&  c.default.createElement(p.SmartText, {

className: "property-bar-image-button-size-label",
placement: "right"
}, u)), S  &&  c.default.createElement(p.Button, {

ghost: !0,
className: "material-reset",
onClick: function(t) {

    return e.handelMaterialResetClick(t)
}
}, c.default.createElement("span", null, "恢复默认"))), !g  &&  c.default.createElement("div", {

className: "property-bar-image-button-icon",
onClick: function(t) {

    e.handleIconClick(t)
}
}, c.default.createElement(f.Icons, {

type: v
})), y  &&  c.default.createElement("div", {

className: "property-bar-image-button-icon",
onClick: function(t) {

    e.handelMaterialEditClick(t)
}
}, c.default.createElement(f.Icons, {

type: "hs_icon_tiaozheng"
})));
return m  &&  (R = c.default.createElement(p.Tooltip, {

    overlayClassName: "property-bar-image-button-tooltip",
    color: "dark",
    placement: "top",
    title: m
}, R)), c.default.createElement("div", {

id: n,
className: "property-bar-image-button ".concat(o).concat(s ? " disabled" : "")
}, R)
}
}])
}(c.default.Component)
}
