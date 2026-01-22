/**
 * Module: module_629892
 * Original ID: 629892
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
u = a(n(189947));

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
n(616506);
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = p(this, t, [e])).state = {

            hoverLeft: !1,
            hoverRight: !1
        },
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_onMouseEnterGroupButton",
        value: function(e, t) {

            this.setState({

                hoverLeft: 0   == =  t,
                hoverRight: 1   == =  t
            })
    }
}, {

key: "_onMouseLeaveGroupButton",
value: function(e, t) {

    var n = this.state,
    a = n.hoverLeft,
    o = n.hoverRight;
    this.setState({

        hoverLeft: 0  ! ==   t  &&  a,
        hoverRight: 1  ! ==   t  &&  o
    })
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state,
    n = t.hoverLeft,
    a = t.hoverRight,
    o = this.props.data,
    i = o.className,
    r = o.groupData,
    l = o.icon,
    s = "float-toggle-button-container ";
    return i  &&  (s  +=  i), c.default.createElement("div", {

        className: s
    }, c.default.createElement("div", {

    className: "float-toggle-button"
}, c.default.createElement("div", {

className: "float-button-container ".concat(1   == =  r.length ? "one-btn-container" : "")
}, c.default.createElement("div", {

className: "float-circle-image-container"
}, c.default.createElement(u.default.IconfontView, {

showType: l,
customClass: "icon",
customStyle: {

    fontSize: "24px",
    color: "#19191e"
}
})), c.default.createElement("div", {

className: "float-group-buttons"
}, r.map((function(t, o) {

var i = "#19191e",
r = "float-group-button float-group-button".concat(o);
return (0   == =  o  &&  n  ||  1   == =  o  &&  a)  &&  (i = "#fff", r  +=  " float-group-button-hover"), c.default.createElement("div", {

    className: r,
    onClick: function() {

        t.onClick()
    },
onMouseEnter: function(t) {

    return e._onMouseEnterGroupButton(t, o)
},
onMouseLeave: function(t) {

    return e._onMouseLeaveGroupButton(t, o)
}
}, c.default.createElement(u.default.IconfontView, {

showType: t.icon,
customClass: "icon",
customStyle: {

    fontSize: "16px",
    color: i
}
}), c.default.createElement("span", {

className: "float-group-button-label"
}, t.text))
}))))))
}
}])
}(c.default.Component)
}
