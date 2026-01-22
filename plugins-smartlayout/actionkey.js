/**
 * Module: ActionKey
 * Original ID: 30397
 * Exports: CardTooltip, ActionKey
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CardTooltip = t.ActionKey = void 0;
var a = o(n(304883)),
i = n(500992);
n(726708);
t.ActionKey = function(e) {

    return e[e.Delete = 0] = "Delete",
    e[e.Download = 1] = "Download",
    e[e.Share = 2] = "Share",
    e[e.Mark = 3] = "Mark",
    e[e.Generate = 4] = "Generate",
    e[e.Upgrade = 5] = "Upgrade",
    e[e.FeedBack = 6] = "FeedBack",
    e
}({
}),
t.CardTooltip = function(e) {

    return a.default.createElement("div", {

        className: "tooltip-items"
    }, e.tooltipItems.filter((function(e) {

    return !e.disable
})).map((function(e) {

var t = ResourceManager.getString(e.title);
return a.default.createElement(i.Tooltip, {

    title: t,
    color: "dark",
    placement: "top"
}, a.default.createElement("div", {

key: e.key,
className: "tooltip-item",
onClick: function(t) {

    return function(e, t) {

        t.callback  &&  t.callback(), e.stopPropagation()
    }(t, e)
}
}, a.default.createElement(i.IconfontView, {

showType: e.icon,
customStyle: {

    fontSize: "16px",
    color: "#fff"
}
})))
})))
}
}
