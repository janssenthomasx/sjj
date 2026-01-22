/**
 * Module: module_491573
 * Original ID: 491573
 */

(A, t, e) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.nativePathsToPaths = t.doubleArrayToPaths = t.nativePathsToDoubleArray = t.pathsToNativePaths = t.doubleArrayToNativePaths = t.pathsToDoubleArray = void 0;
var r = e(941910),
n = e(351589);

function i(A, t) {

    for (var e = t.length, i = 1, o = 0; o < e; o++) i  +=  n.getNofItemsForPath(t[o]);
    var a = r.mallocDoubleArray(A, i);
    a[0] = e;
    var g = 1;
    for (o = 0; o < e; o++) {

        var I = t[o];
        g = n.writePathToDoubleArray(I, a, g)
    }
return a
}

function o(A, t, e) {

    var n = new A.Paths;
    return A.toPaths(n, t.byteOffset),
    e  &&  r.freeTypedArray(A, t),
    n
}

function a(A, t, e) {

    var r = A.fromPaths(t);
    return e  &&  t.delete(),
    r
}

function g(A, t, e) {

    var i = t[0],
    o = [];
    o.length = i;
    for (var a = 1, g = 0; g < i; g++) {

        var I = n.doubleArrayToPath(A, t, !1, a);
        o[g] = I.path,
        a = I.ptrEnd
    }
return e  &&  r.freeTypedArray(A, t),
o
}
t.pathsToDoubleArray = i,
t.doubleArrayToNativePaths = o,
t.pathsToNativePaths = function(A, t) {

    return o(A, i(A, t), !0)
},
t.nativePathsToDoubleArray = a,
t.doubleArrayToPaths = g,
t.nativePathsToPaths = function(A, t, e) {

    return g(A, a(A, t, e), !0)
}
}
