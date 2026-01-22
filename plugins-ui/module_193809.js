/**
 * Module: module_193809
 * Original ID: 193809
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
n(604638);
var d = n(133154);
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = c(this, t, [e])).state = {

            showGuideLoading: e.showGuideLoading
        },
    n
}
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "UNSAFE_componentWillReceiveProps",
        value: function(e) {

            this.setState({

                showGuideLoading: e.showGuideLoading
            })
    }
}, {

key: "render",
value: function() {

    var e = this.state.showGuideLoading ? "show" : "hide";
    return React.createElement("div", {

        className: "guideloadingWrapper " + e
    }, React.createElement("div", {

    className: "guideloading"
}, React.createElement("img", {

className: "image",
src: d
})))
}
}])
}(React.Component)
}
