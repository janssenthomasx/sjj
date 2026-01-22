/**
 * Module: module_693597
 * Original ID: 693597
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294)),
c = o(n(304883)),
u = (o(n(276033)), o(n(775466))),
d = o(n(526209));

function p(e, t, n) {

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
var m = function(e) {

    var t = e.item,
    n = e.onClick,
    o = t.src,
    a = t.disable ? "disable" : "",
    i = t.disable ? function() {

        return !1
    } : n;
if (t.type   == =  PropertyBarControlTypeEnum.divider) return c.default.createElement("div", {

    className: "rightdive"
});
var r = t.children  &&  t.children.length > 0 ? u.default.arrow : void 0;
return c.default.createElement("div", {

    className: "rightitem ".concat(a),
    onClick: i
}, o  &&  c.default.createElement("img", {

className: "righticon",
src: o
}), c.default.createElement("div", {

className: "rightlabel"
}, t.label), r  &&  c.default.createElement("img", {

className: "righticon next-icon",
src: r
}))
};
m.propTypes = {

    item: d.default.object
};
var h = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = p(this, t, [e])).state = {

            submenu: !1
        },
    n.onMouseEnter = n.onMouseEnter.bind(n),
    n.onMouseLeave = n.onMouseLeave.bind(n),
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onMouseEnter",
        value: function() {

            this.setState({

                submenu: !0
            })
    }
}, {

key: "onMouseLeave",
value: function() {

    this.setState({

        submenu: !1
    })
}
}, {

key: "renderSubMenu",
value: function() {

    var e = this.state.submenu,
    t = this.props,
    n = t.item,
    o = t.onSubMenuClick,
    a = n.children  ||  [];
    if (e  &&  a.length > 0) return c.default.createElement("div", {

        className: "sub-menu",
        onMouseOver: this.onMouseEnter,
        onMouseLeave: this.onMouseLeave
    }, c.default.createElement("div", {

    className: "mainland"
}, a.map((function(e) {

return c.default.createElement(m, {

    item: e,
    onClick: function(t) {

        return function(e, t) {

            t.onClick(e), o(e)
        }(t, e)
}
})
}))))
}
}, {

key: "render",
value: function() {

    var e = this.props,
    t = e.item,
    n = e.onItemClick;
    if (t.type   == =  PropertyBarControlTypeEnum.divider) return c.default.createElement("div", {

        className: "rightdive"
    });
return c.default.createElement("div", {

    onMouseOver: this.onMouseEnter,
    onMouseLeave: this.onMouseLeave
}, c.default.createElement(m, {

item: t,
onClick: function(e) {

    n(t, e)
}
}), this.renderSubMenu())
}
}])
}(c.default.Component);
h.propTypes = {

    item: d.default.object,
    onItemClick: d.default.func,
    onSubMenuClick: d.default.func
};
t.default = h
}
