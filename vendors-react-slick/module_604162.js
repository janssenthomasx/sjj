/**
 * Module: module_604162
 * Original ID: 604162
 */

(e, t, r) => {

    "use strict";
    var a = r(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var n = a(r(564919)),
o = a(r(1244)),
u = a(r(929216)),
i = a(r(447006)),
l = a(r(43994)),
c = a(r(556071)),
f = a(r(664245)),
d = a(r(446170)),
s = a(r(304883)),
p = r(117781),
v = a(r(396880)),
h = a(r(568301)),
_ = r(273687);
t.default = function(e) {

    (0, c.default)(r, e);
    var t = (0, f.default)(r);

    function r(e) {

        var a;
        return (0, u.default)(this, r),
        a = t.call(this, e),
        (0, d.default)((0, l.default)(a), "innerSliderRefHandler", (function(e) {

            return a.innerSlider = e
        })),
    (0, d.default)((0, l.default)(a), "slickPrev", (function() {

        return a.innerSlider.slickPrev()
    })),
(0, d.default)((0, l.default)(a), "slickNext", (function() {

    return a.innerSlider.slickNext()
})),
(0, d.default)((0, l.default)(a), "slickGoTo", (function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    return a.innerSlider.slickGoTo(e, t)
})),
(0, d.default)((0, l.default)(a), "slickPause", (function() {

    return a.innerSlider.pause("paused")
})),
(0, d.default)((0, l.default)(a), "slickPlay", (function() {

    return a.innerSlider.autoPlay("play")
})),
a.state = {

    breakpoint: null
},
a._responsiveMediaHandlers = [],
a
}
return (0, i.default)(r, [{

        key: "media",
        value: function(e, t) {

            var r = window.matchMedia(e),
            a = function(e) {

                e.matches  &&  t()
            };
        r.addListener(a), a(r), this._responsiveMediaHandlers.push({

            mql: r,
            query: e,
            listener: a
        })
}
}, {

key: "componentDidMount",
value: function() {

    var e = this;
    if (this.props.responsive) {

        var t = this.props.responsive.map((function(e) {

            return e.breakpoint
        }));
    t.sort((function(e, t) {

        return e - t
    })), t.forEach((function(r, a) {

    var n;
    n = 0   == =  a ? (0, v.default)({

        minWidth: 0,
        maxWidth: r
    }) : (0, v.default)({

    minWidth: t[a - 1] + 1,
    maxWidth: r
}), (0, _.canUseDOM)()  &&  e.media(n, (function() {

e.setState({

    breakpoint: r
})
}))
}));
var r = (0, v.default)({

    minWidth: t.slice(-1)[0]
});
(0, _.canUseDOM)()  &&  this.media(r, (function() {

    e.setState({

        breakpoint: null
    })
}))
}
}
}, {

key: "componentWillUnmount",
value: function() {

    this._responsiveMediaHandlers.forEach((function(e) {

        e.mql.removeListener(e.listener)
    }))
}
}, {

key: "render",
value: function() {

    var e, t, r = this;
    (e = this.state.breakpoint ? "unslick"   == =  (t = this.props.responsive.filter((function(e) {

        return e.breakpoint   == =  r.state.breakpoint
    })))[0].settings ? "unslick" : (0, o.default)((0, o.default)((0, o.default)({
}, h.default), this.props), t[0].settings) : (0, o.default)((0, o.default)({
}, h.default), this.props)).centerMode  &&  (e.slidesToScroll, e.slidesToScroll = 1), e.fade  &&  (e.slidesToShow, e.slidesToScroll, e.slidesToShow = 1, e.slidesToScroll = 1);
var a = s.default.Children.toArray(this.props.children);
a = a.filter((function(e) {

    return "string"  ==  typeof e ? !!e.trim() : !!e
})), e.variableWidth  &&  (e.rows > 1  ||  e.slidesPerRow > 1)  &&  (console.warn("variableWidth is not supported in case of rows > 1 or slidesPerRow > 1"), e.variableWidth = !1);
for (var u = [], i = null, l = 0; l < a.length; l  +=  e.rows * e.slidesPerRow) {

    for (var c = [], f = l; f < l + e.rows * e.slidesPerRow; f  +=  e.slidesPerRow) {

        for (var d = [], v = f; v < f + e.slidesPerRow  &&  (e.variableWidth  &&  a[v].props.style  &&  (i = a[v].props.style.width), !(v  >=  a.length)); v  +=  1) d.push(s.default.cloneElement(a[v], {

            key: 100 * l + 10 * f + v,
            tabIndex: -1,
            style: {

                width: "".concat(100 / e.slidesPerRow, "%"),
                display: "inline-block"
            }
    }));
c.push(s.default.createElement("div", {

    key: 10 * l + f
}, d))
}
e.variableWidth ? u.push(s.default.createElement("div", {

    key: l,
    style: {

        width: i
    }
}, c)) : u.push(s.default.createElement("div", {

key: l
}, c))
}
if ("unslick"   == =  e) {

    var _ = "regular slider " + (this.props.className  ||  "");
    return s.default.createElement("div", {

        className: _
    }, a)
}
return u.length  <=  e.slidesToShow  &&  (e.unslick = !0), s.default.createElement(p.InnerSlider, (0, n.default)({

    style: this.props.style,
    ref: this.innerSliderRefHandler
}, e), u)
}
}]),
r
}(s.default.Component)
}
