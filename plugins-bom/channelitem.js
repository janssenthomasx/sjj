/**
 * Module: ChannelItem
 * Original ID: 91173
 * Exports: ChannelItem, SelectChanel
 */

(e, t, a) => {

    "use strict";
    var n = a(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ChannelItem = c,
t.SelectChanel = function(e) {

    var t = e.item,
    a = e.selctChanelSkuId,
    n = e.onSlected,
    s = e.className,
    u = e.getPopupContainer,
    d = e.unit,
    p = (0, o.useMemo)((function() {

        return t.items.find((function(e) {

            return e.skuId   == =  a
        }))
}), [t, a]),
f = (0, o.useState)(!1),
m = (0, r.default)(f, 2),
g = m[0],
h = m[1],
y = (0, o.useRef)(null),
v = (0, o.useMemo)((function() {

    var e;
    return (null   == =  (e = t.items)  ||  void 0   == =  e ? void 0 : e.length) > 1
}), [t]);
return React.createElement(l.Dropdown, {

    overlayClassName: "select-channel-overlay",
    placement: "bottomRight",
    onVisibleChange: function(e) {

        v  &&  h(e)
    },
visible: g,
trigger: ["click"],
getPopupContainer: u,
overlay: React.createElement("div", {

    className: "select-items"
}, t.items.map((function(e) {

return React.createElement("div", {

    className: "select-channel-item-wrapper"
}, React.createElement(c, {

unit: d,
channel: e,
onClick: function() {

    null  ==  n  ||  n(e.skuId), h(!1)
}
}))
})))
}, React.createElement("div", {

ref: y,
className: "select-channel-wrapper ".concat(s, " ").concat(g ? "visible" : "")
}, React.createElement("div", {

className: "select-node"
}, React.createElement(c, {

channel: p,
unit: d
}), v ? React.createElement(i.IconfontView, {

customClass: "jiantou",
showType: g ? "hs_xiao_danjiantou_shang" : "hs_xiao_danjiantou_xia",
customStyle: {

    fontSize: "12px",
    color: "#33353B"
},
hoverColor: "#33353B",
clickColor: "#33353B"
}) : React.createElement("div", {

className: "jiantou"
}))))
};
var r = n(a(416996)),
o = a(304883);
a(879273);
var i = a(500992),
l = a(538639);

function c(e) {

    var t = e.channel,
    a = e.onClick,
    n = e.unit,
    r = void 0   == =  n ? "$" : n,
    i = (0, o.useMemo)((function() {

        return "".concat(r).concat(null  ==  t ? void 0 : t.price)
    }), [null  ==  t ? void 0 : t.price]);
if (t) return React.createElement("div", {

    className: "channel-item",
    onClick: a
}, React.createElement("img", {

src: t.mainImage,
className: "channel-image"
}), React.createElement("div", {

className: "channel-info"
}, React.createElement("div", {

className: "channel-title"
}, t.title), React.createElement("div", {

className: "channel-shop"
}, React.createElement("div", {

className: "channel-site"
}, t.channelIcon  &&  React.createElement("img", {

className: "site-icon",
src: t.channelIcon
}), React.createElement("span", {

className: "size-name"
}, t.channelName)), React.createElement("span", {

className: "channel-price"
}, i))))
}
}
