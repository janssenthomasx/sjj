/**
 * Module: module_75776
 * Original ID: 75776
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
o = c(n(178946)),
i = c(n(304883)),
l = c(n(526209)),
u = (c(n(211051)), n(514326));

function c(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}
l.default.any,
l.default.func,
l.default.node;
var s = function(e) {

    function t(n, o) {

        ! function(e, t) {

            if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
        }(this, t);
    var i = function(e, t) {

        if (!e) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
        return !t  ||  "object"  ! ==   r(t)  &&  "function"  !=  typeof t ? e : t
    }(this, e.call(this, n, o));
return i.performAppear = function(e, t) {

    i.currentlyTransitioningKeys[e] = !0,
    t.componentWillAppear ? t.componentWillAppear(i._handleDoneAppearing.bind(i, e, t)) : i._handleDoneAppearing(e, t)
},
i._handleDoneAppearing = function(e, t) {

    t.componentDidAppear  &&  t.componentDidAppear(),
    delete i.currentlyTransitioningKeys[e];
    var n = (0, u.getChildMapping)(i.props.children);
    n  &&  n.hasOwnProperty(e)  ||  i.performLeave(e, t)
},
i.performEnter = function(e, t) {

    i.currentlyTransitioningKeys[e] = !0,
    t.componentWillEnter ? t.componentWillEnter(i._handleDoneEntering.bind(i, e, t)) : i._handleDoneEntering(e, t)
},
i._handleDoneEntering = function(e, t) {

    t.componentDidEnter  &&  t.componentDidEnter(),
    delete i.currentlyTransitioningKeys[e];
    var n = (0, u.getChildMapping)(i.props.children);
    n  &&  n.hasOwnProperty(e)  ||  i.performLeave(e, t)
},
i.performLeave = function(e, t) {

    i.currentlyTransitioningKeys[e] = !0,
    t.componentWillLeave ? t.componentWillLeave(i._handleDoneLeaving.bind(i, e, t)) : i._handleDoneLeaving(e, t)
},
i._handleDoneLeaving = function(e, t) {

    t.componentDidLeave  &&  t.componentDidLeave(),
    delete i.currentlyTransitioningKeys[e];
    var n = (0, u.getChildMapping)(i.props.children);
    n  &&  n.hasOwnProperty(e) ? i.keysToEnter.push(e) : i.setState((function(t) {

        var n = a({
        }, t.children);
    return delete n[e], {

        children: n
    }
}))
},
i.childRefs = Object.create(null),
i.state = {

    children: (0, u.getChildMapping)(n.children)
},
i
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

    this.currentlyTransitioningKeys = {
    },
this.keysToEnter = [],
this.keysToLeave = []
},
t.prototype.componentDidMount = function() {

    var e = this.state.children;
    for (var t in e) e[t]  &&  this.performAppear(t, this.childRefs[t])
},
t.prototype.componentWillReceiveProps = function(e) {

    var t = (0, u.getChildMapping)(e.children),
    n = this.state.children;
    for (var r in this.setState({

        children: (0, u.mergeChildMappings)(n, t)
    }), t) {

    var a = n  &&  n.hasOwnProperty(r);
    !t[r]  ||  a  ||  this.currentlyTransitioningKeys[r]  ||  this.keysToEnter.push(r)
}
for (var o in n) {

    var i = t  &&  t.hasOwnProperty(o);
    !n[o]  ||  i  ||  this.currentlyTransitioningKeys[o]  ||  this.keysToLeave.push(o)
}
},
t.prototype.componentDidUpdate = function() {

    var e = this,
    t = this.keysToEnter;
    this.keysToEnter = [],
    t.forEach((function(t) {

        return e.performEnter(t, e.childRefs[t])
    }));
var n = this.keysToLeave;
this.keysToLeave = [],
n.forEach((function(t) {

    return e.performLeave(t, e.childRefs[t])
}))
},
t.prototype.render = function() {

    var e = this,
    t = [],
    n = function(n) {

        var r = e.state.children[n];
        if (r) {

            var a = "string"  !=  typeof r.ref,
            l = e.props.childFactory(r),
            u = function(t) {

                e.childRefs[n] = t
            };
        l   == =  r  &&  a  &&  (u = (0, o.default)(r.ref, u)),
        t.push(i.default.cloneElement(l, {

            key: n,
            ref: u
        }))
}
};
for (var r in this.state.children) n(r);
var l = a({
}, this.props);
return delete l.transitionLeave,
delete l.transitionName,
delete l.transitionAppear,
delete l.transitionEnter,
delete l.childFactory,
delete l.transitionLeaveTimeout,
delete l.transitionEnterTimeout,
delete l.transitionAppearTimeout,
delete l.component,
i.default.createElement(this.props.component, l, t)
},
t
}(i.default.Component);
s.displayName = "TransitionGroup",
s.propTypes = {
},
s.defaultProps = {

    component: "span",
    childFactory: function(e) {

        return e
    }
},
t.default = s,
e.exports = t.default
}
