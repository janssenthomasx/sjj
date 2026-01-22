/**
 * Module: module_728954
 * Original ID: 728954
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(446170)),
i = r(n(34197)),
l = r(n(929216)),
u = r(n(447006)),
c = r(n(556071)),
s = r(n(664245)),
f = r(n(336441)),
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
p = r(n(166861)),
v = r(n(345182)),
h = r(n(502504)),
y = r(n(715075));

function m(e) {

    var t = e;
    if (!Array.isArray(t)) {

        var n = (0, f.default)(t);
        t = "number"   == =  n  ||  "string"   == =  n ? [t] : []
    }
return t.map((function(e) {

    return String(e)
}))
}
var g = function(e) {

    (0, c.default)(n, e);
    var t = (0, s.default)(n);

    function n(e) {

        var r;
        (0, l.default)(this, n),
        (r = t.call(this, e)).onClickItem = function(e) {

            var t = r.state.activeKey;
            if (r.props.accordion) t = t[0]   == =  e ? [] : [e];
            else {

                var n = (t = (0, i.default)(t)).indexOf(e);
                n > -1 ? t.splice(n, 1) : t.push(e)
            }
        r.setActiveKey(t)
    },
r.getNewChild = function(e, t) {

    if (!e) return null;
    var n = r.state.activeKey,
    a = r.props,
    o = a.prefixCls,
    i = a.openMotion,
    l = a.accordion,
    u = a.destroyInactivePanel,
    c = a.expandIcon,
    s = a.collapsible,
    f = e.key  ||  String(t),
    p = e.props,
    v = p.header,
    h = p.headerClass,
    y = p.destroyInactivePanel,
    m = p.collapsible,
    g = null  !=  m ? m : s,
    b = {

        key: f,
        panelKey: f,
        header: v,
        headerClass: h,
        isActive: l ? n[0]   == =  f : n.indexOf(f) > -1,
        prefixCls: o,
        destroyInactivePanel: null  !=  y ? y : u,
        openMotion: i,
        accordion: l,
        children: e.props.children,
        onItemClick: "disabled"   == =  g ? null : r.onClickItem,
        expandIcon: c,
        collapsible: g
    };
return "string"  ==  typeof e.type ? e : d.cloneElement(e, b)
},
r.getItems = function() {

    var e = r.props.children;
    return (0, h.default)(e).map(r.getNewChild)
},
r.setActiveKey = function(e) {

    "activeKey" in r.props  ||  r.setState({

        activeKey: e
    }),
r.props.onChange(r.props.accordion ? e[0] : e)
};
var a = e.activeKey,
o = e.defaultActiveKey;
return "activeKey" in e  &&  (o = a),
r.state = {

    activeKey: m(o)
},
r
}
return (0, u.default)(n, [{

        key: "shouldComponentUpdate",
        value: function(e, t) {

            return !(0, v.default)(this.props, e)  ||  !(0, v.default)(this.state, t)
        }
}, {

key: "render",
value: function() {

    var e, t = this.props,
    n = t.prefixCls,
    r = t.className,
    a = t.style,
    i = t.accordion,
    l = (0, p.default)((e = {
    }, (0, o.default)(e, n, !0), (0, o.default)(e, r, !!r), e));
return d.createElement("div", {

    className: l,
    style: a,
    role: i ? "tablist" : null
}, this.getItems())
}
}], [{

key: "getDerivedStateFromProps",
value: function(e) {

    var t = {
    };
return "activeKey" in e  &&  (t.activeKey = m(e.activeKey)), t
}
}]),
n
}(d.Component);
g.defaultProps = {

    prefixCls: "rc-collapse",
    onChange: function() {
    },
accordion: !1,
destroyInactivePanel: !1
},
g.Panel = y.default;
t.default = g
}
