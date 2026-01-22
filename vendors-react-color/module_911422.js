/**
 * Module: module_911422
 * Original ID: 911422
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(34197)),
i = r(n(564919)),
l = r(n(1244)),
u = r(n(103002)),
c = r(n(929216)),
s = r(n(447006)),
f = r(n(556071)),
d = r(n(664245)),
p = function(e, t) {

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
v = r(n(132582)),
h = r(n(421787)),
y = n(986984);
var m = "menuitem-overflowed",
g = function(e) {

    (0, f.default)(n, e);
    var t = (0, d.default)(n);

    function n() {

        var e;
        return (0, c.default)(this, n),
        (e = t.apply(this, arguments)).resizeObserver = null,
        e.mutationObserver = null,
        e.originalTotalWidth = 0,
        e.overflowedItems = [],
        e.menuItemSizes = [],
        e.cancelFrameId = null,
        e.state = {

            lastVisibleIndex: void 0
        },
    e.childRef = p.createRef(),
    e.getMenuItemNodes = function() {

        var t = e.props.prefixCls,
        n = e.childRef.current;
        return n ? [].slice.call(n.children).filter((function(e) {

            return e.className.split(" ").indexOf("".concat(t, "-overflowed-submenu")) < 0
        })) : []
},
e.getOverflowedSubMenuItem = function(t, n, r) {

    var a = e.props,
    o = a.overflowedIndicator,
    c = a.level,
    s = a.mode,
    f = a.prefixCls,
    d = a.theme;
    if (1  ! ==   c  ||  "horizontal"  ! ==   s) return null;
    var v = e.props.children[0].props,
    m = (v.children, v.title, v.style),
    g = (0, u.default)(v, ["children", "title", "style"]),
    b = (0, l.default)({
    }, m),
w = "".concat(t, "-overflowed-indicator"),
k = "".concat(t, "-overflowed-indicator");
0   == =  n.length  &&  !0  ! ==   r ? b = (0, l.default)((0, l.default)({
}, b), {
}, {

display: "none"
}) : r  &&  (b = (0, l.default)((0, l.default)({
}, b), {
}, {

visibility: "hidden",
position: "absolute"
}), w = "".concat(w, "-placeholder"), k = "".concat(k, "-placeholder"));
var C = d ? "".concat(f, "-").concat(d) : "",
E = {
};
return y.menuAllProps.forEach((function(e) {

    void 0  ! ==   g[e]  &&  (E[e] = g[e])
})),
p.createElement(h.default, (0, i.default)({

    title: o,
    className: "".concat(f, "-overflowed-submenu"),
    popupClassName: C
}, E, {

key: w,
eventKey: k,
disabled: !1,
style: b
}), n)
},
e.setChildrenWidthAndResize = function() {

    if ("horizontal"   == =  e.props.mode) {

        var t = e.childRef.current;
        if (t) {

            var n = t.children;
            if (n  &&  0  ! ==   n.length) {

                var r = t.children[n.length - 1];
                (0, y.setStyle)(r, "display", "inline-block");
                var a = e.getMenuItemNodes(),
                o = a.filter((function(e) {

                    return e.className.split(" ").indexOf(m)  >=  0
                }));
            o.forEach((function(e) {

                (0, y.setStyle)(e, "display", "inline-block")
            })),
        e.menuItemSizes = a.map((function(e) {

            return (0, y.getWidth)(e, !0)
        })),
    o.forEach((function(e) {

        (0, y.setStyle)(e, "display", "none")
    })),
e.overflowedIndicatorWidth = (0, y.getWidth)(t.children[t.children.length - 1], !0),
e.originalTotalWidth = e.menuItemSizes.reduce((function(e, t) {

    return e + t
}), 0),
e.handleResize(),
(0, y.setStyle)(r, "display", "none")
}
}
}
},
e.handleResize = function() {

    if ("horizontal"   == =  e.props.mode) {

        var t = e.childRef.current;
        if (t) {

            var n = (0, y.getWidth)(t);
            e.overflowedItems = [];
            var r,
            a = 0;
            e.originalTotalWidth > n + .5  &&  (r = -1, e.menuItemSizes.forEach((function(t) {

                (a  +=  t) + e.overflowedIndicatorWidth  <=  n  &&  (r  +=  1)
            }))),
        e.setState({

            lastVisibleIndex: r
        })
}
}
},
e
}
return (0, s.default)(n, [{

        key: "componentDidMount",
        value: function() {

            var e = this;
            if (this.setChildrenWidthAndResize(), 1   == =  this.props.level  &&  "horizontal"   == =  this.props.mode) {

                var t = this.childRef.current;
                if (!t) return;
                this.resizeObserver = new v.default((function(t) {

                    t.forEach((function() {

                        var t = e.cancelFrameId;
                        cancelAnimationFrame(t), e.cancelFrameId = requestAnimationFrame(e.setChildrenWidthAndResize)
                    }))
            })), [].slice.call(t.children).concat(t).forEach((function(t) {

            e.resizeObserver.observe(t)
        })), "undefined"  !=  typeof MutationObserver  &&  (this.mutationObserver = new MutationObserver((function() {

        e.resizeObserver.disconnect(), [].slice.call(t.children).concat(t).forEach((function(t) {

            e.resizeObserver.observe(t)
        })), e.setChildrenWidthAndResize()
})), this.mutationObserver.observe(t, {

attributes: !1,
childList: !0,
subTree: !1
}))
}
}
}, {

key: "componentWillUnmount",
value: function() {

    this.resizeObserver  &&  this.resizeObserver.disconnect(), this.mutationObserver  &&  this.mutationObserver.disconnect(), cancelAnimationFrame(this.cancelFrameId)
}
}, {

key: "renderChildren",
value: function(e) {

    var t = this,
    n = this.state.lastVisibleIndex;
    return (e  ||  []).reduce((function(r, a, i) {

        var l = a;
        if ("horizontal"   == =  t.props.mode) {

            var u = t.getOverflowedSubMenuItem(a.props.eventKey, []);
            void 0  ! ==   n  &&  -1  ! ==   t.props.className.indexOf("".concat(t.props.prefixCls, "-root"))  &&  (i > n  &&  (l = p.cloneElement(a, {

                style: {

                    display: "none"
                },
            eventKey: "".concat(a.props.eventKey, "-hidden"),
            className: "".concat(m)
        })), i   == =  n + 1  &&  (t.overflowedItems = e.slice(n + 1).map((function(e) {

        return p.cloneElement(e, {

            key: e.props.eventKey,
            mode: "vertical-left"
        })
})), u = t.getOverflowedSubMenuItem(a.props.eventKey, t.overflowedItems)));
var c = [].concat((0, o.default)(r), [u, l]);
return i   == =  e.length - 1  &&  c.push(t.getOverflowedSubMenuItem(a.props.eventKey, [], !0)), c
}
return [].concat((0, o.default)(r), [l])
}), [])
}
}, {

key: "render",
value: function() {

    var e = this.props,
    t = (e.visible, e.prefixCls, e.overflowedIndicator, e.mode, e.level, e.tag),
    n = e.children,
    r = (e.theme, (0, u.default)(e, ["visible", "prefixCls", "overflowedIndicator", "mode", "level", "tag", "children", "theme"])),
    a = t;
    return p.createElement(a, (0, i.default)({

        ref: this.childRef
    }, r), this.renderChildren(n))
}
}]),
n
}(p.Component);
g.defaultProps = {

    tag: "div",
    className: ""
};
t.default = g
}
