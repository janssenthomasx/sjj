/**
 * Module: module_530747
 * Original ID: 530747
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
},
i = this  &&  this.__await  ||  function(e) {

    return this instanceof i ? (this.v = e, this) : new i(e)
},
o = this  &&  this.__asyncGenerator  ||  function(e, t, n) {

    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var r,
    o = n.apply(e, t  ||  []),
    a = [];
    return r = {
    },
u("next"),
u("throw"),
u("return"),
r[Symbol.asyncIterator] = function() {

    return this
},
r;

function u(e) {

    o[e]  &&  (r[e] = function(t) {

        return new Promise((function(n, r) {

            a.push([e, t, n, r]) > 1  ||  s(e, t)
        }))
})
}

function s(e, t) {

    try {

        (n = o[e](t)).value instanceof i ? Promise.resolve(n.value.v).then(l, c) : f(a[0][2], n)
    } catch (e) {

    f(a[0][3], e)
}
var n
}

function l(e) {

    s("next", e)
}

function c(e) {

    s("throw", e)
}

function f(e, t) {

    e(t),
    a.shift(),
    a.length  &&  s(a[0][0], a[0][1])
}
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.isReadableStreamLike = t.readableStreamLikeToAsyncGenerator = void 0;
var a = n(419132);
t.readableStreamLikeToAsyncGenerator = function(e) {

    return o(this, arguments, (function() {

        var t, n, o;
        return r(this, (function(r) {

            switch (r.label) {

                case 0:
                t = e.getReader(), r.label = 1;
                case 1:
                r.trys.push([1, , 9, 10]), r.label = 2;
                case 2:
                return [4, i(t.read())];
                case 3:
                return n = r.sent(), o = n.value, n.done ? [4, i(void 0)] : [3, 5];
                case 4:
                return [2, r.sent()];
                case 5:
                return [4, i(o)];
                case 6:
                return [4, r.sent()];
                case 7:
                return r.sent(), [3, 2];
                case 8:
                return [3, 10];
                case 9:
                return t.releaseLock(), [7];
                case 10:
                return [2]
            }
    }))
}))
},
t.isReadableStreamLike = function(e) {

    return a.isFunction(null  ==  e ? void 0 : e.getReader)
}
}
