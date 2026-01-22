/**
 * Module: CompleteCard
 * Original ID: 140133
 * Exports: CompleteCard
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CompleteCard = void 0;
var i = o(n(416996)),
r = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? o : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883)),
l = n(538639);
n(565308),
n(415929);
var s = n(30397);
t.CompleteCard = function(e) {

    var t = e.src,
    n = e.isNew,
    o = e.item,
    a = e.checked,
    c = e.onCheckedChange,
    u = e.handleClick,
    d = (0, r.useState)(a),
    p = (0, i.default)(d, 2),
    g = p[0],
    m = p[1],
    h = (0, r.useState)(n),
    f = (0, i.default)(h, 2),
    v = f[0],
    y = f[1];
    return (0, r.useEffect)((function() {

        m(e.checked)
    }), [e.checked]),
(0, r.useEffect)((function() {

    y(e.isNew)
}), [e.isNew]),
r.default.createElement(l.Badge, {

    dot: v
}, r.default.createElement("div", {

className: "grid-viewer-card"
}, r.default.createElement("div", {

className: "card-wrapper"
}, r.default.createElement("div", {

className: "card-img",
style: {

    backgroundImage: "url(".concat(t, ")")
}
}, r.default.createElement("div", {

className: "card-corner-sign"
}, ResourceManager.getString(o.resolutionRatio))), r.default.createElement("div", {

className: "card-bottom"
}, r.default.createElement("div", {

className: "card-name"
}, o.imageName)), r.default.createElement(l.Checkbox, {

className: g ? "card-checkbox checked" : "card-checkbox",
"data-item-uid": o.taskId,
checked: a,
onChange: function(e) {

    return function(e) {

        m(e.target.checked), c  &&  c(o)
    }(e)
}
}), r.default.createElement("div", {

className: "hover-mask"
}), r.default.createElement("div", {

className: "click-view-more",
onClick: function() {

    return u(o)
}
}, ResourceManager.getString("plugin_render_view_detail"))), r.default.createElement(s.CardTooltip, {

tooltipItems: e.tooltipItems
})))
}
}
