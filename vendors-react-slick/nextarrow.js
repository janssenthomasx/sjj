/**
 * Module: NextArrow
 * Original ID: 391525
 * Exports: PrevArrow, NextArrow
 */

(e, t, r) => {

    "use strict";
    var a = r(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PrevArrow = t.NextArrow = void 0;
var n = a(r(564919)),
o = a(r(1244)),
u = a(r(929216)),
i = a(r(447006)),
l = a(r(556071)),
c = a(r(664245)),
f = a(r(304883)),
d = a(r(166861)),
s = r(273687);
t.PrevArrow = function(e) {

    (0, l.default)(r, e);
    var t = (0, c.default)(r);

    function r() {

        return (0, u.default)(this, r),
        t.apply(this, arguments)
    }
return (0, i.default)(r, [{

        key: "clickHandler",
        value: function(e, t) {

            t  &&  t.preventDefault(), this.props.clickHandler(e, t)
        }
}, {

key: "render",
value: function() {

    var e = {

        "slick-arrow": !0,
        "slick-prev": !0
    },
t = this.clickHandler.bind(this, {

    message: "previous"
});
!this.props.infinite  &&  (0   == =  this.props.currentSlide  ||  this.props.slideCount  <=  this.props.slidesToShow)  &&  (e["slick-disabled"] = !0, t = null);
var r = {

    key: "0",
    "data-role": "none",
    className: (0, d.default)(e),
    style: {

        display: "block"
    },
onClick: t
},
a = {

    currentSlide: this.props.currentSlide,
    slideCount: this.props.slideCount
};
return this.props.prevArrow ? f.default.cloneElement(this.props.prevArrow, (0, o.default)((0, o.default)({
}, r), a)) : f.default.createElement("button", (0, n.default)({

key: "0",
type: "button"
}, r), " ", "Previous")
}
}]),
r
}(f.default.PureComponent),
t.NextArrow = function(e) {

    (0, l.default)(r, e);
    var t = (0, c.default)(r);

    function r() {

        return (0, u.default)(this, r),
        t.apply(this, arguments)
    }
return (0, i.default)(r, [{

        key: "clickHandler",
        value: function(e, t) {

            t  &&  t.preventDefault(), this.props.clickHandler(e, t)
        }
}, {

key: "render",
value: function() {

    var e = {

        "slick-arrow": !0,
        "slick-next": !0
    },
t = this.clickHandler.bind(this, {

    message: "next"
});
(0, s.canGoNext)(this.props)  ||  (e["slick-disabled"] = !0, t = null);
var r = {

    key: "1",
    "data-role": "none",
    className: (0, d.default)(e),
    style: {

        display: "block"
    },
onClick: t
},
a = {

    currentSlide: this.props.currentSlide,
    slideCount: this.props.slideCount
};
return this.props.nextArrow ? f.default.cloneElement(this.props.nextArrow, (0, o.default)((0, o.default)({
}, r), a)) : f.default.createElement("button", (0, n.default)({

key: "1",
type: "button"
}, r), " ", "Next")
}
}]),
r
}(f.default.PureComponent)
}
