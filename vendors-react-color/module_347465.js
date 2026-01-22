/**
 * Module: module_347465
 * Original ID: 347465
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(103002)),
l = r(n(34197)),
u = r(n(929216)),
c = r(n(447006)),
s = r(n(556071)),
f = r(n(664245)),
d = function(e, t) {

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
p = r(n(56484)),
v = r(n(298123)),
h = r(n(730722)),
y = r(n(147179)),
m = n(82120),
g = r(n(159745)),
b = r(n(419089));
var w = function(e) {

    (0, s.default)(n, e);
    var t = (0, f.default)(n);

    function n(e) {

        var r;
        (0, u.default)(this, n),
        (r = t.call(this, e)).setPopupVisible = function(e) {

            var t = r.state.value;
            "popupVisible" in r.props  ||  r.setState({

                popupVisible: e
            }),
        e  &&  !r.state.popupVisible  &&  r.setState({

            activeValue: t
        }),
    r.props.onPopupVisibleChange(e)
},
r.handleChange = function(e, t, n) {

    var a = t.visible;
    "keydown"   == =  n.type  &&  n.keyCode  ! ==   h.default.ENTER  ||  (r.props.onChange(e.map((function(e) {

        return e[r.getFieldName("value")]
    })), e), r.setPopupVisible(a))
},
r.handlePopupVisibleChange = function(e) {

    r.setPopupVisible(e)
},
r.handleMenuSelect = function(e, t, n) {

    var a = r.trigger.getRootDomNode();
    a  &&  a.focus  &&  a.focus();
    var o = r.props,
    i = o.changeOnSelect,
    l = o.loadData,
    u = o.expandTrigger;
    if (e  &&  !e.disabled) {

        var c = r.state.activeValue;
        (c = c.slice(0, t + 1))[t] = e[r.getFieldName("value")];
        var s = r.getActiveOptions(c);
        if (!1   == =  e.isLeaf  &&  !e[r.getFieldName("children")]  &&  l) return i  &&  r.handleChange(s, {

            visible: !0
        }, n),
    r.setState({

        activeValue: c
    }),
void l(s);
var f = {
};
e[r.getFieldName("children")]  &&  e[r.getFieldName("children")].length ? !i  ||  "click"  ! ==   n.type  &&  "keydown"  ! ==   n.type  ||  ("hover"   == =  u ? r.handleChange(s, {

    visible: !1
}, n) : r.handleChange(s, {

visible: !0
}, n), f.value = c) : (r.handleChange(s, {

visible: !1
}, n), f.value = c),
f.activeValue = c,
("value" in r.props  ||  "keydown"   == =  n.type  &&  n.keyCode  ! ==   h.default.ENTER)  &&  delete f.value,
r.setState(f)
}
},
r.handleItemDoubleClick = function() {

    r.props.changeOnSelect  &&  r.setPopupVisible(!1)
},
r.handleKeyDown = function(e) {

    var t = r.props.children;
    if (t  &&  t.props.onKeyDown) t.props.onKeyDown(e);
    else {

        var n = (0, l.default)(r.state.activeValue),
        a = n.length - 1 < 0 ? 0 : n.length - 1,
        o = r.getCurrentLevelOptions(),
        i = o.map((function(e) {

            return e[r.getFieldName("value")]
        })).indexOf(n[a]);
    if (e.keyCode   == =  h.default.DOWN  ||  e.keyCode   == =  h.default.UP  ||  e.keyCode   == =  h.default.LEFT  ||  e.keyCode   == =  h.default.RIGHT  ||  e.keyCode   == =  h.default.ENTER  ||  e.keyCode   == =  h.default.SPACE  ||  e.keyCode   == =  h.default.BACKSPACE  ||  e.keyCode   == =  h.default.ESC  ||  e.keyCode   == =  h.default.TAB) {

        if (!r.state.popupVisible  &&  e.keyCode  ! ==   h.default.BACKSPACE  &&  e.keyCode  ! ==   h.default.LEFT  &&  e.keyCode  ! ==   h.default.RIGHT  &&  e.keyCode  ! ==   h.default.ESC  &&  e.keyCode  ! ==   h.default.TAB) return r.setPopupVisible(!0),
        void(r.props.onKeyDown  &&  r.props.onKeyDown(e));
        if (e.keyCode   == =  h.default.DOWN  ||  e.keyCode   == =  h.default.UP) {

            e.preventDefault();
            var u = i;
            u = -1  ! ==   u ? e.keyCode   == =  h.default.DOWN ? (u  +=  1)  >=  o.length ? 0 : u : (u  -=  1) < 0 ? o.length - 1 : u : 0,
            n[a] = o[u][r.getFieldName("value")]
        } else if (e.keyCode   == =  h.default.LEFT  ||  e.keyCode   == =  h.default.BACKSPACE) e.preventDefault(),
    n.splice(n.length - 1, 1);
    else if (e.keyCode   == =  h.default.RIGHT) e.preventDefault(),
    o[i]  &&  o[i][r.getFieldName("children")]  &&  n.push(o[i][r.getFieldName("children")][0][r.getFieldName("value")]);
    else if (e.keyCode   == =  h.default.ESC  ||  e.keyCode   == =  h.default.TAB) return r.setPopupVisible(!1),
    void(r.props.onKeyDown  &&  r.props.onKeyDown(e));
    n  &&  0  ! ==   n.length  ||  r.setPopupVisible(!1);
    var c = r.getActiveOptions(n),
    s = c[c.length - 1];
    r.handleMenuSelect(s, c.length - 1, e),
    r.props.onKeyDown  &&  r.props.onKeyDown(e)
}
}
},
r.saveTrigger = function(e) {

    r.trigger = e
};
var a = [];
return "value" in e ? a = e.value  ||  [] : "defaultValue" in e  &&  (a = e.defaultValue  ||  []),
(0, v.default)(!("filedNames" in e), "`filedNames` of Cascader is a typo usage and deprecated, please use `fieldNames` instead."),
r.state = {

    popupVisible: e.popupVisible,
    activeValue: a,
    value: a,
    prevProps: e
},
r.defaultFieldNames = {

    label: "label",
    value: "value",
    children: "children"
},
r
}
return (0, c.default)(n, [{

        key: "getPopupDOMNode",
        value: function() {

            return this.trigger.getPopupDomNode()
        }
}, {

key: "getFieldName",
value: function(e) {

    var t = this.defaultFieldNames,
    n = this.props,
    r = n.fieldNames,
    a = n.filedNames;
    return "filedNames" in this.props ? a[e]  ||  t[e] : r[e]  ||  t[e]
}
}, {

key: "getFieldNames",
value: function() {

    var e = this.props,
    t = e.fieldNames,
    n = e.filedNames;
    return "filedNames" in this.props ? n : t
}
}, {

key: "getCurrentLevelOptions",
value: function() {

    var e = this,
    t = this.props.options,
    n = void 0   == =  t ? [] : t,
    r = this.state.activeValue,
    a = void 0   == =  r ? [] : r,
    o = (0, y.default)(n, (function(t, n) {

        return t[e.getFieldName("value")]   == =  a[n]
    }), {

    childrenKeyName: this.getFieldName("children")
});
return o[o.length - 2] ? o[o.length - 2][this.getFieldName("children")] : (0, l.default)(n).filter((function(e) {

    return !e.disabled
}))
}
}, {

key: "getActiveOptions",
value: function(e) {

    var t = this;
    return (0, y.default)(this.props.options  ||  [], (function(n, r) {

        return n[t.getFieldName("value")]   == =  e[r]
    }), {

    childrenKeyName: this.getFieldName("children")
})
}
}, {

key: "render",
value: function() {

    var e = this.props,
    t = e.prefixCls,
    n = e.transitionName,
    r = e.popupClassName,
    a = e.options,
    l = void 0   == =  a ? [] : a,
    u = e.disabled,
    c = e.builtinPlacements,
    s = e.popupPlacement,
    f = e.children,
    v = e.dropdownRender,
    h = (0, i.default)(e, ["prefixCls", "transitionName", "popupClassName", "options", "disabled", "builtinPlacements", "popupPlacement", "children", "dropdownRender"]),
    y = d.createElement("div", null),
    m = "";
    l  &&  l.length > 0 ? y = d.createElement(g.default, (0, o.default)({
    }, this.props, {

    fieldNames: this.getFieldNames(),
    defaultFieldNames: this.defaultFieldNames,
    activeValue: this.state.activeValue,
    onSelect: this.handleMenuSelect,
    onItemDoubleClick: this.handleItemDoubleClick,
    visible: this.state.popupVisible
})) : m = " ".concat(t, "-menus-empty");
var b = y;
return v  &&  (b = v(y)), d.createElement(p.default, (0, o.default)({

    ref: this.saveTrigger
}, h, {

popupPlacement: s,
builtinPlacements: c,
popupTransitionName: n,
action: u ? [] : ["click"],
popupVisible: !u  &&  this.state.popupVisible,
onPopupVisibleChange: this.handlePopupVisibleChange,
prefixCls: "".concat(t, "-menus"),
popupClassName: r + m,
popup: b
}), d.cloneElement(f, {

onKeyDown: this.handleKeyDown,
tabIndex: u ? void 0 : 0
}))
}
}], [{

key: "getDerivedStateFromProps",
value: function(e, t) {

    var n = t.prevProps,
    r = void 0   == =  n ? {
    } : n,
a = {

    prevProps: e
};
return "value" in e  &&  !(0, m.isEqualArrays)(r.value, e.value)  &&  (a.value = e.value  ||  [], "loadData" in e  ||  (a.activeValue = e.value  ||  [])), "popupVisible" in e  &&  (a.popupVisible = e.popupVisible), a
}
}]),
n
}(d.Component);
w.defaultProps = {

    onChange: function() {
    },
onPopupVisibleChange: function() {
},
disabled: !1,
transitionName: "",
prefixCls: "rc-cascader",
popupClassName: "",
popupPlacement: "bottomLeft",
builtinPlacements: b.default,
expandTrigger: "click",
fieldNames: {

    label: "label",
    value: "value",
    children: "children"
},
expandIcon: ">"
};
t.default = w
}
