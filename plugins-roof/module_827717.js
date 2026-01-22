/**
 * Module: module_827717
 * Original ID: 827717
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
u = n(304883),
c = a(n(526209)),
d = a(n(494309)),
p = a(n(681226));

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}(t.default = function(e) {

function t(e) {

    var n;
    return (0, r.default)(this, t), (n = f(this, t, [e]))._localStorage = new HSApp.Util.Storage("hsw.ezhome.plugin.persistence"), n.state = {

        childItems: []
    }, n._refresh = n.refresh.bind(n), n.showHelpBarRedDot = n.showHelpBarRedDot.bind(n), n.handleHelpbarClick = n.handleHelpbarClick.bind(n), n
}
return (0, l.default)(t, e), (0, o.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.props.signalRefreshHelpUi.listen(this._refresh), this.showHelpBarRedDot()
        }
}, {

key: "componentWillUnmount",
value: function() {

    this.props.signalRefreshHelpUi.unlisten(this._refresh)
}
}, {

key: "refresh",
value: function() {

    this.forceUpdate()
}
}, {

key: "setShowRedDot",
value: function(e, t) {

    var n = this,
    a = !1;
    return e.childItems.map((function(r) {

        if (r.data  &&  r.data.showRedDotKey) {

            var o = r.data.showRedDotKey,
            i = Object.keys(t);
            i.includes(o) ? (r.data.showRedDot = i[o], a = i[o]  ||  a) : n._localStorage.get(o) ? r.data.showRedDot = !1 : (r.data.showRedDot = !0, a = !0)
        }
    return e.data.showRedDot = a, r.childItems  &&  r.childItems.length  &&  n.setShowRedDot(r, t), r
}))
}
}, {

key: "showHelpBarRedDot",
value: function() {

    var e = this,
    t = this.props.helpbar.getRoot();
    NWTK.mtop.MemberGrade.showHelpBarRedDot().then((function(n) {

        if (n  &&  n.ret[0].includes("SUCCESS")  &&  n.data) {

            if (n.data) {

                var a = e.setShowRedDot(t, n.data);
                e.setState({

                    childItems: a
                })
        }
} else e.setState({

childItems: t.childItems
})
})).catch((function(n) {

e.setState({

    childItems: t.childItems
})
}))
}
}, {

key: "handleHelpbarClick",
value: function() {

    this.showHelpBarRedDot()
}
}, {

key: "render",
value: function() {

    var e = this.state.childItems;
    return React.createElement("div", {

        className: "helpbar",
        onClick: this.handleHelpbarClick
    }, e.map((function(e) {

    var t = e.data,
    n = t.enable,
    a = t.badge,
    r = t.visible,
    o = t.showRedDot,
    i = t.onclick,
    s = "";
    switch (e.type) {

        case p.default.folder:
        s = React.createElement(d.default, {

            key: e.name,
            enable: n,
            visible: r,
            badge: a,
            icon: t.icon,
            label: t.label,
            childItems: e.childItems,
            isPressed: t.isPressed,
            hasChildPressed: e.hasChildPressed,
            hasDot: e.hasBadgeDot,
            path: e.getPath(),
            showRedDot: o,
            showNew: t.showNew,
            countNumber: t.countNumber,
            onClick: i
        });
    break;
    case p.default.button:
    default:
    s = React.createElement(Button, {

        key: e.name,
        enable: n,
        badge: a,
        signalChanged: e.signalChanged,
        icon: t.icon,
        label: t.label,
        popover: t.popover,
        onclick: t.onclick,
        width: t.width,
        isPressed: t.isPressed,
        path: e.getPath(),
        hotkey: t.hotkey,
        customTip: t.customTip,
        hasDot: t.hasDot,
        showRedDot: o,
        showNew: t.showNew,
        countNumber: t.countNumber
    })
}
return s
})))
}
}])
}(u.Component)).propTypes = {

helpbar: c.default.object.isRequired
}
}
