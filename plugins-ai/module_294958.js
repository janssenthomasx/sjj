/**
 * Module: module_294958
 * Original ID: 294958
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
c = a(n(304883)),
u = a(n(276033));
n(124920);
var p = a(n(213711)),
d = a(n(458931));

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, f() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function f() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (f = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = g(this, t, [e])).ceilingLargeViewDialog = void 0,
        n.ceilingLargeView = void 0,
        n.state = {

            hover: !1
        },
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onMouseEnter",
        value: function() {

            this.setState({

                hover: !0
            })
    }
}, {

key: "onMouseLeave",
value: function() {

    this.state.hover  &&  this.setState({

        hover: !1
    })
}
}, {

key: "onMouseDown",
value: function() {

    this.hideLargeViewImmediately(), this.props.onMouseDown  &&  this.props.onMouseDown()
}
}, {

key: "showLargeView",
value: function(e) {

    if (this.ceilingLargeViewDialog = document.querySelector("#ui-container #ceiling-largeview-dialog"), !this.ceilingLargeViewDialog) {

        var t = document.querySelector("#ui-container"),
        n = document.createElement("div");
        n.id = "ceiling-largeview-dialog", n.className = "ceiling-largeview-dialog", this.ceilingLargeViewDialog = t.appendChild(n)
    }
this.ceilingLargeView = u.default.render(c.default.createElement(d.default, {

    data: {

        label: this.props.item.label,
        img: this.props.item.largeViewImg,
        iconTop: e.currentTarget.getBoundingClientRect().top,
        hide: !1
    }
}), this.ceilingLargeViewDialog)
}
}, {

key: "hideLargeViewImmediately",
value: function() {

    this.ceilingLargeView  &&  this.ceilingLargeView.hideLargeViewImmediately()
}
}, {

key: "hideLargeView",
value: function() {

    this.ceilingLargeView  &&  this.ceilingLargeView.hideLargeView()
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props.item,
    n = this.state.hover,
    a = t.icon,
    o = t.iconHover,
    i = "ceiling-imagebutton-wrapper";
    return n  &&  (i  +=  " ceiling-imagebutton-hover", a = o), c.default.createElement("div", {

        className: i,
        onMouseEnter: function() {

            return e.onMouseEnter()
        },
    onMouseDown: function() {

        return e.onMouseDown()
    },
onMouseLeave: function() {

    return e.onMouseLeave()
}
}, c.default.createElement("div", {

className: "ceiling-imagebutton-content"
}, c.default.createElement("img", {

className: "ceiling-imagebutton-img",
draggable: "false",
src: a
})), n  &&  c.default.createElement("div", {

className: "ceiling-largeview-icon",
onMouseEnter: function(t) {

    return e.showLargeView(t)
},
onMouseLeave: function() {

    return e.hideLargeView()
}
}, c.default.createElement(p.default, null)))
}
}])
}(c.default.Component)
}
