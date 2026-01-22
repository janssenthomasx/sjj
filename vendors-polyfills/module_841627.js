/**
 * Module: module_841627
 * Original ID: 841627
 */

(e, n, t) => {

    "use strict";
    var r = t(283673);
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var a = r(t(194243)),
o = function(e, n, t, r) {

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
i = function(e, n) {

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
l = {

    exposed: {

        effects: {
        }
},
onModel: function(e) {

    if (e.effects) {

        var n = "function"  ==  typeof e.effects ? e.effects(this.dispatch) : e.effects;
        this.validate([
            ["object"  ! ==   (0, a.default)(n), "Invalid effects from Model(".concat(e.name, "), effects should return an object")]
        ]);
    for (var t = 0, r = Object.keys(n); t < r.length; t++) {

        var o = r[t];
        this.validate([
            [!!o.match(/\//), "Invalid effect name (".concat(e.name, "/").concat(o, ")")],
            ["function"  !=  typeof n[o], "Invalid effect (".concat(e.name, "/").concat(o, "). Must be a function")]
        ]),
    this.effects["".concat(e.name, "/").concat(o)] = n[o].bind(this.dispatch[e.name]),
    this.dispatch[e.name][o] = this.createDispatcher.apply(this, [e.name, o]),
    this.dispatch[e.name][o].isEffect = !0
}
}
},
middleware: function(e) {

    var n = this;
    return function(t) {

        return function(r) {

            return o(n, void 0, void 0, (function() {

                return i(this, (function(n) {

                    switch (n.label) {

                        case 0:
                        return r.type in this.effects ? [4, t(r)] : [3, 2];
                        case 1:
                        return n.sent(), [2, this.effects[r.type](r.payload, e.getState(), r.meta)];
                        case 2:
                        return [2, t(r)]
                    }
            }))
    }))
}
}
}
};
n.default = l
}
