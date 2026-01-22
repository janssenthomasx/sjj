/**
 * Module: module_66543
 * Original ID: 66543
 */

(A, t, e) => {

    "use strict";
    var r = e(283673),
    n = e(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.connect = function(A, t) {

    void 0   == =  t  &&  (t = {
    });
var e = !!A,
r = A  ||  C;
return function(n) {

    var I = function(t) {

        function a(A, e) {

            var n = t.call(this, A, e)  ||  this;
            return n.unsubscribe = null,
            n.handleChange = function() {

                if (n.unsubscribe) {

                    var A = r(n.store.getState(), n.props);
                    n.setState({

                        subscribed: A
                    })
            }
    },
n.store = n.context,
n.state = {

    subscribed: r(n.store.getState(), A),
    store: n.store,
    props: A
},
n
}
return s(a, t),
a.getDerivedStateFromProps = function(t, e) {

    return A  &&  2   == =  A.length  &&  t  ! ==   e.props ? {

        subscribed: r(e.store.getState(), t),
        props: t
    } : {

    props: t
}
},
a.prototype.componentDidMount = function() {

    this.trySubscribe()
},
a.prototype.componentWillUnmount = function() {

    this.tryUnsubscribe()
},
a.prototype.shouldComponentUpdate = function(A, t) {

    return !(0, o.default)(this.props, A)  ||  !(0, o.default)(this.state.subscribed, t.subscribed)
},
a.prototype.trySubscribe = function() {

    e  &&  (this.unsubscribe = this.store.subscribe(this.handleChange), this.handleChange())
},
a.prototype.tryUnsubscribe = function() {

    this.unsubscribe  &&  (this.unsubscribe(), this.unsubscribe = null)
},
a.prototype.render = function() {

    var A = u(u(u({
    }, this.props), this.state.subscribed), {

    store: this.store
});
return i.createElement(n, u({
}, A, {

ref: this.props.miniStoreForwardedRef
}))
},
a.displayName = "Connect(" + function(A) {

    return A.displayName  ||  A.name  ||  "Component"
}(n) + ")",
a.contextType = g.MiniStoreContext,
a
}(i.Component);
if (t.forwardRef) {

    var C = i.forwardRef((function(A, t) {

        return i.createElement(I, u({
        }, A, {

        miniStoreForwardedRef: t
    }))
}));
return (0, a.default)(C, n)
}
return (0, a.default)(I, n)
}
};
var i = function(A, t) {

    if ("function"  ==  typeof WeakMap) var e = new WeakMap,
    r = new WeakMap;
    return function(A, t) {

        if (!t  &&  A  &&  A.__esModule) return A;
        var i,
        o,
        a = {

            __proto__: null,
            default: A
        };
    if (null   == =  A  ||  "object"  !=  n(A)  &&  "function"  !=  typeof A) return a;
    if (i = t ? r : e) {

        if (i.has(A)) return i.get(A);
        i.set(A, a)
    }
for (var g in A) "default"  ! ==   g  &&  {
}.hasOwnProperty.call(A, g)  &&  ((o = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(A, g))  &&  (o.get  ||  o.set) ? i(a, g, o) : a[g] = A[g]);
return a
}(A, t)
}(e(304883)),
o = r(e(345182)),
a = r(e(146220)),
g = e(988876);
var I,
s = (I = function(A, t) {

    return I = Object.setPrototypeOf  ||  {

        __proto__: []
    }
instanceof Array  &&  function(A, t) {

    A.__proto__ = t
}  ||  function(A, t) {

for (var e in t) t.hasOwnProperty(e)  &&  (A[e] = t[e])
}, I(A, t)
}, function(A, t) {

function e() {

    this.constructor = A
}
I(A, t), A.prototype = null   == =  t ? Object.create(t) : (e.prototype = t.prototype, new e)
}),
u = function() {

    return u = Object.assign  ||  function(A) {

        for (var t, e = 1, r = arguments.length; e < r; e++)
        for (var n in t = arguments[e]) Object.prototype.hasOwnProperty.call(t, n)  &&  (A[n] = t[n]);
        return A
    },
u.apply(this, arguments)
};
var C = function() {

    return {
    }
}
}
