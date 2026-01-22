/**
 * Module: Dots
 * Original ID: 825935
 * Exports: Dots
 */

(e, t, r) => {

    "use strict";
    var a = r(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Dots = void 0;
var n = a(r(1244)),
o = a(r(929216)),
u = a(r(447006)),
i = a(r(556071)),
l = a(r(664245)),
c = a(r(304883)),
f = a(r(166861)),
d = r(273687);
t.Dots = function(e) {

    (0, i.default)(r, e);
    var t = (0, l.default)(r);

    function r() {

        return (0, o.default)(this, r),
        t.apply(this, arguments)
    }
return (0, u.default)(r, [{

        key: "clickHandler",
        value: function(e, t) {

            t.preventDefault(), this.props.clickHandler(e)
        }
}, {

key: "render",
value: function() {

    for (var e, t = this.props, r = t.onMouseEnter, a = t.onMouseOver, o = t.onMouseLeave, u = t.infinite, i = t.slidesToScroll, l = t.slidesToShow, s = t.slideCount, p = t.currentSlide, v = (e = {

        slideCount: s,
        slidesToScroll: i,
        slidesToShow: l,
        infinite: u
    }).infinite ? Math.ceil(e.slideCount / e.slidesToScroll) : Math.ceil((e.slideCount - e.slidesToShow) / e.slidesToScroll) + 1, h = {

    onMouseEnter: r,
    onMouseOver: a,
    onMouseLeave: o
}, _ = [], g = 0; g < v; g++) {

var m = (g + 1) * i - 1,
y = u ? m : (0, d.clamp)(m, 0, s - 1),
b = y - (i - 1),
M = u ? b : (0, d.clamp)(b, 0, s - 1),
O = (0, f.default)({

    "slick-active": u ? p  >=  M  &&  p  <=  y : p   == =  M
}),
w = {

    message: "dots",
    index: g,
    slidesToScroll: i,
    currentSlide: p
},
P = this.clickHandler.bind(this, w);
_ = _.concat(c.default.createElement("li", {

    key: g,
    className: O
}, c.default.cloneElement(this.props.customPaging(g), {

onClick: P
})))
}
return c.default.cloneElement(this.props.appendDots(_), (0, n.default)({

    className: this.props.dotsClass
}, h))
}
}]),
r
}(c.default.PureComponent)
}
