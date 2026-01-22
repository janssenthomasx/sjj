/**
 * Module: module_520581
 * Original ID: 520581
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0,
t.getOpenCount = function() {

    return 0
};
var o = r(n(929216)),
i = r(n(447006)),
l = r(n(43994)),
u = r(n(556071)),
c = r(n(664245)),
s = r(n(446170)),
f = r(n(336441)),
d = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = t ? r : n) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var u in e) "default"  ! ==   u  &&  {
}.hasOwnProperty.call(e, u)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, u))  &&  (i.get  ||  i.set) ? o(l, u, i) : l[u] = e[u]);
return l
}(e, t)
}(n(304883)),
p = r(n(967297)),
v = r(n(838816)),
h = r(n(953196)),
y = r(n(410162)),
m = r(n(816475)),
g = r(n(229246));
var b = 0,
w = (0, h.default)();
var k = {
},
C = function(e) {

    if (!w) return null;
    if (e) {

        if ("string"  ==  typeof e) return document.querySelectorAll(e)[0];
        if ("function"  ==  typeof e) return e();
        if ("object"   == =  (0, f.default)(e)  &&  e instanceof window.HTMLElement) return e
    }
return document.body
},
E = function(e) {

    (0, u.default)(n, e);
    var t = (0, c.default)(n);

    function n(e) {

        var r;
        return (0, o.default)(this, n),
        r = t.call(this, e),
        (0, s.default)((0, l.default)(r), "container", void 0),
        (0, s.default)((0, l.default)(r), "componentRef", d.createRef()),
        (0, s.default)((0, l.default)(r), "rafId", void 0),
        (0, s.default)((0, l.default)(r), "scrollLocker", void 0),
        (0, s.default)((0, l.default)(r), "renderComponent", void 0),
        (0, s.default)((0, l.default)(r), "updateScrollLocker", (function(e) {

            var t = (e  ||  {
            }).visible,
        n = r.props,
        a = n.getContainer,
        o = n.visible;
        o  &&  o  ! ==   t  &&  w  &&  C(a)  ! ==   r.scrollLocker.getContainer()  &&  r.scrollLocker.reLock({

            container: C(a)
        })
})),
(0, s.default)((0, l.default)(r), "updateOpenCount", (function(e) {

    var t = e  ||  {
    },
n = t.visible,
a = t.getContainer,
o = r.props,
i = o.visible,
l = o.getContainer;
i  ! ==   n  &&  w  &&  C(l)   == =  document.body  &&  (i  &&  !n ? b  +=  1 : e  &&  (b  -=  1)), ("function"  ==  typeof l  &&  "function"  ==  typeof a ? l.toString()  ! ==   a.toString() : l  ! ==   a)  &&  r.removeCurrentContainer()
})),
(0, s.default)((0, l.default)(r), "attachToParent", (function() {

    if (arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0]  ||  r.container  &&  !r.container.parentNode) {

        var e = C(r.props.getContainer);
        return !!e  &&  (e.appendChild(r.container), !0)
    }
return !0
})),
(0, s.default)((0, l.default)(r), "getContainer", (function() {

    return w ? (r.container  ||  (r.container = document.createElement("div"), r.attachToParent(!0)), r.setWrapperClassName(), r.container) : null
})),
(0, s.default)((0, l.default)(r), "setWrapperClassName", (function() {

    var e = r.props.wrapperClassName;
    r.container  &&  e  &&  e  ! ==   r.container.className  &&  (r.container.className = e)
})),
(0, s.default)((0, l.default)(r), "removeCurrentContainer", (function() {

    var e;
    null   == =  (e = r.container)  ||  void 0   == =  e  ||  null   == =  (e = e.parentNode)  ||  void 0   == =  e  ||  e.removeChild(r.container)
})),
(0, s.default)((0, l.default)(r), "switchScrollingEffect", (function() {

    1  ! ==   b  ||  Object.keys(k).length ? b  ||  ((0, m.default)(k), k = {
    }, (0, y.default)(!0)) : ((0, y.default)(), k = (0, m.default)({

    overflow: "hidden",
    overflowX: "hidden",
    overflowY: "hidden"
}))
})),
r.scrollLocker = new g.default({

    container: C(e.getContainer)
}),
r
}
return (0, i.default)(n, [{

        key: "componentDidMount",
        value: function() {

            var e = this;
            this.updateOpenCount(), this.attachToParent()  ||  (this.rafId = (0, p.default)((function() {

                e.forceUpdate()
            })))
    }
}, {

key: "componentDidUpdate",
value: function(e) {

    this.updateOpenCount(e), this.updateScrollLocker(e), this.setWrapperClassName(), this.attachToParent()
}
}, {

key: "componentWillUnmount",
value: function() {

    var e = this.props,
    t = e.visible,
    n = e.getContainer;
    w  &&  C(n)   == =  document.body  &&  (b = t  &&  b ? b - 1 : b), this.removeCurrentContainer(), p.default.cancel(this.rafId)
}
}, {

key: "render",
value: function() {

    var e = this.props,
    t = e.children,
    n = e.forceRender,
    r = e.visible,
    a = null,
    o = {

        getOpenCount: function() {

            return b
        },
    getContainer: this.getContainer,
    switchScrollingEffect: this.switchScrollingEffect,
    scrollLocker: this.scrollLocker
};
return (n  ||  r  ||  this.componentRef.current)  &&  (a = d.createElement(v.default, {

    getContainer: this.getContainer,
    ref: this.componentRef
}, t(o))), a
}
}]),
n
}(d.Component);
t.default = E
}
