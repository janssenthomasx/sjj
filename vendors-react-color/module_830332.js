/**
 * Module: module_830332
 * Original ID: 830332
 */

(e, t, n) => {

    var r = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    });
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
u = n(526209),
c = s(n(795858));

function s(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
var f = {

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
Object.freeze(f);
var d = function(e) {

    function t(e) {

        ! function(e, t) {

            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
        }(this, t);
    var n = function(e, t) {

        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !t  ||  "object"  ! ==   r(t)  &&  "function"  !=  typeof t ? e : t
    }(this, (t.__proto__  ||  Object.getPrototypeOf(t)).call(this, e));
return n.handleRef = n.handleRef.bind(n),
n._handlerByEvent = {
},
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
o(t, [{

        key: "componentDidMount",
        value: function() {

            this.props.option  &&  console.warn('react-perfect-scrollbar: the "option" prop has been deprecated in favor of "options"'), this._ps = new c.default(this._container, this.props.options  ||  this.props.option), this._updateEventHook(), this._updateClassName()
        }
}, {

key: "componentDidUpdate",
value: function(e) {

    this._updateEventHook(e), this.updateScroll(), e.className  ! ==   this.props.className  &&  this._updateClassName()
}
}, {

key: "componentWillUnmount",
value: function() {

    var e = this;
    Object.keys(this._handlerByEvent).forEach((function(t) {

        var n = e._handlerByEvent[t];
        n  &&  e._container.removeEventListener(t, n, !1)
    })), this._handlerByEvent = {
}, this._ps.destroy(), this._ps = null
}
}, {

key: "_updateEventHook",
value: function() {

    var e = this,
    t = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
    };
Object.keys(f).forEach((function(n) {

    var r = e.props[f[n]],
    a = t[f[n]];
    if (r  ! ==   a) {

        if (a) {

            var o = e._handlerByEvent[n];
            e._container.removeEventListener(n, o, !1), e._handlerByEvent[n] = null
        }
    if (r) {

        var i = function() {

            return r(e._container)
        };
    e._container.addEventListener(n, i, !1), e._handlerByEvent[n] = i
}
}
}))
}
}, {

key: "_updateClassName",
value: function() {

    var e = this.props.className,
    t = this._container.className.split(" ").filter((function(e) {

        return e.match(/^ps([-_].+|)$/)
    })).join(" ");
this._container  &&  (this._container.className = "scrollbar-container" + (e ? " " + e : "") + (t ? " " + t : ""))
}
}, {

key: "updateScroll",
value: function() {

    this.props.onSync(this._ps)
}
}, {

key: "handleRef",
value: function(e) {

    this._container = e, this.props.containerRef(e)
}
}, {

key: "render",
value: function() {

    var e = this.props,
    t = (e.className, e.style),
    n = (e.option, e.options, e.containerRef, e.onScrollY, e.onScrollX, e.onScrollUp, e.onScrollDown, e.onScrollLeft, e.onScrollRight, e.onYReachStart, e.onYReachEnd, e.onXReachStart, e.onXReachEnd, e.component),
    r = (e.onSync, e.children),
    o = function(e, t) {

        var n = {
        };
    for (var r in e) t.indexOf(r)  >=  0  ||  Object.prototype.hasOwnProperty.call(e, r)  &&  (n[r] = e[r]);
    return n
}(e, ["className", "style", "option", "options", "containerRef", "onScrollY", "onScrollX", "onScrollUp", "onScrollDown", "onScrollLeft", "onScrollRight", "onYReachStart", "onYReachEnd", "onXReachStart", "onXReachEnd", "component", "onSync", "children"]),
i = n;
return l.default.createElement(i, a({

    style: t,
    ref: this.handleRef
}, o), r)
}
}]),
t
}(i.Component);
t.default = d,
d.defaultProps = {

    className: "",
    style: void 0,
    option: void 0,
    options: void 0,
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
onXReachEnd: void 0,
onSync: function(e) {

    return e.update()
},
component: "div"
},
d.propTypes = {

    children: u.PropTypes.node.isRequired,
    className: u.PropTypes.string,
    style: u.PropTypes.object,
    option: u.PropTypes.object,
    options: u.PropTypes.object,
    containerRef: u.PropTypes.func,
    onScrollY: u.PropTypes.func,
    onScrollX: u.PropTypes.func,
    onScrollUp: u.PropTypes.func,
    onScrollDown: u.PropTypes.func,
    onScrollLeft: u.PropTypes.func,
    onScrollRight: u.PropTypes.func,
    onYReachStart: u.PropTypes.func,
    onYReachEnd: u.PropTypes.func,
    onXReachStart: u.PropTypes.func,
    onXReachEnd: u.PropTypes.func,
    onSync: u.PropTypes.func,
    component: u.PropTypes.string
},
e.exports = t.default
}
