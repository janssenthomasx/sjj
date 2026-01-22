/**
 * Module: module_964089
 * Original ID: 964089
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
c = n(500992);

function u(e, t, n) {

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
t.default = function(e) {

    function t(e) {

        return (0, o.default)(this, t),
        u(this, t, [e])
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "watchModelCollocationClicked",
        value: function(e) {

            e.stopPropagation(), this.props.onClick(this.props.data)
        }
}, {

key: "render",
value: function() {

    var e = ResourceManager.getString("catalog_check_collocation");
    return React.createElement(c.Button, {

        type: "default",
        onClick: this.watchModelCollocationClicked.bind(this)
    }, e)
}
}])
}(React.Component)
}
