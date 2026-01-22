/**
 * Module: module_275848
 * Original ID: 275848
 */

(e, n, t) => {

    "use strict";
    var r = t(836596),
    a = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = n.getInstance = void 0;
var o,
i,
l = a(t(796219)),
c = a(t(332541)),
s = a(t(797560)),
u = r(t(304883)),
d = a(t(787337)),
f = a(t(52025)),
p = a(t(166861)),
m = a(t(566033)),
h = a(t(719053)),
b = a(t(835380)),
g = a(t(290821)),
v = a(t(489367)),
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
    l = e.bottom,
    c = e.getContainer,
    m = void 0   == =  c ? o : c,
    h = e.closeIcon,
    b = void 0   == =  h ? i : h,
    g = e.prefixCls  ||  E,
    v = "".concat(g, "-notice"),
    y = "".concat(g, "-").concat(r),
    x = w[y];
    if (x) Promise.resolve(x).then((function(e) {

        n({

            prefixCls: v,
            instance: e
        })
}));
else {

    var k = u.createElement("span", {

        className: "".concat(g, "-close-x")
    }, b  ||  u.createElement(f.default, {

    className: "".concat(g, "-close-icon")
})),
O = (0, p.default)("".concat(g, "-").concat(r), (0, s.default)({
}, "".concat(g, "-rtl"), !0   == =  P));
w[y] = new Promise((function(e) {

    d.default.newInstance({

        prefixCls: g,
        className: O,
        style: _(r, a, l),
        getContainer: m,
        closeIcon: k
    }, (function(t) {

    e(t), n({

        prefixCls: v,
        instance: t
    })
}))
}))
}
}
var j = {

    success: m.default,
    info: g.default,
    error: h.default,
    warning: b.default
};

function S(e, n) {

    var t = void 0   == =  e.duration ? x : e.duration,
    r = null;
    e.icon ? r = u.createElement("span", {

        className: "".concat(n, "-icon")
    }, e.icon) : e.type  &&  (r = u.createElement(j[e.type]  ||  null, {

    className: "".concat(n, "-icon ").concat(n, "-icon-").concat(e.type)
}));
var a = !e.description  &&  r ? u.createElement("span", {

    className: "".concat(n, "-message-single-line-auto-margin")
}) : null;
return {

    content: u.createElement("div", {

        className: r ? "".concat(n, "-with-icon") : "",
        role: "alert"
    }, r, u.createElement("div", {

    className: "".concat(n, "-message")
}, a, e.message), u.createElement("div", {

className: "".concat(n, "-description")
}, e.description), e.btn ? u.createElement("span", {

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
    l = e.getContainer,
    c = e.closeIcon,
    s = e.prefixCls;
    void 0  ! ==   s  &&  (E = s),
    void 0  ! ==   n  &&  (x = n),
    void 0  ! ==   t ? C = t : e.rtl  &&  (C = "topLeft"),
    void 0  ! ==   r  &&  (O = r),
    void 0  ! ==   a  &&  (k = a),
    void 0  ! ==   l  &&  (o = l),
    void 0  ! ==   c  &&  (i = c),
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

        return N.open((0, c.default)((0, c.default)({
        }, n), {

        type: e
    }))
}
})),
N.warn = N.warning,
N.useNotification = (0, v.default)(M, S);
n.getInstance = function(e) {

    return y(void 0, void 0, void 0, l.default.mark((function e() {

        return l.default.wrap((function(e) {

            for (;;) switch (e.prev = e.next) {

                case 0:
                return e.abrupt("return", null);
                case 1:
                case "end":
                return e.stop()
            }
    }), e)
})))
};
var I = N;
n.default = I
}
