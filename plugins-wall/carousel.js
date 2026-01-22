/**
 * Module: Carousel
 * Original ID: 606555
 * Exports: Carousel
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Carousel = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294)),
c = i(n(304883)),
u = n(678797);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
n(747664);
t.Carousel = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = d(this, t, [e])).carouselListRef = void 0,
        n.state = {

            width: 0,
            currentIndex: 0,
            animation: !1
        },
    n.getCarouselListRef = n.getCarouselListRef.bind(n),
    n.goPrev = n.goPrev.bind(n),
    n.goNext = n.goNext.bind(n),
    n
}
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "getCarouselListRef",
        value: function(e) {

            this.carouselListRef = e
        }
}, {

key: "componentDidMount",
value: function() {

    var e = this;
    setTimeout((function() {

        e.setState({

            width: e.carouselListRef.clientWidth
        })
}), 300)
}
}, {

key: "goPrev",
value: function() {

    var e = this,
    t = this.props.images.length,
    n = this.state.currentIndex;
    this.setState({

        currentIndex: n - 1,
        animation: !0
    }, (function() {

    setTimeout((function() {

        n - 1  <=  -1 ? e.setState({

            currentIndex: t - 1,
            animation: !1
        }) : e.setState({

        animation: !1
    })
}), 300)
}))
}
}, {

key: "goNext",
value: function() {

    var e = this,
    t = this.props.images.length,
    n = this.state.currentIndex;
    this.setState({

        currentIndex: n + 1,
        animation: !0
    }, (function() {

    setTimeout((function() {

        n + 1  >=  t ? e.setState({

            currentIndex: n + 1 - t,
            animation: !1
        }) : e.setState({

        animation: !1
    })
}), 300)
}))
}
}, {

key: "activePage",
value: function(e) {

    var t = this;
    this.setState({

        currentIndex: e,
        animation: !0
    }, (function() {

    setTimeout((function() {

        t.setState({

            animation: !1
        })
}), 300)
}))
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.images,
    n = this.state,
    i = n.width,
    a = n.animation,
    o = n.currentIndex,
    r = t.length,
    l = {

        width: 2 * r * i,
        transform: "translate(-".concat((o + 1) * i, "px, 0)")
    };
return a  &&  Object.assign(l, {

    transitionDuration: "0.3s"
}), c.default.createElement("div", {

className: "carousel-wrap"
}, c.default.createElement("div", {

className: "carousel-imgs-slider"
}, c.default.createElement("div", {

className: "carousel-prev",
onClick: this.goPrev
}, c.default.createElement("span", null, c.default.createElement(u.IconfontView, {

showType: "hs_xiao_danjiantou_zuo",
customStyle: {

    fontSize: "26px",
    color: "rgba(96, 100, 111, 1)"
},
hoverBgColor: "#f5f5f5",
hoverColor: "#1C1C1C",
clickColor: "#396EFE",
bgExtendSize: 30
}))), c.default.createElement("div", {

ref: this.getCarouselListRef,
className: "carousel-imgs-list"
}, c.default.createElement("div", {

className: "carousel-imgs-track",
style: l
}, c.default.createElement("div", {

key: -1,
className: "carousel-img-wrapper",
style: {

    width: i
}
}, c.default.createElement("img", {

src: t[r - 1]
})), t.map((function(e, t) {

return c.default.createElement("div", {

    key: t,
    className: "carousel-img-wrapper",
    style: {

        width: i
    }
}, c.default.createElement("img", {

src: e
}))
})), t.slice(0, r - 1).map((function(e, t) {

return c.default.createElement("div", {

    key: t,
    className: "carousel-img-wrapper",
    style: {

        width: i
    }
}, c.default.createElement("img", {

key: t + r,
src: e
}))
})))), c.default.createElement("div", {

className: "carousel-next",
onClick: this.goNext
}, c.default.createElement("span", null, c.default.createElement(u.IconfontView, {

showType: "hs_xiao_danjiantou_you",
customStyle: {

    fontSize: "26px",
    color: "rgba(96, 100, 111, 1)"
},
hoverBgColor: "#f5f5f5",
hoverColor: "#1C1C1C",
clickColor: "#396EFE",
bgExtendSize: 30
})))), c.default.createElement("div", {

className: "carousel-navigation"
}, c.default.createElement("ul", null, t.map((function(t, n) {

return c.default.createElement("li", {

    key: "navigation-".concat(n),
    className: o   == =  n ? "active" : "",
    onMouseEnter: function() {

        return e.activePage(n)
    }
})
})))))
}
}])
}(c.default.Component)
}
