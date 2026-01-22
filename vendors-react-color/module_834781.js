/**
 * Module: module_834781
 * Original ID: 834781
 */

(e, t, n) => {

    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.handleFocus = void 0;
var a,
o = Object.assign  ||  function(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = arguments[t];
        for (var r in n) Object.prototype.hasOwnProperty.call(n, r)  &&  (e[r] = n[r])
    }
return e
},
i = function() {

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
l = n(304883),
u = (a = l)  &&  a.__esModule ? a : {

    default: a
};

function c(e, t) {

    if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return !t  ||  "object"  ! ==   r(t)  &&  "function"  !=  typeof t ? e : t
}
t.handleFocus = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "span";
    return function(n) {

        function a() {

            var e,
            t,
            n;
            ! function(e, t) {

                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }(this, a);
        for (var r = arguments.length, o = Array(r), i = 0; i < r; i++) o[i] = arguments[i];
        return t = n = c(this, (e = a.__proto__  ||  Object.getPrototypeOf(a)).call.apply(e, [this].concat(o))),
        n.state = {

            focus: !1
        },
    n.handleFocus = function() {

        return n.setState({

            focus: !0
        })
},
n.handleBlur = function() {

    return n.setState({

        focus: !1
    })
},
c(n, t)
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
}(a, n),
i(a, [{

        key: "render",
        value: function() {

            return u.default.createElement(t, {

                onFocus: this.handleFocus,
                onBlur: this.handleBlur
            }, u.default.createElement(e, o({
        }, this.props, this.state)))
}
}]),
a
}(u.default.Component)
}
}
