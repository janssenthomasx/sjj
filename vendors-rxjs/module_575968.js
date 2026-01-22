/**
 * Module: module_575968
 * Original ID: 575968
 */

function(e, t, n) {

    "use strict";
    var r = this  &&  this.__generator  ||  function(e, t) {

        var n,
        r,
        i,
        o,
        a = {

            label: 0,
            sent: function() {

                if (1 & i[0]) throw i[1];
                return i[1]
            },
        trys: [],
        ops: []
    };
return o = {

    next: u(0),
    throw: u(1),
    return: u(2)
},
"function"  ==  typeof Symbol  &&  (o[Symbol.iterator] = function() {

    return this
}),
o;

function u(o) {

    return function(u) {

        return function(o) {

            if (n) throw new TypeError("Generator is already executing.");
            for (; a;) try {

                if (n = 1, r  &&  (i = 2 & o[0] ? r.return : o[0] ? r.throw  ||  ((i = r.return)  &&  i.call(r), 0) : r.next)  &&  !(i = i.call(r, o[1])).done) return i;
                switch (r = 0, i  &&  (o = [2 & o[0], i.value]), o[0]) {

                    case 0:
                    case 1:
                    i = o;
                    break;
                    case 4:
                    return a.label++,
                    {

                        value: o[1],
                        done: !1
                    };
                case 5:
                a.label++,
                r = o[1],
                o = [0];
                continue;
                case 7:
                o = a.ops.pop(),
                a.trys.pop();
                continue;
                default:
                if (!(i = a.trys, (i = i.length > 0  &&  i[i.length - 1])  ||  6  ! ==   o[0]  &&  2  ! ==   o[0])) {

                    a = 0;
                    continue
                }
            if (3   == =  o[0]  &&  (!i  ||  o[1] > i[0]  &&  o[1] < i[3])) {

                a.label = o[1];
                break
            }
        if (6   == =  o[0]  &&  a.label < i[1]) {

            a.label = i[1],
            i = o;
            break
        }
    if (i  &&  a.label < i[2]) {

        a.label = i[2],
        a.ops.push(o);
        break
    }
i[2]  &&  a.ops.pop(),
a.trys.pop();
continue
}
o = t.call(e, a)
} catch (e) {

o = [6,
    e],
r = 0
} finally {

n = i = 0
}
if (5 & o[0]) throw o[1];
return {

    value: o[0] ? o[1] : void 0,
    done: !0
}
}([o, u])
}
}
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.generate = void 0;
var i = n(281502),
o = n(670667),
a = n(357655),
u = n(503222);
t.generate = function(e, t, n, s, l) {

    var c,
    f,
    d,
    p;

    function h() {

        var e;
        return r(this, (function(r) {

            switch (r.label) {

                case 0:
                e = p, r.label = 1;
                case 1:
                return t  &&  !t(e) ? [3, 4] : [4, d(e)];
                case 2:
                r.sent(), r.label = 3;
                case 3:
                return e = n(e), [3, 1];
                case 4:
                return [2]
            }
    }))
}
return 1   == =  arguments.length ? (p = (c = e).initialState, t = c.condition, n = c.iterate, f = c.resultSelector, d = void 0   == =  f ? i.identity : f, l = c.scheduler) : (p = e, !s  ||  o.isScheduler(s) ? (d = i.identity, l = s) : d = s),
a.defer(l ? function() {

    return u.scheduleIterable(h(), l)
} : h)
}
}
