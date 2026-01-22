/**
 * Module: module_728160
 * Original ID: 728160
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
l = r(n(103002)),
u = r(n(1244)),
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
v = r(n(166861));
var h = function(e) {

    (0, f.default)(n, e);
    var t = (0, d.default)(n);

    function n(e) {

        var r;
        (0, c.default)(this, n),
        (r = t.call(this, e)).handleChange = function(e) {

            var t = r.props,
            n = t.disabled,
            a = t.onChange;
            n  ||  ("checked" in r.props  ||  r.setState({

                checked: e.target.checked
            }), a  &&  a({

            target: (0, u.default)((0, u.default)({
            }, r.props), {
        }, {

        checked: e.target.checked
    }),
stopPropagation: function() {

    e.stopPropagation()
},
preventDefault: function() {

    e.preventDefault()
},
nativeEvent: e.nativeEvent
}))
},
r.saveInput = function(e) {

    r.input = e
};
var a = "checked" in e ? e.checked : e.defaultChecked;
return r.state = {

    checked: a
},
r
}
return (0, s.default)(n, [{

        key: "focus",
        value: function() {

            this.input.focus()
        }
}, {

key: "blur",
value: function() {

    this.input.blur()
}
}, {

key: "render",
value: function() {

    var e, t = this.props,
    n = t.prefixCls,
    r = t.className,
    a = t.style,
    u = t.name,
    c = t.id,
    s = t.type,
    f = t.disabled,
    d = t.readOnly,
    h = t.tabIndex,
    y = t.onClick,
    m = t.onFocus,
    g = t.onBlur,
    b = t.onKeyDown,
    w = t.onKeyPress,
    k = t.onKeyUp,
    C = t.autoFocus,
    E = t.value,
    x = t.required,
    _ = (0, l.default)(t, ["prefixCls", "className", "style", "name", "id", "type", "disabled", "readOnly", "tabIndex", "onClick", "onFocus", "onBlur", "onKeyDown", "onKeyPress", "onKeyUp", "autoFocus", "value", "required"]),
    O = Object.keys(_).reduce((function(e, t) {

        return "aria-"  ! ==   t.substr(0, 5)  &&  "data-"  ! ==   t.substr(0, 5)  &&  "role"  ! ==   t  ||  (e[t] = _[t]), e
    }), {
}),
P = this.state.checked,
M = (0, v.default)(n, r, (e = {
}, (0, i.default)(e, "".concat(n, "-checked"), P), (0, i.default)(e, "".concat(n, "-disabled"), f), e));
return p.default.createElement("span", {

    className: M,
    style: a
}, p.default.createElement("input", (0, o.default)({

name: u,
id: c,
type: s,
required: x,
readOnly: d,
disabled: f,
tabIndex: h,
className: "".concat(n, "-input"),
checked: !!P,
onClick: y,
onFocus: m,
onBlur: g,
onKeyUp: k,
onKeyDown: b,
onKeyPress: w,
onChange: this.handleChange,
autoFocus: C,
ref: this.saveInput,
value: E
}, O)), p.default.createElement("span", {

className: "".concat(n, "-inner")
}))
}
}], [{

key: "getDerivedStateFromProps",
value: function(e, t) {

    return "checked" in e ? (0, u.default)((0, u.default)({
    }, t), {
}, {

checked: e.checked
}) : null
}
}]),
n
}(p.Component);
h.defaultProps = {

    prefixCls: "rc-checkbox",
    className: "",
    style: {
    },
type: "checkbox",
defaultChecked: !1,
onFocus: function() {
},
onBlur: function() {
},
onChange: function() {
},
onKeyDown: function() {
},
onKeyPress: function() {
},
onKeyUp: function() {
}
};
t.default = h
}
