/**
 * Module: BallonTip
 * Original ID: 485164
 * Exports: BallonTipWrapper, BallonTips
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.BallonTipWrapper = l,
t.BallonTips = function(e) {

    e.type;
    var t = e.data[0],
    n = (0, a.useRemindModalContext)(),
    s = n.close,
    c = n.checkTeaching,
    u = (0, i.useTheme)(),
    d = "teaching-black"   == =  u ? "light" : "black";
    return React.createElement(l, {

        theme: u
    }, React.createElement("div", {

    className: "ballon-tip-content"
}, React.createElement("div", {

className: "ballon-tip-word",
onClick: function() {

    null  ==  c  ||  c(t)
}
}, React.createElement("span", null, ResourceManager.getString("plugin_teaching_click_check")), React.createElement("span", {

className: "word-title"
}, "【", t.function, "】"), React.createElement("span", null, ResourceManager.getString("plugin_teaching_article"))), React.createElement(r.NotRemind, {

theme: d,
className: "ballon-not-remind"
}), React.createElement("div", {

className: "ballon-tip-close",
onClick: function() {

    null  ==  s  ||  s()
}
}, React.createElement(o.Icons, {

type: "hs_xian_guanbi"
}))))
};
var o = n(500992),
a = n(685904);
n(936778);
var i = n(806794),
r = n(68034);

function l(e) {

    var t = e.theme,
    n = e.children;
    return React.createElement("div", {

        className: "ballon-tip-wrapper ".concat(t)
    }, n)
}
}
