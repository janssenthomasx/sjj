/**
 * Module: module_865516
 * Original ID: 865516
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = h;
var a = o(n(332541)),
i = o(n(797560)),
r = o(n(416996)),
l = o(n(195013)),
s = o(n(398036)),
c = n(304883),
u = n(94184),
d = o(n(934836)),
p = n(208991);

function g(e, t) {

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

function m(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? g(Object(n), !0).forEach((function(t) {

        (0, i.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : g(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function h(e) {

    function t(e) {

        var t = i.pageSize;
        w(!0),
        (0, p.queryArticleByPeriod)({

            offset: e,
            limit: t  ||  50
        }).then((function(t) {

        var n = function(e) {

            var t = {
            };
        if (null  !=  e  &&  e.length) return e.forEach((function(e) {

            t[e.period]  ||  (t[e.period] = []), t[e.period].push(e)
        })), Object.entries(t).map((function(e) {

        var t = (0, r.default)(e, 2);
        return {

            period: t[0],
            articles: t[1]
        }
}))
}(t.items);
1   == =  e  &&  null  !=  n  &&  n.length  &&  (n[0].isNew = !0), y(n), g((function(n) {

    return m(m({
    }, n), {
}, {

current: e,
total: t.total
})
}))
})).finally((function() {

w(!1)
}))
}
var n = (0, c.useState)({

    current: 1,
    total: 0,
    pageSize: u.PageSize,
    onChange: function(e) {

        t(e)
    }
}),
o = (0, r.default)(n, 2),
i = o[0],
g = o[1];
(0, c.useEffect)((function() {

    t(1)
}), []);
var h = (0, c.useState)(),
f = (0, r.default)(h, 2),
v = f[0],
y = f[1],
b = (0, c.useState)(!1),
_ = (0, r.default)(b, 2),
S = _[0],
w = _[1],
C = React.createElement(s.default, {

    left: e.backIcon,
    hiddenSearchBtn: !0,
    close: e.close
});
return React.createElement(l.default, {

    top: C,
    loading: S,
    showPagination: !0,
    paginationProps: i
}, null  ==  v ? void 0 : v.map((function(e) {

return React.createElement(d.default, (0, a.default)({

    style: {

        marginBottom: 20
    }
}, e, {

from: {

    id: e.period,
    name: e.period
}
}))
})))
}
h.pageInfo = {

    name: "PeriodPage",
    text: "周期页面"
}
}
