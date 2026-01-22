/**
 * Module: module_843212
 * Original ID: 843212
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
s = r(t(43994)),
u = r(t(556071)),
d = r(t(664245)),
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
m = r(t(900930)),
h = r(t(908226)),
b = t(367524),
g = r(t(600869)),
v = r(t(345072)),
y = r(t(461906));

function w() {

    return window
}

function x(e, n) {

    if (!e.getClientRects().length) return 0;
    var t = e.getBoundingClientRect();
    return t.width  ||  t.height ? n   == =  window ? (n = e.ownerDocument.documentElement, t.top - n.clientTop) : t.top - n.getBoundingClientRect().top : t.top
}
var k = /#(\S+)$/,
O = n.default = function(e) {

    (0, u.default)(t, e);
    var n = (0, d.default)(t);

    function t() {

        var e;
        return (0, l.default)(this, t),
        (e = n.apply(this, arguments)).state = {

            activeLink: null
        },
    e.wrapperRef = f.createRef(),
    e.links = [],
    e.registerLink = function(n) {

        e.links.includes(n)  ||  e.links.push(n)
    },
e.unregisterLink = function(n) {

    var t = e.links.indexOf(n);
    - 1  ! ==   t  &&  e.links.splice(t, 1)
},
e.getContainer = function() {

    var n = e.context.getTargetContainer;
    return (e.props.getContainer  ||  n  ||  w)()
},
e.handleScrollTo = function(n) {

    var t = e.props,
    r = t.offsetTop,
    a = t.targetOffset;
    e.setCurrentActiveLink(n);
    var o = e.getContainer(),
    i = (0, v.default)(o, !0),
    l = k.exec(n);
    if (l) {

        var c = document.getElementById(l[1]);
        if (c) {

            var s = i + x(c, o);
            s  -=  void 0  ! ==   a ? a : r  ||  0,
            e.animating = !0,
            (0, g.default)(s, {

                callback: function() {

                    e.animating = !1
                },
            getContainer: e.getContainer
        })
}
}
},
e.saveInkNode = function(n) {

    e.inkNode = n
},
e.setCurrentActiveLink = function(n) {

    var t = e.state.activeLink,
    r = e.props.onChange;
    t  ! ==   n  &&  (e.setState({

        activeLink: n
    }), r  &&  r(n))
},
e.handleScroll = function() {

    if (!e.animating) {

        var n = e.props,
        t = n.offsetTop,
        r = n.bounds,
        a = n.targetOffset,
        o = e.getCurrentAnchor(void 0  ! ==   a ? a : t  ||  0, r);
        e.setCurrentActiveLink(o)
    }
},
e.updateInk = function() {

    var n = (0, s.default)(e),
    t = n.prefixCls,
    r = n.wrapperRef.current,
    a = null  ==  r ? void 0 : r.getElementsByClassName("".concat(t, "-link-title-active"))[0];
    a  &&  (e.inkNode.style.top = "".concat(a.offsetTop + a.clientHeight / 2 - 4.5, "px"))
},
e.render = function() {

    var n = e.context,
    t = n.getPrefixCls,
    r = n.direction,
    a = e.props,
    l = a.prefixCls,
    c = a.className,
    s = void 0   == =  c ? "" : c,
    u = a.style,
    d = a.offsetTop,
    m = a.affix,
    b = a.showInkInFixed,
    g = a.children,
    v = e.state.activeLink,
    w = t("anchor", l);
    e.prefixCls = w;
    var x = (0, p.default)("".concat(w, "-ink-ball"), {

        visible: v
    }),
k = (0, p.default)("".concat(w, "-wrapper"), (0, i.default)({
}, "".concat(w, "-rtl"), "rtl"   == =  r), s),
O = (0, p.default)(w, {

    fixed: !m  &&  !b
}),
E = (0, o.default)({

    maxHeight: d ? "calc(100vh - ".concat(d, "px)") : "100vh"
}, u),
C = f.createElement("div", {

    ref: e.wrapperRef,
    className: k,
    style: E
}, f.createElement("div", {

className: O
}, f.createElement("div", {

className: "".concat(w, "-ink")
}, f.createElement("span", {

className: x,
ref: e.saveInkNode
})), g));
return f.createElement(y.default.Provider, {

    value: {

        registerLink: e.registerLink,
        unregisterLink: e.unregisterLink,
        activeLink: e.state.activeLink,
        scrollTo: e.handleScrollTo,
        onClick: e.props.onClick
    }
}, m ? f.createElement(h.default, {

offsetTop: d,
target: e.getContainer
}, C) : C)
},
e
}
return (0, c.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.scrollContainer = this.getContainer(), this.scrollEvent = (0, m.default)(this.scrollContainer, "scroll", this.handleScroll), this.handleScroll()
        }
}, {

key: "componentDidUpdate",
value: function() {

    if (this.scrollEvent) {

        var e = this.getContainer();
        this.scrollContainer  ! ==   e  &&  (this.scrollContainer = e, this.scrollEvent.remove(), this.scrollEvent = (0, m.default)(this.scrollContainer, "scroll", this.handleScroll), this.handleScroll())
    }
this.updateInk()
}
}, {

key: "componentWillUnmount",
value: function() {

    this.scrollEvent  &&  this.scrollEvent.remove()
}
}, {

key: "getCurrentAnchor",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 0,
    n = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 5,
    t = this.props.getCurrentAnchor;
    if ("function"  ==  typeof t) return t();
    var r = [],
    a = this.getContainer();
    return this.links.forEach((function(t) {

        var o = k.exec(t.toString());
        if (o) {

            var i = document.getElementById(o[1]);
            if (i) {

                var l = x(i, a);
                l < e + n  &&  r.push({

                    link: t,
                    top: l
                })
        }
}
})), r.length ? r.reduce((function(e, n) {

return n.top > e.top ? n : e
})).link : ""
}
}]),
t
}(f.Component);
O.defaultProps = {

    affix: !0,
    showInkInFixed: !1
},
O.contextType = b.ConfigContext
}
