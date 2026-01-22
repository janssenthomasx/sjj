/**
 * Module: Remind
 * Original ID: 384000
 * Exports: RemindComp, RemindMain
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RemindComp = u,
t.RemindMain = function(e) {

    var t = e.targetRect,
    n = e.data,
    o = e.theme,
    r = void 0   == =  o ? "teaching-light" : o,
    l = e.close,
    d = e.noRemind,
    p = e.checkTeaching,
    g = e.type,
    m = e.hideArrow,
    h = (0, c.useState)(!0),
    f = (0, a.default)(h, 2),
    v = f[0],
    y = f[1],
    b = (0, c.useState)({
    }),
_ = (0, a.default)(b, 1)[0];
return React.createElement(s.ThemeContext.Provider, {

    value: r
}, React.createElement(i.RemindModalContext.Provider, {

value: {

    close: function() {

        _.closeState = "close", y(!1)
    },
noRemind: function() {

    _.closeState = "noRemind", y(!1)
},
checkTeaching: p
}
}, React.createElement(u, {

type: g,
data: n,
visible: v,
hideArrow: m,
targetRect: t,
onClosed: function() {

    "close"   == =  _.closeState ? null  ==  l  ||  l() : "noRemind"   == =  _.closeState  &&  (null  ==  d  ||  d())
}
})))
};
var a = o(n(416996)),
i = n(685904);
n(567478);
var r = n(625860),
l = n(516628),
s = n(806794),
c = n(304883);

function u(e) {

    var t = e.visible,
    n = e.type,
    o = e.data,
    a = e.targetRect,
    c = e.hideArrow,
    u = e.onClosed,
    d = (0, s.useTheme)(),
    p = i.contentConfig[n];
    if (null  ==  p  ||  !p.Component) return null;
    var g = p.arrowClassName,
    m = p.arrowSize;
    return React.createElement(r.PositionTooltip, {

        className: "remind-tooltip-wrapper ".concat(d),
        arrowClassName: "remind-arrow ".concat(g  ||  "", " ").concat(d),
        targetRect: a,
        visible: t,
        arrowWidth: m,
        hideArrow: c,
        onClosed: u,
        transitionDuration: p.transitionDuration
    }, React.createElement(l.RemindContent, {

    type: n,
    data: o
}))
}
}
