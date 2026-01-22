/**
 * Module: module_474954
 * Original ID: 474954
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
n(873087);
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = u(this, t, [e])).state = {

            value: ""
        },
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "render",
        value: function() {

            var e, t = this.props.show ? "" : "hidden ";
            e = "string"  ==  typeof this.props.hint ? c.default.createElement("span", null, this.props.hint) : this.props.hint;
            var n = $(".products-info").height(),
            a = "";
            return n  &&  n < 460  &&  (a = "min-hight "), c.default.createElement("div", {

                className: "hint-view " + t + a + this.props.className
            }, c.default.createElement("div", {

            className: "icon",
            style: {

                backgroundImage: "url(".concat(this.props.icon, ")")
            }
    }), c.default.createElement("div", {

    className: "tooltipstext"
}, e), this.props.btn  &&  c.default.createElement("div", {

className: "btn-style"
}, this.props.btn))
}
}])
}(c.default.Component)
}
