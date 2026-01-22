/**
 * Module: CardTipsBallonTips
 * Original ID: 186033
 * Exports: CardTipsBallonTips, CardTipsBallonTipsContent
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CardTipsBallonTips = p,
t.CardTipsBallonTipsContent = d,
t.showCardTipsBallonTips = function(e) {

    a  ||  ((a = document.createElement("div")).className = "card-tips-ballon-tips-container", document.body.appendChild(a));
    u.default.render(React.createElement(p, (0, i.default)({
    }, e, {

    onClosed: function() {

        u.default.unmountComponentAtNode(a)
    }
})), a)
};
var a,
i = o(n(332541)),
r = o(n(416996)),
l = n(304883),
s = n(485164),
c = n(625860),
u = o(n(276033));

function d(e) {

    var t = e.theme;
    return React.createElement(s.BallonTipWrapper, {

        theme: t
    }, React.createElement("div", {

    style: {

        fontSize: 12,
        margin: "8px"
    }
}, ResourceManager.getString("plugin_teaching_click_check_article")))
}

function p(e) {

    var t = (0, l.useState)(!0),
    n = (0, r.default)(t, 2),
    o = n[0],
    a = n[1];
    return (0, l.useEffect)((function() {

        setTimeout((function() {

            a(!1)
        }), 2e3)
}), []),
React.createElement(c.PositionTooltip, {

    visible: o,
    targetRect: e.targetRect,
    onClosed: function() {

        var t;
        null  ==  e  ||  null   == =  (t = e.onClosed)  ||  void 0   == =  t  ||  t.call(e)
    },
arrowWidth: 12,
transitionDuration: 200
}, React.createElement(d, {

theme: e.theme
}))
}
n(484341)
}
