/**
 * Module: Track
 * Original ID: 42784
 * Exports: Track
 */

(e, t, r) => {

    "use strict";
    var a = r(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Track = void 0;
var n = a(r(564919)),
o = a(r(929216)),
u = a(r(447006)),
i = a(r(43994)),
l = a(r(556071)),
c = a(r(664245)),
f = a(r(446170)),
d = a(r(1244)),
s = a(r(304883)),
p = a(r(166861)),
v = r(273687),
h = function(e) {

    var t,
    r,
    a,
    n,
    o;
    return a = (o = e.rtl ? e.slideCount - 1 - e.index : e.index) < 0  ||  o  >=  e.slideCount,
    e.centerMode ? (n = Math.floor(e.slidesToShow / 2), r = (o - e.currentSlide) % e.slideCount  ==  0, o > e.currentSlide - n - 1  &&  o  <=  e.currentSlide + n  &&  (t = !0)) : t = e.currentSlide  <=  o  &&  o < e.currentSlide + e.slidesToShow,
    {

        "slick-slide": !0,
        "slick-active": t,
        "slick-center": r,
        "slick-cloned": a,
        "slick-current": o   == =  (e.targetSlide < 0 ? e.targetSlide + e.slideCount : e.targetSlide  >=  e.slideCount ? e.targetSlide - e.slideCount : e.targetSlide)
    }
},
_ = function(e, t) {

    return e.key + "-" + t
},
g = function(e) {

    var t,
    r = [],
    a = [],
    n = [],
    o = s.default.Children.count(e.children),
    u = (0, v.lazyStartIndex)(e),
    i = (0, v.lazyEndIndex)(e);
    return s.default.Children.forEach(e.children, (function(l, c) {

        var f, g = {

            message: "children",
            index: c,
            slidesToScroll: e.slidesToScroll,
            currentSlide: e.currentSlide
        };
    f = !e.lazyLoad  ||  e.lazyLoad  &&  e.lazyLoadedList.indexOf(c)  >=  0 ? l : s.default.createElement("div", null);
    var m = function(e) {

        var t = {
        };
    return void 0  ! ==   e.variableWidth  &&  !1  ! ==   e.variableWidth  ||  (t.width = e.slideWidth), e.fade  &&  (t.position = "relative", e.vertical ? t.top = -e.index * parseInt(e.slideHeight) : t.left = -e.index * parseInt(e.slideWidth), t.opacity = e.currentSlide   == =  e.index ? 1 : 0, e.useCSS  &&  (t.transition = "opacity " + e.speed + "ms " + e.cssEase + ", visibility " + e.speed + "ms " + e.cssEase)), t
}((0, d.default)((0, d.default)({
}, e), {
}, {

index: c
})),
y = f.props.className  ||  "",
b = h((0, d.default)((0, d.default)({
}, e), {
}, {

index: c
}));
if (r.push(s.default.cloneElement(f, {

    key: "original" + _(f, c),
    "data-index": c,
    className: (0, p.default)(b, y),
    tabIndex: "-1",
    "aria-hidden": !b["slick-active"],
    style: (0, d.default)((0, d.default)({

        outline: "none"
    }, f.props.style  ||  {
}), m),
onClick: function(t) {

    f.props  &&  f.props.onClick  &&  f.props.onClick(t), e.focusOnSelect  &&  e.focusOnSelect(g)
}
})), e.infinite  &&  !1   == =  e.fade) {

var M = o - c;
M  <=  (0, v.getPreClones)(e)  &&  o  ! ==   e.slidesToShow  &&  ((t = -M)  >=  u  &&  (f = l), b = h((0, d.default)((0, d.default)({
}, e), {
}, {

index: t
})), a.push(s.default.cloneElement(f, {

key: "precloned" + _(f, t),
"data-index": t,
tabIndex: "-1",
className: (0, p.default)(b, y),
"aria-hidden": !b["slick-active"],
style: (0, d.default)((0, d.default)({
}, f.props.style  ||  {
}), m),
onClick: function(t) {

    f.props  &&  f.props.onClick  &&  f.props.onClick(t), e.focusOnSelect  &&  e.focusOnSelect(g)
}
}))), o  ! ==   e.slidesToShow  &&  ((t = o + c) < i  &&  (f = l), b = h((0, d.default)((0, d.default)({
}, e), {
}, {

index: t
})), n.push(s.default.cloneElement(f, {

key: "postcloned" + _(f, t),
"data-index": t,
tabIndex: "-1",
className: (0, p.default)(b, y),
"aria-hidden": !b["slick-active"],
style: (0, d.default)((0, d.default)({
}, f.props.style  ||  {
}), m),
onClick: function(t) {

    f.props  &&  f.props.onClick  &&  f.props.onClick(t), e.focusOnSelect  &&  e.focusOnSelect(g)
}
})))
}
})),
e.rtl ? a.concat(r, n).reverse() : a.concat(r, n)
};
t.Track = function(e) {

    (0, l.default)(r, e);
    var t = (0, c.default)(r);

    function r() {

        var e;
        (0, o.default)(this, r);
        for (var a = arguments.length, n = new Array(a), u = 0; u < a; u++) n[u] = arguments[u];
        return e = t.call.apply(t, [this].concat(n)),
        (0, f.default)((0, i.default)(e), "node", null),
        (0, f.default)((0, i.default)(e), "handleRef", (function(t) {

            e.node = t
        })),
    e
}
return (0, u.default)(r, [{

        key: "render",
        value: function() {

            var e = g(this.props),
            t = this.props,
            r = {

                onMouseEnter: t.onMouseEnter,
                onMouseOver: t.onMouseOver,
                onMouseLeave: t.onMouseLeave
            };
        return s.default.createElement("div", (0, n.default)({

            ref: this.handleRef,
            className: "slick-track",
            style: this.props.trackStyle
        }, r), e)
}
}]),
r
}(s.default.PureComponent)
}
