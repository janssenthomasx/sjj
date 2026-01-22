/**
 * Module: module_754595
 * Original ID: 754595
 */

(e, n) => {

    "use strict";
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var t = function(e, n, t, r) {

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
r = function(e, n) {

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
a = {

    exposed: {

        storeDispatch: function(e, n) {

            console.warn("Warning: store not yet loaded")
        },
    storeGetState: function() {

        console.warn("Warning: store not yet loaded")
    },
dispatch: function(e) {

    return this.storeDispatch(e)
},
createDispatcher: function(e, n) {

    var a = this;
    return function(o, i) {

        return t(a, void 0, void 0, (function() {

            var t;
            return r(this, (function(r) {

                return t = {

                    type: "".concat(e, "/").concat(n)
                }, void 0  ! ==   o  &&  (t.payload = o), void 0  ! ==   i  &&  (t.meta = i), [2, this.dispatch(t)]
        }))
}))
}
}
},
onStoreCreated: function(e) {

    return this.storeDispatch = e.dispatch,
    this.storeGetState = e.getState,
    {

        dispatch: this.dispatch
    }
},
onModel: function(e) {

    if (this.dispatch[e.name] = {
    }, e.reducers)
for (var n = 0, t = Object.keys(e.reducers); n < t.length; n++) {

    var r = t[n];
    this.validate([
        [!!r.match(/\/.+\//), "Invalid reducer name (".concat(e.name, "/").concat(r, ")")],
        ["function"  !=  typeof e.reducers[r], "Invalid reducer (".concat(e.name, "/").concat(r, "). Must be a function")]
    ]),
this.dispatch[e.name][r] = this.createDispatcher.apply(this, [e.name, r])
}
}
};
n.default = a
}
