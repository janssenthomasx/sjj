/**
 * Module: FeedbackEntry
 * Original ID: 398073
 * Exports: FeedbackEntry
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FeedbackEntry = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294)),
c = i(n(526209)),
u = n(500992);
n(612286);
var d = i(n(428522)),
p = n(678797),
h = n(55766);

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
React.Component;
(t.FeedbackEntry = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t), (n = f(this, t, [e])).state = void 0, n.changePosition = void 0, n.draggable = void 0, n.callback = void 0, n.changeToolTipToShow = function(e) {

            n.state.canControl  &&  n.setState({

                isShowToolTip: e
            })
    }, n.changeSvgToHigh = function(e) {

    n.state.canControl  &&  n.setState({

        isHighSvg: e
    })
}, n.handleCloseTooltip = function() {

n.setState({

    canControl: !0,
    isShowToolTip: !1,
    isHighSvg: !1
})
}, n.hideFeedbackEntry = function(e) {

e  &&  e.stopPropagation(), n.setState({

    isShowFeedbackEntry: !1
})
}, n.handleDragStart = function(e) {

if (n.draggable) {

    var t = e.clientX,
    i = e.clientY,
    o = n.refs.feedbackEntry.offsetLeft,
    a = n.refs.feedbackEntry.offsetTop;
    n.callback = function(e) {

        var r = e.clientX - t,
        s = e.clientY - i;
        n.refs.feedbackEntry.style.left = "".concat(o + r, "px"), n.refs.feedbackEntry.style.top = "".concat(a + s, "px"), e.stopPropagation(), e.preventDefault()
    }, document.body.addEventListener("mousemove", n.callback), n.draggable = !1
}
}, n.handleDragEnd = function() {

document.body.removeEventListener("mousemove", n.callback), n.draggable = !0
}, n.state = {

isShowToolTip: !0,
canShowInUIStage: !0,
isShowFeedbackEntry: !0,
isHighSvg: !0,
canControl: !1,
isFeedbackHover: !1
}, n.changePosition = _.debounce(n._changePosition.bind(n), 100), n.draggable = !0, n
}
return (0, l.default)(t, e), (0, a.default)(t, [{

        key: "_changePosition",
        value: function() {

            var e = this.refs.feedbackEntry,
            t = e.clientWidth,
            n = void 0   == =  t ? 0 : t,
            i = e.clientHeight,
            o = void 0   == =  i ? 0 : i,
            a = e.offsetLeft,
            r = void 0   == =  a ? 0 : a,
            s = e.offsetTop,
            l = void 0   == =  s ? 0 : s,
            c = e.style,
            u = void 0   == =  c ? {
            } : c,
        d = document.body,
        p = d.clientWidth,
        h = void 0   == =  p ? 0 : p,
        f = d.clientHeight,
        g = void 0   == =  f ? 0 : f,
        m = g - o - l;
        h - n - r < 0  &&  (u.left = "".concat(h - n - 20, "px")), m < 0  &&  (u.top = "".concat(g - o - 20, "px"))
    }
}, {

key: "componentDidMount",
value: function() {

    window.addEventListener("resize", this.changePosition)
}
}, {

key: "componentWillUnmount",
value: function() {

    window.removeEventListener("resize", this.changePosition)
}
}, {

key: "setCanShowInUILevel",
value: function(e) {

    this.setState({

        canShowInUIStage: e
    })
}
}, {

key: "showFeedbackEntry",
value: function() {

    this.setState({

        isShowFeedbackEntry: !0
    })
}
}, {

key: "toggleAliXiaomi",
value: function(e) {

    $(".alicare-dialog-customized").click(), HSApp.App.getApp().userTrackLogger.push("help.xiaomi", {

        description: "设计家小蜜",
        activeSectionName: !0   == =  e ? "工具栏" : "右下角反馈",
        activeSection: e ? HSApp.Util.EventGroupEnum.Toolbar : HSApp.Util.EventGroupEnum.Feedback,
        clicksRatio: {

            id: "helpBar_xiaomi",
            name: ResourceManager.getString("toolbar_help_xiaomi")
        }
})
}
}, {

key: "onFeedBackEnter",
value: function() {

    this.state.isFeedbackHover  ||  this.setState({

        isFeedbackHover: !0
    })
}
}, {

key: "onFeedBackLeave",
value: function() {

    this.state.isFeedbackHover  &&  this.setState({

        isFeedbackHover: !1
    })
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state.isShowFeedbackEntry ? "" : " hide";
    if (!this.state.canShowInUIStage) return null;
    var n = "fp"   == =  HSApp.Config.TENANT  &&  !this.props.surveyUrl,
    i = [{

            key: "xiaomi",
            text: "feedback_service",
            hide: (0, h.isHXRR)()  ||  "fp"   == =  HSApp.Config.TENANT,
            click: function() {

                return e.toggleAliXiaomi()
            }
    }, {

    key: "survey",
    text: "feedback_survey",
    hide: !this.props.surveyUrl,
    click: function() {

        window.open("".concat(e.props.surveyUrl, "?uid=").concat(adskUser.uid), "_blank", "noopener=yes, noreferrer=yes")
    }
}, {

key: "feedback",
text: "plugin_feedback_name",
click: function(t) {

    return e.props.onclicked(t)
}
}].filter((function(e) {

return !e.hide
}));
return React.createElement("div", {

    className: "feedback"
}, React.createElement("div", {

ref: "feedbackEntry",
className: "feedback-entry" + t,
onMouseDown: this.handleDragStart,
onMouseUp: this.handleDragEnd
}, React.createElement("div", {

className: "feedback-icon"
}, "fp"   == =  HSApp.Config.TENANT ? React.createElement(u.Tooltip, {

placement: "top",
title: ResourceManager.getString("plugin_feedback_name"),
trigger: "hover",
color: "dark"
}, React.createElement("div", null, React.createElement(p.IconfontView, {

customClass: "icon-feedback-close",
showType: "hs_xiao_shanchu",
customStyle: {

    color: "rgba(255, 255, 255, 0.6)",
    fontSize: "10px"
},
hoverColor: "#fff",
clickColor: "#fff",
iconOnclick: this.hideFeedbackEntry
}), React.createElement(p.IconfontView, {

showType: "hs_zhanshi_feedback",
customStyle: {

    fontSize: "44px"
}
}), React.createElement(p.IconfontView, {

customClass: "icon-feedback",
showType: "hs_mian_moxingshenqing",
customStyle: {

    color: "#fff",
    fontSize: "20px"
},
iconOnclick: function(t) {

    t.stopPropagation(), e.props.onclicked()
}
}))) : React.createElement(p.IconfontView, {

showType: "hs_zhanshi_kefu",
customStyle: {

    color: "#1C1C1C",
    fontSize: "36px"
},
customBgStyle: {

    background: "rgba(28, 28, 28, 0.1)"
},
hoverColor: "#396EFE",
clickColor: "#396EFE",
hoverBgColor: "rgba(28, 28, 28, 0.1)",
bgExtendSize: 8
})), !n  &&  React.createElement("ul", {

className: "feedback-btns"
}, i.map((function(e, t) {

return React.createElement(React.Fragment, null, t > 0  &&  React.createElement("hr", {

    className: "feedback-divider"
}), React.createElement("li", {

className: "feedback-item",
onClick: e.click
}, ResourceManager.getString(e.text)))
})))))
}
}])
}(React.Component)).propTypes = {

title: c.default.string,
onclicked: c.default.func
}
}
