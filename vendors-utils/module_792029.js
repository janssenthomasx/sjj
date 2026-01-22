/**
 * Module: module_792029
 * Original ID: 792029
 */

(A, g, I) => {

    "use strict";
    Object.defineProperty(g, "__esModule", {

        value: !0
    }),
g.Dumper = g.wasm_dump = g.wasm_load = void 0;
var C,
e = I(815362);
! function(A) {

    A[A.G_Vertex = 0] = "G_Vertex",
    A[A.G_CoEdge = 1] = "G_CoEdge",
    A[A.G_Edge = 2] = "G_Edge",
    A[A.G_Face = 3] = "G_Face",
    A[A.G_Shell = 4] = "G_Shell",
    A[A.G_Body = 5] = "G_Body",
    A[A.G_MAX_TYPES = 6] = "G_MAX_TYPES"
}(C  ||  (C = {
}));
var B = function() {

    function A() {

        this.cache = new ArrayBuffer(8),
        this.buffer = new ArrayBuffer(2048),
        this.size = 2048,
        this.data = new Uint8Array(this.buffer),
        this._u8Buffer = new Uint8Array(this.cache),
        this._f64Buffer = new Float64Array(this.cache),
        this._i32Buffer = new Int32Array(this.cache),
        this.len = 0,
        this.readOffset = 0
    }
return Object.defineProperty(A.prototype, "u8buffer", {

    get: function() {

        return new Uint8Array(this.buffer, 0, this.len)
    },
enumerable: !1,
configurable: !0
}),
A.prototype.readEnd = function() {

    return this.readOffset  ==  this.len
},
A.prototype.remake = function(A) {

    return this.buffer = A.buffer,
    this.size = A.length,
    this.data = A,
    this.len = this.size,
    this.readOffset = 0,
    this
},
A.prototype.pushI32 = function(A) {

    this.len + 4 > this.size  &&  this.expansion(),
    this._i32Buffer[0] = A,
    this.data[this.len++] = this._u8Buffer[0],
    this.data[this.len++] = this._u8Buffer[1],
    this.data[this.len++] = this._u8Buffer[2],
    this.data[this.len++] = this._u8Buffer[3]
},
A.prototype.readI32 = function() {

    return this._u8Buffer[0] = this.data[this.readOffset++],
    this._u8Buffer[1] = this.data[this.readOffset++],
    this._u8Buffer[2] = this.data[this.readOffset++],
    this._u8Buffer[3] = this.data[this.readOffset++],
    this._i32Buffer[0]
},
A.prototype.pushF64 = function(A) {

    this.len + 8 > this.size  &&  this.expansion(),
    this._f64Buffer[0] = A,
    this.data[this.len++] = this._u8Buffer[0],
    this.data[this.len++] = this._u8Buffer[1],
    this.data[this.len++] = this._u8Buffer[2],
    this.data[this.len++] = this._u8Buffer[3],
    this.data[this.len++] = this._u8Buffer[4],
    this.data[this.len++] = this._u8Buffer[5],
    this.data[this.len++] = this._u8Buffer[6],
    this.data[this.len++] = this._u8Buffer[7]
},
A.prototype.readF64 = function() {

    return this._u8Buffer[0] = this.data[this.readOffset++],
    this._u8Buffer[1] = this.data[this.readOffset++],
    this._u8Buffer[2] = this.data[this.readOffset++],
    this._u8Buffer[3] = this.data[this.readOffset++],
    this._u8Buffer[4] = this.data[this.readOffset++],
    this._u8Buffer[5] = this.data[this.readOffset++],
    this._u8Buffer[6] = this.data[this.readOffset++],
    this._u8Buffer[7] = this.data[this.readOffset++],
    this._f64Buffer[0]
},
A.prototype.pushU8 = function(A) {

    this.len  >=  this.size  &&  this.expansion(),
    this._u8Buffer[this.len++] = A
},
A.prototype.readU8 = function() {

    return this._u8Buffer[this.readOffset++]
},
A.prototype.expansion = function() {

    for (var A = new Uint8Array(2 * this.size), g = 0; g < this.size; ++g) A[g] = this.data[g];
    this.buffer = A.buffer,
    this.data = A,
    this.size  *=  2
},
A
}();

function t(A, g, I) {

    if (!g.vMp.has(A)) {

        I.pushI32(C.G_Vertex),
        I.pushI32(g.vertexIdCount),
        g.vMp.set(A, g.vertexIdCount++);
        var e = A.getPoint();
        I.pushF64(e.x),
        I.pushF64(e.y),
        I.pushF64(e.z)
    }
}

function i(A, g, I) {

    g.cMp.has(A)  ||  (I.pushI32(C.G_CoEdge), I.pushI32(g.coedgeIdCount), g.cMp.set(A, g.coedgeIdCount++), A.getFace().getSameDirWithSurface() ? I.pushI32(A.getSameDirWithEdge() ? 1 : 0) : I.pushI32(A.getSameDirWithEdge() ? 0 : 1))
}

function Q(A, g, I) {

    if (!g.eMp.has(A)) {

        I.pushI32(C.G_Edge),
        I.pushI32(g.edgeIdCount),
        g.eMp.set(A, g.edgeIdCount++),
        I.pushI32(g.vMp.get(A.getStartVertex())),
        I.pushI32(g.vMp.get(A.getEndVertex()));
        var e = A.getCoedge3ds();
        I.pushI32(e.length);
        for (var B = 0; B < e.length; ++B) I.pushI32(g.cMp.get(e[B]))
    }
}

function E(A, g, I) {

    if (!g.fMp.has(A)) {

        I.pushI32(C.G_Face),
        I.pushI32(g.faceIdCount),
        g.allFace.push(A),
        g.fMp.set(A, g.faceIdCount++);
        var e = A.getSurface().getCoord(),
        B = e.getOrigin(),
        t = e.getDx(),
        i = e.getDy(),
        Q = e.getDz();
        I.pushF64(B.x),
        I.pushF64(B.y),
        I.pushF64(B.z),
        I.pushF64(t.x),
        I.pushF64(t.y),
        I.pushF64(t.z),
        I.pushF64(i.x),
        I.pushF64(i.y),
        I.pushF64(i.z),
        I.pushF64(Q.x),
        I.pushF64(Q.y),
        I.pushF64(Q.z),
        I.pushI32(A.getSameDirWithSurface() ? 1 : 0),
        I.pushI32(0);
        var E = A.getSameDirWithSurface(),
        o = A.getWires();
        I.pushI32(o.length);
        for (var s = 0; s < o.length; ++s) {

            var r = o[s].getCoedge3ds();
            I.pushI32(r.length);
            for (var n = 0, a = E ? 1 : -1, D = r.length; D--; n = (n + a + r.length) % r.length) I.pushI32(g.cMp.get(r[n]))
        }
}
}

function o(A) {

    return {

        x: A.readF64(),
        y: A.readF64(),
        z: A.readF64()
    }
}

function s(A, g, I) {

    I.pushI32(C.G_Shell),
    I.pushI32(g.shellIdCount),
    g.sMp.set(A, g.shellIdCount++);
    var e = A.getFaces();
    I.pushI32(e.length);
    for (var B = 0; B < e.length; ++B) I.pushI32(g.fMp.get(e[B]))
}

function r(A, g, I) {

    I.pushI32(C.G_Body),
    I.pushI32(g.bodyIdCount),
    g.bMp.set(A, g.bodyIdCount++),
    I.pushI32(A.length);
    for (var e = 0; e < A.length; ++e) I.pushI32(g.sMp.get(A[e]))
}
var n = [function(A, g) {

        var I = g.readI32(),
        C = g.readF64(),
        B = g.readF64(),
        t = g.readF64();
        A.vIBDmp.set(I, {

            tag: Number(I).toString(),
            type: e.EN_GEO_ELEMENT_TYPE.EN_BREP_VERTEX,
            p: [C, B, t]
        })
},
function(A, g) {

    var I = g.readI32(),
    C = g.readI32();
    A.cIBDmp.set(I, {

        tag: Number(I).toString(),
        type: e.EN_GEO_ELEMENT_TYPE.EN_BREP_COEDGE,
        eTag: "",
        dir: C
    })
},
function(A, g) {

    for (var I = g.readI32(), C = g.readI32(), B = g.readI32(), t = g.readI32(), i = Number(I).toString(), Q = 0; Q < t; ++Q) A.cIBDmp.get(g.readI32()).eTag = i;
    A.eIBDmp.set(I, {

        tag: i,
        type: e.EN_GEO_ELEMENT_TYPE.EN_BREP_EDGE,
        c: void 0,
        sVTag: Number(C).toString(),
        eVTag: Number(B).toString()
    })
},
function(A, g) {

    var I = g.readI32(),
    C = [],
    B = o(g),
    t = o(g),
    i = o(g);
    o(g);
    for (var Q = !!g.readI32(), E = g.readI32(), s = 0; s < E; ++s) C.push(g.readI32());
    A.faceOldId.set(I, C),
    E = g.readI32();
    var r = [];
    for (s = 0; s < E; ++s) {

        for (var n = g.readI32(), a = {

            tag: Number(A.wireCount++).toString(),
            type: e.EN_GEO_ELEMENT_TYPE.EN_BREP_WIRE,
            ces: []
        }, D = 0; D < n; ++D) a.ces.push(A.cIBDmp.get(g.readI32()));
    r.push(a)
}
var c = {

    type: e.EN_GEO_ELEMENT_TYPE.EN_PLANE,
    data: [{

            type: e.EN_GEO_ELEMENT_TYPE.EN_COORD_3,
            data: Q ? [
                [B.x,
                    B.y,
                    B.z],
                [t.x,
                    t.y,
                    t.z],
                [i.x,
                    i.y,
                    i.z]
            ] : [
            [B.x,
                B.y,
                B.z],
            [i.x,
                i.y,
                i.z],
            [t.x,
                t.y,
                t.z]
        ]
}]
};
A.fIBDmp.set(I, {

    tag: Number(I).toString(),
    type: e.EN_GEO_ELEMENT_TYPE.EN_BREP_FACE,
    dir: 1,
    ws: r,
    s: c
})
},
function(A, g) {

    for (var I = g.readI32(), C = g.readI32(), B = {

        type: e.EN_GEO_ELEMENT_TYPE.EN_BREP_SHELL,
        vs: [],
        es: [],
        fs: [],
        tag: Number(I).toString()
    }, t = [], i = [], Q = 0; Q < C; ++Q) {

    var E;
    B.fs.push(E = A.fIBDmp.get(g.readI32()));
    for (var o = 0; o < E.ws.length; ++o)
    for (var s = 0; s < E.ws[o].ces.length; ++s) {

        var r;
        t.push(r = Number.parseInt(E.ws[o].ces[s].eTag));
        var n = A.eIBDmp.get(r);
        i.push(Number.parseInt(n.sVTag)),
        i.push(Number.parseInt(n.eVTag))
    }
}
t.sort(),
i.sort(),
Q = 0;
for (var a = 0; Q < t.length; ++Q) a  &&  t[a - 1]  ==  t[Q]  ||  (t[a++] = t[Q], B.es.push(A.eIBDmp.get(t[Q])));
for (Q = 0, a = 0; Q < i.length; ++Q) a  &&  i[a - 1]  ==  i[Q]  ||  (i[a++] = i[Q], B.vs.push(A.vIBDmp.get(i[Q])));
A.sIBDmp.set(I, B)
},
function(A, g) {

    for (var I = g.readI32(), C = g.readI32(), e = [], B = 0; B < C; ++B) e.push(A.sIBDmp.get(g.readI32()));
    A.bIBDmp.set(I, e),
    A.shells.push(e)
}];
g.wasm_load = function(A) {

    for (var g, I = (new B).remake(A), C = {

        shells: [],
        vIBDmp: new Map,
        cIBDmp: new Map,
        eIBDmp: new Map,
        fIBDmp: new Map,
        sIBDmp: new Map,
        bIBDmp: new Map,
        faceOldId: new Map,
        wireCount: 0
    }, t = 0; !I.readEnd();) try {

    g = t,
    n[t = I.readI32()](C, I)
} catch (A) {

throw "polygontools::brep::wasm_load : data.readI32 error type = " + t + " " + g
}
for (var i = [], Q = 0; Q < C.shells.length; ++Q) {

    i.push([]);
    for (var E = 0; E < C.shells[Q].length; ++E) i[Q].push(e.Loader.load(C.shells[Q][E]))
}
return {

    bodys: i,
    load: C
}
},
g.wasm_dump = function(A, g) {

    for (var I = [], C = [], e = [], o = [], n = [], a = 0; a < A.length; ++a)
    for (var D = 0; D < A[a].length; ++D) {

        for (var c = A[a][D].getVertexs(), h = 0; h < c.length; ++h) I.push(c[h]);
        var w = A[a][D].getFaces();
        for (h = 0; h < w.length; h++) {

            for (var M = w[h].getCoedge3ds(), l = 0; l < M.length; ++l) C.push(M[l]);
            o.push(w[h])
        }
    var y = A[a][D].getEdges();
    for (l = 0; l < y.length; ++l) e.push(y[l]);
    n.push(A[a][D])
}
var d = new B;
for (a = 0; a < I.length; ++a) t(I[a], g, d);
for (a = 0; a < C.length; ++a) i(C[a], g, d);
for (a = 0; a < e.length; ++a) Q(e[a], g, d);
for (a = 0; a < o.length; ++a) E(o[a], g, d);
for (a = 0; a < n.length; ++a) s(n[a], g, d);
for (a = 0; a < A.length; ++a) r(A[a], g, d);
return d.u8buffer
};
var a = function() {

    this.vertexIdCount = 0,
    this.coedgeIdCount = 0,
    this.edgeIdCount = 0,
    this.faceIdCount = 0,
    this.shellIdCount = 0,
    this.bodyIdCount = 0,
    this.vMp = new Map,
    this.cMp = new Map,
    this.eMp = new Map,
    this.fMp = new Map,
    this.sMp = new Map,
    this.bMp = new Map,
    this.allFace = []
};
g.Dumper = a
}
