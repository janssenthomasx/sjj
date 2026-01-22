/**
 * Module: ClipType
 * Original ID: 45019
 * Exports: ClipperLibWrapper, ClipperError, PolyTree, PolyNode, PointInPolygonResult, NativeClipperLibRequestedFormat, NativeClipperLibLoadedFormat, PolyFillType, JoinType, EndType, ClipType
 */

function(A, t, e) {

    "use strict";
    var r = this  &&  this.__awaiter  ||  function(A, t, e, r) {

        return new(e  ||  (e = Promise))((function(n, i) {

            function o(A) {

                try {

                    g(r.next(A))
                } catch (A) {

                i(A)
            }
    }

function a(A) {

    try {

        g(r.throw(A))
    } catch (A) {

    i(A)
}
}

function g(A) {

    var t;
    A.done ? n(A.value) : (t = A.value, t instanceof e ? t : new e((function(A) {

        A(t)
    }))).then(o, a)
}
g((r = r.apply(A, t  ||  [])).next())
}))
},
n = this  &&  this.__generator  ||  function(A, t) {

    var e,
    r,
    n,
    i,
    o = {

        label: 0,
        sent: function() {

            if (1 & n[0]) throw n[1];
            return n[1]
        },
    trys: [],
    ops: []
};
return i = {

    next: a(0),
    throw: a(1),
    return: a(2)
},
"function"  ==  typeof Symbol  &&  (i[Symbol.iterator] = function() {

    return this
}),
i;

function a(i) {

    return function(a) {

        return function(i) {

            if (e) throw new TypeError("Generator is already executing.");
            for (; o;) try {

                if (e = 1, r  &&  (n = 2 & i[0] ? r.return : i[0] ? r.throw  ||  ((n = r.return)  &&  n.call(r), 0) : r.next)  &&  !(n = n.call(r, i[1])).done) return n;
                switch (r = 0, n  &&  (i = [2 & i[0], n.value]), i[0]) {

                    case 0:
                    case 1:
                    n = i;
                    break;
                    case 4:
                    return o.label++,
                    {

                        value: i[1],
                        done: !1
                    };
                case 5:
                o.label++,
                r = i[1],
                i = [0];
                continue;
                case 7:
                i = o.ops.pop(),
                o.trys.pop();
                continue;
                default:
                if (!(n = o.trys, (n = n.length > 0  &&  n[n.length - 1])  ||  6  ! ==   i[0]  &&  2  ! ==   i[0])) {

                    o = 0;
                    continue
                }
            if (3   == =  i[0]  &&  (!n  ||  i[1] > n[0]  &&  i[1] < n[3])) {

                o.label = i[1];
                break
            }
        if (6   == =  i[0]  &&  o.label < n[1]) {

            o.label = n[1],
            n = i;
            break
        }
    if (n  &&  o.label < n[2]) {

        o.label = n[2],
        o.ops.push(i);
        break
    }
n[2]  &&  o.ops.pop(),
o.trys.pop();
continue
}
i = t.call(A, o)
} catch (A) {

i = [6,
    A],
r = 0
} finally {

e = n = 0
}
if (5 & i[0]) throw i[1];
return {

    value: i[0] ? i[1] : void 0,
    done: !0
}
}([i, a])
}
}
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.loadNativeClipperLibInstanceAsync = t.ClipperLibWrapper = t.ClipperError = t.PolyTree = t.PolyNode = t.PointInPolygonResult = t.NativeClipperLibRequestedFormat = t.NativeClipperLibLoadedFormat = t.PolyFillType = t.JoinType = t.EndType = t.ClipType = void 0;
var i = e(352072),
o = e(940626);
Object.defineProperty(t, "ClipperError", {

    enumerable: !0,
    get: function() {

        return o.ClipperError
    }
});
var a = e(866302),
g = e(58829);
Object.defineProperty(t, "ClipType", {

    enumerable: !0,
    get: function() {

        return g.ClipType
    }
}),
Object.defineProperty(t, "EndType", {

    enumerable: !0,
    get: function() {

        return g.EndType
    }
}),
Object.defineProperty(t, "JoinType", {

    enumerable: !0,
    get: function() {

        return g.JoinType
    }
}),
Object.defineProperty(t, "NativeClipperLibLoadedFormat", {

    enumerable: !0,
    get: function() {

        return g.NativeClipperLibLoadedFormat
    }
}),
Object.defineProperty(t, "NativeClipperLibRequestedFormat", {

    enumerable: !0,
    get: function() {

        return g.NativeClipperLibRequestedFormat
    }
}),
Object.defineProperty(t, "PointInPolygonResult", {

    enumerable: !0,
    get: function() {

        return g.PointInPolygonResult
    }
}),
Object.defineProperty(t, "PolyFillType", {

    enumerable: !0,
    get: function() {

        return g.PolyFillType
    }
});
var I = e(348634),
s = e(491447),
u = e(969893);
Object.defineProperty(t, "PolyNode", {

    enumerable: !0,
    get: function() {

        return u.PolyNode
    }
});
var C,
f,
c = e(444357);
Object.defineProperty(t, "PolyTree", {

    enumerable: !0,
    get: function() {

        return c.PolyTree
    }
});
var l = function() {

    function A(A, t) {

        this.format = t,
        this.instance = A
    }
return A.prototype.clipToPaths = function(A) {

    return i.clipToPaths(this.instance, A)
},
A.prototype.clipToPolyTree = function(A) {

    return i.clipToPolyTree(this.instance, A)
},
A.prototype.offsetToPaths = function(A) {

    return s.offsetToPaths(this.instance, A)
},
A.prototype.offsetToPolyTree = function(A) {

    return s.offsetToPolyTree(this.instance, A)
},
A.prototype.area = function(A) {

    return I.area(A)
},
A.prototype.cleanPolygon = function(A, t) {

    return void 0   == =  t  &&  (t = 1.1415),
    I.cleanPolygon(this.instance, A, t)
},
A.prototype.cleanPolygons = function(A, t) {

    return void 0   == =  t  &&  (t = 1.1415),
    I.cleanPolygons(this.instance, A, t)
},
A.prototype.closedPathsFromPolyTree = function(A) {

    return I.closedPathsFromPolyTree(A)
},
A.prototype.minkowskiDiff = function(A, t) {

    return I.minkowskiDiff(this.instance, A, t)
},
A.prototype.minkowskiSumPath = function(A, t, e) {

    return I.minkowskiSumPath(this.instance, A, t, e)
},
A.prototype.minkowskiSumPaths = function(A, t, e) {

    return I.minkowskiSumPaths(this.instance, A, t, e)
},
A.prototype.openPathsFromPolyTree = function(A) {

    return I.openPathsFromPolyTree(A)
},
A.prototype.orientation = function(A) {

    return I.orientation(A)
},
A.prototype.pointInPolygon = function(A, t) {

    return I.pointInPolygon(A, t)
},
A.prototype.polyTreeToPaths = function(A) {

    return I.polyTreeToPaths(A)
},
A.prototype.reversePath = function(A) {

    I.reversePath(A)
},
A.prototype.reversePaths = function(A) {

    I.reversePaths(A)
},
A.prototype.simplifyPolygon = function(A, t) {

    return void 0   == =  t  &&  (t = g.PolyFillType.EvenOdd),
    I.simplifyPolygon(this.instance, A, t)
},
A.prototype.simplifyPolygons = function(A, t) {

    return void 0   == =  t  &&  (t = g.PolyFillType.EvenOdd),
    I.simplifyPolygons(this.instance, A, t)
},
A.prototype.scalePath = function(A, t) {

    return I.scalePath(A, t)
},
A.prototype.scalePaths = function(A, t) {

    return I.scalePaths(A, t)
},
A.hiRange = a.hiRange,
A
}();
t.ClipperLibWrapper = l;
t.loadNativeClipperLibInstanceAsync = function(A) {

    return r(void 0, void 0, void 0, (function() {

        function t(A) {

            return new Promise((function(t, e) {

                var r;
                r = A({

                    noExitRuntime: !0,
                    preRun: function() {

                        r ? t(r) : setTimeout((function() {

                            t(r)
                        }), 1)
                },
            quit: function(A, t) {

                e(t)
            }
    })
}))
}
var r, i, a, I;
return n(this, (function(n) {

    switch (n.label) {

        case 0:
        switch (A) {

            case g.NativeClipperLibRequestedFormat.WasmWithAsmJsFallback:
            r = !0, i = !0;
            break;
            case g.NativeClipperLibRequestedFormat.WasmOnly:
            r = !0, i = !1;
            break;
            case g.NativeClipperLibRequestedFormat.AsmJsOnly:
            r = !1, i = !0;
            break;
            default:
            throw new o.ClipperError("unknown native clipper format")
        }
    return r ? C instanceof Error ? [3, 7] : [3, 1] : [3, 7];
    case 1:
    if (void 0  ! ==   C) return [3, 6];
    n.label = 2;
    case 2:
    return n.trys.push([2, 4, , 5]), [4, t(e(847574).init)];
    case 3:
    return C = n.sent(), [2, new l(C, g.NativeClipperLibLoadedFormat.Wasm)];
    case 4:
    return a = n.sent(), C = a, [3, 5];
    case 5:
    return [3, 7];
    case 6:
    return [2, new l(C, g.NativeClipperLibLoadedFormat.Wasm)];
    case 7:
    return i ? f instanceof Error ? [3, 14] : [3, 8] : [3, 14];
    case 8:
    if (void 0  ! ==   f) return [3, 13];
    n.label = 9;
    case 9:
    return n.trys.push([9, 11, , 12]), [4, t(e(495493).init)];
    case 10:
    return f = n.sent(), [2, new l(f, g.NativeClipperLibLoadedFormat.AsmJs)];
    case 11:
    return I = n.sent(), f = I, [3, 12];
    case 12:
    return [3, 14];
    case 13:
    return [2, new l(f, g.NativeClipperLibLoadedFormat.AsmJs)];
    case 14:
    throw new o.ClipperError("could not load native clipper in the desired format")
}
}))
}))
}
}
