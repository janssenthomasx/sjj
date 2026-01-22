/**
 * Module: module_740204
 * Original ID: 740204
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
n(726183);
t.default = function(e) {

    function t(e) {

        return (0, o.default)(this, t),
        u(this, t, [e])
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "render",
        value: function() {

            return c.default.createElement("div", {

                className: "progressBarContainer " + this.props.className + (this.props.show ? "" : " hidden")
            }, c.default.createElement("div", {

            className: "progressBarContent"
        }, c.default.createElement("div", {

        className: "progressBar"
    }, c.default.createElement("div", {

    className: "percent",
    style: {

        width: this.props.progress
    }
})), c.default.createElement("div", {

className: "100%"   == =  this.props.progress ? "uploadSuccessIcon" : "hidden"
}, c.default.createElement("span", null))), c.default.createElement("div", {

className: "hint " + (this.props.hint ? "" : "hidden")
}, "".concat(this.props.hint, " ").concat(this.props.progress)))
}
}])
}(c.default.Component)
}
