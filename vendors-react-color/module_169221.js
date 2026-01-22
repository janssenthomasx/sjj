/**
 * Module: module_169221
 * Original ID: 169221
 */

(e, t, n) => {

    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.active = void 0;
var a,
o = Object.assign  ||  function(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = arguments[t];
        for (var r in n) Object.prototype.hasOwnProperty.call(n, r)  &&  (e[r] = n[r])
    }
return e
},
i = n(304883),
l = (a = i)  &&  a.__esModule ? a : {

    default: a
};

function u(e, t) {

    if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return !t  ||  "object"  ! ==   r(t)  &&  "function"  !=  typeof t ? e : t
}
var c = t.active = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : "span";
    return function(n) {

        function a() {

            var n,
            r,
            i;
            ! function(e, t) {

                if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
            }(this, a);
        for (var c = arguments.length, s = Array(c), f = 0; f < c; f++) s[f] = arguments[f];
        return r = i = u(this, (n = a.__proto__  ||  Object.getPrototypeOf(a)).call.apply(n, [this].concat(s))),
        i.state = {

            active: !1
        },
    i.handleMouseDown = function() {

        return i.setState({

            active: !0
        })
},
i.handleMouseUp = function() {

    return i.setState({

        active: !1
    })
},
i.render = function() {

    return l.default.createElement(t, {

        onMouseDown: i.handleMouseDown,
        onMouseUp: i.handleMouseUp
    }, l.default.createElement(e, o({
}, i.props, i.state)))
},
u(i, r)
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
a
}(l.default.Component)
};
t.default = c
}
