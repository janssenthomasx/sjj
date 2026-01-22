/**
 * Module: module_701001
 * Original ID: 701001
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = function(e) {

    var n = document.createElement("div");
    document.body.appendChild(n);
    var t = (0, o.default)((0, o.default)({
    }, e), {

    close: c,
    visible: !0
});

function r() {

    l.unmountComponentAtNode(n)  &&  n.parentNode  &&  n.parentNode.removeChild(n);
    for (var t = arguments.length, r = new Array(t), a = 0; a < t; a++) r[a] = arguments[a];
    var o = r.some((function(e) {

        return e  &&  e.triggerCancel
    }));
e.onCancel  &&  o  &&  e.onCancel.apply(e, r);
for (var i = 0; i < p.destroyFns.length; i++) {

    if (p.destroyFns[i]   == =  c) {

        p.destroyFns.splice(i, 1);
        break
    }
}
}

function a(e) {

    var t = e.okText,
    r = e.cancelText,
    a = e.prefixCls,
    c = b(e, ["okText", "cancelText", "prefixCls"]);
    setTimeout((function() {

        var e = (0, f.getConfirmLocale)();
        l.render(i.createElement(m.default, (0, o.default)({
        }, c, {

        prefixCls: a  ||  "".concat(v(), "-modal"),
        rootPrefixCls: v(),
        okText: t  ||  (c.okCancel ? e.okText : e.justOkText),
        cancelText: r  ||  e.cancelText
    })), n)
}))
}

function c() {

    for (var n = this, i = arguments.length, l = new Array(i), c = 0; c < i; c++) l[c] = arguments[c];
    a(t = (0, o.default)((0, o.default)({
    }, t), {

    visible: !1,
    afterClose: function() {

        "function"  ==  typeof e.afterClose  &&  e.afterClose(), r.apply(n, l)
    }
}))
}
return a(t),
p.destroyFns.push(c),
{

    destroy: c,
    update: function(e) {

        t = "function"  ==  typeof e ? e(t) : (0, o.default)((0, o.default)({
        }, t), e);
    a(t)
}
}
},
n.globalConfig = function(e) {

    var n = e.rootPrefixCls;
    n  &&  (g = n)
},
n.withConfirm = function(e) {

    return (0, o.default)({

        type: "confirm",
        icon: i.createElement(d.default, null),
        okCancel: !0
    }, e)
},
n.withError = function(e) {

    return (0, o.default)({

        type: "error",
        icon: i.createElement(u.default, null),
        okCancel: !1
    }, e)
},
n.withInfo = function(e) {

    return (0, o.default)({

        type: "info",
        icon: i.createElement(c.default, null),
        okCancel: !1
    }, e)
},
n.withSuccess = function(e) {

    return (0, o.default)({

        type: "success",
        icon: i.createElement(s.default, null),
        okCancel: !1
    }, e)
},
n.withWarn = function(e) {

    return (0, o.default)({

        type: "warning",
        icon: i.createElement(d.default, null),
        okCancel: !1
    }, e)
};
var o = r(t(564919)),
i = h(t(304883)),
l = h(t(276033)),
c = r(t(203495)),
s = r(t(857655)),
u = r(t(634099)),
d = r(t(493410)),
f = t(877655),
p = t(975820),
m = r(t(243385));

function h(e, n) {

    if ("function"  ==  typeof WeakMap) var t = new WeakMap,
    r = new WeakMap;
    return (h = function(e, n) {

        if (!n  &&  e  &&  e.__esModule) return e;
        var o, i, l = {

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
})(e, n)
}
var b = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
g = "ant";

function v() {

    return g
}
}
