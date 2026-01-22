/**
 * Module: module_913379
 * Original ID: 913379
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

    error: null,
    value: 0
},
i = {

    global: t({
    }, o),
models: {
},
effects: {
}
},
l = {

    global: t({
    }, i.global),
models: t({
}, i.models),
effects: t({
}, i.effects)
};

function c(e) {

    return e < 0 ? 0 : e
}
var s = function(e, n) {

    return function(r, a, i) {

        var s,
        u,
        d,
        f = a.name,
        p = a.action;
        return l.global = {

            value: c(l.global.value + n),
            error: i
        },
    void 0   == =  l.models[f]  &&  (l.models[f] = t({
    }, o)),
l.models[f] = {

    value: c(l.models[f].value + n),
    error: i
},
void 0   == =  l.effects[f]  &&  (l.effects[f] = {
}),
void 0   == =  l.effects[f][p]  &&  (l.effects[f][p] = t({
}, o)),
l.effects[f][p] = {

    value: c(l.effects[f][p].value + n),
    error: i
},
t(t({
}, r), {

global: e(l.global),
models: t(t({
}, r.models), (s = {
}, s[f] = e(l.models[f]), s)),
effects: t(t({
}, r.effects), (u = {
}, u[f] = t(t({
}, r.effects[f]), (d = {
}, d[p] = e(l.effects[f][p]), d)), u))
})
}
};
n.default = function(e) {

    void 0   == =  e  &&  (e = {
    }),
function(e) {

    if (e.name  &&  "string"  !=  typeof e.name) throw new Error("error plugin config name must be a string");
    if (e.asNumber  &&  "boolean"  !=  typeof e.asNumber) throw new Error("error plugin config asNumber must be a boolean");
    if (e.whitelist  &&  !Array.isArray(e.whitelist)) throw new Error("error plugin config whitelist must be an array of strings");
    if (e.blacklist  &&  !Array.isArray(e.blacklist)) throw new Error("error plugin config blacklist must be an array of strings");
    if (e.whitelist  &&  e.blacklist) throw new Error("error plugin config cannot have both a whitelist & a blacklist")
}(e);
var n = e.name  ||  "error",
c = !0   == =  e.asNumber ? function(e) {

    return e
} : function(e) {

return t(t({
}, e), {

value: e.value > 0
})
},
u = {

    name: n,
    reducers: {

        hide: s(c, -1),
        show: s(c, 1)
    },
state: t({
}, i)
};
return i.global = t({
}, o),
u.state.global = c(i.global),
{

    config: {

        models: {

            error: u
        }
},
onModel: function(s) {

    var d = this,
    f = s.name;
    if (f  ! ==   n) {

        i.models[f] = t({
        }, o),
    u.state.models[f] = c(i.models[f]),
    u.state.effects[f] = {
    };
var p = this.dispatch[f];
Object.keys(p).forEach((function(n) {

    if (!0   == =  d.dispatch[f][n].isEffect) {

        i.effects[f][n] = t({
        }, o), u.state.effects[f][n] = c(i.effects[f][n]);
    var s = "".concat(f, "/").concat(n);
    if ((!e.whitelist  ||  e.whitelist.includes(s))  &&  (!e.blacklist  ||  !e.blacklist.includes(s))) {

        var p = d.dispatch[f][n],
        m = function() {

            for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
            return r(d, void 0, void 0, (function() {

                var t;
                return a(this, (function(r) {

                    switch (r.label) {

                        case 0:
                        l.effects[f]  &&  l.effects[f][n]  &&  l.effects[f][n].error  &&  this.dispatch.error.hide({

                            name: f,
                            action: n
                        }, null), r.label = 1;
                    case 1:
                    return r.trys.push([1, 3, , 4]), [4, p.apply(void 0, e)];
                    case 2:
                    return [2, r.sent()];
                    case 3:
                    return t = r.sent(), console.error(t), this.dispatch.error.show({

                        name: f,
                        action: n
                    }, t), [3, 4];
                case 4:
                return [2]
            }
    }))
}))
};
m.isEffect = !0, d.dispatch[f][n] = m
}
}
}))
}
}
}
}
}
