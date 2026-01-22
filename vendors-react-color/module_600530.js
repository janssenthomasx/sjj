/**
 * Module: module_600530
 * Original ID: 600530
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = r(n(564919)),
o = r(n(446170)),
i = r(n(103002)),
l = r(n(1244)),
u = r(n(929216)),
c = r(n(447006)),
s = r(n(556071)),
f = r(n(664245)),
d = r(n(304883)),
p = r(n(166861)),
v = r(n(730722));

function h() {
}

function y(e) {

    e.preventDefault()
}
var m = Number.MAX_SAFE_INTEGER  ||  Math.pow(2, 53) - 1,
g = function(e) {

    return null  !=  e
},
b = function(e, t) {

    return t   == =  e  ||  "number"  ==  typeof t  &&  "number"  ==  typeof e  &&  isNaN(t)  &&  isNaN(e)
},
w = function(e) {

    (0, s.default)(n, e);
    var t = (0, f.default)(n);

    function n(e) {

        var r;
        (0, u.default)(this, n),
        (r = t.call(this, e)).onKeyDown = function(e) {

            var t = r.props,
            n = t.onKeyDown,
            a = t.onPressEnter;
            if (e.keyCode   == =  v.default.UP) {

                var o = r.getRatio(e);
                r.up(e, o, null),
                r.stop()
            } else if (e.keyCode   == =  v.default.DOWN) {

            var i = r.getRatio(e);
            r.down(e, i, null),
            r.stop()
        } else e.keyCode   == =  v.default.ENTER  &&  a  &&  a(e);
    if (r.recordCursorPosition(), r.lastKeyCode = e.keyCode, n) {

        for (var l = arguments.length, u = new Array(l > 1 ? l - 1 : 0), c = 1; c < l; c++) u[c - 1] = arguments[c];
        n.apply(void 0, [e].concat(u))
    }
},
r.onKeyUp = function(e) {

    var t = r.props.onKeyUp;
    if (r.stop(), r.recordCursorPosition(), t) {

        for (var n = arguments.length, a = new Array(n > 1 ? n - 1 : 0), o = 1; o < n; o++) a[o - 1] = arguments[o];
        t.apply(void 0, [e].concat(a))
    }
},
r.onChange = function(e) {

    var t = r.props.onChange;
    r.state.focused  &&  (r.inputting = !0),
    r.rawInput = r.props.parser(r.getValueFromEvent(e)),
    r.setState({

        inputValue: r.rawInput
    }),
t(r.toNumber(r.rawInput))
},
r.onMouseUp = function() {

    var e = r.props.onMouseUp;
    r.recordCursorPosition(),
    e  &&  e.apply(void 0, arguments)
},
r.onFocus = function() {

    var e;
    r.setState({

        focused: !0
    }),
(e = r.props).onFocus.apply(e, arguments)
},
r.onBlur = function() {

    var e = r.props.onBlur;
    r.inputting = !1,
    r.setState({

        focused: !1
    });
var t = r.getCurrentValidValue(r.state.inputValue),
n = r.setValue(t, h);
if (e) {

    var a = r.input.value,
    o = r.getInputDisplayValue({

        focus: !1,
        value: n
    });
r.input.value = o,
e.apply(void 0, arguments),
r.input.value = a
}
},
r.getRatio = function(e) {

    var t = 1;
    return e.metaKey  ||  e.ctrlKey ? t = .1 : e.shiftKey  &&  (t = 10),
    t
},
r.getFullNum = function(e) {

    return isNaN(e) ? e : /e/i.test(String(e)) ? Number(e).toFixed(18).replace(/\.?0+$/, "") : e
},
r.getPrecision = function(e) {

    if (g(r.props.precision)) return r.props.precision;
    var t = String(e);
    if (t.indexOf("e-")  >=  0) return parseInt(t.slice(t.indexOf("e-") + 2), 10);
    var n = 0;
    return t.indexOf(".")  >=  0  &&  (n = t.length - t.indexOf(".") - 1),
    n
},
r.getInputDisplayValue = function(e) {

    var t,
    n = e  ||  r.state,
    a = n.focused,
    o = n.inputValue,
    i = n.value;
    null  ==  (t = a ? o : r.toPrecisionAsStep(i))  &&  (t = "");
    var l = r.formatWrapper(t);
    return g(r.props.decimalSeparator)  &&  (l = l.toString().replace(".", r.props.decimalSeparator)),
    l
},
r.recordCursorPosition = function() {

    try {

        r.cursorStart = r.input.selectionStart,
        r.cursorEnd = r.input.selectionEnd,
        r.currentValue = r.input.value,
        r.cursorBefore = r.input.value.substring(0, r.cursorStart),
        r.cursorAfter = r.input.value.substring(r.cursorEnd)
    } catch (e) {
}
},
r.restoreByAfter = function(e) {

    if (void 0   == =  e) return !1;
    var t = r.input.value,
    n = t.lastIndexOf(e);
    if (-1   == =  n) return !1;
    var a = r.cursorBefore.length;
    return r.lastKeyCode   == =  v.default.DELETE  &&  r.cursorBefore.charAt(a - 1)   == =  e[0] ? (r.fixCaret(a, a), !0) : n + e.length   == =  t.length  &&  (r.fixCaret(n, n), !0)
},
r.partRestoreByAfter = function(e) {

    return void 0  ! ==   e  &&  Array.prototype.some.call(e, (function(t, n) {

        var a = e.substring(n);
        return r.restoreByAfter(a)
    }))
},
r.isNotCompleteNumber = function(e) {

    return isNaN(e)  ||  ""   == =  e  ||  null   == =  e  ||  e  &&  e.toString().indexOf(".")   == =  e.toString().length - 1
},
r.stop = function() {

    r.autoStepTimer  &&  clearTimeout(r.autoStepTimer)
},
r.down = function(e, t, n) {

    r.pressingUpOrDown = !0,
    r.step("down", e, t, n)
},
r.up = function(e, t, n) {

    r.pressingUpOrDown = !0,
    r.step("up", e, t, n)
},
r.saveInput = function(e) {

    r.input = e
};
var a = e.value;
void 0   == =  a  &&  (a = e.defaultValue),
r.state = {

    focused: e.autoFocus
};
var o = r.getValidValue(r.toNumber(a));
return r.state = (0, l.default)((0, l.default)({
}, r.state), {
}, {

inputValue: r.toPrecisionAsStep(o),
value: o
}),
r
}
return (0, c.default)(n, [{

        key: "componentDidMount",
        value: function() {

            this.componentDidUpdate(null)
        }
}, {

key: "componentDidUpdate",
value: function(e) {

    var t = this.props,
    n = t.value,
    r = t.onChange,
    a = t.max,
    o = t.min,
    i = this.state.focused;
    if (e) {

        if (!b(e.value, n)  ||  !b(e.max, a)  ||  !b(e.min, o)) {

            var l, u = i ? n : this.getValidValue(n);
            l = this.pressingUpOrDown ? u : this.inputting ? this.rawInput : this.toPrecisionAsStep(u), this.setState({

                value: u,
                inputValue: l
            })
    }
var c = "value" in this.props ? n : this.state.value;
"max" in this.props  &&  e.max  ! ==   a  &&  "number"  ==  typeof c  &&  c > a  &&  r  &&  r(a), "min" in this.props  &&  e.min  ! ==   o  &&  "number"  ==  typeof c  &&  c < o  &&  r  &&  r(o)
}
try {

    if (void 0  ! ==   this.cursorStart  &&  this.state.focused)
    if (this.partRestoreByAfter(this.cursorAfter)  ||  this.state.value   == =  this.props.value) {

        if (this.currentValue   == =  this.input.value) switch (this.lastKeyCode) {

            case v.default.BACKSPACE:
            this.fixCaret(this.cursorStart - 1, this.cursorStart - 1);
            break;
            case v.default.DELETE:
            this.fixCaret(this.cursorStart + 1, this.cursorStart + 1)
        }
} else {

var s = this.getInputDisplayValue(this.state).length;
this.cursorAfter ? this.lastKeyCode   == =  v.default.BACKSPACE ? s = this.cursorStart - 1 : this.lastKeyCode   == =  v.default.DELETE  &&  (s = this.cursorStart) : s = this.input.value.length, this.fixCaret(s, s)
}
} catch (e) {
}
this.lastKeyCode = null, this.pressingUpOrDown  &&  this.props.focusOnUpDown  &&  this.state.focused  &&  document.activeElement  ! ==   this.input  &&  this.focus()
}
}, {

key: "componentWillUnmount",
value: function() {

    this.stop()
}
}, {

key: "getCurrentValidValue",
value: function(e) {

    var t = e;
    return t = ""   == =  t ? "" : this.isNotCompleteNumber(parseFloat(t)) ? this.state.value : this.getValidValue(t), this.toNumber(t)
}
}, {

key: "getValueFromEvent",
value: function(e) {

    var t = e.target.value.trim().replace(/。/g, ".");
    return g(this.props.decimalSeparator)  &&  (t = t.replace(this.props.decimalSeparator, ".")), t
}
}, {

key: "getValidValue",
value: function(e) {

    var t = this.props,
    n = t.min,
    r = t.max,
    a = parseFloat(e);
    return isNaN(a) ? e : (a < n  &&  (a = n), a > r  &&  (a = r), a)
}
}, {

key: "setValue",
value: function(e, t) {

    var n = this.props.precision,
    r = this.isNotCompleteNumber(parseFloat(e)) ? null : parseFloat(e),
    a = this.state.value,
    o = void 0   == =  a ? null : a,
    i = this.state.inputValue,
    l = void 0   == =  i ? null : i,
    u = "number"  ==  typeof r ? r.toFixed(n) : "".concat(r),
    c = r  ! ==   o  ||  u  ! ==   "".concat(l);
    return "value" in this.props ? (l = this.toPrecisionAsStep(this.state.value), this.setState({

        inputValue: l
    }, t)) : this.setState({

    value: r,
    inputValue: this.toPrecisionAsStep(e)
}, t), c  &&  this.props.onChange(r), r
}
}, {

key: "getMaxPrecision",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 1,
    n = this.props,
    r = n.precision,
    a = n.step;
    if (g(r)) return r;
    var o = this.getPrecision(t),
    i = this.getPrecision(a),
    l = this.getPrecision(e);
    return e ? Math.max(l, o + i) : o + i
}
}, {

key: "getPrecisionFactor",
value: function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 1,
    n = this.getMaxPrecision(e, t);
    return Math.pow(10, n)
}
}, {

key: "focus",
value: function() {

    this.input.focus(), this.recordCursorPosition()
}
}, {

key: "blur",
value: function() {

    this.input.blur()
}
}, {

key: "select",
value: function() {

    this.input.select()
}
}, {

key: "formatWrapper",
value: function(e) {

    return this.props.formatter ? this.props.formatter(e) : e
}
}, {

key: "toPrecisionAsStep",
value: function(e) {

    if (this.isNotCompleteNumber(e)  ||  ""   == =  e) return e;
    var t = Math.abs(this.getMaxPrecision(e));
    return isNaN(t) ? e.toString() : Number(e).toFixed(t)
}
}, {

key: "toNumber",
value: function(e) {

    var t = this.props.precision,
    n = this.state.focused,
    r = e  &&  e.length > 16  &&  n;
    return this.isNotCompleteNumber(e)  ||  r ? e : g(t) ? Math.round(e * Math.pow(10, t)) / Math.pow(10, t) : Number(e)
}
}, {

key: "upStep",
value: function(e, t) {

    var n = this.props.step,
    r = this.getPrecisionFactor(e, t),
    a = Math.abs(this.getMaxPrecision(e, t)),
    o = ((r * e + r * Number(n) * t) / r).toFixed(a);
    return this.toNumber(o)
}
}, {

key: "downStep",
value: function(e, t) {

    var n = this.props.step,
    r = this.getPrecisionFactor(e, t),
    a = Math.abs(this.getMaxPrecision(e, t)),
    o = ((r * e - r * Number(n) * t) / r).toFixed(a);
    return this.toNumber(o)
}
}, {

key: "step",
value: function(e, t) {

    var n = this,
    r = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : 1,
    a = arguments.length > 3 ? arguments[3] : void 0;
    this.stop(), this.recordCursorPosition(), t  &&  (t.persist(), t.preventDefault());
    var o = this.props;
    if (!o.disabled) {

        var i = this.getCurrentValidValue(this.state.inputValue)  ||  0;
        if (!this.isNotCompleteNumber(i)) {

            var l = this["".concat(e, "Step")](i, r),
            u = l > o.max  ||  l < o.min;
            l > o.max ? l = o.max : l < o.min  &&  (l = o.min), this.setValue(l, null), o.onStep  &&  o.onStep(l, {

                offset: r,
                type: e
            }), this.setState({

            focused: !0
        }, (function() {

        n.pressingUpOrDown = !1
    })), u  ||  (this.autoStepTimer = setTimeout((function() {

    n[e](t, r, !0)
}), a ? 200 : 600))
}
}
}
}, {

key: "fixCaret",
value: function(e, t) {

    if (void 0  ! ==   e  &&  void 0  ! ==   t  &&  this.input  &&  this.input.value) try {

        var n = this.input.selectionStart,
        r = this.input.selectionEnd;
        e   == =  n  &&  t   == =  r  ||  this.input.setSelectionRange(e, t)
    } catch (e) {
}
}
}, {

key: "render",
value: function() {

    var e, t = this.props,
    n = t.prefixCls,
    r = t.disabled,
    l = t.readOnly,
    u = t.useTouch,
    c = t.autoComplete,
    s = t.upHandler,
    f = t.downHandler,
    v = t.className,
    m = t.max,
    g = t.min,
    b = t.style,
    w = t.title,
    k = t.onMouseEnter,
    C = t.onMouseLeave,
    E = t.onMouseOver,
    x = t.onMouseOut,
    _ = t.required,
    O = t.onClick,
    P = t.tabIndex,
    M = t.type,
    S = t.placeholder,
    N = t.id,
    D = t.inputMode,
    j = t.pattern,
    T = t.step,
    R = t.maxLength,
    A = t.autoFocus,
    I = t.name,
    W = t.onPaste,
    K = t.onInput,
    L = (0, i.default)(t, ["prefixCls", "disabled", "readOnly", "useTouch", "autoComplete", "upHandler", "downHandler", "className", "max", "min", "style", "title", "onMouseEnter", "onMouseLeave", "onMouseOver", "onMouseOut", "required", "onClick", "tabIndex", "type", "placeholder", "id", "inputMode", "pattern", "step", "maxLength", "autoFocus", "name", "onPaste", "onInput"]),
    F = this.state,
    V = F.value,
    H = F.focused,
    B = (0, p.default)(n, (e = {
    }, (0, o.default)(e, v, !!v), (0, o.default)(e, "".concat(n, "-disabled"), r), (0, o.default)(e, "".concat(n, "-focused"), H), e)),
U = {
};
Object.keys(L).forEach((function(e) {

    "data-"  ! ==   e.substr(0, 5)  &&  "aria-"  ! ==   e.substr(0, 5)  &&  "role"  ! ==   e  ||  (U[e] = L[e])
}));
var z = !l  &&  !r,
Y = this.getInputDisplayValue(null),
G = (V  ||  0   == =  V)  &&  (isNaN(V)  ||  Number(V)  >=  m)  ||  r  ||  l,
X = (V  ||  0   == =  V)  &&  (isNaN(V)  ||  Number(V)  <=  g)  ||  r  ||  l,
$ = (0, p.default)("".concat(n, "-handler"), "".concat(n, "-handler-up"), (0, o.default)({
}, "".concat(n, "-handler-up-disabled"), G)),
q = (0, p.default)("".concat(n, "-handler"), "".concat(n, "-handler-down"), (0, o.default)({
}, "".concat(n, "-handler-down-disabled"), X)),
Q = u ? {

    onTouchStart: G ? h : this.up,
    onTouchEnd: this.stop
} : {

onMouseDown: G ? h : this.up,
onMouseUp: this.stop,
onMouseLeave: this.stop
},
Z = u ? {

    onTouchStart: X ? h : this.down,
    onTouchEnd: this.stop
} : {

onMouseDown: X ? h : this.down,
onMouseUp: this.stop,
onMouseLeave: this.stop
};
return d.default.createElement("div", {

    className: B,
    style: b,
    title: w,
    onMouseEnter: k,
    onMouseLeave: C,
    onMouseOver: E,
    onMouseOut: x,
    onFocus: function() {

        return null
    },
onBlur: function() {

    return null
}
}, d.default.createElement("div", {

className: "".concat(n, "-handler-wrap")
}, d.default.createElement("span", (0, a.default)({

unselectable: "on"
}, Q, {

role: "button",
"aria-label": "Increase Value",
"aria-disabled": G,
className: $
}), s  ||  d.default.createElement("span", {

unselectable: "on",
className: "".concat(n, "-handler-up-inner"),
onClick: y
})), d.default.createElement("span", (0, a.default)({

unselectable: "on"
}, Z, {

role: "button",
"aria-label": "Decrease Value",
"aria-disabled": X,
className: q
}), f  ||  d.default.createElement("span", {

unselectable: "on",
className: "".concat(n, "-handler-down-inner"),
onClick: y
}))), d.default.createElement("div", {

className: "".concat(n, "-input-wrap")
}, d.default.createElement("input", (0, a.default)({

role: "spinbutton",
"aria-valuemin": g,
"aria-valuemax": m,
"aria-valuenow": V,
required: _,
type: M,
placeholder: S,
onPaste: W,
onClick: O,
onMouseUp: this.onMouseUp,
className: "".concat(n, "-input"),
tabIndex: P,
autoComplete: c,
onFocus: this.onFocus,
onBlur: this.onBlur,
onKeyDown: z ? this.onKeyDown : h,
onKeyUp: z ? this.onKeyUp : h,
autoFocus: A,
maxLength: R,
readOnly: l,
disabled: r,
max: m,
min: g,
step: T,
name: I,
title: w,
id: N,
onChange: this.onChange,
ref: this.saveInput,
value: this.getFullNum(Y),
pattern: j,
inputMode: D,
onInput: K
}, U))))
}
}]),
n
}(d.default.Component);
w.defaultProps = {

    focusOnUpDown: !0,
    useTouch: !1,
    prefixCls: "rc-input-number",
    max: m,
    min: -m,
    step: 1,
    style: {
    },
onChange: h,
onKeyDown: h,
onPressEnter: h,
onFocus: h,
onBlur: h,
parser: function(e) {

    return e.replace(/[^\w.-]+/g, "")
},
required: !1,
autoComplete: "off"
};
t.default = w
}
