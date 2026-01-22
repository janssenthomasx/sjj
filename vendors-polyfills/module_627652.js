/**
 * Module: module_627652
 * Original ID: 627652
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var o = r(t(446170)),
i = r(t(34197)),
l = r(t(336441)),
c = r(t(564919)),
s = r(t(929216)),
u = r(t(447006)),
d = r(t(556071)),
f = r(t(664245)),
p = function(e, n) {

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
m = r(t(166861)),
h = r(t(502504)),
b = r(t(777447)),
g = r(t(606595)),
v = r(t(446803)),
y = r(t(216719)),
w = r(t(654830)),
x = r(t(922411)),
k = t(367524),
O = r(t(26069)),
E = r(t(420020)),
C = r(t(1883)),
P = r(t(772496)),
_ = t(573609),
M = r(t(472675)),
j = r(t(763408)),
S = r(t(317613)),
N = r(t(685017));
var I = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
T = (0, _.isStyleSupport)("webkitLineClamp"),
D = (0, _.isStyleSupport)("textOverflow");
var R = function(e) {

    (0, d.default)(t, e);
    var n = (0, f.default)(t);

    function t() {

        var e;
        return (0, s.default)(this, t),
        (e = n.apply(this, arguments)).contentRef = p.createRef(),
        e.state = {

            edit: !1,
            copied: !1,
            ellipsisText: "",
            ellipsisContent: null,
            isEllipsis: !1,
            expanded: !1,
            clientRendered: !1
        },
    e.getPrefixCls = function() {

        var n = e.props.prefixCls;
        return (0, e.context.getPrefixCls)("typography", n)
    },
e.onExpandClick = function(n) {

    var t = e.getEllipsis().onExpand;
    e.setState({

        expanded: !0
    }),
t  &&  t(n)
},
e.onEditClick = function() {

    e.triggerEdit(!0)
},
e.onEditChange = function(n) {

    var t = e.getEditable().onChange;
    t  &&  t(n),
    e.triggerEdit(!1)
},
e.onEditCancel = function() {

    e.triggerEdit(!1)
},
e.onCopyClick = function(n) {

    n.preventDefault();
    var t = e.props,
    r = t.children,
    a = t.copyable,
    o = (0, c.default)({
    }, "object"   == =  (0, l.default)(a) ? a : null);
void 0   == =  o.text  &&  (o.text = String(r)),
(0, b.default)(o.text  ||  ""),
e.setState({

    copied: !0
}, (function() {

o.onCopy  &&  o.onCopy(), e.copyId = window.setTimeout((function() {

    e.setState({

        copied: !1
    })
}), 3e3)
}))
},
e.setEditRef = function(n) {

    e.editIcon = n
},
e.triggerEdit = function(n) {

    var t = e.getEditable().onStart;
    n  &&  t  &&  t(),
    e.setState({

        edit: n
    }, (function() {

    !n  &&  e.editIcon  &&  e.editIcon.focus()
}))
},
e.resizeOnNextFrame = function() {

    P.default.cancel(e.rafId),
    e.rafId = (0, P.default)((function() {

        e.syncEllipsis()
    }))
},
e
}
return (0, u.default)(t, [{

        key: "componentDidMount",
        value: function() {

            this.setState({

                clientRendered: !0
            }), this.resizeOnNextFrame()
    }
}, {

key: "componentDidUpdate",
value: function(e) {

    var n = this.props.children,
    t = this.getEllipsis(),
    r = this.getEllipsis(e);
    n   == =  e.children  &&  t.rows   == =  r.rows  ||  this.resizeOnNextFrame()
}
}, {

key: "componentWillUnmount",
value: function() {

    window.clearTimeout(this.copyId), P.default.cancel(this.rafId)
}
}, {

key: "getEditable",
value: function(e) {

    var n = this.state.edit,
    t = (e  ||  this.props).editable;
    return t ? (0, c.default)({

        editing: n
    }, "object"   == =  (0, l.default)(t) ? t : null) : {

    editing: n
}
}
}, {

key: "getEllipsis",
value: function(e) {

    var n = (e  ||  this.props).ellipsis;
    return n ? (0, c.default)({

        rows: 1,
        expandable: !1
    }, "object"   == =  (0, l.default)(n) ? n : null) : {
}
}
}, {

key: "canUseCSSEllipsis",
value: function() {

    var e = this.state.clientRendered,
    n = this.props,
    t = n.editable,
    r = n.copyable,
    a = this.getEllipsis(),
    o = a.rows,
    i = a.expandable,
    l = a.suffix,
    c = a.onEllipsis;
    return !l  &&  (!(t  ||  r  ||  i  ||  !e  ||  c)  &&  (1   == =  o ? D : T))
}
}, {

key: "syncEllipsis",
value: function() {

    var e = this.state,
    n = e.ellipsisText,
    t = e.isEllipsis,
    r = e.expanded,
    a = this.getEllipsis(),
    o = a.rows,
    i = a.suffix,
    l = a.onEllipsis,
    c = this.props.children;
    if (o  &&  !(o < 0)  &&  this.contentRef.current  &&  !r  &&  !this.canUseCSSEllipsis()) {

        (0, E.default)((0, h.default)(c).every((function(e) {

            return "string"  ==  typeof e
        })), "Typography", "`ellipsis` should use string as children only.");
    var s = (0, N.default)(this.contentRef.current, {

        rows: o,
        suffix: i
    }, c, this.renderOperations(!0), "..."),
u = s.content,
d = s.text,
f = s.ellipsis;
n   == =  d  &&  t   == =  f  ||  (this.setState({

    ellipsisText: d,
    ellipsisContent: u,
    isEllipsis: f
}), t  ! ==   f  &&  l  &&  l(f))
}
}
}, {

key: "renderExpand",
value: function(e) {

    var n, t = this.getEllipsis(),
    r = t.expandable,
    a = t.symbol,
    o = this.state,
    i = o.expanded,
    l = o.isEllipsis;
    return r  &&  (e  ||  !i  &&  l) ? (n = a  ||  this.expandStr, p.createElement("a", {

        key: "expand",
        className: "".concat(this.getPrefixCls(), "-expand"),
        onClick: this.onExpandClick,
        "aria-label": this.expandStr
    }, n)) : null
}
}, {

key: "renderEdit",
value: function() {

    var e = this.props.editable;
    if (e) {

        var n = e.icon,
        t = e.tooltip,
        r = (0, h.default)(t)[0]  ||  this.editStr,
        a = "string"  ==  typeof r ? r : "";
        return p.createElement(M.default, {

            key: "edit",
            title: !1   == =  t ? "" : r
        }, p.createElement(C.default, {

        ref: this.setEditRef,
        className: "".concat(this.getPrefixCls(), "-edit"),
        onClick: this.onEditClick,
        "aria-label": a
    }, n  ||  p.createElement(v.default, {

    role: "button"
})))
}
}
}, {

key: "renderCopy",
value: function() {

    var e = this.state.copied,
    n = this.props.copyable;
    if (n) {

        var t = this.getPrefixCls(),
        r = n.tooltips,
        a = (0, h.default)(r);
        0   == =  a.length  &&  (a = [this.copyStr, this.copiedStr]);
        var o = e ? a[1] : a[0],
        i = "string"  ==  typeof o ? o : "",
        l = (0, h.default)(n.icon);
        return p.createElement(M.default, {

            key: "copy",
            title: !1   == =  r ? "" : o
        }, p.createElement(C.default, {

        className: (0, m.default)("".concat(t, "-copy"), e  &&  "".concat(t, "-copy-success")),
        onClick: this.onCopyClick,
        "aria-label": i
    }, e ? l[1]  ||  p.createElement(y.default, null) : l[0]  ||  p.createElement(w.default, null)))
}
}
}, {

key: "renderEditInput",
value: function() {

    var e = this.props,
    n = e.children,
    t = e.className,
    r = e.style,
    a = this.context.direction,
    o = this.getEditable(),
    i = o.maxLength,
    l = o.autoSize;
    return p.createElement(S.default, {

        value: "string"  ==  typeof n ? n : "",
        onSave: this.onEditChange,
        onCancel: this.onEditCancel,
        prefixCls: this.getPrefixCls(),
        className: t,
        style: r,
        direction: a,
        maxLength: i,
        autoSize: l
    })
}
}, {

key: "renderOperations",
value: function(e) {

    return [this.renderExpand(e), this.renderEdit(), this.renderCopy()].filter((function(e) {

        return e
    }))
}
}, {

key: "renderContent",
value: function() {

    var e = this,
    n = this.state,
    t = n.ellipsisContent,
    r = n.isEllipsis,
    a = n.expanded,
    l = this.props,
    s = l.component,
    u = l.children,
    d = l.className,
    f = l.type,
    h = l.disabled,
    b = l.style,
    v = I(l, ["component", "children", "className", "type", "disabled", "style"]),
    y = this.context.direction,
    w = this.getEllipsis(),
    E = w.rows,
    C = w.suffix,
    P = this.getPrefixCls(),
    _ = (0, g.default)(v, ["prefixCls", "editable", "copyable", "ellipsis", "mark", "code", "delete", "underline", "strong", "keyboard"].concat((0, i.default)(k.configConsumerProps))),
    M = this.canUseCSSEllipsis(),
    S = 1   == =  E  &&  M,
    N = E  &&  E > 1  &&  M,
    T = u;
    if (E  &&  r  &&  !a  &&  !M) {

        var D = v.title,
        R = D  ||  "";
        D  ||  "string"  !=  typeof u  &&  "number"  !=  typeof u  ||  (R = String(u)), R = null  ==  R ? void 0 : R.slice(String(t  ||  "").length), T = p.createElement(p.Fragment, null, t, p.createElement("span", {

            title: R,
            "aria-hidden": "true"
        }, "..."), C)
} else T = p.createElement(p.Fragment, null, u, C);
return T = function(e, n) {

    var t = e.mark,
    r = e.code,
    a = e.underline,
    o = e.delete,
    i = e.strong,
    l = e.keyboard,
    c = n;

    function s(e, n) {

        e  &&  (c = p.createElement(n, {
        }, c))
}
return s(i, "strong"), s(a, "u"), s(o, "del"), s(r, "code"), s(t, "mark"), s(l, "kbd"), c
}(this.props, T), p.createElement(O.default, {

componentName: "Text"
}, (function(n) {

var t, r = n.edit,
a = n.copy,
i = n.copied,
l = n.expand;
return e.editStr = r, e.copyStr = a, e.copiedStr = i, e.expandStr = l, p.createElement(x.default, {

    onResize: e.resizeOnNextFrame,
    disabled: !E
}, p.createElement(j.default, (0, c.default)({

className: (0, m.default)((t = {
}, (0, o.default)(t, "".concat(P, "-").concat(f), f), (0, o.default)(t, "".concat(P, "-disabled"), h), (0, o.default)(t, "".concat(P, "-ellipsis"), E), (0, o.default)(t, "".concat(P, "-ellipsis-single-line"), S), (0, o.default)(t, "".concat(P, "-ellipsis-multiple-line"), N), t), d),
style: (0, c.default)((0, c.default)({
}, b), {

WebkitLineClamp: N ? E : void 0
}),
component: s,
ref: e.contentRef,
direction: y
}, _), T, e.renderOperations()))
}))
}
}, {

key: "render",
value: function() {

    return this.getEditable().editing ? this.renderEditInput() : this.renderContent()
}
}], [{

key: "getDerivedStateFromProps",
value: function(e) {

    var n = e.children,
    t = e.editable;
    return (0, E.default)(!t  ||  "string"  ==  typeof n, "Typography", "When `editable` is enabled, the `children` should use string."), {
    }
}
}]),
t
}(p.Component);
R.contextType = k.ConfigContext,
R.defaultProps = {

    children: ""
};
n.default = R
}
