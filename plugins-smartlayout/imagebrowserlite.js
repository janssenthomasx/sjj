/**
 * Module: ImageBrowserLite
 * Original ID: 448521
 * Exports: ImageBrowserLite
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ImageBrowserLite = void 0;
var i = o(n(416996)),
r = function(e, t) {

    if ("function"  ==  typeof WeakMap) var n = new WeakMap,
    o = new WeakMap;
    return function(e, t) {

        if (!t  &&  e  &&  e.__esModule) return e;
        var i,
        r,
        l = {

            __proto__: null,
            default: e
        };
    if (null   == =  e  ||  "object"  !=  a(e)  &&  "function"  !=  typeof e) return l;
    if (i = t ? o : n) {

        if (i.has(e)) return i.get(e);
        i.set(e, l)
    }
for (var s in e) "default"  ! ==   s  &&  {
}.hasOwnProperty.call(e, s)  &&  ((r = (i = Object.defineProperty)  &&  Object.getOwnPropertyDescriptor(e, s))  &&  (r.get  ||  r.set) ? i(l, s, r) : l[s] = e[s]);
return l
}(e, t)
}(n(304883)),
l = n(538639),
s = n(500992),
c = n(88305),
u = n(224094);
n(34820);
t.ImageBrowserLite = function(e) {

    var t = e.handleClick,
    n = e.mockImage,
    o = (0, r.useRef)(),
    a = (0, r.useRef)(),
    d = (0, r.useRef)(),
    p = (0, r.useState)({

        showTip: !1,
        showList: !1
    }),
g = (0, i.default)(p, 2),
m = g[0],
h = g[1],
f = (0, r.useState)([]),
v = (0, i.default)(f, 2),
y = v[0],
b = v[1],
_ = (0, r.useState)(!1),
S = (0, i.default)(_, 2),
w = S[0],
C = S[1];
(0, r.useEffect)((function() {

    return k(),
    function() {

        clearInterval(o.current)
    }
}), [n]);
var k = function() {

    c.Action.fetchAllTaskImage({

        offset: 1,
        limit: 200
    }).then((function(e) {

    var t = e.taskList,
    n = void 0   == =  t ? [] : t;
    return b(n), n
})).then((function(e) {

clearInterval(o.current), o.current = setInterval((function() {

    c.Action.refreshTasks(e).then((function(e) {

        e.length ? (C(!0), b(e)) : (C(!1), clearInterval(o.current))
    })).catch((function() {

    C(!1), clearInterval(o.current)
}))
}), 2e3)
}))
},
x = m.showTip,
P = m.showList,
E = y.every((function(e) {

    return 1   == =  e.viewState
}));
return r.default.createElement(r.default.Fragment, null, r.default.createElement("div", {

    onMouseEnter: function() {

        clearTimeout(a.current), d.current = setTimeout((function() {

            var e = y.length;
            h({

                showTip: 0   == =  e,
                showList: 0  ! ==   e
            })
    }), 200)
},
onMouseLeave: function() {

    clearTimeout(d.current), a.current = setTimeout((function() {

        h({

            showTip: !1,
            showList: !1
        })
}), 200)
},
style: x ? {

    position: "relative"
} : {
}
}, r.default.createElement("div", {

className: "image-browser-icon"
}, r.default.createElement(l.Badge, {

dot: !E
}, r.default.createElement(s.IconfontView, {

iconOnclick: function() {

    return t()
},
showType: "hs_xian_lingtuji",
customClass: "browser-icon",
customStyle: {

    fontSize: "20px",
    color: "rgba(255, 255, 255, 0.86)"
}
})), w  &&  r.default.createElement("span", {

className: "".concat(E ? "ribp-btn-badge-doing" : "ribp-btn-badge-doing doing-icon-move-down")
})), x  &&  r.default.createElement("div", {

className: "image-browser-tip"
}, ResourceManager.getString("toolbar_view_render_results")), r.default.createElement("div", {

className: "spark-pic-image-container ".concat(P ? "" : "hide", " ")
}, r.default.createElement("div", {

className: "card-container",
style: {

    background: "#2B2C2E"
}
}, y.map((function(e) {

return r.default.createElement("div", {

    className: "task",
    key: e.taskId
}, r.default.createElement(u.PreviewCard, {

data: e,
isNew: 0   == =  (null  ==  e ? void 0 : e.viewState),
refresh: k,
onClick: t
}))
}))))))
}
}
