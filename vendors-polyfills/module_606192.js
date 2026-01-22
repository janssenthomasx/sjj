/**
 * Module: module_606192
 * Original ID: 606192
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0,
n.hasPrefixSuffix = g;
var o = r(t(446170)),
i = r(t(929216)),
l = r(t(447006)),
c = r(t(556071)),
s = r(t(664245)),
u = function(e, n) {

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
d = r(t(166861)),
f = r(t(44485)),
p = t(784745),
m = t(566576),
h = t(608650);
var b = (0, p.tuple)("text", "input");

function g(e) {

    return !!(e.prefix  ||  e.suffix  ||  e.allowClear)
}

function v(e) {

    return !(!e.addonBefore  &&  !e.addonAfter)
}
var y = function(e) {

    (0, c.default)(t, e);
    var n = (0, s.default)(t);

    function t() {

        var e;
        return (0, i.default)(this, t),
        (e = n.apply(this, arguments)).containerRef = u.createRef(),
        e.onInputMouseUp = function(n) {

            var t;
            if (null   == =  (t = e.containerRef.current)  ||  void 0   == =  t ? void 0 : t.contains(n.target)) {

                var r = e.props.triggerFocus;
                null  ==  r  ||  r()
            }
    },
e
}
return (0, l.default)(t, [{

        key: "renderClearIcon",
        value: function(e) {

            var n = this.props,
            t = n.allowClear,
            r = n.value,
            a = n.disabled,
            i = n.readOnly,
            l = n.handleReset;
            if (!t) return null;
            var c = !a  &&  !i  &&  r,
            s = "".concat(e, "-clear-icon");
            return u.createElement(f.default, {

                onClick: l,
                className: (0, d.default)((0, o.default)({
                }, "".concat(s, "-hidden"), !c), s),
            role: "button"
        })
}
}, {

key: "renderSuffix",
value: function(e) {

    var n = this.props,
    t = n.suffix,
    r = n.allowClear;
    return t  ||  r ? u.createElement("span", {

        className: "".concat(e, "-suffix")
    }, this.renderClearIcon(e), t) : null
}
}, {

key: "renderLabeledIcon",
value: function(e, n) {

    var t, r = this.props,
    a = r.focused,
    i = r.value,
    l = r.prefix,
    c = r.className,
    s = r.size,
    f = r.suffix,
    p = r.disabled,
    b = r.allowClear,
    y = r.direction,
    w = r.style,
    x = r.readOnly,
    k = r.bordered,
    O = this.renderSuffix(e);
    if (!g(this.props)) return (0, h.cloneElement)(n, {

        value: i
    });
var E = l ? u.createElement("span", {

    className: "".concat(e, "-prefix")
}, l) : null,
C = (0, d.default)("".concat(e, "-affix-wrapper"), (t = {
}, (0, o.default)(t, "".concat(e, "-affix-wrapper-focused"), a), (0, o.default)(t, "".concat(e, "-affix-wrapper-disabled"), p), (0, o.default)(t, "".concat(e, "-affix-wrapper-sm"), "small"   == =  s), (0, o.default)(t, "".concat(e, "-affix-wrapper-lg"), "large"   == =  s), (0, o.default)(t, "".concat(e, "-affix-wrapper-input-with-clear-btn"), f  &&  b  &&  i), (0, o.default)(t, "".concat(e, "-affix-wrapper-rtl"), "rtl"   == =  y), (0, o.default)(t, "".concat(e, "-affix-wrapper-readonly"), x), (0, o.default)(t, "".concat(e, "-affix-wrapper-borderless"), !k), (0, o.default)(t, "".concat(c), !v(this.props)  &&  c), t));
return u.createElement("span", {

    ref: this.containerRef,
    className: C,
    style: w,
    onMouseUp: this.onInputMouseUp
}, E, (0, h.cloneElement)(n, {

style: null,
value: i,
className: (0, m.getInputClassName)(e, k, s, p)
}), O)
}
}, {

key: "renderInputWithLabel",
value: function(e, n) {

    var t, r = this.props,
    a = r.addonBefore,
    i = r.addonAfter,
    l = r.style,
    c = r.size,
    s = r.className,
    f = r.direction;
    if (!v(this.props)) return n;
    var p = "".concat(e, "-group"),
    m = "".concat(p, "-addon"),
    b = a ? u.createElement("span", {

        className: m
    }, a) : null,
g = i ? u.createElement("span", {

    className: m
}, i) : null,
y = (0, d.default)("".concat(e, "-wrapper"), p, (0, o.default)({
}, "".concat(p, "-rtl"), "rtl"   == =  f)),
w = (0, d.default)("".concat(e, "-group-wrapper"), (t = {
}, (0, o.default)(t, "".concat(e, "-group-wrapper-sm"), "small"   == =  c), (0, o.default)(t, "".concat(e, "-group-wrapper-lg"), "large"   == =  c), (0, o.default)(t, "".concat(e, "-group-wrapper-rtl"), "rtl"   == =  f), t), s);
return u.createElement("span", {

    className: w,
    style: l
}, u.createElement("span", {

className: y
}, b, (0, h.cloneElement)(n, {

style: null
}), g))
}
}, {

key: "renderTextAreaWithClearIcon",
value: function(e, n) {

    var t, r = this.props,
    a = r.value,
    i = r.allowClear,
    l = r.className,
    c = r.style,
    s = r.direction,
    f = r.bordered;
    if (!i) return (0, h.cloneElement)(n, {

        value: a
    });
var p = (0, d.default)("".concat(e, "-affix-wrapper"), "".concat(e, "-affix-wrapper-textarea-with-clear-btn"), (t = {
}, (0, o.default)(t, "".concat(e, "-affix-wrapper-rtl"), "rtl"   == =  s), (0, o.default)(t, "".concat(e, "-affix-wrapper-borderless"), !f), (0, o.default)(t, "".concat(l), !v(this.props)  &&  l), t));
return u.createElement("span", {

    className: p,
    style: c
}, (0, h.cloneElement)(n, {

style: null,
value: a
}), this.renderClearIcon(e))
}
}, {

key: "render",
value: function() {

    var e = this.props,
    n = e.prefixCls,
    t = e.inputType,
    r = e.element;
    return t   == =  b[0] ? this.renderTextAreaWithClearIcon(n, r) : this.renderInputWithLabel(n, this.renderLabeledIcon(n, r))
}
}]),
t
}(u.Component);
n.default = y
}
