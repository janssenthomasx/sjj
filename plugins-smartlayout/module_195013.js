/**
 * Module: module_195013
 * Original ID: 195013
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
Object.defineProperty(t, "PaginationProps", {

    enumerable: !0,
    get: function() {

        return p.PaginationProps
    }
}),
t.default = void 0;
var i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(690294)),
u = o(n(304883));
n(956721);
var d = n(538639),
p = function(e, t) {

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
}(n(863647)),
g = n(500992),
m = n(806794),
h = n(900616);

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, v() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function v() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (v = function() {

    return !!e
})()
}
var y = u.default.createElement(h.LoadingOutlined, {

    style: {

        fontSize: 24
    },
spin: !0
});
(t.default = function(e) {

    function t(e) {

        var n;
        return (0, i.default)(this, t), (n = f(this, t, [e])).state = {

            showToTop: !1
        }, n.toTop = n.toTop.bind(n), n
}
return (0, c.default)(t, e), (0, r.default)(t, [{

        key: "toTop",
        value: function() {

            var e;
            null  ! ==   (e = this.state)  &&  void 0  ! ==   e  &&  e.scrollElement  &&  (this.state.scrollElement.scrollTop = 0)
        }
}, {

key: "render",
value: function() {

    var e = this,
    t = this.props,
    n = t.top,
    o = t.children,
    a = t.loading,
    i = t.showPagination,
    r = t.paginationProps,
    l = t.className,
    s = "teaching-view ".concat(l  ||  "", " ").concat(this.context);
    return u.default.createElement("div", {

        className: s
    }, u.default.createElement("div", {

    className: "teaching-top-wrapper"
}, n), u.default.createElement("div", {

className: "teaching-content-wrapper"
}, u.default.createElement(g.Scroll, {

onScrollY: this.props.onContentScroll,
onScrollDown: this.props.onContentScrollDown,
onScrollUp: this.props.onContentScrollUp,
onYReachStart: function() {

    e.state.showToTop  &&  e.setState({

        showToTop: !1
    })
}
}, o), a  &&  u.default.createElement("div", {

className: "teaching-loading-wrapper"
}, u.default.createElement(d.Spin, {

size: "large",
indicator: y,
spinning: a
}), " ")), i  &&  ((null  ==  r ? void 0 : r.total)  ||  0) > ((null  ==  r ? void 0 : r.pageSize)  ||  0)  &&  u.default.createElement(p.default, r))
}
}])
}(u.default.Component)).contextType = m.ThemeContext
}
