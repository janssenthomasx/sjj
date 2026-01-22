/**
 * Module: ColorWrap
 * Original ID: 174203
 * Exports: ColorWrap
 */

(e, t, n) => {

    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ColorWrap = void 0;
var a = Object.assign  ||  function(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = arguments[t];
        for (var r in n) Object.prototype.hasOwnProperty.call(n, r)  &&  (e[r] = n[r])
    }
return e
},
o = function() {

    function e(e, t) {

        for (var n = 0; n < t.length; n++) {

            var r = t[n];
            r.enumerable = r.enumerable  ||  !1,
            r.configurable = !0,
            "value" in r  &&  (r.writable = !0),
            Object.defineProperty(e, r.key, r)
        }
}
return function(t, n, r) {

    return n  &&  e(t.prototype, n),
    r  &&  e(t, r),
    t
}
}(),
i = n(304883),
l = s(i),
u = s(n(388160)),
c = s(n(922918));

function s(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var f = t.ColorWrap = function(e) {

    var t = function(t) {

        function n(e) {

            ! function(e, t) {

                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }(this, n);
        var t = function(e, t) {

            if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t  ||  "object"  ! ==   r(t)  &&  "function"  !=  typeof t ? e : t
        }(this, (n.__proto__  ||  Object.getPrototypeOf(n)).call(this));
    return t.handleChange = function(e, n) {

        if (c.default.simpleCheckForValidColor(e)) {

            var r = c.default.toState(e, e.h  ||  t.state.oldHue);
            t.setState(r),
            t.props.onChangeComplete  &&  t.debounce(t.props.onChangeComplete, r, n),
            t.props.onChange  &&  t.props.onChange(r, n)
        }
},
t.handleSwatchHover = function(e, n) {

    if (c.default.simpleCheckForValidColor(e)) {

        var r = c.default.toState(e, e.h  ||  t.state.oldHue);
        t.props.onSwatchHover  &&  t.props.onSwatchHover(r, n)
    }
},
t.state = a({
}, c.default.toState(e.color, 0)),
t.debounce = (0, u.default)((function(e, t, n) {

    e(t, n)
}), 100),
t
}
return function(e, t) {

    if ("function"  !=  typeof t  &&  null  ! ==   t) throw new TypeError("Super expression must either be null or a function, not " + r(t));
    e.prototype = Object.create(t  &&  t.prototype, {

        constructor: {

            value: e,
            enumerable: !1,
            writable: !0,
            configurable: !0
        }
}),
t  &&  (Object.setPrototypeOf ? Object.setPrototypeOf(e, t) : e.__proto__ = t)
}(n, t),
o(n, [{

        key: "componentWillReceiveProps",
        value: function(e) {

            this.setState(a({
            }, c.default.toState(e.color, this.state.oldHue)))
    }
}, {

key: "render",
value: function() {

    var t = {
    };
return this.props.onSwatchHover  &&  (t.onSwatchHover = this.handleSwatchHover), l.default.createElement(e, a({
}, this.props, this.state, {

onChange: this.handleChange
}, t))
}
}]),
n
}(i.PureComponent  ||  i.Component);
return t.propTypes = a({
}, e.propTypes),
t.defaultProps = a({
}, e.defaultProps, {

color: {

    h: 250,
    s: .5,
    l: .2,
    a: 1
}
}),
t
};
t.default = f
}
