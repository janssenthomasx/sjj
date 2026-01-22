/**
 * Module: WithViewProps
 * Original ID: 380377
 * Exports: WithViewProps
 */

(e, t, n) => {

    "use strict";
    var o = n(283673),
    a = n(194243);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WithViewProps = function(e) {

    return function(t) {

        var n = (0, m.useContext)(x);
        return n ? m.default.createElement(e, (0, g.default)({
        }, n, t)) : null
}
},
t.signalPagePush = t.default = void 0;
var i = o(n(194243)),
r = o(n(420799)),
l = o(n(797560)),
s = o(n(684190)),
c = o(n(999944)),
u = o(n(126007)),
d = o(n(474653)),
p = o(n(690294)),
g = o(n(332541)),
m = function(e, t) {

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
h = n(573714),
f = n(265612);
n(858193);
var v = o(n(336100)),
y = n(94184),
b = n(806794);

function _(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var o = Object.getOwnPropertySymbols(e);
        t  &&  (o = o.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, o)
}
return n
}

function S(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? _(Object(n), !0).forEach((function(t) {

        (0, l.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : _(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function w(e, t, n) {

    return t = (0, d.default)(t),
    (0, u.default)(e, C() ? Reflect.construct(t, n  ||  [], (0, d.default)(e).constructor) : t.apply(e, n))
}

function C() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (C = function() {

    return !!e
})()
}
var k = n(325289),
x = m.default.createContext(void 0);
var P = t.signalPagePush = new f.Signal;
(t.default = function(e) {

    function t(e) {

        var n;
        (0, s.default)(this, t), (n = w(this, t, [e])).id = void 0, n.initPage = void 0;
        var o = e.data.showPage,
        a = {

            Page: y.PAGES[null  ==  o ? void 0 : o.name],
            data: o.data
        };
    return n.id = k.uuid(), n.initPage = a, a  &&  (n.state = {

        pageList: [a]
    }, P.dispatch({

    to: a.Page.pageInfo,
    id: n.id
})), n.back = n.back.bind(n), n.push = n.push.bind(n), n
}
return (0, p.default)(t, e), (0, c.default)(t, [{

        key: "componentDidUpdate",
        value: function() {

            var e = this.initPage,
            t = this.props.data.showPage;
            if (t  &&  y.PAGES[null  ==  t ? void 0 : t.name]  &&  (y.PAGES[null  ==  t ? void 0 : t.name]  ! ==   e.Page  ||  t.data  !=  e.data)) {

                var n = {

                    Page: y.PAGES[null  ==  t ? void 0 : t.name],
                    data: t.data
                };
            this.push(n), this.initPage = n
        }
}
}, {

key: "back",
value: function() {

    var e = this;
    this.setState((function(t) {

        var n = t.pageList;
        if (!((null  ==  n ? void 0 : n.length) < 2)) {

            var o = n[n.length - 1],
            a = n[n.length - 2];
            P.dispatch({

                id: e.id,
                from: o.Page.pageInfo,
                to: a.Page.pageInfo
            }), e.setDrag(a.Page, o.Page);
        var i = n.slice(0, n.length - 1);
        return S(S({
        }, t), {
    }, {

    pageList: i
})
}
}))
}
}, {

key: "pushPageByName",
value: function(e, t) {

    var n = {

        Page: y.PAGES[e],
        data: t
    };
this.push(n)
}
}, {

key: "push",
value: function(e) {

    var t = this;
    this.setState((function(n) {

        var o = n.pageList[n.pageList.length - 1];
        return P.dispatch({

            id: t.id,
            from: o.Page.pageInfo,
            to: e.Page.pageInfo
        }), t.setDrag(e.Page, o.Page), {

        pageList: [].concat((0, r.default)(n.pageList), [e])
    }
}))
}
}, {

key: "setDrag",
value: function(e, n) {

    var o = t.getPageDrag(e, this.props.data, n);
    if (o) {

        var a, i, r, l;
        if (o.pageSize) null   == =  (a = this.context)  ||  void 0   == =  a  ||  null   == =  (i = a.setSize)  ||  void 0   == =  i  ||  i.call(a, o.pageSize.width, o.pageSize.height, o.pageSize.positionX);
        if (o.zoomable) null   == =  (r = this.context)  ||  void 0   == =  r  ||  null   == =  (l = r.setZoomable)  ||  void 0   == =  l  ||  l.call(r, o.zoomable)
    }
}
}, {

key: "render",
value: function() {

    var e = this,
    t = this.state.pageList;
    return m.default.createElement(x.Provider, {

        value: {

            back: this.back,
            pushPageByName: this.pushPageByName,
            push: this.push,
            close: this.props.close,
            data: void 0
        }
}, m.default.createElement(b.ThemeContext.Consumer, null, (function(n) {

return m.default.createElement("div", {

    className: "teaching-main ".concat(n)
}, t.map((function(n, o) {

var a = o  ! ==   t.length - 1,
i = o > 0 ? m.default.createElement(v.default, {

    onClick: e.back
}) : null;
return m.default.createElement("div", {

    style: {

        zIndex: o
    },
className: "".concat(a ? "hidden-view-wrapper" : "", " view-wrapper")
}, m.default.createElement(n.Page, {

index: o,
back: e.back,
backIcon: i,
pushPageByName: e.pushPageByName,
push: e.push,
close: e.props.close,
data: n.data
}))
})))
})))
}
}], [{

key: "getDefaultPageDrag",
value: function(e, n) {

    var o = y.PAGES[e];
    return o  &&  t.getPageDrag(o, n)  ||  y.defaultDragModel
}
}, {

key: "getPageDrag",
value: function(e, t, n) {

    var o = void 0;
    if ("function"  ==  typeof e.dragModel ? o = e.dragModel({

        fromPage: n,
        modalData: t
    }) : "object"   == =  (0, i.default)(e.dragModel)  &&  (o = e.dragModel), null  ! ==   o) return o  ||  y.defaultDragModel
}
}])
}(m.default.Component)).contextType = h.modalContext
}
