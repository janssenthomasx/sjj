/**
 * Module: Clipper
 * Original ID: 9478
 * Exports: Clipper
 */

function(A, t, e) {

    "use strict";
    var r = this  &&  this.__assign  ||  function() {

        return r = Object.assign  ||  function(A) {

            for (var t, e = 1, r = arguments.length; e < r; e++)
            for (var n in t = arguments[e]) Object.prototype.hasOwnProperty.call(t, n)  &&  (A[n] = t[n]);
            return A
        },
    r.apply(this, arguments)
};
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.Clipper = void 0;
var n = e(810977),
i = e(491573),
o = e(351589),
a = e(444357),
g = e(84607),
I = function() {

    function A(A, t) {

        void 0   == =  t  &&  (t = {
        }),
    this._nativeLib = A;
    var e = r({

        reverseSolutions: !1,
        strictlySimple: !1,
        preserveCollinear: !1
    }, t),
n = 0;
e.reverseSolutions  &&  (n  +=  A.InitOptions.ReverseSolution.value),
e.strictlySimple  &&  (n  +=  A.InitOptions.StrictlySimple.value),
e.preserveCollinear  &&  (n  +=  A.InitOptions.PreserveCollinear.value),
this._clipper = new A.Clipper(n),
null   == =  g.nativeFinalizationRegistry  ||  void 0   == =  g.nativeFinalizationRegistry  ||  g.nativeFinalizationRegistry.register(this, this._clipper, this)
}
return Object.defineProperty(A.prototype, "preserveCollinear", {

    get: function() {

        return this._clipper.preserveCollinear
    },
set: function(A) {

    this._clipper.preserveCollinear = A
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(A.prototype, "reverseSolution", {

    get: function() {

        return this._clipper.reverseSolution
    },
set: function(A) {

    this._clipper.reverseSolution = A
},
enumerable: !1,
configurable: !0
}),
Object.defineProperty(A.prototype, "strictlySimple", {

    get: function() {

        return this._clipper.strictlySimple
    },
set: function(A) {

    this._clipper.strictlySimple = A
},
enumerable: !1,
configurable: !0
}),
A.prototype.addPath = function(A, t, e) {

    var r = o.pathToNativePath(this._nativeLib, A);
    try {

        return this._clipper.addPath(r, n.polyTypeToNative(this._nativeLib, t), e)
    } finally {

    r.delete()
}
},
A.prototype.addPaths = function(A, t, e) {

    var r = i.pathsToNativePaths(this._nativeLib, A);
    try {

        return this._clipper.addPaths(r, n.polyTypeToNative(this._nativeLib, t), e)
    } finally {

    r.delete()
}
},
A.prototype.clear = function() {

    this._clipper.clear()
},
A.prototype.getBounds = function() {

    var A = this._clipper.getBounds(),
    t = {

        left: A.left,
        right: A.right,
        top: A.top,
        bottom: A.bottom
    };
return A.delete(),
t
},
A.prototype.executeToPaths = function(A, t, e, r) {

    var o = new this._nativeLib.Paths;
    try {

        return this._clipper.executePathsWithFillTypes(n.clipTypeToNative(this._nativeLib, A), o, n.polyFillTypeToNative(this._nativeLib, t), n.polyFillTypeToNative(this._nativeLib, e)) ? (void 0  ! ==   r  &&  this._nativeLib.cleanPolygons(o, r), i.nativePathsToPaths(this._nativeLib, o, !0)) : void 0
    } finally {

    o.isDeleted()  ||  o.delete()
}
},
A.prototype.executeToPolyTee = function(A, t, e) {

    var r = new this._nativeLib.PolyTree;
    try {

        return this._clipper.executePolyTreeWithFillTypes(n.clipTypeToNative(this._nativeLib, A), r, n.polyFillTypeToNative(this._nativeLib, t), n.polyFillTypeToNative(this._nativeLib, e)) ? a.PolyTree.fromNativePolyTree(this._nativeLib, r, !0) : void 0
    } finally {

    r.isDeleted()  ||  r.delete()
}
},
A.prototype.isDisposed = function() {

    return void 0   == =  this._clipper  ||  this._clipper.isDeleted()
},
A.prototype.dispose = function() {

    this._clipper  &&  (this._clipper.delete(), null   == =  g.nativeFinalizationRegistry  ||  void 0   == =  g.nativeFinalizationRegistry  ||  g.nativeFinalizationRegistry.unregister(this), this._clipper = void 0)
},
A
}();
t.Clipper = I
}
