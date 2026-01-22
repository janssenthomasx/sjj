/**
 * Module: module_566576
 * Original ID: 566576
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0,
n.fixControlledValue = y,
n.getInputClassName = x,
n.resolveOnChange = w,
n.triggerFocus = k;
var o = r(t(564919)),
i = r(t(929216)),
l = r(t(447006)),
c = r(t(556071)),
s = r(t(664245)),
u = r(t(446170)),
d = v(t(304883)),
f = r(t(166861)),
p = r(t(606595)),
m = v(t(606192)),
h = t(367524),
b = r(t(552160)),
g = r(t(420020));

function v(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return (v = function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o, i, l = {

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
})(e, n)
}

function y(e) {

    return null  ==  e ? "" : e
}

function w(e, n, t) {

    if (t) {

        var r = n;
        if ("click"   == =  n.type) {

            (r = Object.create(n)).target = e,
            r.currentTarget = e;
            var a = e.value;
            return e.value = "",
            t(r),
            void(e.value = a)
        }
    t(r)
}
}

function x(e, n, t, r, a) {

    var o;
    return (0, f.default)(e, (o = {
    }, (0, u.default)(o, "".concat(e, "-sm"), "small"   == =  t), (0, u.default)(o, "".concat(e, "-lg"), "large"   == =  t), (0, u.default)(o, "".concat(e, "-disabled"), r), (0, u.default)(o, "".concat(e, "-rtl"), "rtl"   == =  a), (0, u.default)(o, "".concat(e, "-borderless"), !n), o))
}

function k(e, n) {

    if (e) {

        e.focus(n);
        var t = (n  ||  {
        }).cursor;
    if (t) {

        var r = e.value.length;
        switch (t) {

            case "start":
            e.setSelectionRange(0, 0);
            break;
            case "end":
            e.setSelectionRange(r, r);
            break;
            default:
            e.setSelectionRange(0, r)
        }
}
}
}
var O = function(e) {

    (0, c.default)(t, e);
    var n = (0, s.default)(t);

    function t(e) {

        var r;
        (0, i.default)(this, t),
        (r = n.call(this, e)).direction = "ltr",
        r.focus = function(e) {

            k(r.input, e)
        },
    r.saveClearableInput = function(e) {

        r.clearableInput = e
    },
r.saveInput = function(e) {

    r.input = e
},
r.onFocus = function(e) {

    var n = r.props.onFocus;
    r.setState({

        focused: !0
    }, r.clearPasswordValueAttribute),
n  &&  n(e)
},
r.onBlur = function(e) {

    var n = r.props.onBlur;
    r.setState({

        focused: !1
    }, r.clearPasswordValueAttribute),
n  &&  n(e)
},
r.handleReset = function(e) {

    r.setValue("", (function() {

        r.focus()
    })),
w(r.input, e, r.props.onChange)
},
r.renderInput = function(e, n, t) {

    var a = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : {
    },
i = r.props,
l = i.className,
c = i.addonBefore,
s = i.addonAfter,
m = i.size,
h = i.disabled,
b = (0, p.default)(r.props, ["prefixCls", "onPressEnter", "addonBefore", "addonAfter", "prefix", "suffix", "allowClear", "defaultValue", "size", "inputType", "bordered"]);
return d.createElement("input", (0, o.default)({

    autoComplete: a.autoComplete
}, b, {

onChange: r.handleChange,
onFocus: r.onFocus,
onBlur: r.onBlur,
onKeyDown: r.handleKeyDown,
className: (0, f.default)(x(e, t, m  ||  n, h, r.direction), (0, u.default)({
}, l, l  &&  !c  &&  !s)),
ref: r.saveInput
}))
},
r.clearPasswordValueAttribute = function() {

    r.removePasswordTimeout = setTimeout((function() {

        r.input  &&  "password"   == =  r.input.getAttribute("type")  &&  r.input.hasAttribute("value")  &&  r.input.removeAttribute("value")
    }))
},
r.handleChange = function(e) {

    r.setValue(e.target.value, r.clearPasswordValueAttribute),
    w(r.input, e, r.props.onChange)
},
r.handleKeyDown = function(e) {

    var n = r.props,
    t = n.onPressEnter,
    a = n.onKeyDown;
    13   == =  e.keyCode  &&  t  &&  t(e),
    a  &&  a(e)
},
r.renderComponent = function(e) {

    var n = e.getPrefixCls,
    t = e.direction,
    a = e.input,
    i = r.state,
    l = i.value,
    c = i.focused,
    s = r.props,
    u = s.prefixCls,
    f = s.bordered,
    p = void 0   == =  f  ||  f,
    h = n("input", u);
    return r.direction = t,
    d.createElement(b.default.Consumer, null, (function(e) {

        return d.createElement(m.default, (0, o.default)({

            size: e
        }, r.props, {

        prefixCls: h,
        inputType: "input",
        value: y(l),
        element: r.renderInput(h, e, p, a),
        handleReset: r.handleReset,
        ref: r.saveClearableInput,
        direction: t,
        focused: c,
        triggerFocus: r.focus,
        bordered: p
    }))
}))
};
var a = void 0   == =  e.value ? e.defaultValue : e.value;
return r.state = {

    value: a,
    focused: !1,
    prevValue: e.value
},
r
}
return (0, l.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.clearPasswordValueAttribute()
        }
}, {

key: "componentDidUpdate",
value: function() {
}
}, {

key: "getSnapshotBeforeUpdate",
value: function(e) {

    return (0, m.hasPrefixSuffix)(e)  ! ==   (0, m.hasPrefixSuffix)(this.props)  &&  (0, g.default)(this.input  ! ==   document.activeElement, "Input", "When Input is focused, dynamic add or remove prefix / suffix will make it lose focus caused by dom structure change. Read more: https://ant.design/components/input/#FAQ"), null
}
}, {

key: "componentWillUnmount",
value: function() {

    this.removePasswordTimeout  &&  clearTimeout(this.removePasswordTimeout)
}
}, {

key: "blur",
value: function() {

    this.input.blur()
}
}, {

key: "setSelectionRange",
value: function(e, n, t) {

    this.input.setSelectionRange(e, n, t)
}
}, {

key: "select",
value: function() {

    this.input.select()
}
}, {

key: "setValue",
value: function(e, n) {

    void 0   == =  this.props.value ? this.setState({

        value: e
    }, n) : null  ==  n  ||  n()
}
}, {

key: "render",
value: function() {

    return d.createElement(h.ConfigConsumer, null, this.renderComponent)
}
}], [{

key: "getDerivedStateFromProps",
value: function(e, n) {

    var t = n.prevValue,
    r = {

        prevValue: e.value
    };
return void 0   == =  e.value  &&  t   == =  e.value  ||  (r.value = e.value), r
}
}]),
t
}(d.Component);
O.defaultProps = {

    type: "text"
};
n.default = O
}
