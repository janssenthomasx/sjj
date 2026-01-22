/**
 * Module: module_628535
 * Original ID: 628535
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.attachTypeApi = j,
n.getInstance = n.default = void 0,
n.getKeyThenIncreaseKey = function() {

    return x++
};
var o,
i = r(t(564919)),
l = r(t(446170)),
c = function(e, n) {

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
s = r(t(166861)),
u = r(t(787337)),
d = r(t(482435)),
f = r(t(480280)),
p = r(t(44485)),
m = r(t(50521)),
h = r(t(677065)),
b = r(t(619008));
var g,
v,
y,
w = 3,
x = 1,
k = "ant-message",
O = "move-up",
E = !1;

function C(e, n) {

    var t = e.prefixCls  ||  k;
    o ? n({

        prefixCls: t,
        instance: o
    }) : u.default.newInstance({

    prefixCls: t,
    transitionName: O,
    style: {

        top: g
    },
getContainer: v,
maxCount: y
}, (function(e) {

o ? n({

    prefixCls: t,
    instance: o
}) : (o = e, n({

prefixCls: t,
instance: e
}))
}))
}
var P = {

    info: h.default,
    success: m.default,
    error: p.default,
    warning: f.default,
    loading: d.default
};

function _(e, n) {

    var t,
    r = void 0  ! ==   e.duration ? e.duration : w,
    a = P[e.type],
    o = (0, s.default)("".concat(n, "-custom-content"), (t = {
    }, (0, l.default)(t, "".concat(n, "-").concat(e.type), e.type), (0, l.default)(t, "".concat(n, "-rtl"), !0   == =  E), t));
return {

    key: e.key,
    duration: r,
    style: e.style  ||  {
    },
className: e.className,
content: c.createElement("div", {

    className: o
}, e.icon  ||  a  &&  c.createElement(a, null), c.createElement("span", null, e.content)),
onClose: e.onClose,
onClick: e.onClick
}
}
var M = {

    open: function(e) {

        var n = e.key  ||  x++,
        t = new Promise((function(t) {

            var r = function() {

                return "function"  ==  typeof e.onClose  &&  e.onClose(), t(!0)
            };
        C(e, (function(t) {

            var a = t.prefixCls;
            t.instance.notice(_((0, i.default)((0, i.default)({
            }, e), {

            key: n,
            onClose: r
        }), a))
}))
})),
r = function() {

    o  &&  o.removeNotice(n)
};
return r.then = function(e, n) {

    return t.then(e, n)
},
r.promise = t,
r
},
config: function(e) {

    void 0  ! ==   e.top  &&  (g = e.top, o = null),
    void 0  ! ==   e.duration  &&  (w = e.duration),
    void 0  ! ==   e.prefixCls  &&  (k = e.prefixCls),
    void 0  ! ==   e.getContainer  &&  (v = e.getContainer),
    void 0  ! ==   e.transitionName  &&  (O = e.transitionName, o = null),
    void 0  ! ==   e.maxCount  &&  (y = e.maxCount, o = null),
    void 0  ! ==   e.rtl  &&  (E = e.rtl)
},
destroy: function(e) {

    if (o)
    if (e) {

        (0, o.removeNotice)(e)
    } else {

    var n = o.destroy;
    n(),
    o = null
}
}
};

function j(e, n) {

    e[n] = function(t, r, a) {

        return function(e) {

            return "[object Object]"   == =  Object.prototype.toString.call(e)  &&  !!e.content
        }(t) ? e.open((0, i.default)((0, i.default)({
    }, t), {

    type: n
})) : ("function"  ==  typeof r  &&  (a = r, r = void 0), e.open({

content: t,
duration: r,
type: n,
onClose: a
}))
}
}["success",
"info",
"warning",
"error",
"loading"].forEach((function(e) {

return j(M, e)
})),
M.warn = M.warning,
M.useMessage = (0, b.default)(C, _);
n.getInstance = function() {

    return null
},
n.default = M
}
