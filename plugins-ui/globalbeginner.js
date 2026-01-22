/**
 * Module: GlobalBeginner
 * Original ID: 233252
 * Exports: GlobalBeginner
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.GlobalBeginner = void 0;
var o = i(n(796219)),
a = i(n(751224)),
r = i(n(684190)),
s = i(n(999944)),
l = i(n(126007)),
c = i(n(474653)),
u = i(n(690294)),
d = i(n(304883)),
p = n(538639),
h = n(900616);

function f(e, t, n) {

    return t = (0, c.default)(t),
    (0, l.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, c.default)(e).constructor) : t.apply(e, n))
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
}
n(168838);
var m = d.default.createElement(h.LoadingOutlined, {

    style: {

        fontSize: 48
    },
spin: !0
});
t.GlobalBeginner = function(e) {

    function t(e) {

        var n;
        return (0, r.default)(this, t),
        (n = f(this, t, [e])).state = {

            visible: !0,
            loading: !0
        },
    n.onLoad = n.onLoad.bind(n),
    n.show = n.show.bind(n),
    n.hide = n.hide.bind(n),
    n.messageListener = n.messageListener.bind(n),
    n
}
return (0, u.default)(t, e),
(0, s.default)(t, [{

        key: "componentDidMount",
        value: function() {

            var e = this;
            window.addEventListener("message", this.messageListener, !1), setTimeout((function() {

                e.onLoad()
            }), 2e3)
    }
}, {

key: "componentWillUnmount",
value: function() {

    window.removeEventListener("message", this.messageListener, !1)
}
}, {

key: "messageListener",
value: function(e) {

    if (e.data) {

        var t = e.data,
        n = t.eType,
        i = t.eData;
        switch (n) {

            case "closeIframe":
            this.hide();
            break;
            case "openPayUrl":
            i  &&  i.approveUrl  &&  ($.cookie("paidSuccessOpenPopup", "beginnerPopup", {

                expires: 1,
                domain: ".homestyler.com"
            }), location.href = i.approveUrl);
        break;
        case "newDocument":
        this.newDocument();
        break;
        case "startGuide":
        this.startGuideNoRefresh(i)
    }
}
}
}, {

key: "newDocument",
value: function() {

    this.hide();
    var e = document.querySelector("#renderImageBrowser .ribpCommonHeader .back-button");
    e  &&  e.click(), setTimeout((function() {

        var e = document.querySelector("#renderImageBrowser .ribpGridHeader .back-container");
        e  &&  e.click()
    }), 10);
var t = HSApp.App.getApp().pluginManager.getPlugin("hsw.plugin.render.Plugin");
t  &&  t.exitRenderEnvironment();
var n = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.Welcome);
n  &&  (n.close(), n.showWelcomeTemplate());
var i = {

    guide: "",
    hasAssetid: ""
},
o = HSApp.Util.Url.replaceParamsInUrl(i);
HSApp.Util.Url.addWindowHistoryState("newdesign", "", o)
}
}, {

key: "startGuideNoRefresh",
value: (n = (0, a.default)(o.default.mark((function e() {

    var t, n, i, a, r, s, l, c = arguments;
    return o.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return t = c.length > 0  &&  void 0  ! ==   c[0] ? c[0] : {
            }, n = HSApp.App.getApp(), i = n.pluginManager.getPlugin(HSFPConstants.PluginType.Guide), !adskUser.userIdentity  &&  t.purpose  &&  (adskUser.userIdentity = t.purpose), a = HSApp.Util.Url.getQueryStrings(), a = Object.assign(a, {

            guide: "restart",
            hasAssetId: "true",
            guidetype: "tip"
        }), r = HSApp.Util.Url.replaceParamsInUrl(a), HSApp.Util.Url.addWindowHistoryState("guidetype", "tip", r), e.next = 1, i.copyDesign(!0);
    case 1:
    s = e.sent, null  ==  (l = n.pluginManager.getPlugin(HSFPConstants.PluginType.Persistence))  ||  l.OpenDesignHandler.loadDesignData(s, adskUser.sid), this.hide(), i.restartGuide();
    case 2:
    case "end":
    return e.stop()
}
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "show",
value: function() {

    this.setState({

        visible: !0
    })
}
}, {

key: "hide",
value: function() {

    this.setState({

        visible: !1
    }), this.props.onCloseHandler()
}
}, {

key: "onLoad",
value: function() {

    this.setState({

        loading: !1
    })
}
}, {

key: "render",
value: function() {

    var e = this.state,
    t = e.visible,
    n = e.loading,
    i = "https://".concat(HSApp.Config.EZHOME_HOST, "/beginnerguide?source=3d&screen=").concat(this.props.size, "&uid=").concat(adskUser.uid);
    return t  &&  d.default.createElement("div", {

        className: "beginner-iframe-wrapper ".concat(this.props.size)
    }, n  &&  d.default.createElement("div", {

    className: "beginner-loading-wrapper"
}, d.default.createElement(p.Spin, {

size: "large",
indicator: m,
spinning: n
})), d.default.createElement("iframe", {

className: "beginner-iframe",
src: i,
onError: this.onLoad,
onLoad: this.onLoad
}))
}
}]);
var n
}(d.default.Component)
}
