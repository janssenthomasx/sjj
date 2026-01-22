/**
 * Module: module_622688
 * Original ID: 622688
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.DEFAULT_PAGE_SIZE = void 0,
n.default = function(e, n, t) {

    var r = n  &&  "object"   == =  (0, i.default)(n) ? n : {
    },
u = r.total,
d = void 0   == =  u ? 0 : u,
f = c(r, ["total"]),
p = (0, l.useState)((function() {

    return {

        current: "defaultCurrent" in f ? f.defaultCurrent : 1,
        pageSize: "defaultPageSize" in f ? f.defaultPageSize : s
    }
})),
m = (0, o.default)(p, 2),
h = m[0],
b = m[1],
g = function() {

    for (var e = {
    }, n = arguments.length, t = new Array(n), r = 0; r < n; r++) t[r] = arguments[r];
return t.forEach((function(n) {

    n  &&  Object.keys(n).forEach((function(t) {

        var r = n[t];
        void 0  ! ==   r  &&  (e[t] = r)
    }))
})),
e
}(h, f, {

total: d > 0 ? d : e
});
if (!d) {

    Math.ceil(e / g.pageSize) < g.current  &&  (g.current = 1)
}
var v = function() {

    b({

        current: arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 1,
        pageSize: (arguments.length > 1 ? arguments[1] : void 0)  ||  g.pageSize
    })
};
if (!1   == =  n) return [{
    },
function() {
}];
return [(0, a.default)((0, a.default)({
    }, g), {

    onChange: function(e, r) {

        var a = null  ==  g ? void 0 : g.pageSize;
        r  &&  r  ! ==   a  &&  (e = 1), n  &&  n.onChange  &&  n.onChange(e, r), v(e, r), t(e, r  ||  a)
    }
}),
v]
},
n.getPaginationParam = function(e, n) {

    var t = {

        current: n.current,
        pageSize: n.pageSize
    },
r = e  &&  "object"   == =  (0, i.default)(e) ? e : {
};
return Object.keys(r).forEach((function(e) {

    var r = n[e];
    "function"  !=  typeof r  &&  (t[e] = r)
})),
t
};
var a = r(t(564919)),
o = r(t(33557)),
i = r(t(336441)),
l = t(304883),
c = function(e, n) {

    var t = {
    };
for (var r in e) Object.prototype.hasOwnProperty.call(e, r)  &&  n.indexOf(r) < 0  &&  (t[r] = e[r]);
if (null  !=  e  &&  "function"  ==  typeof Object.getOwnPropertySymbols) {

    var a = 0;
    for (r = Object.getOwnPropertySymbols(e); a < r.length; a++) n.indexOf(r[a]) < 0  &&  Object.prototype.propertyIsEnumerable.call(e, r[a])  &&  (t[r[a]] = e[r[a]])
}
return t
},
s = n.DEFAULT_PAGE_SIZE = 10
}
