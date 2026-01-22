/**
 * Module: module_714998
 * Original ID: 714998
 */

(e, t, n) => {

    var r = n(283673).default;
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.clearContainerCache = function() {

    s.clear()
},
t.injectCSS = v,
t.removeCSS = function(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
    },
n = h(e, t);
if (n) {

    d(t).removeChild(n)
}
},
t.updateCSS = function(e, t) {

    var n = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {
    },
r = d(n),
o = p(r),
l = (0, a.default)((0, a.default)({
}, n), {
}, {

styles: o
});
! function(e, t) {

    var n = s.get(e);
    if (!n  ||  !(0, i.default)(document, n)) {

        var r = v("", t),
        a = r.parentNode;
        s.set(e, a),
        e.removeChild(r)
    }
}(r, l);
var u = h(t, l);
if (u) {

    var c,
    y,
    m;
    if (null  ! ==   (c = l.csp)  &&  void 0  ! ==   c  &&  c.nonce  &&  u.nonce  ! ==   (null   == =  (y = l.csp)  ||  void 0   == =  y ? void 0 : y.nonce)) u.nonce = null   == =  (m = l.csp)  ||  void 0   == =  m ? void 0 : m.nonce;
    return u.innerHTML  ! ==   e  &&  (u.innerHTML = e),
    u
}
var g = v(e, l);
return g.setAttribute(f(l), t),
g
};
var a = r(n(254694)),
o = r(n(266391)),
i = r(n(918567)),
l = "data-rc-order",
u = "data-rc-priority",
c = "rc-util-key",
s = new Map;

function f() {

    var e = (arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : {
    }).mark;
return e ? e.startsWith("data-") ? e : "data-".concat(e) : c
}

function d(e) {

    return e.attachTo ? e.attachTo : document.querySelector("head")  ||  document.body
}

function p(e) {

    return Array.from((s.get(e)  ||  e).children).filter((function(e) {

        return "STYLE"   == =  e.tagName
    }))
}

function v(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
    };
if (!(0, o.default)()) return null;
var n = t.csp,
r = t.prepend,
a = t.priority,
i = void 0   == =  a ? 0 : a,
c = function(e) {

    return "queue"   == =  e ? "prependQueue" : e ? "prepend" : "append"
}(r),
s = "prependQueue"   == =  c,
f = document.createElement("style");
f.setAttribute(l, c),
s  &&  i  &&  f.setAttribute(u, "".concat(i)),
null  !=  n  &&  n.nonce  &&  (f.nonce = null  ==  n ? void 0 : n.nonce),
f.innerHTML = e;
var v = d(t),
h = v.firstChild;
if (r) {

    if (s) {

        var y = (t.styles  ||  p(v)).filter((function(e) {

            if (!["prepend", "prependQueue"].includes(e.getAttribute(l))) return !1;
            var t = Number(e.getAttribute(u)  ||  0);
            return i  >=  t
        }));
    if (y.length) return v.insertBefore(f, y[y.length - 1].nextSibling),
    f
}
v.insertBefore(f, h)
} else v.appendChild(f);
return f
}

function h(e) {

    var t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {
    },
n = d(t);
return (t.styles  ||  p(n)).find((function(n) {

    return n.getAttribute(f(t))   == =  e
}))
}
}
