/**
 * Module: module_351589
 * Original ID: 351589
 */

(A, t, e) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.nativePathToPath = t.doubleArrayToPath = t.nativePathToDoubleArray = t.pathToNativePath = t.doubleArrayToNativePath = t.pathToDoubleArray = t.writePathToDoubleArray = t.getNofItemsForPath = void 0;
var r = e(941910),
n = 2;

function i(A) {

    return 1 + A.length * n
}

function o(A, t, e) {

    var r = A.length;
    t[e] = r;
    for (var n = 1 + e, i = 0; i < r; i++) t[n++] = A[i].x,
    t[n++] = A[i].y;
    return n
}

function a(A, t) {

    var e = i(t),
    n = r.mallocDoubleArray(A, e);
    return o(t, n, 0),
    n
}

function g(A, t, e) {

    var n = new A.Path;
    return A.toPath(n, t.byteOffset),
    e  &&  r.freeTypedArray(A, t),
    n
}

function I(A, t, e) {

    var r = A.fromPath(t);
    return e  &&  t.delete(),
    r
}

function s(A, t, e, n) {

    var i = t[n],
    o = [];
    o.length = i;
    for (var a = 1 + n, g = 0; g < i; g++) o[g] = {

        x: t[a++],
        y: t[a++]
    };
return e  &&  r.freeTypedArray(A, t),
{

    path: o,
    ptrEnd: a
}
}
t.getNofItemsForPath = i,
t.writePathToDoubleArray = o,
t.pathToDoubleArray = a,
t.doubleArrayToNativePath = g,
t.pathToNativePath = function(A, t) {

    return g(A, a(A, t), !0)
},
t.nativePathToDoubleArray = I,
t.doubleArrayToPath = s,
t.nativePathToPath = function(A, t, e) {

    return s(A, I(A, t, e), !0, 0).path
}
}
