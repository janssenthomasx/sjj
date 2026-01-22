/**
 * Module: ActionContainer
 * Original ID: 943454
 * Exports: ActionContainer
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ActionContainer = void 0,
n(125945);
var o = n(500992),
a = n(398957);
t.ActionContainer = function(e) {

    var t = e.actionList.filter((function(e) {

        return !e.disable
    })),
n = function(e) {

    var t = e.name,
    n = e.toolTipCom;
    return n ? n(e) : t
};
return React.createElement("div", {

    className: "action_container"
}, t.map((function(e) {

return e.toolTipCom ? React.createElement("div", {

    className: "itemWrapper"
}, e.showVip  &&  React.createElement("div", {

className: "vipIcon"
}, React.createElement("img", {

src: a
})), React.createElement("div", {

className: "action_item ".concat(e.unable ? "unable" : ""),
onClick: e.handleClick
}, React.createElement(o.IconfontView, {

showType: e.icon,
customStyle: {

    fontSize: "20px"
}
}), React.createElement(o.Tooltip, {

title: n(e),
color: "dark",
placement: "top",
overlayClassName: e.toolTipCom ? "containerTip" : ""
}, React.createElement("div", {

className: "action_item_icon",
onClick: function(e) {

    return e.stopPropagation()
}
}, React.createElement(o.IconfontView, {

showType: "hs_shuxingmianban_jieshihei",
customStyle: {

    fontSize: "16px"
}
}))))) : React.createElement(o.Tooltip, {

title: n(e),
color: "dark",
placement: "top"
}, React.createElement("div", {

className: "itemWrapper"
}, e.showVip  &&  React.createElement("div", {

className: "vipIcon"
}, React.createElement("img", {

src: a
})), React.createElement("div", {

className: "action_item ".concat(e.unable ? "unable" : ""),
onClick: e.handleClick
}, React.createElement(o.IconfontView, {

showType: e.icon,
customStyle: {

    fontSize: "20px"
}
}))))
})))
}
}
