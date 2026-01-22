/**
 * Module: module_941866
 * Original ID: 941866
 */

(e, t, n) => {

    var r = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = r(n(103002)),
i = r(n(564919)),
l = r(n(1244)),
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
p = d,
v = r(n(276033)),
h = r(n(166861)),
y = n(652917),
m = r(n(751261)),
g = r(n(483545));
var b = 0,
w = Date.now();

function k() {

    var e = b;
    return b  +=  1,
    "rcNotification_".concat(w, "_").concat(e)
}
var C = function(e) {

    (0, s.default)(n, e);
    var t = (0, f.default)(n);

    function n() {

        var e;
        (0, u.default)(this, n);
        for (var r = arguments.length, a = new Array(r), o = 0; o < r; o++) a[o] = arguments[o];
        return (e = t.call.apply(t, [this].concat(a))).state = {

            notices: []
        },
    e.hookRefs = new Map,
    e.add = function(t, n) {

        var r = t.key  ||  k(),
        a = (0, l.default)((0, l.default)({
        }, t), {
    }, {

    key: r
}),
o = e.props.maxCount;
e.setState((function(e) {

    var t = e.notices,
    i = t.map((function(e) {

        return e.notice.key
    })).indexOf(r),
l = t.concat();
return -1  ! ==   i ? l.splice(i, 1, {

    notice: a,
    holderCallback: n
}) : (o  &&  t.length  >=  o  &&  (a.key = l[0].notice.key, a.updateMark = k(), a.userPassKey = r, l.shift()), l.push({

notice: a,
holderCallback: n
})), {

notices: l
}
}))
},
e.remove = function(t) {

    e.setState((function(e) {

        return {

            notices: e.notices.filter((function(e) {

                var n = e.notice,
                r = n.key;
                return (n.userPassKey  ||  r)  ! ==   t
            }))
    }
}))
},
e.noticePropsMap = {
},
e
}
return (0, c.default)(n, [{

        key: "getTransitionName",
        value: function() {

            var e = this.props,
            t = e.prefixCls,
            n = e.animation,
            r = this.props.transitionName;
            return !r  &&  n  &&  (r = "".concat(t, "-").concat(n)), r
        }
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state.notices,
    n = this.props,
    r = n.prefixCls,
    a = n.className,
    o = n.closeIcon,
    u = n.style,
    c = [];
    return t.forEach((function(n, a) {

        var i = n.notice,
        u = n.holderCallback,
        s = a   == =  t.length - 1 ? i.updateMark : void 0,
        f = i.key,
        d = i.userPassKey,
        p = (0, l.default)((0, l.default)((0, l.default)({

            prefixCls: r,
            closeIcon: o
        }, i), i.props), {
    }, {

    key: f,
    noticeKey: d  ||  f,
    updateMark: s,
    onClose: function(t) {

        var n;
        e.remove(t), null   == =  (n = i.onClose)  ||  void 0   == =  n  ||  n.call(i)
    },
onClick: i.onClick,
children: i.content
});
c.push(f), e.noticePropsMap[f] = {

    props: p,
    holderCallback: u
}
})), p.createElement("div", {

className: (0, h.default)(r, a),
style: u
}, p.createElement(y.CSSMotionList, {

keys: c,
motionName: this.getTransitionName(),
onVisibleChanged: function(t, n) {

    var r = n.key;
    t  ||  delete e.noticePropsMap[r]
}
}, (function(t) {

var n = t.key,
a = t.className,
o = t.style,
u = t.visible,
c = e.noticePropsMap[n],
s = c.props,
f = c.holderCallback;
return f ? p.createElement("div", {

    key: n,
    className: (0, h.default)(a, "".concat(r, "-hook-holder")),
    style: (0, l.default)({
    }, o),
ref: function(t) {

    void 0  ! ==   n  &&  (t ? (e.hookRefs.set(n, t), f(t, s)) : e.hookRefs.delete(n))
}
}) : p.createElement(m.default, (0, i.default)({
}, s, {

className: (0, h.default)(a, null  ==  s ? void 0 : s.className),
style: (0, l.default)((0, l.default)({
}, o), null  ==  s ? void 0 : s.style),
visible: u
}))
})))
}
}]),
n
}(d.Component);
C.newInstance = void 0,
C.defaultProps = {

    prefixCls: "rc-notification",
    animation: "fade",
    style: {

        top: 65,
        left: "50%"
    }
},
C.newInstance = function(e, t) {

    var n = e  ||  {
    },
r = n.getContainer,
a = (0, o.default)(n, ["getContainer"]),
l = document.createElement("div");
r ? r().appendChild(l) : document.body.appendChild(l);
var u = !1;
v.default.render(p.createElement(C, (0, i.default)({
}, a, {

ref: function(e) {

    u  ||  (u = !0, t({

        notice: function(t) {

            e.add(t)
        },
    removeNotice: function(t) {

        e.remove(t)
    },
component: e,
destroy: function() {

    v.default.unmountComponentAtNode(l), l.parentNode  &&  l.parentNode.removeChild(l)
},
useNotification: function() {

    return (0, g.default)(e)
}
}))
}
})), l)
};
t.default = C
}
