/**
 * Module: module_159745
 * Original ID: 159745
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(564919)),
i = r(n(929216)),
l = r(n(447006)),
u = r(n(556071)),
c = r(n(664245)),
s = function(e, t) {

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
f = r(n(147179));
var d = function(e) {

    (0, u.default)(n, e);
    var t = (0, c.default)(n);

    function n() {

        var e;
        return (0, i.default)(this, n),
        (e = t.apply(this, arguments)).menuItems = {
        },
    e.saveMenuItem = function(t) {

        return function(n) {

            e.menuItems[t] = n
        }
},
e
}
return (0, l.default)(n, [{

        key: "componentDidMount",
        value: function() {

            this.scrollActiveItemToView()
        }
}, {

key: "componentDidUpdate",
value: function(e) {

    !e.visible  &&  this.props.visible  &&  this.scrollActiveItemToView()
}
}, {

key: "getFieldName",
value: function(e) {

    var t = this.props,
    n = t.fieldNames,
    r = t.defaultFieldNames;
    return n[e]  ||  r[e]
}
}, {

key: "getOption",
value: function(e, t) {

    var n = this.props,
    r = n.prefixCls,
    a = n.expandTrigger,
    i = n.expandIcon,
    l = n.loadingIcon,
    u = this.props.onSelect.bind(this, e, t),
    c = {

        onClick: u,
        onDoubleClick: this.props.onItemDoubleClick.bind(this, e, t)
    },
f = "".concat(r, "-menu-item"),
d = null,
p = e[this.getFieldName("children")]  &&  e[this.getFieldName("children")].length > 0;
(p  ||  !1   == =  e.isLeaf)  &&  (f  +=  " ".concat(r, "-menu-item-expand"), e.loading  ||  (d = s.createElement("span", {

    className: "".concat(r, "-menu-item-expand-icon")
}, i))), "hover"  ! ==   a  ||  !p  &&  !1  ! ==   e.isLeaf  ||  (c = {

onMouseEnter: this.delayOnSelect.bind(this, u),
onMouseLeave: this.delayOnSelect.bind(this),
onClick: u
}), this.isActiveOption(e, t)  &&  (f  +=  " ".concat(r, "-menu-item-active"), c.ref = this.saveMenuItem(t)), e.disabled  &&  (f  +=  " ".concat(r, "-menu-item-disabled"));
var v = null;
e.loading  &&  (f  +=  " ".concat(r, "-menu-item-loading"), v = l  ||  null);
var h = "";
return "title" in e ? h = e.title : "string"  ==  typeof e[this.getFieldName("label")]  &&  (h = e[this.getFieldName("label")]), s.createElement("li", (0, o.default)({

    key: e[this.getFieldName("value")],
    className: f,
    title: h
}, c, {

role: "menuitem",
onMouseDown: function(e) {

    return e.preventDefault()
}
}), e[this.getFieldName("label")], d, v)
}
}, {

key: "getActiveOptions",
value: function(e) {

    var t = this,
    n = this.props.options,
    r = e  ||  this.props.activeValue;
    return (0, f.default)(n, (function(e, n) {

        return e[t.getFieldName("value")]   == =  r[n]
    }), {

    childrenKeyName: this.getFieldName("children")
})
}
}, {

key: "getShowOptions",
value: function() {

    var e = this,
    t = this.props.options,
    n = this.getActiveOptions().map((function(t) {

        return t[e.getFieldName("children")]
    })).filter((function(e) {

    return !!e  &&  e.length > 0
}));
return n.unshift(t), n
}
}, {

key: "delayOnSelect",
value: function(e) {

    for (var t = this, n = arguments.length, r = new Array(n > 1 ? n - 1 : 0), a = 1; a < n; a++) r[a - 1] = arguments[a];
    this.delayTimer  &&  (clearTimeout(this.delayTimer), this.delayTimer = null), "function"  ==  typeof e  &&  (this.delayTimer = window.setTimeout((function() {

        e(r), t.delayTimer = null
    }), 150))
}
}, {

key: "scrollActiveItemToView",
value: function() {

    for (var e = this.getShowOptions().length, t = 0; t < e; t++) {

        var n = this.menuItems[t];
        n  &&  n.parentElement  &&  (n.parentElement.scrollTop = n.offsetTop)
    }
}
}, {

key: "isActiveOption",
value: function(e, t) {

    var n = this.props.activeValue;
    return (void 0   == =  n ? [] : n)[t]   == =  e[this.getFieldName("value")]
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.prefixCls,
    r = t.dropdownMenuColumnStyle;
    return s.createElement("div", null, this.getShowOptions().map((function(t, a) {

        return s.createElement("ul", {

            className: "".concat(n, "-menu"),
            key: a,
            style: r
        }, t.map((function(t) {

        return e.getOption(t, a)
    })))
})))
}
}]),
n
}(s.Component);
d.defaultProps = {

    options: [],
    value: [],
    activeValue: [],
    onSelect: function() {
    },
prefixCls: "rc-cascader-menus",
visible: !1,
expandTrigger: "click"
};
t.default = d
}
