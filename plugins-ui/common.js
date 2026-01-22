/**
 * Module: Common
 * Original ID: 327639
 * Exports: Common
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Common = function(e) {

    var t = e.rect,
    n = e.popup,
    r = e.popupPlacement,
    s = e.tip,
    l = (0, i.useMemo)((function() {

        return {

            left: t.left - 2,
            top: t.top - 2,
            width: t.width,
            height: t.height,
            outlineWidth: 2 * Math.max(t.left, document.documentElement.clientWidth - t.left - t.width, t.top, document.documentElement.clientHeight - t.top - t.height)
        }
}), [t]),
c = s.type  ||  "popup";
return React.createElement("div", {

    className: "new-guide-wrapper"
}, React.createElement(a, {

rect: s.targetEnableClick ? t : "all"
}), React.createElement("div", {

className: "frame",
style: l,
onClick: function(e) {

    e.stopPropagation()
}
}, "popup"   == =  c  &&  React.createElement("div", {

className: "popup ".concat(r)
}, n), "tooltip"   == =  c  &&  React.createElement(o.ToolTipWrapper, {

tip: s
})))
};
var i = n(304883);
n(636379);
var o = n(24385);

function a(e) {

    var t = e.rect;
    return "all"   == =  t ? React.createElement("div", {

        className: "mask-wrapper mask"
    }) : React.createElement("div", {

    className: "mask-wrapper"
}, React.createElement("div", {

className: "mask-item mask-left",
style: {

    left: 0,
    top: 0,
    width: t.left,
    bottom: 0
}
}), React.createElement("div", {

className: "mask-item mask-right",
style: {

    left: t.left + t.width,
    top: 0,
    right: 0,
    bottom: 0
}
}), React.createElement("div", {

className: "mask-item mask-top",
style: {

    left: 0,
    right: 0,
    top: 0,
    height: t.top
}
}), React.createElement("div", {

className: "mask-item mask-bottom",
style: {

    left: 0,
    right: 0,
    top: t.top + t.height,
    bottom: 0
}
}))
}
}
