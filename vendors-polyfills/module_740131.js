/**
 * Module: module_740131
 * Original ID: 740131
 */

(e, n, t) => {

    "use strict";
    var r = t(283673),
    a = t(194243);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = n.OmitProps = void 0;
var o = r(t(446170)),
i = r(t(929216)),
l = r(t(447006)),
c = r(t(556071)),
s = r(t(664245)),
u = r(t(564919)),
d = r(t(336441)),
f = function(e, n) {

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
p = r(t(166861)),
m = t(784745),
h = r(t(241596)),
b = r(t(365412));
n.OmitProps = (0, m.tuple)("handleFilter", "handleClear", "checkedKeys");

function g(e) {

    if (!e) return null;
    var n = {

        pageSize: 10
    };
return "object"   == =  (0, d.default)(e) ? (0, u.default)((0, u.default)({
}, n), e) : n
}
var v = function(e) {

    (0, c.default)(t, e);
    var n = (0, s.default)(t);

    function t() {

        var e;
        return (0, i.default)(this, t),
        (e = n.apply(this, arguments)).state = {

            current: 1
        },
    e.onItemSelect = function(n) {

        var t = e.props,
        r = t.onItemSelect,
        a = t.selectedKeys.indexOf(n.key)  >=  0;
        r(n.key, !a)
    },
e.onItemRemove = function(n) {

    var t = e.props.onItemRemove;
    null  ==  t  ||  t([n.key])
},
e.onPageChange = function(n) {

    e.setState({

        current: n
    })
},
e.getItems = function() {

    var n = e.state.current,
    t = e.props,
    r = t.pagination,
    a = t.filteredRenderItems,
    o = g(r),
    i = a;
    return o  &&  (i = a.slice((n - 1) * o.pageSize, n * o.pageSize)),
    i
},
e
}
return (0, l.default)(t, [{

        key: "render",
        value: function() {

            var e = this,
            n = this.state.current,
            t = this.props,
            r = t.prefixCls,
            a = t.onScroll,
            i = t.filteredRenderItems,
            l = t.selectedKeys,
            c = t.disabled,
            s = t.showRemove,
            u = g(t.pagination),
            d = null;
            return u  &&  (d = f.createElement(h.default, {

                simple: !0,
                size: "small",
                disabled: c,
                className: "".concat(r, "-pagination"),
                total: i.length,
                pageSize: u.pageSize,
                current: n,
                onChange: this.onPageChange
            })), f.createElement(f.Fragment, null, f.createElement("ul", {

            className: (0, p.default)("".concat(r, "-content"), (0, o.default)({
            }, "".concat(r, "-content-show-remove"), s)),
        onScroll: a
    }, this.getItems().map((function(n) {

    var t = n.renderedEl,
    a = n.renderedText,
    o = n.item,
    i = o.disabled,
    u = l.indexOf(o.key)  >=  0;
    return f.createElement(b.default, {

        disabled: c  ||  i,
        key: o.key,
        item: o,
        renderedText: a,
        renderedEl: t,
        checked: u,
        prefixCls: r,
        onClick: e.onItemSelect,
        onRemove: e.onItemRemove,
        showRemove: s
    })
}))), d)
}
}], [{

key: "getDerivedStateFromProps",
value: function(e, n) {

    var t = e.filteredRenderItems,
    r = e.pagination,
    a = n.current,
    o = g(r);
    if (o) {

        var i = Math.ceil(t.length / o.pageSize);
        if (a > i) return {

            current: i
        }
}
return null
}
}]),
t
}(f.Component);
n.default = v
}
