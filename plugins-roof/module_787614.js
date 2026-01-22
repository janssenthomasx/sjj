/**
 * Module: module_787614
 * Original ID: 787614
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(796219)),
o = a(n(751224)),
i = a(n(797560)),
s = a(n(684190)),
l = a(n(999944)),
u = a(n(126007)),
c = a(n(474653)),
d = a(n(690294)),
p = n(500992),
f = n(678797),
g = a(n(136309));

function h(e, t) {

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

function v(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? h(Object(n), !0).forEach((function(t) {

        (0, i.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : h(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function m(e, t, n) {

    return t = (0, c.default)(t),
    (0, u.default)(e, y() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
var S = function(e) {

    function t(e) {

        var n;
        return (0, s.default)(this, t),
        (n = m(this, t, [e])).findInboxHint = function() {

            var e = n.state.inboxHints;
            if (null  !=  e  &&  e.length) {

                var t = e.find((function(e) {

                    return n.checkShowPopover(e)
                }));
            if (n.setState(v(v({
            }, n.state), {
        }, {

        inboxHint: t,
        showPopover: !!t
    })), t) HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Pageheader, "notice_inboxbubble_expose_event", {

    source_page: (null  ==  t ? void 0 : t.sourcePage)  ||  (null  ==  t ? void 0 : t.titleMdsKey)
})
} else n.setState(v(v({
}, n.state), {
}, {

showPopover: !1
}))
},
n.state = {

    isLogin: e.isLogin,
    unreadNum: 0,
    inboxHint: void 0,
    inboxHints: [],
    alertTime: 1,
    showPopover: !1
},
e.signalChanged  &&  e.signalChanged.listen((function(e) {

    n.setState(e.data, (function() {

        e.data  &&  e.data.isLogin  &&  n.getUnreadNum()
    }))
})),
n.getUnreadNum = n.getUnreadNum.bind(n),
n.handleClick = n.handleClick.bind(n),
n.checkShowPopover = n.checkShowPopover.bind(n),
n
}
return (0, d.default)(t, e),
(0, l.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e = this;
            "restart"  ! ==   HSApp.Util.Url.getQueryStrings().guide  &&  setInterval((function() {

                e.getUnreadNum.bind(e)()
            }), 18e4)
    }
}, {

key: "checkShowPopover",
value: function(e) {

    var t = this,
    n = e.startTime,
    a = void 0   == =  n ? 0 : n,
    r = e.endTime,
    o = void 0   == =  r ? 0 : r,
    i = e.titleMdsKey,
    s = e.frequency,
    l = e.createTime,
    u = e.validityTime,
    c = e.ltTimeAlterRemind,
    d = Date.now(),
    p = !1,
    f = d > a  &&  d < o;
    if (u  &&  l) {

        var g = 1e3 * u - (d - l);
        if (g > 0  &&  (p = !0, c)) {

            var h = g - 1e3 * c;
            h > 0  &&  setTimeout((function() {

                t.setState({

                    inboxHint: e,
                    alertTime: 2,
                    showPopover: !0
                })
        }), h)
}
} else p = f;
var v = 1440;
if (s  &&  s.length) {

    var m = s.find((function(e) {

        return "perMinute"   == =  e.code
    }));
v = m  &&  m.value  ||  v
}
var y = "".concat(i  ||  "hs_inbox_hint", "_").concat(adskUser.memberId),
S = Number(localStorage.getItem(y)  ||  0);
return p  &&  d - S  >=  6e4 * v
}
}, {

key: "getUnreadNum",
value: (n = (0, o.default)(r.default.mark((function e() {

    var t = this;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            this.state.isLogin  &&  NWTK.mtop.News.getNewsUnreadnum({

                data: {

                    channel: "tool"
                }
        }).then(function() {

        var e = (0, o.default)(r.default.mark((function e(n) {

            var a, o, i, s, l, u, c, d;
            return r.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    if (n  &&  n.data  &&  n.ret[0].includes("SUCCESS")) {

                        e.next = 1;
                        break
                    }
                return e.abrupt("return");
                case 1:
                return o = n.data.data.data, i = o.event, s = void 0   == =  i ? 0 : i, l = o.inboxHints, e.next = 2, NWTK.mtop.News.getNewComment({

                    data: {

                        category: "ACTIVITY",
                        clientInfo: JSON.stringify({

                            platform: "web",
                            language: "en_US"
                        })
                }
        });
    case 2:
    u = e.sent, c = (null  ==  u  ||  null   == =  (a = u.data)  ||  void 0   == =  a ? void 0 : a.totalCount)  ||  0, d = Number(c + s)  ||  0, t.setState(v(v({
    }, t.state), {
}, {

inboxHints: l,
unreadNum: d
}), (function() {

t.findInboxHint()
}));
case 3:
case "end":
return e.stop()
}
}), e)
})));
return function(t) {

    return e.apply(this, arguments)
}
}()).catch((function(e) {
}));
case 1:
case "end":
return e.stop()
}
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "handleClick",
value: function() {

    this.setState({

        unreadNum: 0
    }), window.open(HSApp.PartnerConfig.MESSAGECENTER_URL, "_blank", "noopener=yes, noreferrer=yes"), HSApp.Util.EventTrack.instance().track(HSApp.Util.EventGroupEnum.Pageheader, "notice_icon_clk_event")
}
}, {

key: "hidePopover",
value: function() {

    var e, t = "".concat((null   == =  (e = this.state.inboxHint)  ||  void 0   == =  e ? void 0 : e.titleMdsKey)  ||  "hs_inbox_hint", "_").concat(adskUser.memberId);
    localStorage.setItem(t, String(Date.now())), this.findInboxHint()
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state,
    n = t.unreadNum,
    a = t.inboxHint,
    r = t.showPopover,
    o = t.alertTime;
    return React.createElement("div", {

        className: "notification-content",
        onClick: function() {

            return e.handleClick()
        }
}, React.createElement(p.Tooltip, {

placement: "bottom",
overlayClassName: "tooltip-notification",
title: ResourceManager.getString("toolbar_messages"),
color: "dark"
}, React.createElement("div", null, React.createElement(f.IconfontView, {

showType: "hs_xian_xinxi",
customStyle: {

    fontSize: "20px"
},
clickColor: "#396EFE",
customClass: "notification-icons"
}))), !!n  &&  React.createElement("span", {

className: "unrend-num"
}, n > 99 ? "99+" : n), !!a  &&  r  &&  React.createElement(g.default, {

inboxHint: a,
alertTime: o,
hidePopover: this.hidePopover.bind(this)
}))
}
}]);
var n
}(React.Component);
t.default = function() {

    return (0, l.default)((function e(t, n) {

        (0, s.default)(this, e), this.order = void 0, this.signalChanged = void 0, this._signinPlugin = void 0, this._signalHook = void 0, this.order = 950, this.signalChanged = new HSCore.Util.Signal(this), this._signinPlugin = n["hsw.plugin.signin.Plugin"], this._signalHook = new HSCore.Util.SignalHook(this), this._signalHook.listen(this._signinPlugin.signals.signalSigninSucceeded, this.notifyStatusChanged)
    }), [{

        key: "notifyStatusChanged",
        value: function(e) {

            this.signalChanged.dispatch({

                isLogin: adskUser.isLogin()
            })
    }
}, {

key: "getRenderItem",
value: function() {

    return React.createElement(S, {

        isLogin: adskUser.isLogin(),
        signalChanged: this.signalChanged
    })
}
}])
}()
}
