/**
 * Module: module_120899
 * Original ID: 120899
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
l = r(n(929216)),
u = r(n(447006)),
c = r(n(556071)),
s = r(n(664245)),
f = r(n(520581)),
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
p = r(n(170918));
var v = function(e) {

    (0, c.default)(n, e);
    var t = (0, s.default)(n);

    function n(e) {

        var r;
        (0, l.default)(this, n),
        (r = t.call(this, e)).onHandleClick = function(e) {

            var t = r.props,
            n = t.onHandleClick,
            a = t.open;
            if (n  &&  n(e), void 0   == =  a) {

                var o = r.state.open;
                r.setState({

                    open: !o
                })
        }
},
r.onClose = function(e) {

    var t = r.props,
    n = t.onClose,
    a = t.open;
    n  &&  n(e),
    void 0   == =  a  &&  r.setState({

        open: !1
    })
};
var a = void 0  ! ==   e.open ? e.open : !!e.defaultOpen;
return r.state = {

    open: a
},
"onMaskClick" in e  &&  console.warn("`onMaskClick` are removed, please use `onClose` instead."),
r
}
return (0, u.default)(n, [{

        key: "render",
        value: function() {

            var e = this,
            t = this.props,
            n = (t.defaultOpen, t.getContainer),
            r = t.wrapperClassName,
            a = t.forceRender,
            l = t.handler,
            u = (0, i.default)(t, ["defaultOpen", "getContainer", "wrapperClassName", "forceRender", "handler"]),
            c = this.state.open;
            if (!n) return d.createElement("div", {

                className: r,
                ref: function(t) {

                    e.dom = t
                }
        }, d.createElement(p.default, (0, o.default)({
    }, u, {

    open: c,
    handler: l,
    getContainer: function() {

        return e.dom
    },
onClose: this.onClose,
onHandleClick: this.onHandleClick
})));
var s = !!l  ||  a;
return d.createElement(f.default, {

    visible: c,
    forceRender: s,
    getContainer: n,
    wrapperClassName: r
}, (function(t) {

var n = t.visible,
r = t.afterClose,
a = (0, i.default)(t, ["visible", "afterClose"]);
return d.createElement(p.default, (0, o.default)({
}, u, a, {

open: void 0  ! ==   n ? n : c,
afterVisibleChange: void 0  ! ==   r ? r : u.afterVisibleChange,
handler: l,
onClose: e.onClose,
onHandleClick: e.onHandleClick
}))
}))
}
}], [{

key: "getDerivedStateFromProps",
value: function(e, t) {

    var n = t.prevProps,
    r = {

        prevProps: e
    };
return void 0  ! ==   n  &&  e.open  ! ==   n.open  &&  (r.open = e.open), r
}
}]),
n
}(d.Component);
v.defaultProps = {

    prefixCls: "drawer",
    placement: "left",
    getContainer: "body",
    defaultOpen: !1,
    level: "all",
    duration: ".3s",
    ease: "cubic-bezier(0.78, 0.14, 0.15, 0.86)",
    onChange: function() {
    },
afterVisibleChange: function() {
},
handler: d.createElement("div", {

    className: "drawer-handle"
}, d.createElement("i", {

className: "drawer-handle-icon"
})),
showMask: !0,
maskClosable: !0,
maskStyle: {
},
wrapperClassName: "",
className: "",
keyboard: !0,
forceRender: !1
};
t.default = v
}
