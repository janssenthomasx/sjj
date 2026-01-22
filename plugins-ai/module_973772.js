/**
 * Module: module_973772
 * Original ID: 973772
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
c = a(n(486421));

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
n(231985);
var d = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = u(this, t)).state = {

            loading: !0,
            loadingIconCenter: !0
        },
    e
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onPictureLoad",
        value: function() {

            this.props.onPictureLoad(), this.setState({

                loading: !1,
                loadingIconCenter: !1
            })
    }
}, {

key: "render",
value: function() {

    var e = this.props,
    t = e.picture,
    n = e.imgStyle;
    return React.createElement("div", {

        className: "image-wrapper"
    }, React.createElement(c.default, {

    show: this.state.loading,
    center: this.state.loadingIconCenter,
    className: "image-wrapper-loading"
}), React.createElement("img", {

className: "image-wrapper-image",
src: t,
style: n,
onLoad: this.onPictureLoad.bind(this)
}))
}
}])
}(React.Component);
t.default = d
}
