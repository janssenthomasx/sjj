/**
 * Module: module_716641
 * Original ID: 716641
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
o = p(n(841467)),
i = p(n(807263)),
l = p(n(762770)),
u = n(825162),
c = p(n(304883)),
s = p(n(526209)),
f = n(276033),
d = n(168690);

function p(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}

function v(e, t) {

    if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return !t  ||  "object"  ! ==   r(t)  &&  "function"  !=  typeof t ? e : t
}
var h = [];
u.transitionEnd  &&  h.push(u.transitionEnd),
u.animationEnd  &&  h.push(u.animationEnd);
s.default.node,
d.nameShape.isRequired,
s.default.bool,
s.default.bool,
s.default.bool,
s.default.number,
s.default.number,
s.default.number;
var y = function(e) {

    function t() {

        var n,
        r;
        ! function(e, t) {

            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
        }(this, t);
    for (var a = arguments.length, o = Array(a), i = 0; i < a; i++) o[i] = arguments[i];
    return n = r = v(this, e.call.apply(e, [this].concat(o))),
    r.componentWillAppear = function(e) {

        r.props.appear ? r.transition("appear", e, r.props.appearTimeout) : e()
    },
r.componentWillEnter = function(e) {

    r.props.enter ? r.transition("enter", e, r.props.enterTimeout) : e()
},
r.componentWillLeave = function(e) {

    r.props.leave ? r.transition("leave", e, r.props.leaveTimeout) : e()
},
v(r, n)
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
t.prototype.componentWillMount = function() {

    this.classNameAndNodeQueue = [],
    this.transitionTimeouts = []
},
t.prototype.componentWillUnmount = function() {

    this.unmounted = !0,
    this.timeout  &&  clearTimeout(this.timeout),
    this.transitionTimeouts.forEach((function(e) {

        clearTimeout(e)
    })),
this.classNameAndNodeQueue.length = 0
},
t.prototype.transition = function(e, t, n) {

    var r = (0, f.findDOMNode)(this);
    if (r) {

        var a = this.props.name[e]  ||  this.props.name + "-" + e,
        l = this.props.name[e + "Active"]  ||  a + "-active",
        c = null,
        s = void 0;
        (0, o.default)(r, a),
        this.queueClassAndNode(l, r);
        var d = function(e) {

            e  &&  e.target  ! ==   r  ||  (clearTimeout(c), s  &&  s(), (0, i.default)(r, a), (0, i.default)(r, l), s  &&  s(), t  &&  t())
        };
    n ? (c = setTimeout(d, n), this.transitionTimeouts.push(c)) : u.transitionEnd  &&  (s = function(e, t) {

        return h.length ? h.forEach((function(n) {

            return e.addEventListener(n, t, !1)
        })) : setTimeout(t, 0),
    function() {

        h.length  &&  h.forEach((function(n) {

            return e.removeEventListener(n, t, !1)
        }))
}
}(r, d))
} else t  &&  t()
},
t.prototype.queueClassAndNode = function(e, t) {

    var n = this;
    this.classNameAndNodeQueue.push({

        className: e,
        node: t
    }),
this.rafHandle  ||  (this.rafHandle = (0, l.default)((function() {

    return n.flushClassNameAndNodeQueue()
})))
},
t.prototype.flushClassNameAndNodeQueue = function() {

    this.unmounted  ||  this.classNameAndNodeQueue.forEach((function(e) {

        e.node.scrollTop, (0, o.default)(e.node, e.className)
    })),
this.classNameAndNodeQueue.length = 0,
this.rafHandle = null
},
t.prototype.render = function() {

    var e = a({
    }, this.props);
return delete e.name,
delete e.appear,
delete e.enter,
delete e.leave,
delete e.appearTimeout,
delete e.enterTimeout,
delete e.leaveTimeout,
delete e.children,
c.default.cloneElement(c.default.Children.only(this.props.children), e)
},
t
}(c.default.Component);
y.displayName = "CSSTransitionGroupChild",
y.propTypes = {
},
t.default = y,
e.exports = t.default
}
