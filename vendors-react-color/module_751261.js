/**
 * Module: module_751261
 * Original ID: 751261
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(446170)),
l = r(n(929216)),
u = r(n(447006)),
c = r(n(556071)),
s = r(n(664245)),
f = function(e, t) {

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
d = f,
p = r(n(276033)),
v = r(n(166861));
(t.default = function(e) {

    (0, c.default)(n, e);
    var t = (0, s.default)(n);

    function n() {

        var e;
        (0, l.default)(this, n);
        for (var r = arguments.length, a = new Array(r), o = 0; o < r; o++) a[o] = arguments[o];
        return (e = t.call.apply(t, [this].concat(a))).closeTimer = null, e.close = function(t) {

            t  &&  t.stopPropagation(), e.clearCloseTimer();
            var n = e.props,
            r = n.onClose,
            a = n.noticeKey;
            r  &&  r(a)
        }, e.startCloseTimer = function() {

        e.props.duration  &&  (e.closeTimer = window.setTimeout((function() {

            e.close()
        }), 1e3 * e.props.duration))
}, e.clearCloseTimer = function() {

e.closeTimer  &&  (clearTimeout(e.closeTimer), e.closeTimer = null)
}, e
}
return (0, u.default)(n, [{

        key: "componentDidMount",
        value: function() {

            this.startCloseTimer()
        }
}, {

key: "componentDidUpdate",
value: function(e) {

    (this.props.duration  ! ==   e.duration  ||  this.props.updateMark  ! ==   e.updateMark  ||  this.props.visible  ! ==   e.visible  &&  this.props.visible)  &&  this.restartCloseTimer()
}
}, {

key: "componentWillUnmount",
value: function() {

    this.clearCloseTimer()
}
}, {

key: "restartCloseTimer",
value: function() {

    this.clearCloseTimer(), this.startCloseTimer()
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.prefixCls,
    r = t.className,
    a = t.closable,
    l = t.closeIcon,
    u = t.style,
    c = t.onClick,
    s = t.children,
    f = t.holder,
    h = "".concat(n, "-notice"),
    y = Object.keys(this.props).reduce((function(t, n) {

        return "data-"  ! ==   n.substr(0, 5)  &&  "aria-"  ! ==   n.substr(0, 5)  &&  "role"  ! ==   n  ||  (t[n] = e.props[n]), t
    }), {
}),
m = d.createElement("div", (0, o.default)({

    className: (0, v.default)(h, r, (0, i.default)({
    }, "".concat(h, "-closable"), a)),
style: u,
onMouseEnter: this.clearCloseTimer,
onMouseLeave: this.startCloseTimer,
onClick: c
}, y), d.createElement("div", {

className: "".concat(h, "-content")
}, s), a ? d.createElement("a", {

tabIndex: 0,
onClick: this.close,
className: "".concat(h, "-close")
}, l  ||  d.createElement("span", {

className: "".concat(h, "-close-x")
})) : null);
return f ? p.default.createPortal(m, f) : m
}
}]), n
}(f.Component)).defaultProps = {

onClose: function() {
},
duration: 1.5
}
}
