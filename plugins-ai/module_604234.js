/**
 * Module: module_604234
 * Original ID: 604234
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
u = a(n(487547)),
p = a(n(716433)),
d = a(n(796709));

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
var m = {

    none: "none",
    error: "error",
    loading: "loading"
};
Object.freeze(m);
var h = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = g(this, t, [e])).state = {

            pictureMask: "loading"
        },
    n
}
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "_renderPictureMask",
        value: function(e) {

            switch (e) {

                case m.loading:
                return c.default.createElement("img", {

                    className: "pciture_info loading",
                    src: u.default
                });
            case m.error:
            return c.default.createElement("img", {

                className: "pciture_info",
                src: p.default
            });
        default:
        return
    }
}
}, {

key: "handleOnload",
value: function(e, t, n) {

    this.setState({

        pictureMask: m.none
    })
}
}, {

key: "render",
value: function() {

    var e = this.props.picture,
    t = this.props.isDefault ? m.loading : m.none;
    return this.props.picture.loading ? t = m.loading : this.props.picture.error  &&  (t = m.error), c.default.createElement("div", {

        className: "model_image_wrapper"
    }, c.default.createElement("img", {

    className: "picture_wrapper_img",
    src: e.url,
    onLoad: this.handleOnload.bind(this, e.id, e.url)
}), this._renderPictureMask(t))
}
}])
}(c.default.Component);
h.defaultProps = {

    picture: {

        url: d.default
    }
};
t.default = h
}
