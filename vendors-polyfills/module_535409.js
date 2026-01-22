/**
 * Module: module_535409
 * Original ID: 535409
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var a = r(t(304883)),
o = r(t(652917)),
i = r(t(482435)),
l = function() {

    return {

        width: 0,
        opacity: 0,
        transform: "scale(0)"
    }
},
c = function(e) {

    return {

        width: e.scrollWidth,
        opacity: 1,
        transform: "scale(1)"
    }
};
n.default = function(e) {

    var n = e.prefixCls,
    t = !!e.loading;
    return e.existIcon ? a.default.createElement("span", {

        className: "".concat(n, "-loading-icon")
    }, a.default.createElement(i.default, null)) : a.default.createElement(o.default, {

    visible: t,
    motionName: "".concat(n, "-loading-icon-motion"),
    removeOnLeave: !0,
    onAppearStart: l,
    onAppearActive: c,
    onEnterStart: l,
    onEnterActive: c,
    onLeaveStart: c,
    onLeaveActive: l
}, (function(e, t) {

var r = e.className,
o = e.style;
return a.default.createElement("span", {

    className: "".concat(n, "-loading-icon"),
    style: o,
    ref: t
}, a.default.createElement(i.default, {

className: r
}))
}))
}
}
