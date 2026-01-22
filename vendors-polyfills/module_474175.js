/**
 * Module: module_474175
 * Original ID: 474175
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.getInstance = n.default = void 0;
var o = r(t(796219)),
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
s = r(t(787337)),
u = r(t(827035)),
d = r(t(166861)),
f = r(t(857655)),
p = r(t(634099)),
m = r(t(493410)),
h = r(t(203495)),
b = r(t(381312));
var g,
v,
y = function(e, n, t, r) {

    return new(t  ||  (t = Promise))((function(a, o) {

        function i(e) {

            try {

                c(r.next(e))
            } catch (e) {

            o(e)
        }
}

function l(e) {

    try {

        c(r.throw(e))
    } catch (e) {

    o(e)
}
}

function c(e) {

    var n;
    e.done ? a(e.value) : (n = e.value, n instanceof t ? n : new t((function(e) {

        e(n)
    }))).then(i, l)
}
c((r = r.apply(e, n  ||  [])).next())
}))
},
w = {
},
x = 4.5,
k = 24,
O = 24,
E = "ant-notification",
C = "topRight",
P = !1;

function _(e) {

    var n,
    t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : k,
    r = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : O;
    switch (e) {

        case "topLeft":
        n = {

            left: 0,
            top: t,
            bottom: "auto"
        };
    break;
    case "topRight":
    n = {

        right: 0,
        top: t,
        bottom: "auto"
    };
break;
case "bottomLeft":
n = {

    left: 0,
    top: "auto",
    bottom: r
};
break;
default:
n = {

    right: 0,
    top: "auto",
    bottom: r
}
}
return n
}

function M(e, n) {

    var t = e.placement,
    r = void 0   == =  t ? C : t,
    a = e.top,
    o = e.bottom,
    i = e.getContainer,
    f = void 0   == =  i ? g : i,
    p = e.closeIcon,
    m = void 0   == =  p ? v : p,
    h = e.prefixCls  ||  E,
    b = "".concat(h, "-notice"),
    y = "".concat(h, "-").concat(r),
    x = w[y];
    if (x) Promise.resolve(x).then((function(e) {

        n({

            prefixCls: b,
            instance: e
        })
}));
else {

    var k = c.createElement("span", {

        className: "".concat(h, "-close-x")
    }, m  ||  c.createElement(u.default, {

    className: "".concat(h, "-close-icon")
})),
O = (0, d.default)("".concat(h, "-").concat(r), (0, l.default)({
}, "".concat(h, "-rtl"), !0   == =  P));
w[y] = new Promise((function(e) {

    s.default.newInstance({

        prefixCls: h,
        className: O,
        style: _(r, a, o),
        getContainer: f,
        closeIcon: k
    }, (function(t) {

    e(t), n({

        prefixCls: b,
        instance: t
    })
}))
}))
}
}
var j = {

    success: f.default,
    info: h.default,
    error: p.default,
    warning: m.default
};

function S(e, n) {

    var t = void 0   == =  e.duration ? x : e.duration,
    r = null;
    e.icon ? r = c.createElement("span", {

        className: "".concat(n, "-icon")
    }, e.icon) : e.type  &&  (r = c.createElement(j[e.type]  ||  null, {

    className: "".concat(n, "-icon ").concat(n, "-icon-").concat(e.type)
}));
var a = !e.description  &&  r ? c.createElement("span", {

    className: "".concat(n, "-message-single-line-auto-margin")
}) : null;
return {

    content: c.createElement("div", {

        className: r ? "".concat(n, "-with-icon") : "",
        role: "alert"
    }, r, c.createElement("div", {

    className: "".concat(n, "-message")
}, a, e.message), c.createElement("div", {

className: "".concat(n, "-description")
}, e.description), e.btn ? c.createElement("span", {

className: "".concat(n, "-btn")
}, e.btn) : null),
duration: t,
closable: !0,
onClose: e.onClose,
onClick: e.onClick,
key: e.key,
style: e.style  ||  {
},
className: e.className
}
}
var N = {

    open: function(e) {

        M(e, (function(n) {

            var t = n.prefixCls;
            n.instance.notice(S(e, t))
        }))
},
close: function(e) {

    Object.keys(w).forEach((function(n) {

        return Promise.resolve(w[n]).then((function(n) {

            n.removeNotice(e)
        }))
}))
},
config: function(e) {

    var n = e.duration,
    t = e.placement,
    r = e.bottom,
    a = e.top,
    o = e.getContainer,
    i = e.closeIcon,
    l = e.prefixCls;
    void 0  ! ==   l  &&  (E = l),
    void 0  ! ==   n  &&  (x = n),
    void 0  ! ==   t ? C = t : e.rtl  &&  (C = "topLeft"),
    void 0  ! ==   r  &&  (O = r),
    void 0  ! ==   a  &&  (k = a),
    void 0  ! ==   o  &&  (g = o),
    void 0  ! ==   i  &&  (v = i),
    void 0  ! ==   e.rtl  &&  (P = e.rtl)
},
destroy: function() {

    Object.keys(w).forEach((function(e) {

        Promise.resolve(w[e]).then((function(e) {

            e.destroy()
        })), delete w[e]
}))
}
};
["success",
    "info",
    "warning",
    "error"].forEach((function(e) {

    N[e] = function(n) {

        return N.open((0, i.default)((0, i.default)({
        }, n), {

        type: e
    }))
}
})),
N.warn = N.warning,
N.useNotification = (0, b.default)(M, S);
n.getInstance = function(e) {

    return y(void 0, void 0, void 0, o.default.mark((function e() {

        return o.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.abrupt("return", null);
                case 1:
                case "end":
                return e.stop()
            }
    }), e)
})))
},
n.default = N
}
