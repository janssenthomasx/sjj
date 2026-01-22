/**
 * Module: module_349789
 * Original ID: 349789
 */

(e, t, n) => {

    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    });
var a = function() {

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
o = n(304883),
i = c(o),
l = n(526209),
u = c(n(881281));

function c(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var s = {

    "ps-scroll-y": "onScrollY",
    "ps-scroll-x": "onScrollX",
    "ps-scroll-up": "onScrollUp",
    "ps-scroll-down": "onScrollDown",
    "ps-scroll-left": "onScrollLeft",
    "ps-scroll-right": "onScrollRight",
    "ps-y-reach-start": "onYReachStart",
    "ps-y-reach-end": "onYReachEnd",
    "ps-x-reach-start": "onXReachStart",
    "ps-x-reach-end": "onXReachEnd"
};
Object.freeze(s);
var f = function(e) {

    function t(e) {

        ! function(e, t) {

            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
        }(this, t);
    var n = function(e, t) {

        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !t  ||  "object"  ! ==   r(t)  &&  "function"  !=  typeof t ? e : t
    }(this, (t.__proto__  ||  Object.getPrototypeOf(t)).call(this, e));
return n.handleRef = function(e) {

    n._container = e,
    n.props.containerRef(e)
},
n._handlerByEvent = new Map,
n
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
a(t, [{

        key: "componentDidMount",
        value: function() {

            var e = this;
            u.default.initialize(this._container, this.props.option), Object.keys(s).forEach((function(t) {

                var n = e.props[s[t]];
                if (n) {

                    var r = function() {

                        return n(e._container)
                    };
                e._handlerByEvent.set(t, r), e._container.addEventListener(t, r, !1)
            }
    }))
}
}, {

key: "componentDidUpdate",
value: function() {

    u.default.update(this._container)
}
}, {

key: "componentWillUnmount",
value: function() {

    var e = this;
    Object.keys(this._handlerByEvent).forEach((function(t, n) {

        e._container.removeEventListener(n, t, !1)
    })), this._handlerByEvent.clear(), u.default.destroy(this._container)
}
}, {

key: "setScrollTop",
value: function(e) {

    return !!this._container  &&  (this._container.scrollTop = e, u.default.update(this._container), !0)
}
}, {

key: "setScrollLeft",
value: function(e) {

    return !!this._container  &&  (this._container.scrollLeft = e, u.default.update(this._container), !0)
}
}, {

key: "render",
value: function() {

    var e = this.props,
    t = e.children,
    n = e.className;
    return i.default.createElement("div", {

        className: "scrollbar-container " + n,
        ref: this.handleRef
    }, t)
}
}]),
t
}(o.Component);
t.default = f,
f.defaultProps = {

    className: "",
    option: void 0,
    containerRef: function() {
    },
onScrollY: void 0,
onScrollX: void 0,
onScrollUp: void 0,
onScrollDown: void 0,
onScrollLeft: void 0,
onScrollRight: void 0,
onYReachStart: void 0,
onYReachEnd: void 0,
onXReachStart: void 0,
onXReachEnd: void 0
},
f.propTypes = {

    children: l.PropTypes.node.isRequired,
    className: l.PropTypes.string,
    option: l.PropTypes.object,
    containerRef: l.PropTypes.func,
    onScrollY: l.PropTypes.func,
    onScrollX: l.PropTypes.func,
    onScrollUp: l.PropTypes.func,
    onScrollDown: l.PropTypes.func,
    onScrollLeft: l.PropTypes.func,
    onScrollRight: l.PropTypes.func,
    onYReachStart: l.PropTypes.func,
    onYReachEnd: l.PropTypes.func,
    onXReachStart: l.PropTypes.func,
    onXReachEnd: l.PropTypes.func
},
e.exports = t.default
}
