/**
 * Module: Folder
 * Original ID: 523256
 * Exports: Folder
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Folder = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294)),
c = i(n(304883)),
u = n(500992),
d = n(824596),
p = n(808185);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
n(154466);
t.Folder = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = g(this, t, [e]))._onMouseEnter = function() {

            n.setState({

                hover: !0
            })
    },
n._onMouseLeave = function() {

    n.state.hover  &&  n.setState({

        hover: !1
    })
},
n._onSubMenuClick = function(e) {

    var t = n.props.childItems,
    i = (null  ==  t ? void 0 : t[e])  ||  {
    },
a = i.disabled,
o = i.onClick;
a  ||  null  ==  o  ||  o(),
n.setState({

    hover: !1
})
},
n.renderList = function() {

    var e = n.props,
    i = e.childItems,
    a = e.theme,
    o = n.state.hover,
    r = "dropdown " + a,
    l = i.map((function(e, i) {

        var o, r = e.type,
        l = e.label,
        s = e.showRedDot,
        u = e.className,
        g = e.visible,
        h = e.onClick,
        f = e.enable,
        m = e.disabled,
        v = e.childItems,
        y = a ? "cli " + a : "cli light";
        switch (r) {

            case "folder":
            o = c.default.createElement(t, {

                childItems: v,
                label: l,
                showRedDot: s,
                className: u,
                visible: g,
                onClick: h,
                enable: f
            });
        break;
        case "divider":
        o = c.default.createElement(p.Divider, {

            className: u,
            visible: g
        });
    break;
    default:
    o = c.default.createElement(d.Button, {

        label: l,
        showRedDot: s,
        className: u,
        visible: g,
        onClick: h,
        disabled: m
    })
}
return c.default.createElement("li", {

    className: "user-info-folder-cli ".concat(y),
    onClick: function() {

        return n._onSubMenuClick(i)
    }
}, o)
}));
return c.default.createElement("ul", {

    className: "user-info-folder-wrapper ".concat(r, " ").concat(o  &&  "dropdownshow")
}, l)
},
n.state = {

    hover: !1
},
n
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "render",
        value: function() {

            var e = this.props,
            t = e.className,
            n = e.onClick,
            i = e.label,
            a = e.theme;
            return c.default.createElement("div", {

                onMouseEnter: this._onMouseEnter,
                onMouseLeave: this._onMouseLeave,
                className: "login-folder ".concat(a, " ").concat(t)
            }, c.default.createElement("a", {

            onClick: n,
            className: "login-folder-text"
        }, c.default.createElement("span", null, ResourceManager.getString(i)), c.default.createElement(u.Icons, {

        type: "hs_xiao_danjiantou_you",
        style: {

            fontSize: "8px"
        },
    className: "helpicon-".concat(a)
})), this.renderList())
}
}])
}(c.default.Component)
}
