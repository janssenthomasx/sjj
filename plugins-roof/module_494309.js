/**
 * Module: module_494309
 * Original ID: 494309
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = a(n(526209)),
c = a(n(721205)),
d = a(n(331260)),
p = a(n(468428)),
f = a(n(681226)),
g = (a(n(212746)), a(n(806526)), n(500992));

function h(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
var m = React.Component,
y = "language_switch_new_tooltip",
S = t.default = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = h(this, t, [e])).closeToolTip = function() {

            var e;
            localStorage.setItem(y, "true"),
            null   == =  (e = n.tooltipRef)  ||  void 0   == =  e  ||  null   == =  (e = e.current)  ||  void 0   == =  e  ||  e.close()
        },
    n.tooltipCanRemove = function() {

        return React.createElement("div", {

            className: "tool-tip-area"
        }, React.createElement("div", {

        className: "tool-tip-title"
    }, ResourceManager.getString("usersetting_switch_language_tooltip")), React.createElement(g.IconfontView, {

    showType: "hs_xian_guanbi",
    iconOnclick: n.closeToolTip.bind(n),
    customStyle: {

        fontSize: "14px",
        color: "rgba(255, 255, 255, 0.3)"
    }
}))
},
n.state = {

    hover: !1,
    iconHover: !1,
    isGuide: "restart"   == =  HSApp.Util.Url.getQueryStrings().guide
},
n._isSubItemHovered = !1,
n._isMouseLeave = !1,
n._tooltip = null,
n._onMouseEnter = n._onMouseEnter.bind(n),
n._onMouseLeave = n._onMouseLeave.bind(n),
n._onSubMenuClick = n._onSubMenuClick.bind(n),
n._handleSubItemEnter = n._handleSubItemEnter.bind(n),
n._handleSubItemLeave = n._handleSubItemLeave.bind(n),
n.tooltipCanRemove = n.tooltipCanRemove.bind(n),
n.folderClick = n.folderClick.bind(n),
n.tooltipRef = React.createRef(),
n
}
return (0, l.default)(t, e),
(0, o.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            this.state.hover  &&  this._isPropChanged(e, "enable")  &&  this.setState({

                hover: !1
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

    this._isEnabled()  &&  (this._isMouseLeave = !1, this.setState({

        hover: !0
    }))
}
}, {

key: "_onMouseLeave",
value: function() {

    this._isMouseLeave = !0, this._isSubItemHovered  ||  this.state.hover  &&  this.setState({

        hover: !1
    })
}
}, {

key: "_onSubMenuClick",
value: function() {

    this._isEnabled()  &&  this.setState({

        hover: !1
    })
}
}, {

key: "folderClick",
value: function() {

    "function"  ==  typeof this.props.onClick  &&  this.props.onClick()
}
}, {

key: "_handleSubItemEnter",
value: function() {

    this._isSubItemHovered = !0
}
}, {

key: "_handleSubItemLeave",
value: function() {

    this._isSubItemHovered = !1, this._isMouseLeave  &&  this._onMouseLeave()
}
}, {

key: "render",
value: function() {

    var e = this.props,
    n = e.enable,
    a = e.label,
    r = e.visible,
    o = (e.icon, e.childItems),
    i = e.isPressed,
    s = e.hasChildPressed,
    l = e.path,
    u = e.showRedDot,
    h = this.state,
    v = h.hover,
    m = (h.iconHover, h.isGuide),
    S = ["helpitem"];
    r  ||  S.push("hidden"), n  ||  S.push("disabled"), v  &&  S.push("hover"), (i  ||  s)  &&  S.push("actived");
    var b = ["moreoptions"],
    _ = ["moreoptions"];
    v  &&  (b.push("expandmenu"), _.push("expandmenu"));
    var C = HSApp.Util.Url.getQueryStrings(),
    k = C.env,
    P = C.taobaoId,
    w = C.reenterurl;
    k  &&  P  &&  w  &&  (b.push("ihomeversion"), _.push("ihomeversion"));
    var M = "";
    o.some((function(e) {

        return e.type   == =  f.default.searchbox
    }))  &&  (M = React.createElement("ul", {

    className: _.join(" "),
    onClick: this._onSubMenuClick
}, o.map((function(e, t) {

var n = e.data,
a = "";
if (e.type   == =  f.default.searchbox) a = React.createElement(p.default, {

    key: e.name,
    enable: n.enable,
    label: n.label,
    isPressed: n.isPressed
});
return a
}))), b.push("bottommoreoptions"));
var x = 0,
H = !1,
R = React.createElement(g.IconfontView, {

    showType: "fp"   == =  HSApp.Config.TENANT ? "hs_xian_shezhi" : "hs_mian_bangzhu",
    customStyle: {

        fontSize: "20px",
        color: "#1c1c1c"
    },
customClass: "helpicon"
}),
E = "true"  ! ==   localStorage.getItem(y);
return "fp"  ! ==   HSApp.Config.TENANT  ||  !E  ||  v  ||  m  ||  (R = React.createElement(g.Tooltip, {

    overlayClassName: "switch-language-tool-tip",
    placement: "bottom",
    trigger: "new",
    title: this.tooltipCanRemove(),
    ref: this.tooltipRef,
    getPopupContainer: function(e) {

        return e.parentElement
    }
}, R)), React.createElement("li", {

className: S.join(" "),
onMouseEnter: this._onMouseEnter,
onMouseLeave: this._onMouseLeave,
"data-helpbar-path": l,
onClick: this.folderClick
}, M, React.createElement("ul", {

className: b.join(" "),
onClick: this._onSubMenuClick
}, o.map((function(e, n) {

var a = e.data;
a.countNumber > x  &&  (x = a.countNumber), a.showNew  &&  (H = a.showNew);
var r = "";
switch (e.type) {

    case f.default.folder:
    r = React.createElement(t, {

        key: e.name,
        visible: a.visible,
        enable: a.enable,
        icon: a.icon,
        label: a.label,
        childItems: e.childItems,
        isPressed: a.isPressed,
        hasChildPressed: e.hasChildPressed,
        badge: a.badge,
        path: e.getPath(),
        showRedDot: a.showRedDot
    });
break;
case f.default.divider:
r = React.createElement(d.default, {

    key: e.name,
    visible: a.visible
});
break;
case f.default.button:
default:
r = React.createElement(c.default, {

    key: e.name,
    visible: a.visible,
    enable: a.enable,
    icon: a.icon,
    label: a.label,
    popover: a.popover,
    onclick: a.onclick,
    isPressed: a.isPressed,
    badge: a.badge,
    signalChanged: e.signalChanged,
    path: e.getPath(),
    hotkey: a.hotkey,
    showRedDot: a.showRedDot,
    countNumber: a.countNumber,
    showNew: a.showNew
})
}
return r
}))), R, a  &&  React.createElement("span", {

className: "topLevelLabel"
}, a), !x  &&  (u  ||  H)  &&  React.createElement("span", {

className: "help-red-dot"
}), !!x  &&  React.createElement("span", {

className: "count-number"
}, x))
}
}])
}(m);
S.propTypes = {

    enable: u.default.bool.isRequired,
    visible: u.default.bool.isRequired,
    label: u.default.string.isRequired,
    icon: u.default.string.isRequired,
    childItems: u.default.array.isRequired,
    isPressed: u.default.bool,
    hasChildPressed: u.default.bool,
    badge: u.default.object,
    path: u.default.string.isRequired,
    showRedDot: u.default.bool
},
S.defaultProps = {

    visible: !0,
    isPressed: !1,
    hasChildPressed: !1,
    badge: void 0
}
}
