/**
 * Module: module_458931
 * Original ID: 458931
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294)),
c = a(n(304883));
n(431434);
var u = a(n(526209)),
p = a(n(276033));

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
var f = t.default = function(e) {

    function t(e) {

        var n;
        (0, o.default)(this, t),
        (n = d(this, t, [e])).timer = void 0;
        var a = e.data,
        i = a.img,
        r = a.label,
        l = a.iconTop,
        s = a.hide;
        return n.state = {

            img: i,
            label: r,
            iconTop: l,
            hide: s
        },
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.calLargeViewTop()
        }
}, {

key: "UNSAFE_componentWillReceiveProps",
value: function(e) {

    this.timer  &&  clearTimeout(this.timer);
    var t = e.data;
    this.setState({

        hide: t.hide,
        iconTop: t.iconTop,
        img: t.img,
        label: t.label
    })
}
}, {

key: "componentDidUpdate",
value: function() {

    this.calLargeViewTop()
}
}, {

key: "calLargeViewTop",
value: function() {

    var e = p.default.findDOMNode(this);
    if (e) {

        var t = e.getBoundingClientRect(),
        n = document.getElementsByTagName("body")[0].clientHeight,
        a = t.height;
        if (n < t.bottom + 94) {

            var o = n - a - 94;
            e.style.top = o + "px"
        }
}
}
}, {

key: "hideLargeView",
value: function() {

    var e = this;
    this.timer = setTimeout((function() {

        e.setState({

            hide: !0
        })
}), 1e3)
}
}, {

key: "stopHideLargeView",
value: function() {

    this.timer  &&  clearTimeout(this.timer)
}
}, {

key: "hideLargeViewImmediately",
value: function() {

    this.setState({

        hide: !0
    })
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state,
    n = t.hide,
    a = t.img,
    o = t.label,
    i = t.iconTop,
    r = i  ||  "unset",
    l = "ceiling-large-view ";
    return n  &&  (l  +=  "ceiling-large-view-hide "), c.default.createElement("div", {

        className: l,
        style: {

            top: r,
            left: "342px"
        },
    onMouseEnter: function() {

        return e.stopHideLargeView()
    },
onMouseLeave: function() {

    return e.hideLargeView()
}
}, c.default.createElement("img", {

className: "ceiling-large-view-content-img",
src: a
}), c.default.createElement("div", {

className: "ceiling-large-view-content-info"
}, c.default.createElement("div", {

className: "ceiling-large-view-logo"
}), c.default.createElement("div", {

className: "ceiling-large-view-label"
}, o)))
}
}])
}(c.default.Component);
f.propsTypes = {

    data: u.default.object
},
f.defaultProps = {

    data: {

        img: "",
        label: "text",
        iconTop: 0,
        hide: !0
    }
}
}
