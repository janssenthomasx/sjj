/**
 * Module: module_107730
 * Original ID: 107730
 */

(e, n, t) => {

    "use strict";
    var r = t(836596),
    a = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.getKeyThenIncreaseKey = function() {

    return x++
},
n.attachTypeApi = j,
n.default = n.getInstance = void 0;
var o,
i,
l,
c,
s = a(t(332541)),
u = a(t(797560)),
d = r(t(304883)),
f = a(t(166861)),
p = a(t(787337)),
m = a(t(960561)),
h = a(t(34998)),
b = a(t(423699)),
g = a(t(907159)),
v = a(t(367707)),
y = a(t(577439)),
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
    }) : p.default.newInstance({

    prefixCls: t,
    transitionName: O,
    style: {

        top: i
    },
getContainer: l,
maxCount: c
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

    info: v.default,
    success: g.default,
    error: b.default,
    warning: h.default,
    loading: m.default
};

function _(e, n) {

    var t,
    r = void 0  ! ==   e.duration ? e.duration : w,
    a = P[e.type],
    o = (0, f.default)("".concat(n, "-custom-content"), (t = {
    }, (0, u.default)(t, "".concat(n, "-").concat(e.type), e.type), (0, u.default)(t, "".concat(n, "-rtl"), !0   == =  E), t));
return {

    key: e.key,
    duration: r,
    style: e.style  ||  {
    },
className: e.className,
content: d.createElement("div", {

    className: o
}, e.icon  ||  a  &&  d.createElement(a, null), d.createElement("span", null, e.content)),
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
            t.instance.notice(_((0, s.default)((0, s.default)({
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

    void 0  ! ==   e.top  &&  (i = e.top, o = null),
    void 0  ! ==   e.duration  &&  (w = e.duration),
    void 0  ! ==   e.prefixCls  &&  (k = e.prefixCls),
    void 0  ! ==   e.getContainer  &&  (l = e.getContainer),
    void 0  ! ==   e.transitionName  &&  (O = e.transitionName, o = null),
    void 0  ! ==   e.maxCount  &&  (c = e.maxCount, o = null),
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
        }(t) ? e.open((0, s.default)((0, s.default)({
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
M.useMessage = (0, y.default)(C, _);
n.getInstance = function() {

    return null
};
var S = M;
n.default = S
}
