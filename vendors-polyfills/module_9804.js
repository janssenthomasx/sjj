/**
 * Module: module_9804
 * Original ID: 9804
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
d = function(e, n) {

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
f = r(t(166861)),
p = r(t(606595)),
m = r(t(388160)),
h = t(367524),
b = t(784745),
g = t(608650);
var v = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
y = ((0, b.tuple)("small", "default", "large"), null);
var w = function(e) {

    (0, s.default)(t, e);
    var n = (0, u.default)(t);

    function t(e) {

        var r;
        (0, l.default)(this, t),
        (r = n.call(this, e)).debouncifyUpdateSpinning = function(e) {

            var n = (e  ||  r.props).delay;
            n  &&  (r.cancelExistingSpin(), r.updateSpinning = (0, m.default)(r.originalUpdateSpinning, n))
        },
    r.updateSpinning = function() {

        var e = r.props.spinning;
        r.state.spinning  ! ==   e  &&  r.setState({

            spinning: e
        })
},
r.renderSpin = function(e) {

    var n,
    t = e.getPrefixCls,
    a = e.direction,
    l = r.props,
    c = l.prefixCls,
    s = l.className,
    u = l.size,
    m = l.tip,
    h = l.wrapperClassName,
    b = l.style,
    w = v(l, ["prefixCls", "className", "size", "tip", "wrapperClassName", "style"]),
    x = r.state.spinning,
    k = t("spin", c),
    O = (0, f.default)(k, (n = {
    }, (0, i.default)(n, "".concat(k, "-sm"), "small"   == =  u), (0, i.default)(n, "".concat(k, "-lg"), "large"   == =  u), (0, i.default)(n, "".concat(k, "-spinning"), x), (0, i.default)(n, "".concat(k, "-show-text"), !!m), (0, i.default)(n, "".concat(k, "-rtl"), "rtl"   == =  a), n), s),
E = (0, p.default)(w, ["spinning", "delay", "indicator"]),
C = d.createElement("div", (0, o.default)({
}, E, {

style: b,
className: O
}), function(e, n) {

var t = n.indicator,
r = "".concat(e, "-dot");
return null   == =  t ? null : (0, g.isValidElement)(t) ? (0, g.cloneElement)(t, {

    className: (0, f.default)(t.props.className, r)
}) : (0, g.isValidElement)(y) ? (0, g.cloneElement)(y, {

className: (0, f.default)(y.props.className, r)
}) : d.createElement("span", {

className: (0, f.default)(r, "".concat(e, "-dot-spin"))
}, d.createElement("i", {

className: "".concat(e, "-dot-item")
}), d.createElement("i", {

className: "".concat(e, "-dot-item")
}), d.createElement("i", {

className: "".concat(e, "-dot-item")
}), d.createElement("i", {

className: "".concat(e, "-dot-item")
}))
}(k, r.props), m ? d.createElement("div", {

className: "".concat(k, "-text")
}, m) : null);
if (r.isNestedPattern()) {

    var P = (0, f.default)("".concat(k, "-container"), (0, i.default)({
    }, "".concat(k, "-blur"), x));
return d.createElement("div", (0, o.default)({
}, E, {

className: (0, f.default)("".concat(k, "-nested-loading"), h)
}), x  &&  d.createElement("div", {

key: "loading"
}, C), d.createElement("div", {

className: P,
key: "container"
}, r.props.children))
}
return C
};
var a = e.spinning,
c = function(e, n) {

    return !!e  &&  !!n  &&  !isNaN(Number(n))
}(a, e.delay);
return r.state = {

    spinning: a  &&  !c
},
r.originalUpdateSpinning = r.updateSpinning,
r.debouncifyUpdateSpinning(e),
r
}
return (0, c.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.updateSpinning()
        }
}, {

key: "componentDidUpdate",
value: function() {

    this.debouncifyUpdateSpinning(), this.updateSpinning()
}
}, {

key: "componentWillUnmount",
value: function() {

    this.cancelExistingSpin()
}
}, {

key: "cancelExistingSpin",
value: function() {

    var e = this.updateSpinning;
    e  &&  e.cancel  &&  e.cancel()
}
}, {

key: "isNestedPattern",
value: function() {

    return !(!this.props  ||  void 0   == =  this.props.children)
}
}, {

key: "render",
value: function() {

    return d.createElement(h.ConfigConsumer, null, this.renderSpin)
}
}], [{

key: "setDefaultIndicator",
value: function(e) {

    y = e
}
}]),
t
}(d.Component);
w.defaultProps = {

    spinning: !0,
    size: "default",
    wrapperClassName: ""
};
n.default = w
}
