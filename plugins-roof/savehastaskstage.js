/**
 * Module: SaveHasTaskStage
 * Original ID: 601801
 * Exports: SaveStage, SaveHasTaskStage
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SaveStage = t.SaveHasTaskStage = void 0;
var r = a(n(796219)),
o = a(n(797560)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(690294)),
u = a(n(751224)),
c = a(n(684190)),
d = a(n(999944));

function p(e, t) {

    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {

        var a = Object.getOwnPropertySymbols(e);
        t  &&  (a = a.filter((function(t) {

            return Object.getOwnPropertyDescriptor(e, t).enumerable
        }))),
    n.push.apply(n, a)
}
return n
}

function f(e) {

    for (var t = 1; t < arguments.length; t++) {

        var n = null  !=  arguments[t] ? arguments[t] : {
        };
    t % 2 ? p(Object(n), !0).forEach((function(t) {

        (0, o.default)(e, t, n[t])
    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : p(Object(n)).forEach((function(t) {

    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
}))
}
return e
}

function g(e, t) {

    var n = "undefined"  !=  typeof Symbol  &&  e[Symbol.iterator]  ||  e["@@iterator"];
    if (!n) {

        if (Array.isArray(e)  ||  (n = function(e, t) {

            if (e) {

                if ("string"  ==  typeof e) return h(e, t);
                var n = {
                }.toString.call(e).slice(8, -1);
            return "Object"   == =  n  &&  e.constructor  &&  (n = e.constructor.name), "Map"   == =  n  ||  "Set"   == =  n ? Array.from(e) : "Arguments"   == =  n  ||  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? h(e, t) : void 0
        }
}(e))  ||  t  &&  e  &&  "number"  ==  typeof e.length) {

n  &&  (e = n);
var a = 0,
r = function() {
};
return {

    s: r,
    n: function() {

        return a  >=  e.length ? {

            done: !0
        } : {

        done: !1,
        value: e[a++]
    }
},
e: function(e) {

    throw e
},
f: r
}
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
}
var o,
i = !0,
s = !1;
return {

    s: function() {

        n = n.call(e)
    },
n: function() {

    var e = n.next();
    return i = e.done,
    e
},
e: function(e) {

    s = !0,
    o = e
},
f: function() {

    try {

        i  ||  null  ==  n.return  ||  n.return()
    } finally {

    if (s) throw o
}
}
}
}

function h(e, t) {

    (null  ==  t  ||  t > e.length)  &&  (t = e.length);
    for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
    return a
}

function v(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}
var y = t.SaveStage = function() {

    return (0, d.default)((function e(t) {

        (0, c.default)(this, e), this.saveService = void 0, this.saveService = t.saveService
    }), [{

        key: "execute",
        value: (e = (0, u.default)(r.default.mark((function e(t, n) {

            return r.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return e.abrupt("return", {

                        status: "success"
                    });
                case 1:
                case "end":
                return e.stop()
            }
    }), e)
}))), function(t, n) {

return e.apply(this, arguments)
})
}]);
var e
}();
t.SaveHasTaskStage = function(e) {

    function t(e) {

        var n;
        return (0, c.default)(this, t),
        (n = v(this, t, [e])).app = void 0,
        n.taskMap = void 0,
        n.signal = void 0,
        n.app = e.saveService.app,
        n.taskMap = [],
        n
    }
return (0, l.default)(t, e),
(0, d.default)(t, [{

        key: "getTask",
        value: function(e) {

            var t;
            return null   == =  (t = this.taskMap.find((function(e) {

                e.name
            })))  ||  void 0   == =  t ? void 0 : t.task
    }
}, {

key: "execute",
value: function(e, t) {

    return this.forEachStage(this.taskMap, e, t)
}
}, {

key: "registerTaskService",
value: function(e, t) {

    var n;
    n = "string"  ==  typeof e ? {

        task: t,
        name: e
    } : Object.assign({

    task: t
}, e), this._registerTaskService(n)
}
}, {

key: "_registerTaskService",
value: function(e) {

    var t = this.taskMap,
    n = t.findIndex((function(t) {

        return t.name   == =  e.name
    }));
if (-1   == =  n  ||  e.before) {

    this.unregisterTaskService(e.name);
    var a = [];
    "string"  ==  typeof e.before ? a = [e.before] : Array.isArray(e.before)  &&  (a = Array.from(new Set(e.before)));
    for (var r = 0, o = t.length; r < o; r++) {

        var i = t[r];
        if (a.includes(i.name)) break
    }
t.splice(r, 0, e)
} else t.splice(n, 1, e)
}
}, {

key: "unregisterTaskService",
value: function(e) {

    var t = this.taskMap.findIndex((function(t) {

        return t.name   == =  e
    }));
- 1  ! ==   t  &&  this.taskMap.splice(t, 1)
}
}, {

key: "forEachStage",
value: (n = (0, u.default)(r.default.mark((function e(t, n, a) {

    var o, i, s, l, u, c, d, p, h, v, m;
    return r.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            o = {
            }, s = g(t), e.prev = 1, s.s();
        case 2:
        if ((l = s.n()).done) {

            e.next = 8;
            break
        }
    return u = l.value, c = u.name, d = u.task, e.prev = 3, e.next = 4, d.execute(n, a, i);
    case 4:
    if ("success"   == =  (null  ==  (p = e.sent) ? void 0 : p.status)) {

        e.next = 5;
        break
    }
throw p;
case 5:
i = p.data, p.data  &&  (o[c] = i), e.next = 7;
break;
case 6:
return e.prev = 6, v = e.catch(3), null  ! ==   (h = v)  &&  void 0  ! ==   h  &&  h.status  &&  (v = f(f({
}, v), {
}, {

task: c
})), e.abrupt("return", Promise.reject(v));
case 7:
e.next = 2;
break;
case 8:
e.next = 10;
break;
case 9:
e.prev = 9, m = e.catch(1), s.e(m);
case 10:
return e.prev = 10, s.f(), e.finish(10);
case 11:
return e.abrupt("return", {

    status: "success",
    data: o
});
case 12:
case "end":
return e.stop()
}
}), e, null, [
[1, 9, 10, 11],
[3, 6]
])
}))), function(e, t, a) {

return n.apply(this, arguments)
})
}]);
var n
}(y)
}
