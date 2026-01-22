/**
 * Module: CardTips
 * Original ID: 953122
 * Exports: CardTips
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CardTips = function(e) {

    e.type;
    var t = e.data[0],
    n = (0, i.useTheme)(),
    o = (0, r.useRemindModalContext)().close,
    c = "teaching-black"   == =  n ? "black" : "light";
    return React.createElement("div", {

        className: "card-tips-wrapper ".concat(n)
    }, React.createElement("div", {

    className: "card-tips-top"
}, React.createElement("div", {

className: "card-tips-title"
}, t.title), React.createElement("div", {

className: "top-close",
onClick: function() {

    null  ==  o  ||  o()
}
}, React.createElement(a.default, {

className: "round-icon-o",
type: "hs_xian_guanbi"
})), React.createElement(s.NotRemind, {

theme: c,
className: "card-tips-not-remind"
})), React.createElement("div", {

className: "card-tips-word"
}, React.createElement("div", {

className: "card-tips-word-introduction"
}, t.introduction), React.createElement("div", {

className: "goto-wrapper"
}, React.createElement(l.GotoTeaching, {

className: "card-tips-goto",
content: t
}))))
};
var a = o(n(955773)),
i = n(806794),
r = n(685904),
l = n(608822),
s = n(68034);
n(112836)
}
