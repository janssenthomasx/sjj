/**
 * Module: module_165198
 * Original ID: 165198
 */

e => {

    "use strict";

    function t(e) {

        let t = e.length;
        for (; --t  >=  0;) e[t] = 0
    }
const n = 256,
r = 286,
a = 30,
i = 15,
s = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]),
o = new Uint8Array([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]),
d = new Uint8Array([0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]),
l = new Uint8Array([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
u = new Array(576);
t(u);
const _ = new Array(60);
t(_);
const c = new Array(512);
t(c);
const m = new Array(256);
t(m);
const h = new Array(29);
t(h);
const f = new Array(a);

function p(e, t, n, r, a) {

    this.static_tree = e,
    this.extra_bits = t,
    this.extra_base = n,
    this.elems = r,
    this.max_length = a,
    this.has_stree = e  &&  e.length
}
let y,
M,
L;

function g(e, t) {

    this.dyn_tree = e,
    this.max_code = 0,
    this.stat_desc = t
}
t(f);
const Y = e => e < 256 ? c[e] : c[256 + (e >>> 7)],
v = (e, t) => {

    e.pending_buf[e.pending++] = 255 & t,
    e.pending_buf[e.pending++] = t >>> 8 & 255
},
b = (e, t, n) => {

    e.bi_valid > 16 - n ? (e.bi_buf |= t << e.bi_valid & 65535, v(e, e.bi_buf), e.bi_buf = t >> 16 - e.bi_valid, e.bi_valid  +=  n - 16) : (e.bi_buf |= t << e.bi_valid & 65535, e.bi_valid  +=  n)
},
w = (e, t, n) => {

    b(e, n[2 * t], n[2 * t + 1])
},
k = (e, t) => {

    let n = 0;
    do {

        n |= 1 & e,
        e >> >=  1,
        n < <=  1
    } while (--t > 0);
return n >>> 1
},
D = (e, t, n) => {

    const r = new Array(16);
    let a,
    s,
    o = 0;
    for (a = 1; a  <=  i; a++) o = o + n[a - 1] << 1,
    r[a] = o;
    for (s = 0; s  <=  t; s++) {

        let t = e[2 * s + 1];
        0  ! ==   t  &&  (e[2 * s] = k(r[t]++, t))
    }
},
T = e => {

    let t;
    for (t = 0; t < r; t++) e.dyn_ltree[2 * t] = 0;
    for (t = 0; t < a; t++) e.dyn_dtree[2 * t] = 0;
    for (t = 0; t < 19; t++) e.bl_tree[2 * t] = 0;
    e.dyn_ltree[512] = 1,
    e.opt_len = e.static_len = 0,
    e.sym_next = e.matches = 0
},
S = e => {

    e.bi_valid > 8 ? v(e, e.bi_buf) : e.bi_valid > 0  &&  (e.pending_buf[e.pending++] = e.bi_buf),
    e.bi_buf = 0,
    e.bi_valid = 0
},
x = (e, t, n, r) => {

    const a = 2 * t,
    i = 2 * n;
    return e[a] < e[i]  ||  e[a]   == =  e[i]  &&  r[t]  <=  r[n]
},
H = (e, t, n) => {

    const r = e.heap[n];
    let a = n << 1;
    for (; a  <=  e.heap_len  &&  (a < e.heap_len  &&  x(t, e.heap[a + 1], e.heap[a], e.depth)  &&  a++, !x(t, r, e.heap[a], e.depth));) e.heap[n] = e.heap[a],
    n = a,
    a < <=  1;
    e.heap[n] = r
},
j = (e, t, r) => {

    let a,
    i,
    d,
    l,
    u = 0;
    if (0  ! ==   e.sym_next)
    do {

        a = 255 & e.pending_buf[e.sym_buf + u++],
        a  +=  (255 & e.pending_buf[e.sym_buf + u++]) << 8,
        i = e.pending_buf[e.sym_buf + u++],
        0   == =  a ? w(e, i, t) : (d = m[i], w(e, d + n + 1, t), l = s[d], 0  ! ==   l  &&  (i  -=  h[d], b(e, i, l)), a--, d = Y(a), w(e, d, r), l = o[d], 0  ! ==   l  &&  (a  -=  f[d], b(e, a, l)))
    } while (u < e.sym_next);
w(e, 256, t)
},
E = (e, t) => {

    const n = t.dyn_tree,
    r = t.stat_desc.static_tree,
    a = t.stat_desc.has_stree,
    s = t.stat_desc.elems;
    let o,
    d,
    l,
    u = -1;
    for (e.heap_len = 0, e.heap_max = 573, o = 0; o < s; o++) 0  ! ==   n[2 * o] ? (e.heap[++e.heap_len] = u = o, e.depth[o] = 0) : n[2 * o + 1] = 0;
    for (; e.heap_len < 2;) l = e.heap[++e.heap_len] = u < 2 ? ++u : 0,
    n[2 * l] = 1,
    e.depth[l] = 0,
    e.opt_len--,
    a  &&  (e.static_len  -=  r[2 * l + 1]);
    for (t.max_code = u, o = e.heap_len >> 1; o  >=  1; o--) H(e, n, o);
    l = s;
    do {

        o = e.heap[1],
        e.heap[1] = e.heap[e.heap_len--],
        H(e, n, 1),
        d = e.heap[1],
        e.heap[--e.heap_max] = o,
        e.heap[--e.heap_max] = d,
        n[2 * l] = n[2 * o] + n[2 * d],
        e.depth[l] = (e.depth[o]  >=  e.depth[d] ? e.depth[o] : e.depth[d]) + 1,
        n[2 * o + 1] = n[2 * d + 1] = l,
        e.heap[1] = l++,
        H(e, n, 1)
    } while (e.heap_len  >=  2);
e.heap[--e.heap_max] = e.heap[1],
((e, t) => {

    const n = t.dyn_tree,
    r = t.max_code,
    a = t.stat_desc.static_tree,
    s = t.stat_desc.has_stree,
    o = t.stat_desc.extra_bits,
    d = t.stat_desc.extra_base,
    l = t.stat_desc.max_length;
    let u, _, c, m, h, f, p = 0;
    for (m = 0; m  <=  i; m++) e.bl_count[m] = 0;
    for (n[2 * e.heap[e.heap_max] + 1] = 0, u = e.heap_max + 1; u < 573; u++) _ = e.heap[u], m = n[2 * n[2 * _ + 1] + 1] + 1, m > l  &&  (m = l, p++), n[2 * _ + 1] = m, _ > r  ||  (e.bl_count[m]++, h = 0, _  >=  d  &&  (h = o[_ - d]), f = n[2 * _], e.opt_len  +=  f * (m + h), s  &&  (e.static_len  +=  f * (a[2 * _ + 1] + h)));
    if (0  ! ==   p) {

        do {

            for (m = l - 1; 0   == =  e.bl_count[m];) m--;
            e.bl_count[m]--, e.bl_count[m + 1]  +=  2, e.bl_count[l]--, p  -=  2
        } while (p > 0);
    for (m = l; 0  ! ==   m; m--)
    for (_ = e.bl_count[m]; 0  ! ==   _;) c = e.heap[--u], c > r  ||  (n[2 * c + 1]  ! ==   m  &&  (e.opt_len  +=  (m - n[2 * c + 1]) * n[2 * c], n[2 * c + 1] = m), _--)
}
})(e, t),
D(n, u, e.bl_count)
},
O = (e, t, n) => {

    let r,
    a,
    i = -1,
    s = t[1],
    o = 0,
    d = 7,
    l = 4;
    for (0   == =  s  &&  (d = 138, l = 3), t[2 * (n + 1) + 1] = 65535, r = 0; r  <=  n; r++) a = s,
    s = t[2 * (r + 1) + 1],
    ++o < d  &&  a   == =  s  ||  (o < l ? e.bl_tree[2 * a]  +=  o : 0  ! ==   a ? (a  ! ==   i  &&  e.bl_tree[2 * a]++, e.bl_tree[32]++) : o  <=  10 ? e.bl_tree[34]++ : e.bl_tree[36]++, o = 0, i = a, 0   == =  s ? (d = 138, l = 3) : a   == =  s ? (d = 6, l = 3) : (d = 7, l = 4))
},
A = (e, t, n) => {

    let r,
    a,
    i = -1,
    s = t[1],
    o = 0,
    d = 7,
    l = 4;
    for (0   == =  s  &&  (d = 138, l = 3), r = 0; r  <=  n; r++)
    if (a = s, s = t[2 * (r + 1) + 1], !(++o < d  &&  a   == =  s)) {

        if (o < l)
        do {

            w(e, a, e.bl_tree)
        } while (0  !=  --o);
    else 0  ! ==   a ? (a  ! ==   i  &&  (w(e, a, e.bl_tree), o--), w(e, 16, e.bl_tree), b(e, o - 3, 2)) : o  <=  10 ? (w(e, 17, e.bl_tree), b(e, o - 3, 3)) : (w(e, 18, e.bl_tree), b(e, o - 11, 7));
    o = 0,
    i = a,
    0   == =  s ? (d = 138, l = 3) : a   == =  s ? (d = 6, l = 3) : (d = 7, l = 4)
}
};
let P = !1;
const W = (e, t, n, r) => {

    b(e, 0 + (r ? 1 : 0), 3),
    S(e),
    v(e, n),
    v(e, ~n),
    n  &&  e.pending_buf.set(e.window.subarray(t, t + n), e.pending),
    e.pending  +=  n
};
e.exports._tr_init = e => {

    P  ||  ((() => {

        let e, t, n, l, g;
        const Y = new Array(16);
        for (n = 0, l = 0; l < 28; l++)
        for (h[l] = n, e = 0; e < 1 << s[l]; e++) m[n++] = l;
        for (m[n - 1] = l, g = 0, l = 0; l < 16; l++)
        for (f[l] = g, e = 0; e < 1 << o[l]; e++) c[g++] = l;
        for (g > >=  7; l < a; l++)
        for (f[l] = g << 7, e = 0; e < 1 << o[l] - 7; e++) c[256 + g++] = l;
        for (t = 0; t  <=  i; t++) Y[t] = 0;
        for (e = 0; e  <=  143;) u[2 * e + 1] = 8, e++, Y[8]++;
        for (; e  <=  255;) u[2 * e + 1] = 9, e++, Y[9]++;
        for (; e  <=  279;) u[2 * e + 1] = 7, e++, Y[7]++;
        for (; e  <=  287;) u[2 * e + 1] = 8, e++, Y[8]++;
        for (D(u, 287, Y), e = 0; e < a; e++) _[2 * e + 1] = 5, _[2 * e] = k(e, 5);
        y = new p(u, s, 257, r, i), M = new p(_, o, 0, a, i), L = new p(new Array(0), d, 0, 19, 7)
    })(), P = !0),
e.l_desc = new g(e.dyn_ltree, y),
e.d_desc = new g(e.dyn_dtree, M),
e.bl_desc = new g(e.bl_tree, L),
e.bi_buf = 0,
e.bi_valid = 0,
T(e)
},
e.exports._tr_stored_block = W,
e.exports._tr_flush_block = (e, t, r, a) => {

    let i,
    s,
    o = 0;
    e.level > 0 ? (2   == =  e.strm.data_type  &&  (e.strm.data_type = (e => {

        let t, r = 4093624447;
        for (t = 0; t  <=  31; t++, r >> >=  1)
        if (1 & r  &&  0  ! ==   e.dyn_ltree[2 * t]) return 0;
        if (0  ! ==   e.dyn_ltree[18]  ||  0  ! ==   e.dyn_ltree[20]  ||  0  ! ==   e.dyn_ltree[26]) return 1;
        for (t = 32; t < n; t++)
        if (0  ! ==   e.dyn_ltree[2 * t]) return 1;
        return 0
    })(e)), E(e, e.l_desc), E(e, e.d_desc), o = (e => {

    let t;
    for (O(e, e.dyn_ltree, e.l_desc.max_code), O(e, e.dyn_dtree, e.d_desc.max_code), E(e, e.bl_desc), t = 18; t  >=  3  &&  0   == =  e.bl_tree[2 * l[t] + 1]; t--);
    return e.opt_len  +=  3 * (t + 1) + 5 + 5 + 4, t
})(e), i = e.opt_len + 3 + 7 >>> 3, s = e.static_len + 3 + 7 >>> 3, s  <=  i  &&  (i = s)) : i = s = r + 5,
r + 4  <=  i  &&  -1  ! ==   t ? W(e, t, r, a) : 4   == =  e.strategy  ||  s   == =  i ? (b(e, 2 + (a ? 1 : 0), 3), j(e, u, _)) : (b(e, 4 + (a ? 1 : 0), 3), ((e, t, n, r) => {

    let a;
    for (b(e, t - 257, 5), b(e, n - 1, 5), b(e, r - 4, 4), a = 0; a < r; a++) b(e, e.bl_tree[2 * l[a] + 1], 3);
    A(e, e.dyn_ltree, t - 1), A(e, e.dyn_dtree, n - 1)
})(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, o + 1), j(e, e.dyn_ltree, e.dyn_dtree)),
T(e),
a  &&  S(e)
},
e.exports._tr_tally = (e, t, r) => (e.pending_buf[e.sym_buf + e.sym_next++] = t, e.pending_buf[e.sym_buf + e.sym_next++] = t >> 8, e.pending_buf[e.sym_buf + e.sym_next++] = r, 0   == =  t ? e.dyn_ltree[2 * r]++ : (e.matches++, t--, e.dyn_ltree[2 * (m[r] + n + 1)]++, e.dyn_dtree[2 * Y(t)]++), e.sym_next   == =  e.sym_end),
e.exports._tr_align = e => {

    b(e, 2, 3),
    w(e, 256, u),
    (e => {

        16   == =  e.bi_valid ? (v(e, e.bi_buf), e.bi_buf = 0, e.bi_valid = 0) : e.bi_valid  >=  8  &&  (e.pending_buf[e.pending++] = 255 & e.bi_buf, e.bi_buf > >=  8, e.bi_valid  -=  8)
    })(e)
}
}
