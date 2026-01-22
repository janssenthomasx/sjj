/**
 * Module: module_348634
 * Original ID: 348634
 */

function(A, t, e) {

    "use strict";
    var r = this  &&  this.__values  ||  function(A) {

        var t = "function"  ==  typeof Symbol  &&  Symbol.iterator,
        e = t  &&  A[t],
        r = 0;
        if (e) return e.call(A);
        if (A  &&  "number"  ==  typeof A.length) return {

            next: function() {

                return A  &&  r  >=  A.length  &&  (A = void 0),
                {

                    value: A  &&  A[r++],
                    done: !A
                }
        }
};
throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.scalePaths = t.scalePath = t.simplifyPolygons = t.simplifyPolygon = t.reversePaths = t.reversePath = t.polyTreeToPaths = t.pointInPolygon = t.orientation = t.openPathsFromPolyTree = t.minkowskiSumPaths = t.minkowskiSumPath = t.minkowskiDiff = t.closedPathsFromPolyTree = t.cleanPolygons = t.cleanPolygon = t.area = void 0;
var n = e(58829),
i = e(810977),
o = e(491573),
a = e(351589);

function g() {

    for (var A, t, e = [], n = 0; n < arguments.length; n++) e[n] = arguments[n];
    try {

        for (var i = r(e), o = i.next(); !o.done; o = i.next()) {

            var a = o.value;
            a.isDeleted()  ||  a.delete()
        }
} catch (t) {

A = {

    error: t
}
} finally {

try {

    o  &&  !o.done  &&  (t = i.return)  &&  t.call(i)
} finally {

if (A) throw A.error
}
}
}

function I(A) {

    var t = A.length;
    if (t < 3) return 0;
    for (var e = 0, r = 0, n = t - 1; r < t; ++r) e  +=  (A[n].x + A[r].x) * (A[n].y - A[r].y),
    n = r;
    return .5 * -e
}

function s(A, t, e) {

    var r = !0;
    switch (t) {

        case 1:
        return;
        case 2:
        r = !A.isOpen
    }
A.contour.length > 0  &&  r  &&  e.push(A.contour);
for (var n = 0, i = A.childs.length; n < i; n++) {

    s(A.childs[n], t, e)
}
}

function u(A) {

    A.reverse()
}

function C(A, t) {

    for (var e = [], r = A.length; r--;) {

        var n = A[r];
        e.push({

            x: Math.round(n.x * t),
            y: Math.round(n.y * t)
        })
}
return e
}
t.area = I,
t.cleanPolygon = function(A, t, e) {

    void 0   == =  e  &&  (e = 1.1415);
    var r = a.pathToNativePath(A, t);
    try {

        return A.cleanPolygon(r, e),
        a.nativePathToPath(A, r, !0)
    } finally {

    g(r)
}
},
t.cleanPolygons = function(A, t, e) {

    void 0   == =  e  &&  (e = 1.1415);
    var r = o.pathsToNativePaths(A, t);
    try {

        return A.cleanPolygons(r, e),
        o.nativePathsToPaths(A, r, !0)
    } finally {

    g(r)
}
},
t.closedPathsFromPolyTree = function(A) {

    var t = [];
    return s(A, 2, t),
    t
},
t.minkowskiDiff = function(A, t, e) {

    var r = a.pathToNativePath(A, t),
    n = a.pathToNativePath(A, e),
    i = new A.Paths;
    try {

        return A.minkowskiDiff(r, n, i),
        g(r, n),
        o.nativePathsToPaths(A, i, !0)
    } finally {

    g(r, n, i)
}
},
t.minkowskiSumPath = function(A, t, e, r) {

    var n = a.pathToNativePath(A, t),
    i = a.pathToNativePath(A, e),
    I = new A.Paths;
    try {

        return A.minkowskiSumPath(n, i, I, r),
        g(n, i),
        o.nativePathsToPaths(A, I, !0)
    } finally {

    g(n, i, I)
}
},
t.minkowskiSumPaths = function(A, t, e, r) {

    var n = a.pathToNativePath(A, t),
    i = o.pathsToNativePaths(A, e);
    try {

        return A.minkowskiSumPaths(n, i, i, r),
        g(n),
        o.nativePathsToPaths(A, i, !0)
    } finally {

    g(n, i)
}
},
t.openPathsFromPolyTree = function(A) {

    var t = [],
    e = A.childs.length;
    t.length = e;
    for (var r = 0, n = 0; n < e; n++) A.childs[n].isOpen  &&  (t[r++] = A.childs[n].contour);
    return t.length = r,
    t
},
t.orientation = function(A) {

    return I(A)  >=  0
},
t.pointInPolygon = function(A, t) {

    var e = 0,
    r = t.length;
    if (r < 3) return 0;
    for (var n = t[0], i = 1; i  <=  r; ++i) {

        var o = i   == =  r ? t[0] : t[i];
        if (o.y   == =  A.y  &&  (o.x   == =  A.x  ||  n.y   == =  A.y  &&  o.x > A.x  ==  n.x < A.x)) return -1;
        if (n.y < A.y  !=  o.y < A.y)
        if (n.x  >=  A.x)
        if (o.x > A.x) e = 1 - e;
        else {

            if (0   == =  (a = (n.x - A.x) * (o.y - A.y) - (o.x - A.x) * (n.y - A.y))) return -1;
            a > 0  ==  o.y > n.y  &&  (e = 1 - e)
        }
    else if (o.x > A.x) {

        var a;
        if (0   == =  (a = (n.x - A.x) * (o.y - A.y) - (o.x - A.x) * (n.y - A.y))) return -1;
        a > 0  ==  o.y > n.y  &&  (e = 1 - e)
    }
n = o
}
return e
},
t.polyTreeToPaths = function(A) {

    var t = [];
    return s(A, 0, t),
    t
},
t.reversePath = u,
t.reversePaths = function(A) {

    for (var t = 0, e = A.length; t < e; t++) u(A[t])
},
t.simplifyPolygon = function(A, t, e) {

    void 0   == =  e  &&  (e = n.PolyFillType.EvenOdd);
    var r = a.pathToNativePath(A, t),
    I = new A.Paths;
    try {

        return A.simplifyPolygon(r, I, i.polyFillTypeToNative(A, e)),
        g(r),
        o.nativePathsToPaths(A, I, !0)
    } finally {

    g(r, I)
}
},
t.simplifyPolygons = function(A, t, e) {

    void 0   == =  e  &&  (e = n.PolyFillType.EvenOdd);
    var r = o.pathsToNativePaths(A, t);
    try {

        return A.simplifyPolygonsOverwrite(r, i.polyFillTypeToNative(A, e)),
        o.nativePathsToPaths(A, r, !0)
    } finally {

    g(r)
}
},
t.scalePath = C,
t.scalePaths = function(A, t) {

    if (0   == =  t) return [];
    for (var e = [], r = A.length; r--;) {

        var n = A[r];
        e.push(C(n, t))
    }
return e
}
}
