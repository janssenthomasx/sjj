/**
 * Module: module_787479
 * Original ID: 787479
 */

(e, t, n) => {

    var r = n(194243);
    t.__esModule = !0;
    var a = Object.assign  ||  function(e) {

        for (var t = 1; t < arguments.length; t++) {

            var n = arguments[t];
            for (var r in n) Object.prototype.hasOwnProperty.call(n, r)  &&  (e[r] = n[r])
        }
    return e
},
o = s(n(304883)),
i = s(n(526209)),
l = s(n(75776)),
u = s(n(716641)),
c = n(168690);

function s(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}

function f(e, t) {

    if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return !t  ||  "object"  ! ==   r(t)  &&  "function"  !=  typeof t ? e : t
}
c.nameShape.isRequired,
i.default.bool,
i.default.bool,
i.default.bool,
(0, c.transitionTimeout)("Appear"),
(0, c.transitionTimeout)("Enter"),
(0, c.transitionTimeout)("Leave");
var d = function(e) {

    function t() {

        var n,
        r;
        ! function(e, t) {

            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
        }(this, t);
    for (var a = arguments.length, i = Array(a), l = 0; l < a; l++) i[l] = arguments[l];
    return n = r = f(this, e.call.apply(e, [this].concat(i))),
    r._wrapChild = function(e) {

        return o.default.createElement(u.default, {

            name: r.props.transitionName,
            appear: r.props.transitionAppear,
            enter: r.props.transitionEnter,
            leave: r.props.transitionLeave,
            appearTimeout: r.props.transitionAppearTimeout,
            enterTimeout: r.props.transitionEnterTimeout,
            leaveTimeout: r.props.transitionLeaveTimeout
        }, e)
},
f(r, n)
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
}(t, e),
t.prototype.render = function() {

    return o.default.createElement(l.default, a({
    }, this.props, {

    childFactory: this._wrapChild
}))
},
t
}(o.default.Component);
d.displayName = "CSSTransitionGroup",
d.propTypes = {
},
d.defaultProps = {

    transitionAppear: !1,
    transitionEnter: !0,
    transitionLeave: !0
},
t.default = d,
e.exports = t.default
}
