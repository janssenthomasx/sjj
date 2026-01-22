/**
 * Module: module_124994
 * Original ID: 124994
 */

(e, t, n) => {

    var r = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.addValue = function(e, t) {

    var n = new Set(e);
    return n.add(t),
    Array.from(n)
},
t.filterOptions = function(e, t, n) {

    var r,
    a = n.optionFilterProp,
    i = n.filterOption;
    if (!1   == =  i) return t;
    r = "function"  ==  typeof i ? i : function(e) {

        return function(t, n) {

            var r = n[e];
            return String(r).toLowerCase().includes(String(t).toLowerCase())
        }
}(a);
return function t(n) {

    var a = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    return n.map((function(n) {

        var i = n.children,
        u = a  ||  r(e, (0, l.fillLegacyProps)(n)),
        c = t(i  ||  [], u);
        return u  ||  c.length ? (0, o.default)((0, o.default)({
        }, n), {
    }, {

    children: c
}) : null
})).filter((function(e) {

return e
}))
}(t)
},
t.findValueOption = c,
t.flattenOptions = function(e) {

    return (0, i.flattenTreeData)(function e(t) {

        return (t  ||  []).map((function(t) {

            var n = t.value,
            r = t.key,
            a = t.children,
            i = (0, o.default)((0, o.default)({
            }, t), {
        }, {

        key: "key" in t ? r : n
    });
return a  &&  (i.children = e(a)), i
}))
}(e), !0).map((function(e) {

return {

    key: e.data.key,
    data: e.data,
    level: s(e)
}
}))
},
t.getRawValueLabeled = function(e, t, n, r) {

    var o = new Map;
    return u(t).forEach((function(e) {

        e  &&  "object"   == =  (0, a.default)(e)  &&  "value" in e  &&  o.set(e.value, e)
    })),
e.map((function(e) {

    var t = {

        value: e
    },
a = n(e, "select", !0),
i = a ? r(a.data) : e;
if (o.has(e)) {

    var l = o.get(e);
    t.label = "label" in l ? l.label : i, "halfChecked" in l  &&  (t.halfChecked = l.halfChecked)
} else t.label = i;
return t
}))
},
t.isCheckDisabled = function(e) {

    return e.disabled  ||  e.disableCheckbox  ||  !1   == =  e.checkable
},
t.isValueDisabled = function(e, t) {

    var n = c([e], t)[0];
    if (n) return n.disabled;
    return !1
},
t.removeValue = function(e, t) {

    var n = new Set(e);
    return n.delete(t),
    Array.from(n)
},
t.toArray = u;
var a = r(n(336441)),
o = r(n(1244)),
i = n(941113),
l = n(168276);

function u(e) {

    return Array.isArray(e) ? e : void 0  ! ==   e ? [e] : []
}

function c(e, t) {

    var n = new Map;
    return t.forEach((function(e) {

        var t = e.data;
        n.set(t.value, t)
    })),
e.map((function(e) {

    return (0, l.fillLegacyProps)(n.get(e))
}))
}

function s(e) {

    for (var t = 0, n = e.parent; n;) n = n.parent,
    t  +=  1;
    return t
}
}
