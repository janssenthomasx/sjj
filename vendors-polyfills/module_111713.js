/**
 * Module: module_111713
 * Original ID: 111713
 */

(e, n) => {

    "use strict";
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var t = function() {

    return t = Object.assign  ||  function(e) {

        for (var n, t = 1, r = arguments.length; t < r; t++)
        for (var a in n = arguments[t]) Object.prototype.hasOwnProperty.call(n, a)  &&  (e[a] = n[a]);
        return e
    },
t.apply(this, arguments)
},
r = function(e, n, t, r) {

    return new(t  ||  (t = Promise))((function(a, o) {

        function i(e) {

            try {

                c(r.next(e))
            } catch (e) {

            o(e)
        }
}

function l(e) {

    try {

        c(r.throw(e))
    } catch (e) {

    o(e)
}
}

function c(e) {

    var n;
    e.done ? a(e.value) : (n = e.value, n instanceof t ? n : new t((function(e) {

        e(n)
    }))).then(i, l)
}
c((r = r.apply(e, n  ||  [])).next())
}))
},
a = function(e, n) {

    var t,
    r,
    a,
    o,
    i = {

        label: 0,
        sent: function() {

            if (1 & a[0]) throw a[1];
            return a[1]
        },
    trys: [],
    ops: []
};
return o = {

    next: l(0),
    throw: l(1),
    return: l(2)
},
"function"  ==  typeof Symbol  &&  (o[Symbol.iterator] = function() {

    return this
}),
o;

function l(l) {

    return function(c) {

        return function(l) {

            if (t) throw new TypeError("Generator is already executing.");
            for (; o  &&  (o = 0, l[0]  &&  (i = 0)), i;) try {

                if (t = 1, r  &&  (a = 2 & l[0] ? r.return : l[0] ? r.throw  ||  ((a = r.return)  &&  a.call(r), 0) : r.next)  &&  !(a = a.call(r, l[1])).done) return a;
                switch (r = 0, a  &&  (l = [2 & l[0], a.value]), l[0]) {

                    case 0:
                    case 1:
                    a = l;
                    break;
                    case 4:
                    return i.label++,
                    {

                        value: l[1],
                        done: !1
                    };
                case 5:
                i.label++,
                r = l[1],
                l = [0];
                continue;
                case 7:
                l = i.ops.pop(),
                i.trys.pop();
                continue;
                default:
                if (!(a = i.trys, (a = a.length > 0  &&  a[a.length - 1])  ||  6  ! ==   l[0]  &&  2  ! ==   l[0])) {

                    i = 0;
                    continue
                }
            if (3   == =  l[0]  &&  (!a  ||  l[1] > a[0]  &&  l[1] < a[3])) {

                i.label = l[1];
                break
            }
        if (6   == =  l[0]  &&  i.label < a[1]) {

            i.label = a[1],
            a = l;
            break
        }
    if (a  &&  i.label < a[2]) {

        i.label = a[2],
        i.ops.push(l);
        break
    }
a[2]  &&  i.ops.pop(),
i.trys.pop();
continue
}
l = n.call(e, i)
} catch (e) {

l = [6,
    e],
r = 0
} finally {

t = a = 0
}
if (5 & l[0]) throw l[1];
return {

    value: l[0] ? l[1] : void 0,
    done: !0
}
}([l, c])
}
}
},
o = {

    global: 0,
    models: {
    },
effects: {
}
},
i = t(t({
}, o), {

models: t({
}, o.models),
effects: t({
}, o.effects)
}),
l = function(e, n) {

    return function(r, a) {

        var o,
        l,
        c,
        s = a.name,
        u = a.action;
        return i.global  +=  n,
        void 0   == =  i.models[s]  &&  (i.models[s] = 0),
        i.models[s]  +=  n,
        void 0   == =  i.effects[s]  &&  (i.effects[s] = {
        }),
    void 0   == =  i.effects[s][u]  &&  (i.effects[s][u] = 0),
    i.effects[s][u]  +=  n,
    t(t({
    }, r), {

    global: e(i.global),
    models: t(t({
    }, r.models), (o = {
}, o[s] = e(i.models[s]), o)),
effects: t(t({
}, r.effects), (l = {
}, l[s] = t(t({
}, r.effects[s]), (c = {
}, c[u] = e(i.effects[s][u]), c)), l))
})
}
};
n.default = function(e) {

    void 0   == =  e  &&  (e = {
    }),
function(e) {

    if (e.name  &&  "string"  !=  typeof e.name) throw new Error("loading plugin config name must be a string");
    if (e.asNumber  &&  "boolean"  !=  typeof e.asNumber) throw new Error("loading plugin config asNumber must be a boolean");
    if (e.whitelist  &&  !Array.isArray(e.whitelist)) throw new Error("loading plugin config whitelist must be an array of strings");
    if (e.blacklist  &&  !Array.isArray(e.blacklist)) throw new Error("loading plugin config blacklist must be an array of strings");
    if (e.whitelist  &&  e.blacklist) throw new Error("loading plugin config cannot have both a whitelist & a blacklist")
}(e);
var n = e.name  ||  "loading",
i = !0   == =  e.asNumber ? function(e) {

    return e
} : function(e) {

return e > 0
},
c = {

    name: n,
    reducers: {

        hide: l(i, -1),
        show: l(i, 1)
    },
state: t({
}, o)
};
return o.global = 0,
c.state.global = i(o.global),
{

    config: {

        models: {

            loading: c
        }
},
onModel: function(t) {

    var l = this,
    s = t.name;
    if (s  ! ==   n) {

        o.models[s] = 0,
        c.state.models[s] = i(o.models[s]),
        c.state.effects[s] = {
        };
    var u = this.dispatch[s];
    Object.keys(u).forEach((function(n) {

        if (!0   == =  l.dispatch[s][n].isEffect) {

            o.effects[s][n] = 0, c.state.effects[s][n] = i(o.effects[s][n]);
            var t = "".concat(s, "/").concat(n);
            if ((!e.whitelist  ||  e.whitelist.includes(t))  &&  (!e.blacklist  ||  !e.blacklist.includes(t))) {

                var u = l.dispatch[s][n],
                d = function() {

                    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
                    return r(l, void 0, void 0, (function() {

                        var t, r;
                        return a(this, (function(a) {

                            switch (a.label) {

                                case 0:
                                return a.trys.push([0, 2, , 3]), this.dispatch.loading.show({

                                    name: s,
                                    action: n
                                }), [4, u.apply(void 0, e)];
                            case 1:
                            return t = a.sent(), this.dispatch.loading.hide({

                                name: s,
                                action: n
                            }), [2, t];
                        case 2:
                        throw r = a.sent(), this.dispatch.loading.hide({

                            name: s,
                            action: n
                        }), r;
                    case 3:
                    return [2]
                }
        }))
}))
};
d.isEffect = !0, l.dispatch[s][n] = d
}
}
}))
}
}
}
}
}
