/**
 * Module: module_222220
 * Original ID: 222220
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = r(n(564919)),
o = r(n(1244)),
i = r(n(446170)),
l = r(n(103002)),
u = r(n(929216)),
c = r(n(447006)),
s = r(n(556071)),
f = r(n(664245)),
d = r(n(304883)),
p = r(n(166861)),
v = r(n(900930));
t.default = function(e) {

    (0, s.default)(n, e);
    var t = (0, f.default)(n);

    function n() {

        var e;
        return (0, u.default)(this, n),
        (e = t.apply(this, arguments)).state = {

            clickFocused: !1
        },
    e.setHandleRef = function(t) {

        e.handle = t
    },
e.handleMouseUp = function() {

    document.activeElement   == =  e.handle  &&  e.setClickFocus(!0)
},
e.handleMouseDown = function(t) {

    t.preventDefault(),
    e.focus()
},
e.handleBlur = function() {

    e.setClickFocus(!1)
},
e.handleKeyDown = function() {

    e.setClickFocus(!1)
},
e
}
return (0, c.default)(n, [{

        key: "componentDidMount",
        value: function() {

            this.onMouseUpListener = (0, v.default)(document, "mouseup", this.handleMouseUp)
        }
}, {

key: "componentWillUnmount",
value: function() {

    this.onMouseUpListener  &&  this.onMouseUpListener.remove()
}
}, {

key: "setClickFocus",
value: function(e) {

    this.setState({

        clickFocused: e
    })
}
}, {

key: "clickFocus",
value: function() {

    this.setClickFocus(!0), this.focus()
}
}, {

key: "focus",
value: function() {

    this.handle.focus()
}
}, {

key: "blur",
value: function() {

    this.handle.blur()
}
}, {

key: "render",
value: function() {

    var e, t, n, r = this.props,
    u = r.prefixCls,
    c = r.vertical,
    s = r.reverse,
    f = r.offset,
    v = r.style,
    h = r.disabled,
    y = r.min,
    m = r.max,
    g = r.value,
    b = r.tabIndex,
    w = r.ariaLabel,
    k = r.ariaLabelledBy,
    C = r.ariaValueTextFormatter,
    E = (0, l.default)(r, ["prefixCls", "vertical", "reverse", "offset", "style", "disabled", "min", "max", "value", "tabIndex", "ariaLabel", "ariaLabelledBy", "ariaValueTextFormatter"]),
    x = (0, p.default)(this.props.className, (0, i.default)({
    }, "".concat(u, "-handle-click-focused"), this.state.clickFocused)),
_ = c ? (e = {
}, (0, i.default)(e, s ? "top" : "bottom", "".concat(f, "%")), (0, i.default)(e, s ? "bottom" : "top", "auto"), (0, i.default)(e, "transform", s ? null : "translateY(+50%)"), e) : (t = {
}, (0, i.default)(t, s ? "right" : "left", "".concat(f, "%")), (0, i.default)(t, s ? "left" : "right", "auto"), (0, i.default)(t, "transform", "translateX(".concat(s ? "+" : "-", "50%)")), t),
O = (0, o.default)((0, o.default)({
}, v), _),
P = b  ||  0;
return (h  ||  null   == =  b)  &&  (P = null), C  &&  (n = C(g)), d.default.createElement("div", (0, a.default)({

    ref: this.setHandleRef,
    tabIndex: P
}, E, {

className: x,
style: O,
onBlur: this.handleBlur,
onKeyDown: this.handleKeyDown,
onMouseDown: this.handleMouseDown,
role: "slider",
"aria-valuemin": y,
"aria-valuemax": m,
"aria-valuenow": g,
"aria-disabled": !!h,
"aria-label": w,
"aria-labelledby": k,
"aria-valuetext": n
}))
}
}]),
n
}(d.default.Component)
}
