/**
 * Module: module_641140
 * Original ID: 641140
 */

function(A, g, I) {

    "use strict";
    var C,
    e = this  &&  this.__extends  ||  (C = function(A, g) {

        return C = Object.setPrototypeOf  ||  {

            __proto__: []
        }
    instanceof Array  &&  function(A, g) {

        A.__proto__ = g
    }  ||  function(A, g) {

    for (var I in g) g.hasOwnProperty(I)  &&  (A[I] = g[I])
}, C(A, g)
}, function(A, g) {

function I() {

    this.constructor = A
}
C(A, g), A.prototype = null   == =  g ? Object.create(g) : (I.prototype = g.prototype, new I)
}),
B = this  &&  this.__awaiter  ||  function(A, g, I, C) {

    return new(I  ||  (I = Promise))((function(e, B) {

        function t(A) {

            try {

                Q(C.next(A))
            } catch (A) {

            B(A)
        }
}

function i(A) {

    try {

        Q(C.throw(A))
    } catch (A) {

    B(A)
}
}

function Q(A) {

    var g;
    A.done ? e(A.value) : (g = A.value, g instanceof I ? g : new I((function(A) {

        A(g)
    }))).then(t, i)
}
Q((C = C.apply(A, g  ||  [])).next())
}))
},
t = this  &&  this.__generator  ||  function(A, g) {

    var I,
    C,
    e,
    B,
    t = {

        label: 0,
        sent: function() {

            if (1 & e[0]) throw e[1];
            return e[1]
        },
    trys: [],
    ops: []
};
return B = {

    next: i(0),
    throw: i(1),
    return: i(2)
},
"function"  ==  typeof Symbol  &&  (B[Symbol.iterator] = function() {

    return this
}),
B;

function i(B) {

    return function(i) {

        return function(B) {

            if (I) throw new TypeError("Generator is already executing.");
            for (; t;) try {

                if (I = 1, C  &&  (e = 2 & B[0] ? C.return : B[0] ? C.throw  ||  ((e = C.return)  &&  e.call(C), 0) : C.next)  &&  !(e = e.call(C, B[1])).done) return e;
                switch (C = 0, e  &&  (B = [2 & B[0], e.value]), B[0]) {

                    case 0:
                    case 1:
                    e = B;
                    break;
                    case 4:
                    return t.label++,
                    {

                        value: B[1],
                        done: !1
                    };
                case 5:
                t.label++,
                C = B[1],
                B = [0];
                continue;
                case 7:
                B = t.ops.pop(),
                t.trys.pop();
                continue;
                default:
                if (!(e = t.trys, (e = e.length > 0  &&  e[e.length - 1])  ||  6  ! ==   B[0]  &&  2  ! ==   B[0])) {

                    t = 0;
                    continue
                }
            if (3   == =  B[0]  &&  (!e  ||  B[1] > e[0]  &&  B[1] < e[3])) {

                t.label = B[1];
                break
            }
        if (6   == =  B[0]  &&  t.label < e[1]) {

            t.label = e[1],
            e = B;
            break
        }
    if (e  &&  t.label < e[2]) {

        t.label = e[2],
        t.ops.push(B);
        break
    }
e[2]  &&  t.ops.pop(),
t.trys.pop();
continue
}
B = g.call(A, t)
} catch (A) {

B = [6,
    A],
C = 0
} finally {

I = e = 0
}
if (5 & B[0]) throw B[1];
return {

    value: B[0] ? B[1] : void 0,
    done: !0
}
}([B, i])
}
}
};
Object.defineProperty(g, "__esModule", {

    value: !0
}),
g.getClipperInstance = g.loadNativeClipperPlusLibInstanceAsync = g.ClipperPlusError = void 0;
var i,
Q = I(747036),
E = function(A) {

    function g(I) {

        var C = A.call(this, I)  ||  this;
        return C.message = I,
        Object.setPrototypeOf(C, g.prototype),
        C.name = C.constructor.name,
        C.stack = (new Error).stack,
        C
    }
return e(g, A),
g
}(Error);
g.ClipperPlusError = E,
g.loadNativeClipperPlusLibInstanceAsync = function() {

    return B(void 0, void 0, void 0, (function() {

        var A, g;
        return t(this, (function(C) {

            switch (C.label) {

                case 0:
                return i instanceof Error ? [3, 7] : [3, 1];
                case 1:
                if (void 0  ! ==   i) return [3, 6];
                C.label = 2;
                case 2:
                return C.trys.push([2, 4, , 5]), I.g.document  ||  (I.g.document = {
                }), [4, (A = I(904824)).asyncLoad()];
            case 3:
            return (i = C.sent()).package = A.package, [2, new Q.ClipperPlusLibWrapper];
            case 4:
            return g = C.sent(), i = g, [3, 5];
            case 5:
            return [3, 7];
            case 6:
            return [2, new Q.ClipperPlusLibWrapper];
            case 7:
            throw new E("could not load native polygontools in the desired format")
        }
}))
}))
},
g.getClipperInstance = function() {

    if (i instanceof Error  ||  null  ==  i) throw "Polygontools is not loaded correctly";
    return i
}
}
