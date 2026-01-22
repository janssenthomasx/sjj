/**
 * Module: module_202605
 * Original ID: 202605
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(103002)),
i = r(n(1244)),
l = r(n(929216)),
u = r(n(447006)),
c = r(n(556071)),
s = r(n(664245)),
f = r(n(166861)),
d = r(n(502504)),
p = r(n(730722)),
v = function(e, t) {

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
h = r(n(950407)),
y = r(n(434351)),
m = n(514758),
g = r(n(348451)),
b = n(665026);
var w = function(e) {

    (0, c.default)(n, e);
    var t = (0, s.default)(n);

    function n(e) {

        var r;
        return (0, l.default)(this, n),
        (r = t.call(this, e)).focusId = void 0,
        r.triggerChange = function(e) {

            var t = r.props.onChange;
            "value" in r.props  ||  r.setState({

                value: e
            }),
        t  &&  t(e)
    },
r.onChange = function(e) {

    var t = e.target.value;
    r.triggerChange(t)
},
r.onKeyDown = function(e) {

    var t = e.which,
    n = r.state,
    a = n.activeIndex;
    if (n.measuring)
    if (t   == =  p.default.UP  ||  t   == =  p.default.DOWN) {

        var o = r.getOptions().length,
        i = (a + (t   == =  p.default.UP ? -1 : 1) + o) % o;
        r.setState({

            activeIndex: i
        }),
    e.preventDefault()
} else if (t   == =  p.default.ESC) r.stopMeasure();
else if (t   == =  p.default.ENTER) {

    e.preventDefault();
    var l = r.getOptions();
    if (!l.length) return void r.stopMeasure();
    var u = l[a];
    r.selectOption(u)
}
},
r.onKeyUp = function(e) {

    var t = e.key,
    n = e.which,
    a = r.state,
    o = a.measureText,
    i = a.measuring,
    l = r.props,
    u = l.prefix,
    c = void 0   == =  u ? "" : u,
    s = l.onSearch,
    f = l.validateSearch,
    d = e.target,
    v = (0, b.getBeforeSelectionText)(d),
    h = (0, b.getLastMeasureIndex)(v, c),
    y = h.location,
    m = h.prefix;
    if (-1   == =  [p.default.ESC, p.default.UP, p.default.DOWN, p.default.ENTER].indexOf(n))
    if (-1  ! ==   y) {

        var g = v.slice(y + m.length),
        w = f(g, r.props),
        k = !!r.getOptions(g).length;
        w ? (t   == =  m  ||  "Shift"   == =  t  ||  i  ||  g  ! ==   o  &&  k)  &&  r.startMeasure(g, m, y) : i  &&  r.stopMeasure(),
        s  &&  w  &&  s(g, m)
    } else i  &&  r.stopMeasure()
},
r.onPressEnter = function(e) {

    var t = r.state.measuring,
    n = r.props.onPressEnter;
    !t  &&  n  &&  n(e)
},
r.onInputFocus = function(e) {

    r.onFocus(e)
},
r.onInputBlur = function(e) {

    r.onBlur(e)
},
r.onDropdownFocus = function() {

    r.onFocus()
},
r.onDropdownBlur = function() {

    r.onBlur()
},
r.onFocus = function(e) {

    window.clearTimeout(r.focusId);
    var t = r.state.isFocus,
    n = r.props.onFocus;
    !t  &&  e  &&  n  &&  n(e),
    r.setState({

        isFocus: !0
    })
},
r.onBlur = function(e) {

    r.focusId = window.setTimeout((function() {

        var t = r.props.onBlur;
        r.setState({

            isFocus: !1
        }), r.stopMeasure(), t  &&  t(e)
}), 0)
},
r.selectOption = function(e) {

    var t = r.state,
    n = t.value,
    a = t.measureLocation,
    o = t.measurePrefix,
    i = r.props,
    l = i.split,
    u = i.onSelect,
    c = e.value,
    s = void 0   == =  c ? "" : c,
    f = (0, b.replaceWithMeasure)(n, {

        measureLocation: a,
        targetText: s,
        prefix: o,
        selectionStart: r.textarea.selectionStart,
        split: l
    }),
d = f.text,
p = f.selectionLocation;
r.triggerChange(d),
r.stopMeasure((function() {

    (0, b.setInputSelection)(r.textarea, p)
})),
u  &&  u(e, o)
},
r.setActiveIndex = function(e) {

    r.setState({

        activeIndex: e
    })
},
r.setTextAreaRef = function(e) {

    var t;
    r.textarea = null  ==  e  ||  null   == =  (t = e.resizableTextArea)  ||  void 0   == =  t ? void 0 : t.textArea
},
r.setMeasureRef = function(e) {

    r.measure = e
},
r.getOptions = function(e) {

    var t = e  ||  r.state.measureText  ||  "",
    n = r.props,
    a = n.children,
    o = n.filterOption,
    l = (0, d.default)(a).map((function(e) {

        var t = e.props,
        n = e.key;
        return (0, i.default)((0, i.default)({
        }, t), {
    }, {

    key: n  ||  t.value
})
})).filter((function(e) {

return !1   == =  o  ||  o(t, e)
}));
return l
},
r.state = {

    value: e.defaultValue  ||  e.value  ||  "",
    measuring: !1,
    measureLocation: 0,
    measureText: null,
    measurePrefix: "",
    activeIndex: 0,
    isFocus: !1
},
r
}
return (0, u.default)(n, [{

        key: "componentDidUpdate",
        value: function() {

            this.state.measuring  &&  (this.measure.scrollTop = this.textarea.scrollTop)
        }
}, {

key: "startMeasure",
value: function(e, t, n) {

    this.setState({

        measuring: !0,
        measureText: e,
        measurePrefix: t,
        measureLocation: n,
        activeIndex: 0
    })
}
}, {

key: "stopMeasure",
value: function(e) {

    this.setState({

        measuring: !1,
        measureLocation: 0,
        measureText: null
    }, e)
}
}, {

key: "focus",
value: function() {

    this.textarea.focus()
}
}, {

key: "blur",
value: function() {

    this.textarea.blur()
}
}, {

key: "render",
value: function() {

    var e = this.state,
    t = e.value,
    n = e.measureLocation,
    r = e.measurePrefix,
    a = e.measuring,
    i = e.activeIndex,
    l = this.props,
    u = l.prefixCls,
    c = l.placement,
    s = l.direction,
    d = l.transitionName,
    p = l.className,
    g = l.style,
    w = l.autoFocus,
    k = l.notFoundContent,
    C = l.getPopupContainer,
    E = (0, o.default)(l, ["prefixCls", "placement", "direction", "transitionName", "className", "style", "autoFocus", "notFoundContent", "getPopupContainer"]),
    x = (0, b.omit)(E, "value", "defaultValue", "prefix", "split", "children", "validateSearch", "filterOption", "onSelect", "onSearch"),
    _ = a ? this.getOptions() : [];
    return v.createElement("div", {

        className: (0, f.default)(u, p),
        style: g
    }, v.createElement(h.default, Object.assign({

    autoFocus: w,
    ref: this.setTextAreaRef,
    value: t
}, x, {

onChange: this.onChange,
onKeyDown: this.onKeyDown,
onKeyUp: this.onKeyUp,
onPressEnter: this.onPressEnter,
onFocus: this.onInputFocus,
onBlur: this.onInputBlur
})), a  &&  v.createElement("div", {

ref: this.setMeasureRef,
className: "".concat(u, "-measure")
}, t.slice(0, n), v.createElement(m.MentionsContextProvider, {

value: {

    notFoundContent: k,
    activeIndex: i,
    setActiveIndex: this.setActiveIndex,
    selectOption: this.selectOption,
    onFocus: this.onDropdownFocus,
    onBlur: this.onDropdownBlur
}
}, v.createElement(y.default, {

prefixCls: u,
transitionName: d,
placement: c,
direction: s,
options: _,
visible: !0,
getPopupContainer: C
}, v.createElement("span", null, r))), t.slice(n + r.length)))
}
}], [{

key: "getDerivedStateFromProps",
value: function(e, t) {

    var n = {
    };
return "value" in e  &&  e.value  ! ==   t.value  &&  (n.value = e.value  ||  ""), n
}
}]),
n
}(v.Component);
w.Option = g.default,
w.defaultProps = {

    prefixCls: "rc-mentions",
    prefix: "@",
    split: " ",
    validateSearch: b.validateSearch,
    filterOption: b.filterOption,
    notFoundContent: "Not Found",
    rows: 1
};
t.default = w
}
