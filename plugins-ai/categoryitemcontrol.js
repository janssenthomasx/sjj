/**
 * Module: CategoryItemControl
 * Original ID: 286565
 * Exports: CategoryItemControl
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CategoryItemControl = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = a(n(126007)),
l = a(n(474653)),
s = a(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
n(291262);
t.CategoryItemControl = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = c(this, t, [e])).state = {

            isHovering: !1
        },
    n.handleMouseOver = n.handleMouseOver.bind(n),
    n.handleMouseOut = n.handleMouseOut.bind(n),
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "handleMouseOver",
        value: function() {

            this.setState({

                isHovering: !0
            })
    }
}, {

key: "handleMouseOut",
value: function() {

    this.setState({

        isHovering: !1
    })
}
}, {

key: "render",
value: function() {

    var e = this.props.keyName,
    t = this.props.selected ? " selected-item" : "";
    return React.createElement("li", {

        className: "image-category-filter-item ",
        title: e
    }, React.createElement("div", {

    className: "mouse-handle",
    onClick: this.props.handleCategoryClick.bind(null, this.props.category),
    onMouseOver: this.handleMouseOver,
    onMouseOut: this.handleMouseOut
}, React.createElement("div", {

className: "image-category-name " + t
}, e)))
}
}])
}(React.Component)
}
