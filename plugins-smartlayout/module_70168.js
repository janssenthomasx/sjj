/**
 * Module: module_70168
 * Original ID: 70168
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(797560)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(690294)),
u = o(n(526209)),
d = o(n(745716)),
p = o(n(144491)),
g = o(n(855529)),
m = o(n(150053)),
h = o(n(95771)),
f = o(n(294474)),
v = n(678797),
y = n(500992);

function b(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var o = Object.getOwnPropertySymbols(e);
        t  &&  (o = o.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, o)
}
return n
}

function _(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, S() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function S() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (S = function() {

    return !!e
})()
}
var w = React,
C = w.Component,
k = w.createRef;
var x = !1,
P = t.default = function(e) {

    function t(e) {

        var n;
        (0, i.default)(this, t),
        (n = _(this, t, [e])).tooltipCanRemove = function(e) {

            return React.createElement("div", {

                className: "tool-tip-area"
            }, React.createElement("div", {

            className: "tool-tip-title"
        }, e), React.createElement(v.IconfontView, {

        showType: "hs_xian_guanbi",
        iconOnclick: n.closeToolTip,
        customStyle: {

            fontSize: "14px",
            color: "rgba(255, 255, 255, 0.3)"
        }
}))
},
n.closeToolTip = function() {

    var e;
    n.setState({

        showFirstTooltip: !1
    }),
x = !0,
n.state.closeCallBack  &&  n.state.closeCallBack(),
null   == =  (e = n.tooltipRef)  ||  void 0   == =  e  ||  null   == =  (e = e.current)  ||  void 0   == =  e  ||  e.close()
},
n._handleMouseLeave = function() {

    var e = n.props.delayDisappearTime;
    e ? n.hoverTimer = setTimeout((function() {

        n._onMouseLeave()
    }), e) : n._onMouseLeave()
},
n._setChecked = function(e) {

    n.setState({

        checkStatus: e
    })
},
n._onClick = function() {

    n.props.isGroup  &&  n.onCheckClick(),
    n.props.onclick  &&  n.props.onclick()
},
n.onCheckClick = function() {

    var e = !0;
    "all"   == =  n.state.checkStatus  &&  (e = !1),
    n.onCheckChange(e)
},
n.onCheckChange = function(e) {

    var t = n.state.checkStatus,
    o = n.props,
    a = o.childItems,
    i = o.onchange,
    r = !1,
    l = "none";
    e  &&  (l = "all", r = !0),
    "half-checked"   == =  t  &&  (l = "all", r = !0),
    i  &&  i(r),
    a.forEach((function(e) {

        e.setChecked(r)
    })),
n.setState({

    checkStatus: l
})
},
n.getFolderChecked = function() {

    var e = n.state.checkStatus;
    return "all"   == =  e  ||  "none"  ! ==   e  &&  void 0
};
var o = e.hover,
a = e.checkStatus,
r = e.firstTooltip,
l = e.showTipBySignal,
s = e.isToolbarActive,
c = !0   == =  HSApp.Config.IS_TOOLBAR_SHOW_TOOLTIP ? "block" : "none";
return n.state = {

    hover: o,
    showDisplay: c,
    checkStatus: a,
    showFirstTooltip: !x  &&  !l  &&  r
},
n.hoverTimer = null,
n._isSubItemHovered = !1,
n._isMouseLeave = !1,
n._isToolbarActive = s,
n.tooltipRef = k(),
n._onMouseEnter = n._onMouseEnter.bind(n),
n._onMouseLeave = n._onMouseLeave.bind(n),
n._onSubMenuClick = n._onSubMenuClick.bind(n),
n._handleSubItemEnter = n._handleSubItemEnter.bind(n),
n._handleSubItemLeave = n._handleSubItemLeave.bind(n),
n
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e = this,
            t = this.props,
            n = t.isTopLevel,
            o = t.icon,
            a = t.iconhover,
            i = t.firstTooltip,
            r = t.toolTipSignalHook,
            l = t.showTipBySignal;
            n  &&  o  &&  ResourceManager.injectSVGImage(this._refIconImage), n  &&  a  &&  ResourceManager.injectSVGImage(this._refIconHoverImage), n  &&  l  &&  (this._signalHook = new HSCore.Util.SignalHook(this), this._signalHook.listen(r, (function(t) {

                var n = t.data  ||  {
                },
            o = n.tips,
            a = void 0   == =  o ? i : o,
            r = n.showTips,
            l = void 0   == =  r  ||  r,
            s = n.closeCallBack;
            e.setState({

                showFirstTooltip: l,
                customizedTips: a,
                closeCallBack: s
            })
    })))
}
}, {

key: "UNSAFE_componentWillReceiveProps",
value: function(e) {

    this._isToolbarActive = e.isToolbarActive, this.state.hover  &&  this._isPropChanged(e, "enable")  &&  this.setState({

        hover: !1
    }), "boolean"  ==  typeof e.hover  &&  this.setState({

    hover: e.hover
}), void 0  ! ==   e.checkStatus  &&  this.setState({

checkStatus: e.checkStatus
})
}
}, {

key: "_isPropChanged",
value: function(e, t) {

    return e[t]  ! ==   this.props[t]
}
}, {

key: "_isEnabled",
value: function() {

    return this.props.enable
}
}, {

key: "_onMouseEnter",
value: function() {

    var e = this.props,
    t = e.onMouseEnter,
    n = e.delayDisappearTime,
    o = e.showTipBySignal;
    if (n  &&  (clearTimeout(this.hoverTimer), this.hoverTimer = null), this._isEnabled()) {

        this._isMouseLeave = !1;
        var i = {

            hover: !0
        };
    o  ||  (i = {

        hover: !0,
        showFirstTooltip: !1
    }, x = !0), this.setState(function(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? b(Object(n), !0).forEach((function(t) {

        (0, a.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : b(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}({
}, i)), t  &&  t()
}
}
}, {

key: "_onMouseEnterForTextConfig",
value: function() {

    alert("test")
}
}, {

key: "_onMouseLeave",
value: function() {

    var e = this.props.onMouseLeave,
    t = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Guide);
    t  &&  t.showGuide()  ||  (this._isMouseLeave = !0, this._isSubItemHovered  ||  (this.state.hover  &&  this.setState({

        hover: !1
    }), e  &&  e()))
}
}, {

key: "_onSubMenuClick",
value: function(e) {

    var t = e.currentTarget;
    null  !=  t  &&  t.childElementCount  ||  this.setState({

        hover: !1
    })
}
}, {

key: "_handleSubItemEnter",
value: function() {

    this._isSubItemHovered = !0
}
}, {

key: "_handleSubItemLeave",
value: function() {

    var e = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Guide);
    e  &&  e.showGuide()  ||  (this._isSubItemHovered = !1, this._isMouseLeave  &&  this._handleMouseLeave())
}
}, {

key: "_dropdownLayout",
value: function(e) {

    var n = this;
    return e.map((function(e, o) {

        var a = e.data,
        i = "";
        switch (e.type) {

            case f.default.folder:
            i = React.createElement(t, {

                count: a.count,
                className: a.className,
                onMouseEnter: a.onMouseEnter,
                onMouseLeave: a.onMouseLeave,
                checkStatus: a.checkStatus,
                isGroup: a.isGroup,
                onchange: a.onchange,
                delayDisappearTime: a.delayDisappearTime,
                hover: a.hover,
                key: e.name,
                visible: a.visible,
                enable: a.enable,
                icon: a.icon,
                label: a.label,
                labelIcon: a.labelIcon,
                twoLClassName: "twolevelfolder",
                tooltip: a.tooltip,
                childItems: e.childItems,
                isPressed: a.isPressed,
                hasChildPressed: e.hasChildPressed,
                hasDot: e.hasBadgeDot,
                badge: a.badge,
                path: e.getPath(),
                textClassName: a.textClassName,
                hasWarning: e.hasWarning
            });
        break;
        case f.default.image:
        i = React.createElement(p.default, {

            key: e.name,
            visible: a.visible,
            enable: a.enable,
            label: a.label,
            tooltip: a.tooltip,
            isPressed: a.isPressed,
            badge: a.badge,
            onclick: a.onclick,
            path: e.getPath(),
            hotkey: a.hotkey,
            popover: a.popover,
            signalChanged: e.signalChanged,
            onMouseEnter: n._handleSubItemEnter,
            onMouseLeave: n._handleSubItemLeave,
            index: o
        });
    break;
    case f.default.checkbox:
    i = React.createElement(g.default, {

        key: e.name,
        visible: a.visible,
        enable: a.enable,
        label: a.label,
        isChecked: a.isChecked,
        tooltip: a.tooltip,
        onclick: e.click.bind(e),
        path: e.getPath(),
        hotkey: a.hotkey,
        signalChanged: e.signalChanged,
        checkHalfStatus: e.data.checkHalfStatus,
        changeDataOnly: e.setDataOnly.bind(e)
    });
break;
case f.default.radio:
i = React.createElement(m.default, {

    key: e.name,
    visible: a.visible,
    enable: a.enable,
    label: a.label,
    isChecked: a.isChecked,
    icon: a.icon,
    groupId: a.groupId,
    tooltip: a.tooltip,
    onclick: e.click.bind(e),
    path: e.getPath(),
    hotkey: a.hotkey,
    signalChanged: e.signalChanged
});
break;
case f.default.divider:
i = React.createElement(h.default, {

    visible: a.visible,
    key: e.name
});
break;
case f.default.button:
default:
i = React.createElement(d.default, {

    key: e.name,
    visible: a.visible,
    enable: a.enable,
    count: a.count,
    icon: a.icon,
    label: a.label,
    tooltip: a.tooltip,
    popover: a.popover,
    onclick: e.click.bind(e),
    isPressed: a.isPressed,
    badge: a.badge,
    showNew: a.showNew,
    hasDot: a.hasDot,
    showNewCallBack: a.showNewCallBack,
    signalChanged: e.signalChanged,
    path: e.getPath(),
    hotkey: a.hotkey,
    isShowIcon: a.isShowIcon,
    infoIcon: a.infoIcon,
    getBenefitAmount: a.getBenefitAmount,
    showMarketModal: a.showMarketModal
})
}
return i
}))
}
}, {

key: "renderFolderLabel",
value: function(e) {

    var t = this.props,
    n = t.isTopLevel,
    o = t.label,
    a = t.checkStatus,
    i = t.isGroup,
    r = t.tooltip,
    l = t.count,
    s = t.labelIcon;
    t.enable;
    return React.createElement("div", {

        className: e.join(" ")
    }, i  &&  React.createElement("input", {

    className: "toolbar-checkbox-input ".concat("half-checked"   == =  a ? "toolbar-checkbox-halfcheck" : ""),
    type: "checkbox",
    checked: this.getFolderChecked()
}), r ? React.createElement(y.Tooltip, {

title: r,
trigger: "move",
placement: "leftBottom",
color: "dark"
}, this.renderFolderContent(o, l, s)) : this.renderFolderContent(o, l, s), !n  &&  React.createElement(v.IconfontView, {

showType: "hs_xiao_danjiantou_you",
customStyle: {

    fontSize: "8px"
},
customClass: "moremenu"
}))
}
}, {

key: "renderFolderContent",
value: function(e, t, n) {

    return React.createElement("span", {

        className: "textonly"
    }, e, t  &&  React.createElement("div", {

    className: "count-badge count-badge-folder"
}), n  &&  React.createElement(v.Icons, {

type: n,
className: "label-icon"
}))
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    o = t.isTopLevel,
    a = t.visible,
    i = t.enable,
    r = t.isGroup,
    l = t.firstTooltip,
    s = t.className,
    c = t.label,
    u = t.lineType,
    d = t.textClassName,
    p = t.hiddenIcon,
    g = (t.iconhover, t.icon),
    m = t.isImg,
    h = t.bgImg,
    b = t.twoLClassName,
    _ = t.childItems,
    S = t.tooltip,
    w = t.dynamicTooltip,
    C = t.popover,
    k = t.isPressed,
    x = t.hasChildPressed,
    P = t.hasDot,
    E = t.badge,
    T = t.count,
    M = t.path,
    A = t.styleName,
    R = t.hasWarning,
    H = t.showNewCallBack,
    I = this.state,
    D = I.hover,
    O = I.showFirstTooltip,
    L = I.customizedTips,
    B = "toolBar_file"   == =  M ? ["toolitem toolfile"] : "toolBar_snapshot_render"   == =  M ? ["toolitem toolrender"] : ["toolitem"],
    F = k  ||  x;
    M  &&  B.push("".concat(M, "_item")), a  ||  B.push("hidden"), i  ||  B.push("disabled"), D  &&  B.push("hover"), h  &&  B.push("toolitem-bgimg");
    var N = React.createElement(v.IconfontView, {

        showType: g,
        isImg: m,
        customStyle: {

            fontSize: "20px"
        },
    customClass: "tool-icon-img-wrapper"
}),
z = React.createElement(v.IconfontView, {

    showType: h ? "hs_xiao_shijiantou_tuozhan-white" : "hs_xiao_shijiantou_tuozhan",
    customStyle: {

        fontSize: "6px"
    },
customClass: "triangleBottomRight"
}),
U = React.createElement(v.IconfontView, {

    showType: "hs_zhanshi_jingshi",
    customStyle: {

        color: "#D44D48",
        fontSize: "12px"
    },
customClass: "warningIcon"
});
F  &&  (B.push("pressed"), N = React.createElement(v.IconfontView, {

    showType: g,
    isImg: m,
    customStyle: {

        fontSize: "20px",
        color: "#396efe"
    },
customClass: "tool-icon-img-wrapper"
}), z = React.createElement(v.IconfontView, {

showType: "hs_xiao_shijiantou_tuozhan",
customStyle: {

    fontSize: "6px",
    color: "#396efe"
},
customClass: "triangleBottomRight"
})), u  &&  B.push("toolitem-lineone"), A  &&  B.push(A), p  &&  B.push("toolitem-lineone-hiddenIcon");
var V = ["moreoptions", "expandmenu"],
j = ["dropmenus"];
D  &&  j.push("dropmenusshow");
var W = ["tooltext"];
d  &&  W.push(d), r  &&  W.push("tooltext-group"), s  &&  j.push(s), b  &&  j.push(b), "twolevelfolder"   == =  b  &&  _  &&  W.push("two-level-folder-content-container"), _.some((function(e) {

    return e.type   == =  f.default.image
}))  &&  V.push("imageItems");
var G = React.createElement("div", {

    className: "toolicon",
    ref: function(t) {

        e._refIconContainer = t
    }
}, o  &&  N, o  &&  P  &&  React.createElement("div", {

className: "notificationdot"
}), R  &&  U, z);
C  &&  C instanceof Object ? G = React.createElement(HSApp.UI.Popover.Heavy, {

    placement: C.placement,
    trigger: C.trigger,
    delay: C.delay,
    delayOpen: C.delayOpen,
    delayClose: C.delayClose,
    imageUrl: C.imageUrl,
    videoUrl: C.videoUrl,
    text: C.text,
    showBtn: C.showBtn,
    onBtnClick: C.onBtnClick,
    btnText: C.btnText,
    linkText: C.linkText,
    linkUrl: C.linkUrl
}, React.createElement("div", null, React.createElement("div", {

className: "toolicon",
ref: function(t) {

    e._refIconContainer = t
}
}, o  &&  N, o  &&  P  &&  React.createElement("div", {

className: "notificationdot"
})))) : S  &&  "string"  ==  typeof S ? G = React.createElement(y.Tooltip, {

title: S,
trigger: "move",
placement: "rightBottom",
color: "dark"
}, React.createElement("div", null, React.createElement("div", {

className: "toolicon",
ref: function(t) {

    e._refIconContainer = t
}
}, o  &&  N, o  &&  P  &&  React.createElement("div", {

className: "notificationdot"
})))) : S  &&  S instanceof Object  &&  (G = React.createElement(HSApp.UI.Popover.Tooltip, {

placement: S.placement,
trigger: S.trigger,
title: S.title,
delay: S.delay,
delayOpen: S.delayOpen,
delayClose: S.delayClose
}, React.createElement("div", null, React.createElement("div", {

className: "toolicon",
ref: function(t) {

    e._refIconContainer = t
}
}, o  &&  P  &&  React.createElement("div", {

className: "notificationdot"
})))));
var q = [],
K = [];
["lv1", "lv2", "lv3"].forEach((function(t) {

    var n = [];
    _.forEach((function(e) {

        e.data  &&  e.data.catagory   == =  t  &&  n.push(e)
    })), n.length  &&  q.push(React.createElement("ul", {

    className: V.join(" "),
    onClick: e._onSubMenuClick
}, e._dropdownLayout(n)))
}));
var $ = [];
_.forEach((function(e) {

    e.data  &&  !e.data.catagory  &&  $.push(e)
})), $.length  &&  K.push(React.createElement("ul", {

className: V.join(" "),
onClick: this._onSubMenuClick
}, this._dropdownLayout($)));
var Z = {
},
X = "topLevelLabel-smart-text";
h  &&  (Z = {

    width: "100%",
    minWidth: "54px",
    borderRadius: "6px",
    backgroundImage: "url(".concat(h, ")"),
    backgroundSize: "cover",
    backgroundRepeat: "no-repeat"
}, X = "topLevelLabel-smart-text-white");
var Y = React.createElement("div", {

    className: "tool-item-inner",
    style: Z
}, React.createElement("div", {

className: j.join(" ")
}, q, K), o  &&  G, o  &&  (O  &&  (L  ||  l) ? React.createElement(y.Tooltip, {

overlayClassName: "tool-item-inner-tooltip",
ref: this.tooltipRef,
title: this.tooltipCanRemove(L  ||  l),
trigger: "new",
placement: "bottom"
}, React.createElement("span", {

className: F ? "topLevelLabel topLevelLabelActive" : "topLevelLabel",
style: {

    display: u ? "inline" : this.state.showDisplay
}
}, React.createElement(y.SmartText, {

className: X
}, c))) : React.createElement("span", {

className: F ? "topLevelLabel topLevelLabelActive" : "topLevelLabel",
style: {

    display: u ? "inline" : this.state.showDisplay
}
}, React.createElement(y.SmartText, {

className: X
}, c))), this.renderFolderLabel(W), E  &&  React.createElement("div", {

title: E.tooltip  ||  "",
className: "texticon text-img",
onClick: function() {

    E.onclick  &&  E.onclick()
}
}, React.createElement("img", {

alt: E.tooltip  ||  "",
"data-src": E.icon,
ref: function(t) {

    e._refBadgeImage = t
}
})), T  &&  o  &&  React.createElement("div", {

className: "count-badge count-badge-folder"
}), (null  ==  H ? void 0 : H())  &&  React.createElement("div", {

className: "new-icon"
}, React.createElement("img", {

src: n(321352)
})));
return w  &&  w instanceof Object  &&  w.isShow  &&  this._isToolbarActive  &&  (Y = React.createElement(HSApp.UI.Popover.Tooltip, {

    placement: w.placement,
    trigger: w.trigger,
    title: w.title,
    delay: w.delay,
    delayOpen: w.delayOpen,
    delayClose: w.delayClose,
    type: w.type,
    canRemove: w.canRemove,
    showDot: w.showDot
}, Y)), React.createElement("li", {

className: B.join(" "),
onMouseEnter: this._onMouseEnter,
onMouseLeave: this._handleMouseLeave,
onClick: this._onClick,
"data-toolbar-path": M
}, Y)
}
}])
}(C);
P.propTypes = {

    isTopLevel: u.default.bool,
    visible: u.default.bool.isRequired,
    enable: u.default.bool.isRequired,
    label: u.default.string.isRequired,
    icon: u.default.string.isRequired,
    tooltip: u.default.string.isRequired,
    childItems: u.default.array.isRequired,
    isPressed: u.default.bool,
    hasChildPressed: u.default.bool,
    hasDot: u.default.bool,
    badge: u.default.object,
    path: u.default.string.isRequired,
    hasWarning: u.default.bool,
    labelIcon: u.default.string
},
P.defaultProps = {

    isTopLevel: !1,
    isPressed: !1,
    hasChildPressed: !1,
    hasDot: !1,
    badge: void 0,
    hasWarning: !1
}
}
