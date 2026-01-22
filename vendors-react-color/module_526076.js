/**
 * Module: module_526076
 * Original ID: 526076
 */

(e, t, n) => {

    var r = n(592136),
    a = n(797560),
    o = n(416996),
    i = n(684190),
    l = n(999944),
    u = n(126007),
    c = n(474653),
    s = n(690294),
    f = n(194243),
    d = ["axis",
        "bounds",
        "children",
        "defaultPosition",
        "defaultClassName",
        "defaultClassNameDragging",
        "defaultClassNameDragged",
        "position",
        "positionOffset",
        "scale"];

    function p(e, t) {

        var n = Object.keys(e);
        if (Object.getOwnPropertySymbols) {

            var r = Object.getOwnPropertySymbols(e);
            t  &&  (r = r.filter((function(t) {

                return Object.getOwnPropertyDescriptor(e, t).enumerable
            }))),
        n.push.apply(n, r)
    }
return n
}

function v(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? p(Object(n), !0).forEach((function(t) {

        a(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : p(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function h(e, t, n) {

    return t = c(t),
    u(e, y() ? Reflect.construct(t, n  ||  [], c(e).constructor) : t.apply(e, n))
}

function y() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (y = function() {

    return !!e
})()
}
Object.defineProperty(t, "__esModule", {

    value: !0
}),
Object.defineProperty(t, "DraggableCore", {

    enumerable: !0,
    get: function() {

        return x.default
    }
}),
t.default = void 0;
var m = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    r = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var a,
        o,
        i = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  f(e)  &&  "function"  !=  typeof e) return i;
    if (a = t ? r : n) {

        if (a.has(e)) return a.get(e);
        a.set(e, i)
    }
for (var l in e) "default"  ! ==   l  &&  {
}.hasOwnProperty.call(e, l)  &&  ((o = (a = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, l))  &&  (o.get  ||  o.set) ? a(i, l, o) : i[l] = e[l]);
return i
}(e, t)
}(n(304883)),
g = O(n(526209)),
b = O(n(276033)),
w = n(579889),
k = n(1880),
C = n(360477),
E = n(610323),
x = O(n(201291)),
_ = O(n(177615));

function O(e) {

    return e  &&  e.__esModule ? e : {

        default: e
    }
}

function P() {

    return P = Object.assign ? Object.assign.bind() : function(e) {

        for (var t = 1; t < arguments.length; t++) {

            var n = arguments[t];
            for (var r in n)({
            }).hasOwnProperty.call(n, r)  &&  (e[r] = n[r])
    }
return e
},
P.apply(null, arguments)
}

function M(e, t, n) {

    return (t = function(e) {

        var t = function(e, t) {

            if ("object"  !=  f(e)  ||  !e) return e;
            var n = e[Symbol.toPrimitive];
            if (void 0  ! ==   n) {

                var r = n.call(e, t  ||  "default");
                if ("object"  !=  f(r)) return r;
                throw new TypeError("@@toPrimitive must return a primitive value.")
            }
        return ("string"   == =  t ? String : Number)(e)
    }(e, "string");
return "symbol"  ==  f(t) ? t : t + ""
}(t)) in e ? Object.defineProperty(e, t, {

value: n,
enumerable: !0,
configurable: !0,
writable: !0
}) : e[t] = n,
e
}
var S = function(e) {

    function t(e) {

        var n;
        return i(this, t),
        M(n = h(this, t, [e]), "onDragStart", (function(e, t) {

            if ((0, _.default)("Draggable: onDragStart: %j", t), !1   == =  n.props.onStart(e, (0, C.createDraggableData)(n, t))) return !1;
            n.setState({

                dragging: !0,
                dragged: !0
            })
    })),
M(n, "onDrag", (function(e, t) {

    if (!n.state.dragging) return !1;
    (0, _.default)("Draggable: onDrag: %j", t);
    var r = (0, C.createDraggableData)(n, t),
    a = {

        x: r.x,
        y: r.y,
        slackX: 0,
        slackY: 0
    };
if (n.props.bounds) {

    var i = a.x,
    l = a.y;
    a.x  +=  n.state.slackX, a.y  +=  n.state.slackY;
    var u = (0, C.getBoundPosition)(n, a.x, a.y),
    c = o(u, 2),
    s = c[0],
    f = c[1];
    a.x = s, a.y = f, a.slackX = n.state.slackX + (i - a.x), a.slackY = n.state.slackY + (l - a.y), r.x = a.x, r.y = a.y, r.deltaX = a.x - n.state.x, r.deltaY = a.y - n.state.y
}
if (!1   == =  n.props.onDrag(e, r)) return !1;
n.setState(a)
})),
M(n, "onDragStop", (function(e, t) {

    if (!n.state.dragging) return !1;
    if (!1   == =  n.props.onStop(e, (0, C.createDraggableData)(n, t))) return !1;
    (0, _.default)("Draggable: onDragStop: %j", t);
    var r = {

        dragging: !1,
        slackX: 0,
        slackY: 0
    };
if (Boolean(n.props.position)) {

    var a = n.props.position,
    o = a.x,
    i = a.y;
    r.x = o, r.y = i
}
n.setState(r)
})),
n.state = {

    dragging: !1,
    dragged: !1,
    x: e.position ? e.position.x : e.defaultPosition.x,
    y: e.position ? e.position.y : e.defaultPosition.y,
    prevPropsPosition: v({
    }, e.position),
slackX: 0,
slackY: 0,
isElementSVG: !1
},
!e.position  ||  e.onDrag  ||  e.onStop  ||  console.warn("A `position` was applied to this <Draggable>, without drag handlers. This will make this component effectively undraggable. Please attach `onDrag` or `onStop` handlers so you can adjust the `position` of this element."),
n
}
return s(t, e),
l(t, [{

        key: "componentDidMount",
        value: function() {

            void 0  ! ==   window.SVGElement  &&  this.findDOMNode() instanceof window.SVGElement  &&  this.setState({

                isElementSVG: !0
            })
    }
}, {

key: "componentWillUnmount",
value: function() {

    this.state.dragging  &&  this.setState({

        dragging: !1
    })
}
}, {

key: "findDOMNode",
value: function() {

    var e, t;
    return null  ! ==   (e = null   == =  (t = this.props)  ||  void 0   == =  t  ||  null   == =  (t = t.nodeRef)  ||  void 0   == =  t ? void 0 : t.current)  &&  void 0  ! ==   e ? e : b.default.findDOMNode(this)
}
}, {

key: "render",
value: function() {

    var e = this.props,
    t = (e.axis, e.bounds, e.children),
    n = e.defaultPosition,
    o = e.defaultClassName,
    i = e.defaultClassNameDragging,
    l = e.defaultClassNameDragged,
    u = e.position,
    c = e.positionOffset,
    s = (e.scale, r(e, d)),
    f = {
    },
p = null,
h = !Boolean(u)  ||  this.state.dragging,
y = u  ||  n,
g = {

    x: (0, C.canDragX)(this)  &&  h ? this.state.x : y.x,
    y: (0, C.canDragY)(this)  &&  h ? this.state.y : y.y
};
this.state.isElementSVG ? p = (0, k.createSVGTransform)(g, c) : f = (0, k.createCSSTransform)(g, c);
var b = (0, w.clsx)(t.props.className  ||  "", o, a(a({
}, i, this.state.dragging), l, this.state.dragged));
return m.createElement(x.default, P({
}, s, {

onStart: this.onDragStart,
onDrag: this.onDrag,
onStop: this.onDragStop
}), m.cloneElement(m.Children.only(t), {

className: b,
style: v(v({
}, t.props.style), f),
transform: p
}))
}
}], [{

key: "getDerivedStateFromProps",
value: function(e, t) {

    var n = e.position,
    r = t.prevPropsPosition;
    return !n  ||  r  &&  n.x   == =  r.x  &&  n.y   == =  r.y ? null : ((0, _.default)("Draggable: getDerivedStateFromProps %j", {

        position: n,
        prevPropsPosition: r
    }), {

    x: n.x,
    y: n.y,
    prevPropsPosition: v({
    }, n)
})
}
}])
}(m.Component);
t.default = S,
M(S, "displayName", "Draggable"),
M(S, "propTypes", v(v({
}, x.default.propTypes), {
}, {

axis: g.default.oneOf(["both", "x", "y", "none"]),
bounds: g.default.oneOfType([g.default.shape({

        left: g.default.number,
        right: g.default.number,
        top: g.default.number,
        bottom: g.default.number
    }), g.default.string, g.default.oneOf([!1])]),
defaultClassName: g.default.string,
defaultClassNameDragging: g.default.string,
defaultClassNameDragged: g.default.string,
defaultPosition: g.default.shape({

    x: g.default.number,
    y: g.default.number
}),
positionOffset: g.default.shape({

    x: g.default.oneOfType([g.default.number, g.default.string]),
    y: g.default.oneOfType([g.default.number, g.default.string])
}),
position: g.default.shape({

    x: g.default.number,
    y: g.default.number
}),
className: E.dontSetMe,
style: E.dontSetMe,
transform: E.dontSetMe
})),
M(S, "defaultProps", v(v({
}, x.default.defaultProps), {
}, {

axis: "both",
bounds: !1,
defaultClassName: "react-draggable",
defaultClassNameDragging: "react-draggable-dragging",
defaultClassNameDragged: "react-draggable-dragged",
defaultPosition: {

    x: 0,
    y: 0
},
scale: 1
}))
}
