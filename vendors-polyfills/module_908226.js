/**
 * Module: module_908226
 * Original ID: 908226
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(564919)),
i = r(t(446170)),
l = r(t(929216)),
c = r(t(447006)),
s = r(t(556071)),
u = r(t(664245)),
d = r(t(336441)),
f = function(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o,
        i,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (o = n ? r : t) {

        if (o.has(e)) return o.get(e);
        o.set(e, l)
    }
for (var c in e) "default"  ! ==   c  &&  {
}.hasOwnProperty.call(e, c)  &&  ((i = (o = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, c))  &&  (i.get  ||  i.set) ? o(l, c, i) : l[c] = e[c]);
return l
}(e, n)
}(t(304883)),
p = r(t(166861)),
m = r(t(606595)),
h = r(t(922411)),
b = t(367524),
g = t(596519),
v = t(131811);
var y,
w = function(e, n, t, r) {

    var a,
    o = arguments.length,
    i = o < 3 ? n : null   == =  r ? r = Object.getOwnPropertyDescriptor(n, t) : r;
    if ("object"   == =  ("undefined"  ==  typeof Reflect ? "undefined" : (0, d.default)(Reflect))  &&  "function"  ==  typeof Reflect.decorate) i = Reflect.decorate(e, n, t, r);
    else
    for (var l = e.length - 1; l  >=  0; l--)(a = e[l])  &&  (i = (o < 3 ? a(i) : o > 3 ? a(n, t, i) : a(n, t))  ||  i);
    return o > 3  &&  i  &&  Object.defineProperty(n, t, i),
    i
};

function x() {

    return "undefined"  !=  typeof window ? window : null
}! function(e) {

e[e.None = 0] = "None",
e[e.Prepare = 1] = "Prepare"
}(y  ||  (y = {
}));
var k = function(e) {

    (0, s.default)(t, e);
    var n = (0, u.default)(t);

    function t() {

        var e;
        return (0, l.default)(this, t),
        (e = n.apply(this, arguments)).state = {

            status: y.None,
            lastAffix: !1,
            prevTarget: null
        },
    e.getOffsetTop = function() {

        var n = e.props.offsetBottom,
        t = e.props.offsetTop;
        return void 0   == =  n  &&  void 0   == =  t  &&  (t = 0),
        t
    },
e.getOffsetBottom = function() {

    return e.props.offsetBottom
},
e.savePlaceholderNode = function(n) {

    e.placeholderNode = n
},
e.saveFixedNode = function(n) {

    e.fixedNode = n
},
e.measure = function() {

    var n = e.state,
    t = n.status,
    r = n.lastAffix,
    a = e.props.onChange,
    o = e.getTargetFunc();
    if (t   == =  y.Prepare  &&  e.fixedNode  &&  e.placeholderNode  &&  o) {

        var i = e.getOffsetTop(),
        l = e.getOffsetBottom(),
        c = o();
        if (c) {

            var s = {

                status: y.None
            },
        u = (0, v.getTargetRect)(c),
        d = (0, v.getTargetRect)(e.placeholderNode),
        f = (0, v.getFixedTop)(d, u, i),
        p = (0, v.getFixedBottom)(d, u, l);
        void 0  ! ==   f ? (s.affixStyle = {

            position: "fixed",
            top: f,
            width: d.width,
            height: d.height
        }, s.placeholderStyle = {

        width: d.width,
        height: d.height
    }) : void 0  ! ==   p  &&  (s.affixStyle = {

    position: "fixed",
    bottom: p,
    width: d.width,
    height: d.height
}, s.placeholderStyle = {

width: d.width,
height: d.height
}),
s.lastAffix = !!s.affixStyle,
a  &&  r  ! ==   s.lastAffix  &&  a(s.lastAffix),
e.setState(s)
}
}
},
e.prepareMeasure = function() {

    e.setState({

        status: y.Prepare,
        affixStyle: void 0,
        placeholderStyle: void 0
    })
},
e.render = function() {

    var n = e.context.getPrefixCls,
    t = e.state,
    r = t.affixStyle,
    a = t.placeholderStyle,
    l = e.props,
    c = l.prefixCls,
    s = l.children,
    u = (0, p.default)((0, i.default)({
    }, n("affix", c), r)),
d = (0, m.default)(e.props, ["prefixCls", "offsetTop", "offsetBottom", "target", "onChange"]);
return f.createElement(h.default, {

    onResize: function() {

        e.updatePosition()
    }
}, f.createElement("div", (0, o.default)({
}, d, {

ref: e.savePlaceholderNode
}), r  &&  f.createElement("div", {

style: a,
"aria-hidden": "true"
}), f.createElement("div", {

className: u,
ref: e.saveFixedNode,
style: r
}, f.createElement(h.default, {

onResize: function() {

    e.updatePosition()
}
}, s))))
},
e
}
return (0, c.default)(t, [{

        key: "getTargetFunc",
        value: function() {

            var e = this.context.getTargetContainer,
            n = this.props.target;
            return void 0  ! ==   n ? n : e  ||  x
        }
}, {

key: "componentDidMount",
value: function() {

    var e = this,
    n = this.getTargetFunc();
    n  &&  (this.timeout = setTimeout((function() {

        (0, v.addObserveTarget)(n(), e), e.updatePosition()
    })))
}
}, {

key: "componentDidUpdate",
value: function(e) {

    var n = this.state.prevTarget,
    t = this.getTargetFunc(),
    r = null;
    t  &&  (r = t()  ||  null), n  ! ==   r  &&  ((0, v.removeObserveTarget)(this), r  &&  ((0, v.addObserveTarget)(r, this), this.updatePosition()), this.setState({

        prevTarget: r
    })), e.offsetTop   == =  this.props.offsetTop  &&  e.offsetBottom   == =  this.props.offsetBottom  ||  this.updatePosition(), this.measure()
}
}, {

key: "componentWillUnmount",
value: function() {

    clearTimeout(this.timeout), (0, v.removeObserveTarget)(this), this.updatePosition.cancel(), this.lazyUpdatePosition.cancel()
}
}, {

key: "updatePosition",
value: function() {

    this.prepareMeasure()
}
}, {

key: "lazyUpdatePosition",
value: function() {

    var e = this.getTargetFunc(),
    n = this.state.affixStyle;
    if (e  &&  n) {

        var t = this.getOffsetTop(),
        r = this.getOffsetBottom(),
        a = e();
        if (a  &&  this.placeholderNode) {

            var o = (0, v.getTargetRect)(a),
            i = (0, v.getTargetRect)(this.placeholderNode),
            l = (0, v.getFixedTop)(i, o, t),
            c = (0, v.getFixedBottom)(i, o, r);
            if (void 0  ! ==   l  &&  n.top   == =  l  ||  void 0  ! ==   c  &&  n.bottom   == =  c) return
        }
}
this.prepareMeasure()
}
}]),
t
}(f.Component);
k.contextType = b.ConfigContext,
w([(0, g.throttleByAnimationFrameDecorator)()], k.prototype, "updatePosition", null),
w([(0, g.throttleByAnimationFrameDecorator)()], k.prototype, "lazyUpdatePosition", null);
n.default = k
}
