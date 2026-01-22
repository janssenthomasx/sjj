/**
 * Module: module_213711
 * Original ID: 213711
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
n(700808);
var u = a(n(291017)),
p = a(n(728646));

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
        return (0, o.default)(this, t),
        (n = d(this, t, [e])).state = {

            hover: !1
        },
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onMouseEnterHandler",
        value: function() {

            this.setState({

                hover: !0
            })
    }
}, {

key: "onMouseLeaveHandler",
value: function() {

    this.setState({

        hover: !1
    })
}
}, {

key: "render",
value: function() {

    var e = this.state.hover;
    return c.default.createElement("div", {

        className: "largeviewiconclickarea",
        onMouseEnter: this.onMouseEnterHandler.bind(this),
        onMouseLeave: this.onMouseLeaveHandler.bind(this)
    }, c.default.createElement("img", {

    id: "large-view-img",
    src: e ? p.default : u.default
}))
}
}])
}(c.default.Component);
f.propTypes = {
},
f.defaultProps = {
}
}
