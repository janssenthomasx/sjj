/**
 * Module: module_527252
 * Original ID: 527252
 */

(e, t, n) => {

    "use strict";
    const {

        _tr_init: r,
        _tr_stored_block: a,
        _tr_flush_block: i,
        _tr_tally: s,
        _tr_align: o
    } = n(165198),
d = n(463446),
l = n(629064),
u = n(759399),
{

    Z_NO_FLUSH: _,
    Z_PARTIAL_FLUSH: c,
    Z_FULL_FLUSH: m,
    Z_FINISH: h,
    Z_BLOCK: f,
    Z_OK: p,
    Z_STREAM_END: y,
    Z_STREAM_ERROR: M,
    Z_DATA_ERROR: L,
    Z_BUF_ERROR: g,
    Z_DEFAULT_COMPRESSION: Y,
    Z_FILTERED: v,
    Z_HUFFMAN_ONLY: b,
    Z_RLE: w,
    Z_FIXED: k,
    Z_DEFAULT_STRATEGY: D,
    Z_UNKNOWN: T,
    Z_DEFLATED: S
} = n(491818),
x = 258,
H = 262,
j = 42,
E = 113,
O = 666,
A = (e, t) => (e.msg = u[t], t),
P = e => 2 * e - (e > 4 ? 9 : 0),
W = e => {

    let t = e.length;
    for (; --t  >=  0;) e[t] = 0
},
R = e => {

    let t,
    n,
    r,
    a = e.w_size;
    t = e.hash_size,
    r = t;
    do {

        n = e.head[--r],
        e.head[r] = n  >=  a ? n - a : 0
    } while (--t);
t = a,
r = t;
do {

    n = e.prev[--r],
    e.prev[r] = n  >=  a ? n - a : 0
} while (--t)
};
let z = (e, t, n) => (t << e.hash_shift ^ n) & e.hash_mask;
const N = e => {

    const t = e.state;
    let n = t.pending;
    n > e.avail_out  &&  (n = e.avail_out),
    0  ! ==   n  &&  (e.output.set(t.pending_buf.subarray(t.pending_out, t.pending_out + n), e.next_out), e.next_out  +=  n, t.pending_out  +=  n, e.total_out  +=  n, e.avail_out  -=  n, t.pending  -=  n, 0   == =  t.pending  &&  (t.pending_out = 0))
},
F = (e, t) => {

    i(e, e.block_start  >=  0 ? e.block_start : -1, e.strstart - e.block_start, t),
    e.block_start = e.strstart,
    N(e.strm)
},
I = (e, t) => {

    e.pending_buf[e.pending++] = t
},
C = (e, t) => {

    e.pending_buf[e.pending++] = t >>> 8 & 255,
    e.pending_buf[e.pending++] = 255 & t
},
U = (e, t, n, r) => {

    let a = e.avail_in;
    return a > r  &&  (a = r),
    0   == =  a ? 0 : (e.avail_in  -=  a, t.set(e.input.subarray(e.next_in, e.next_in + a), n), 1   == =  e.state.wrap ? e.adler = d(e.adler, t, a, n) : 2   == =  e.state.wrap  &&  (e.adler = l(e.adler, t, a, n)), e.next_in  +=  a, e.total_in  +=  a, a)
},
X = (e, t) => {

    let n,
    r,
    a = e.max_chain_length,
    i = e.strstart,
    s = e.prev_length,
    o = e.nice_match;
    const d = e.strstart > e.w_size - H ? e.strstart - (e.w_size - H) : 0,
    l = e.window,
    u = e.w_mask,
    _ = e.prev,
    c = e.strstart + x;
    let m = l[i + s - 1],
    h = l[i + s];
    e.prev_length  >=  e.good_match  &&  (a > >=  2),
    o > e.lookahead  &&  (o = e.lookahead);
    do {

        if (n = t, l[n + s]   == =  h  &&  l[n + s - 1]   == =  m  &&  l[n]   == =  l[i]  &&  l[++n]   == =  l[i + 1]) {

            i  +=  2,
            n++;
            do {
            } while (l[++i]   == =  l[++n]  &&  l[++i]   == =  l[++n]  &&  l[++i]   == =  l[++n]  &&  l[++i]   == =  l[++n]  &&  l[++i]   == =  l[++n]  &&  l[++i]   == =  l[++n]  &&  l[++i]   == =  l[++n]  &&  l[++i]   == =  l[++n]  &&  i < c);
        if (r = x - (c - i), i = c - x, r > s) {

            if (e.match_start = t, s = r, r  >=  o) break;
            m = l[i + s - 1],
            h = l[i + s]
        }
}
} while ((t = _[t & u]) > d  &&  0  !=  --a);
return s  <=  e.lookahead ? s : e.lookahead
},
B = e => {

    const t = e.w_size;
    let n,
    r,
    a;
    do {

        if (r = e.window_size - e.lookahead - e.strstart, e.strstart  >=  t + (t - H)  &&  (e.window.set(e.window.subarray(t, t + t - r), 0), e.match_start  -=  t, e.strstart  -=  t, e.block_start  -=  t, e.insert > e.strstart  &&  (e.insert = e.strstart), R(e), r  +=  t), 0   == =  e.strm.avail_in) break;
        if (n = U(e.strm, e.window, e.strstart + e.lookahead, r), e.lookahead  +=  n, e.lookahead + e.insert  >=  3)
        for (a = e.strstart - e.insert, e.ins_h = e.window[a], e.ins_h = z(e, e.ins_h, e.window[a + 1]); e.insert  &&  (e.ins_h = z(e, e.ins_h, e.window[a + 3 - 1]), e.prev[a & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = a, a++, e.insert--, !(e.lookahead + e.insert < 3)););
    } while (e.lookahead < H  &&  0  ! ==   e.strm.avail_in)
},
J = (e, t) => {

    let n,
    r,
    i,
    s = e.pending_buf_size - 5 > e.w_size ? e.w_size : e.pending_buf_size - 5,
    o = 0,
    d = e.strm.avail_in;
    do {

        if (n = 65535, i = e.bi_valid + 42 >> 3, e.strm.avail_out < i) break;
        if (i = e.strm.avail_out - i, r = e.strstart - e.block_start, n > r + e.strm.avail_in  &&  (n = r + e.strm.avail_in), n > i  &&  (n = i), n < s  &&  (0   == =  n  &&  t  ! ==   h  ||  t   == =  _  ||  n  ! ==   r + e.strm.avail_in)) break;
        o = t   == =  h  &&  n   == =  r + e.strm.avail_in ? 1 : 0,
        a(e, 0, 0, o),
        e.pending_buf[e.pending - 4] = n,
        e.pending_buf[e.pending - 3] = n >> 8,
        e.pending_buf[e.pending - 2] = ~n,
        e.pending_buf[e.pending - 1] = ~n >> 8,
        N(e.strm),
        r  &&  (r > n  &&  (r = n), e.strm.output.set(e.window.subarray(e.block_start, e.block_start + r), e.strm.next_out), e.strm.next_out  +=  r, e.strm.avail_out  -=  r, e.strm.total_out  +=  r, e.block_start  +=  r, n  -=  r),
        n  &&  (U(e.strm, e.strm.output, e.strm.next_out, n), e.strm.next_out  +=  n, e.strm.avail_out  -=  n, e.strm.total_out  +=  n)
    } while (0   == =  o);
return d  -=  e.strm.avail_in,
d  &&  (d  >=  e.w_size ? (e.matches = 2, e.window.set(e.strm.input.subarray(e.strm.next_in - e.w_size, e.strm.next_in), 0), e.strstart = e.w_size, e.insert = e.strstart) : (e.window_size - e.strstart  <=  d  &&  (e.strstart  -=  e.w_size, e.window.set(e.window.subarray(e.w_size, e.w_size + e.strstart), 0), e.matches < 2  &&  e.matches++, e.insert > e.strstart  &&  (e.insert = e.strstart)), e.window.set(e.strm.input.subarray(e.strm.next_in - d, e.strm.next_in), e.strstart), e.strstart  +=  d, e.insert  +=  d > e.w_size - e.insert ? e.w_size - e.insert : d), e.block_start = e.strstart),
e.high_water < e.strstart  &&  (e.high_water = e.strstart),
o ? 4 : t  ! ==   _  &&  t  ! ==   h  &&  0   == =  e.strm.avail_in  &&  e.strstart   == =  e.block_start ? 2 : (i = e.window_size - e.strstart, e.strm.avail_in > i  &&  e.block_start  >=  e.w_size  &&  (e.block_start  -=  e.w_size, e.strstart  -=  e.w_size, e.window.set(e.window.subarray(e.w_size, e.w_size + e.strstart), 0), e.matches < 2  &&  e.matches++, i  +=  e.w_size, e.insert > e.strstart  &&  (e.insert = e.strstart)), i > e.strm.avail_in  &&  (i = e.strm.avail_in), i  &&  (U(e.strm, e.window, e.strstart, i), e.strstart  +=  i, e.insert  +=  i > e.w_size - e.insert ? e.w_size - e.insert : i), e.high_water < e.strstart  &&  (e.high_water = e.strstart), i = e.bi_valid + 42 >> 3, i = e.pending_buf_size - i > 65535 ? 65535 : e.pending_buf_size - i, s = i > e.w_size ? e.w_size : i, r = e.strstart - e.block_start, (r  >=  s  ||  (r  ||  t   == =  h)  &&  t  ! ==   _  &&  0   == =  e.strm.avail_in  &&  r  <=  i)  &&  (n = r > i ? i : r, o = t   == =  h  &&  0   == =  e.strm.avail_in  &&  n   == =  r ? 1 : 0, a(e, e.block_start, n, o), e.block_start  +=  n, N(e.strm)), o ? 3 : 1)
},
G = (e, t) => {

    let n,
    r;
    for (;;) {

        if (e.lookahead < H) {

            if (B(e), e.lookahead < H  &&  t   == =  _) return 1;
            if (0   == =  e.lookahead) break
        }
    if (n = 0, e.lookahead  >=  3  &&  (e.ins_h = z(e, e.ins_h, e.window[e.strstart + 3 - 1]), n = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), 0  ! ==   n  &&  e.strstart - n  <=  e.w_size - H  &&  (e.match_length = X(e, n)), e.match_length  >=  3)
    if (r = s(e, e.strstart - e.match_start, e.match_length - 3), e.lookahead  -=  e.match_length, e.match_length  <=  e.max_lazy_match  &&  e.lookahead  >=  3) {

        e.match_length--;
        do {

            e.strstart++,
            e.ins_h = z(e, e.ins_h, e.window[e.strstart + 3 - 1]),
            n = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h],
            e.head[e.ins_h] = e.strstart
        } while (0  !=  --e.match_length);
    e.strstart++
} else e.strstart  +=  e.match_length,
e.match_length = 0,
e.ins_h = e.window[e.strstart],
e.ins_h = z(e, e.ins_h, e.window[e.strstart + 1]);
else r = s(e, 0, e.window[e.strstart]),
e.lookahead--,
e.strstart++;
if (r  &&  (F(e, !1), 0   == =  e.strm.avail_out)) return 1
}
return e.insert = e.strstart < 2 ? e.strstart : 2,
t   == =  h ? (F(e, !0), 0   == =  e.strm.avail_out ? 3 : 4) : e.sym_next  &&  (F(e, !1), 0   == =  e.strm.avail_out) ? 1 : 2
},
V = (e, t) => {

    let n,
    r,
    a;
    for (;;) {

        if (e.lookahead < H) {

            if (B(e), e.lookahead < H  &&  t   == =  _) return 1;
            if (0   == =  e.lookahead) break
        }
    if (n = 0, e.lookahead  >=  3  &&  (e.ins_h = z(e, e.ins_h, e.window[e.strstart + 3 - 1]), n = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart), e.prev_length = e.match_length, e.prev_match = e.match_start, e.match_length = 2, 0  ! ==   n  &&  e.prev_length < e.max_lazy_match  &&  e.strstart - n  <=  e.w_size - H  &&  (e.match_length = X(e, n), e.match_length  <=  5  &&  (e.strategy   == =  v  ||  3   == =  e.match_length  &&  e.strstart - e.match_start > 4096)  &&  (e.match_length = 2)), e.prev_length  >=  3  &&  e.match_length  <=  e.prev_length) {

        a = e.strstart + e.lookahead - 3,
        r = s(e, e.strstart - 1 - e.prev_match, e.prev_length - 3),
        e.lookahead  -=  e.prev_length - 1,
        e.prev_length  -=  2;
        do {

            ++e.strstart  <=  a  &&  (e.ins_h = z(e, e.ins_h, e.window[e.strstart + 3 - 1]), n = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h], e.head[e.ins_h] = e.strstart)
        } while (0  !=  --e.prev_length);
    if (e.match_available = 0, e.match_length = 2, e.strstart++, r  &&  (F(e, !1), 0   == =  e.strm.avail_out)) return 1
} else if (e.match_available) {

if (r = s(e, 0, e.window[e.strstart - 1]), r  &&  F(e, !1), e.strstart++, e.lookahead--, 0   == =  e.strm.avail_out) return 1
} else e.match_available = 1,
e.strstart++,
e.lookahead--
}
return e.match_available  &&  (r = s(e, 0, e.window[e.strstart - 1]), e.match_available = 0),
e.insert = e.strstart < 2 ? e.strstart : 2,
t   == =  h ? (F(e, !0), 0   == =  e.strm.avail_out ? 3 : 4) : e.sym_next  &&  (F(e, !1), 0   == =  e.strm.avail_out) ? 1 : 2
};

function Z(e, t, n, r, a) {

    this.good_length = e,
    this.max_lazy = t,
    this.nice_length = n,
    this.max_chain = r,
    this.func = a
}
const K = [new Z(0, 0, 0, 0, J),
    new Z(4, 4, 8, 4, G),
    new Z(4, 5, 16, 8, G),
    new Z(4, 6, 32, 32, G),
    new Z(4, 4, 16, 16, V),
    new Z(8, 16, 32, 32, V),
    new Z(8, 16, 128, 128, V),
    new Z(8, 32, 128, 256, V),
    new Z(32, 128, 258, 1024, V),
    new Z(32, 258, 258, 4096, V)];

function q() {

    this.strm = null,
    this.status = 0,
    this.pending_buf = null,
    this.pending_buf_size = 0,
    this.pending_out = 0,
    this.pending = 0,
    this.wrap = 0,
    this.gzhead = null,
    this.gzindex = 0,
    this.method = S,
    this.last_flush = -1,
    this.w_size = 0,
    this.w_bits = 0,
    this.w_mask = 0,
    this.window = null,
    this.window_size = 0,
    this.prev = null,
    this.head = null,
    this.ins_h = 0,
    this.hash_size = 0,
    this.hash_bits = 0,
    this.hash_mask = 0,
    this.hash_shift = 0,
    this.block_start = 0,
    this.match_length = 0,
    this.prev_match = 0,
    this.match_available = 0,
    this.strstart = 0,
    this.match_start = 0,
    this.lookahead = 0,
    this.prev_length = 0,
    this.max_chain_length = 0,
    this.max_lazy_match = 0,
    this.level = 0,
    this.strategy = 0,
    this.good_match = 0,
    this.nice_match = 0,
    this.dyn_ltree = new Uint16Array(1146),
    this.dyn_dtree = new Uint16Array(122),
    this.bl_tree = new Uint16Array(78),
    W(this.dyn_ltree),
    W(this.dyn_dtree),
    W(this.bl_tree),
    this.l_desc = null,
    this.d_desc = null,
    this.bl_desc = null,
    this.bl_count = new Uint16Array(16),
    this.heap = new Uint16Array(573),
    W(this.heap),
    this.heap_len = 0,
    this.heap_max = 0,
    this.depth = new Uint16Array(573),
    W(this.depth),
    this.sym_buf = 0,
    this.lit_bufsize = 0,
    this.sym_next = 0,
    this.sym_end = 0,
    this.opt_len = 0,
    this.static_len = 0,
    this.matches = 0,
    this.insert = 0,
    this.bi_buf = 0,
    this.bi_valid = 0
}
const $ = e => {

    if (!e) return 1;
    const t = e.state;
    return !t  ||  t.strm  ! ==   e  ||  t.status  ! ==   j  &&  57  ! ==   t.status  &&  69  ! ==   t.status  &&  73  ! ==   t.status  &&  91  ! ==   t.status  &&  103  ! ==   t.status  &&  t.status  ! ==   E  &&  t.status  ! ==   O ? 1 : 0
},
Q = e => {

    if ($(e)) return A(e, M);
    e.total_in = e.total_out = 0,
    e.data_type = T;
    const t = e.state;
    return t.pending = 0,
    t.pending_out = 0,
    t.wrap < 0  &&  (t.wrap = -t.wrap),
    t.status = 2   == =  t.wrap ? 57 : t.wrap ? j : E,
    e.adler = 2   == =  t.wrap ? 0 : 1,
    t.last_flush = -2,
    r(t),
    p
},
ee = e => {

    const t = Q(e);
    var n;
    return t   == =  p  &&  ((n = e.state).window_size = 2 * n.w_size, W(n.head), n.max_lazy_match = K[n.level].max_lazy, n.good_match = K[n.level].good_length, n.nice_match = K[n.level].nice_length, n.max_chain_length = K[n.level].max_chain, n.strstart = 0, n.block_start = 0, n.lookahead = 0, n.insert = 0, n.match_length = n.prev_length = 2, n.match_available = 0, n.ins_h = 0),
    t
},
te = (e, t, n, r, a, i) => {

    if (!e) return M;
    let s = 1;
    if (t   == =  Y  &&  (t = 6), r < 0 ? (s = 0, r = -r) : r > 15  &&  (s = 2, r  -=  16), a < 1  ||  a > 9  ||  n  ! ==   S  ||  r < 8  ||  r > 15  ||  t < 0  ||  t > 9  ||  i < 0  ||  i > k  ||  8   == =  r  &&  1  ! ==   s) return A(e, M);
    8   == =  r  &&  (r = 9);
    const o = new q;
    return e.state = o,
    o.strm = e,
    o.status = j,
    o.wrap = s,
    o.gzhead = null,
    o.w_bits = r,
    o.w_size = 1 << o.w_bits,
    o.w_mask = o.w_size - 1,
    o.hash_bits = a + 7,
    o.hash_size = 1 << o.hash_bits,
    o.hash_mask = o.hash_size - 1,
    o.hash_shift = ~~((o.hash_bits + 3 - 1) / 3),
    o.window = new Uint8Array(2 * o.w_size),
    o.head = new Uint16Array(o.hash_size),
    o.prev = new Uint16Array(o.w_size),
    o.lit_bufsize = 1 << a + 6,
    o.pending_buf_size = 4 * o.lit_bufsize,
    o.pending_buf = new Uint8Array(o.pending_buf_size),
    o.sym_buf = o.lit_bufsize,
    o.sym_end = 3 * (o.lit_bufsize - 1),
    o.level = t,
    o.strategy = i,
    o.method = n,
    ee(e)
};
e.exports.deflateInit = (e, t) => te(e, t, S, 15, 8, D),
e.exports.deflateInit2 = te,
e.exports.deflateReset = ee,
e.exports.deflateResetKeep = Q,
e.exports.deflateSetHeader = (e, t) => $(e)  ||  2  ! ==   e.state.wrap ? M : (e.state.gzhead = t, p),
e.exports.deflate = (e, t) => {

    if ($(e)  ||  t > f  ||  t < 0) return e ? A(e, M) : M;
    const n = e.state;
    if (!e.output  ||  0  ! ==   e.avail_in  &&  !e.input  ||  n.status   == =  O  &&  t  ! ==   h) return A(e, 0   == =  e.avail_out ? g : M);
    const r = n.last_flush;
    if (n.last_flush = t, 0  ! ==   n.pending) {

        if (N(e), 0   == =  e.avail_out) return n.last_flush = -1,
        p
    } else if (0   == =  e.avail_in  &&  P(t)  <=  P(r)  &&  t  ! ==   h) return A(e, g);
if (n.status   == =  O  &&  0  ! ==   e.avail_in) return A(e, g);
if (n.status   == =  j  &&  0   == =  n.wrap  &&  (n.status = E), n.status   == =  j) {

    let t = S + (n.w_bits - 8 << 4) << 8,
    r = -1;
    if (r = n.strategy  >=  b  ||  n.level < 2 ? 0 : n.level < 6 ? 1 : 6   == =  n.level ? 2 : 3, t |= r << 6, 0  ! ==   n.strstart  &&  (t |= 32), t  +=  31 - t % 31, C(n, t), 0  ! ==   n.strstart  &&  (C(n, e.adler >>> 16), C(n, 65535 & e.adler)), e.adler = 1, n.status = E, N(e), 0  ! ==   n.pending) return n.last_flush = -1,
    p
}
if (57   == =  n.status)
if (e.adler = 0, I(n, 31), I(n, 139), I(n, 8), n.gzhead) I(n, (n.gzhead.text ? 1 : 0) + (n.gzhead.hcrc ? 2 : 0) + (n.gzhead.extra ? 4 : 0) + (n.gzhead.name ? 8 : 0) + (n.gzhead.comment ? 16 : 0)),
I(n, 255 & n.gzhead.time),
I(n, n.gzhead.time >> 8 & 255),
I(n, n.gzhead.time >> 16 & 255),
I(n, n.gzhead.time >> 24 & 255),
I(n, 9   == =  n.level ? 2 : n.strategy  >=  b  ||  n.level < 2 ? 4 : 0),
I(n, 255 & n.gzhead.os),
n.gzhead.extra  &&  n.gzhead.extra.length  &&  (I(n, 255 & n.gzhead.extra.length), I(n, n.gzhead.extra.length >> 8 & 255)),
n.gzhead.hcrc  &&  (e.adler = l(e.adler, n.pending_buf, n.pending, 0)),
n.gzindex = 0,
n.status = 69;
else if (I(n, 0), I(n, 0), I(n, 0), I(n, 0), I(n, 0), I(n, 9   == =  n.level ? 2 : n.strategy  >=  b  ||  n.level < 2 ? 4 : 0), I(n, 3), n.status = E, N(e), 0  ! ==   n.pending) return n.last_flush = -1,
p;
if (69   == =  n.status) {

    if (n.gzhead.extra) {

        let t = n.pending,
        r = (65535 & n.gzhead.extra.length) - n.gzindex;
        for (; n.pending + r > n.pending_buf_size;) {

            let a = n.pending_buf_size - n.pending;
            if (n.pending_buf.set(n.gzhead.extra.subarray(n.gzindex, n.gzindex + a), n.pending), n.pending = n.pending_buf_size, n.gzhead.hcrc  &&  n.pending > t  &&  (e.adler = l(e.adler, n.pending_buf, n.pending - t, t)), n.gzindex  +=  a, N(e), 0  ! ==   n.pending) return n.last_flush = -1,
            p;
            t = 0,
            r  -=  a
        }
    let a = new Uint8Array(n.gzhead.extra);
    n.pending_buf.set(a.subarray(n.gzindex, n.gzindex + r), n.pending),
    n.pending  +=  r,
    n.gzhead.hcrc  &&  n.pending > t  &&  (e.adler = l(e.adler, n.pending_buf, n.pending - t, t)),
    n.gzindex = 0
}
n.status = 73
}
if (73   == =  n.status) {

    if (n.gzhead.name) {

        let t,
        r = n.pending;
        do {

            if (n.pending   == =  n.pending_buf_size) {

                if (n.gzhead.hcrc  &&  n.pending > r  &&  (e.adler = l(e.adler, n.pending_buf, n.pending - r, r)), N(e), 0  ! ==   n.pending) return n.last_flush = -1,
                p;
                r = 0
            }
        t = n.gzindex < n.gzhead.name.length ? 255 & n.gzhead.name.charCodeAt(n.gzindex++) : 0,
        I(n, t)
    } while (0  ! ==   t);
n.gzhead.hcrc  &&  n.pending > r  &&  (e.adler = l(e.adler, n.pending_buf, n.pending - r, r)),
n.gzindex = 0
}
n.status = 91
}
if (91   == =  n.status) {

    if (n.gzhead.comment) {

        let t,
        r = n.pending;
        do {

            if (n.pending   == =  n.pending_buf_size) {

                if (n.gzhead.hcrc  &&  n.pending > r  &&  (e.adler = l(e.adler, n.pending_buf, n.pending - r, r)), N(e), 0  ! ==   n.pending) return n.last_flush = -1,
                p;
                r = 0
            }
        t = n.gzindex < n.gzhead.comment.length ? 255 & n.gzhead.comment.charCodeAt(n.gzindex++) : 0,
        I(n, t)
    } while (0  ! ==   t);
n.gzhead.hcrc  &&  n.pending > r  &&  (e.adler = l(e.adler, n.pending_buf, n.pending - r, r))
}
n.status = 103
}
if (103   == =  n.status) {

    if (n.gzhead.hcrc) {

        if (n.pending + 2 > n.pending_buf_size  &&  (N(e), 0  ! ==   n.pending)) return n.last_flush = -1,
        p;
        I(n, 255 & e.adler),
        I(n, e.adler >> 8 & 255),
        e.adler = 0
    }
if (n.status = E, N(e), 0  ! ==   n.pending) return n.last_flush = -1,
p
}
if (0  ! ==   e.avail_in  ||  0  ! ==   n.lookahead  ||  t  ! ==   _  &&  n.status  ! ==   O) {

    let r = 0   == =  n.level ? J(n, t) : n.strategy   == =  b ? ((e, t) => {

        let n;
        for (;;) {

            if (0   == =  e.lookahead  &&  (B(e), 0   == =  e.lookahead)) {

                if (t   == =  _) return 1;
                break
            }
        if (e.match_length = 0, n = s(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++, n  &&  (F(e, !1), 0   == =  e.strm.avail_out)) return 1
    }
return e.insert = 0, t   == =  h ? (F(e, !0), 0   == =  e.strm.avail_out ? 3 : 4) : e.sym_next  &&  (F(e, !1), 0   == =  e.strm.avail_out) ? 1 : 2
})(n, t) : n.strategy   == =  w ? ((e, t) => {

let n, r, a, i;
const o = e.window;
for (;;) {

    if (e.lookahead  <=  x) {

        if (B(e), e.lookahead  <=  x  &&  t   == =  _) return 1;
        if (0   == =  e.lookahead) break
    }
if (e.match_length = 0, e.lookahead  >=  3  &&  e.strstart > 0  &&  (a = e.strstart - 1, r = o[a], r   == =  o[++a]  &&  r   == =  o[++a]  &&  r   == =  o[++a])) {

    i = e.strstart + x;
    do {
    } while (r   == =  o[++a]  &&  r   == =  o[++a]  &&  r   == =  o[++a]  &&  r   == =  o[++a]  &&  r   == =  o[++a]  &&  r   == =  o[++a]  &&  r   == =  o[++a]  &&  r   == =  o[++a]  &&  a < i);
e.match_length = x - (i - a), e.match_length > e.lookahead  &&  (e.match_length = e.lookahead)
}
if (e.match_length  >=  3 ? (n = s(e, 1, e.match_length - 3), e.lookahead  -=  e.match_length, e.strstart  +=  e.match_length, e.match_length = 0) : (n = s(e, 0, e.window[e.strstart]), e.lookahead--, e.strstart++), n  &&  (F(e, !1), 0   == =  e.strm.avail_out)) return 1
}
return e.insert = 0, t   == =  h ? (F(e, !0), 0   == =  e.strm.avail_out ? 3 : 4) : e.sym_next  &&  (F(e, !1), 0   == =  e.strm.avail_out) ? 1 : 2
})(n, t) : K[n.level].func(n, t);
if (3  ! ==   r  &&  4  ! ==   r  ||  (n.status = O), 1   == =  r  ||  3   == =  r) return 0   == =  e.avail_out  &&  (n.last_flush = -1),
p;
if (2   == =  r  &&  (t   == =  c ? o(n) : t  ! ==   f  &&  (a(n, 0, 0, !1), t   == =  m  &&  (W(n.head), 0   == =  n.lookahead  &&  (n.strstart = 0, n.block_start = 0, n.insert = 0))), N(e), 0   == =  e.avail_out)) return n.last_flush = -1,
p
}
return t  ! ==   h ? p : n.wrap  <=  0 ? y : (2   == =  n.wrap ? (I(n, 255 & e.adler), I(n, e.adler >> 8 & 255), I(n, e.adler >> 16 & 255), I(n, e.adler >> 24 & 255), I(n, 255 & e.total_in), I(n, e.total_in >> 8 & 255), I(n, e.total_in >> 16 & 255), I(n, e.total_in >> 24 & 255)) : (C(n, e.adler >>> 16), C(n, 65535 & e.adler)), N(e), n.wrap > 0  &&  (n.wrap = -n.wrap), 0  ! ==   n.pending ? p : y)
},
e.exports.deflateEnd = e => {

    if ($(e)) return M;
    const t = e.state.status;
    return e.state = null,
    t   == =  E ? A(e, L) : p
},
e.exports.deflateSetDictionary = (e, t) => {

    let n = t.length;
    if ($(e)) return M;
    const r = e.state,
    a = r.wrap;
    if (2   == =  a  ||  1   == =  a  &&  r.status  ! ==   j  ||  r.lookahead) return M;
    if (1   == =  a  &&  (e.adler = d(e.adler, t, n, 0)), r.wrap = 0, n  >=  r.w_size) {

        0   == =  a  &&  (W(r.head), r.strstart = 0, r.block_start = 0, r.insert = 0);
        let e = new Uint8Array(r.w_size);
        e.set(t.subarray(n - r.w_size, n), 0),
        t = e,
        n = r.w_size
    }
const i = e.avail_in,
s = e.next_in,
o = e.input;
for (e.avail_in = n, e.next_in = 0, e.input = t, B(r); r.lookahead  >=  3;) {

    let e = r.strstart,
    t = r.lookahead - 2;
    do {

        r.ins_h = z(r, r.ins_h, r.window[e + 3 - 1]),
        r.prev[e & r.w_mask] = r.head[r.ins_h],
        r.head[r.ins_h] = e,
        e++
    } while (--t);
r.strstart = e,
r.lookahead = 2,
B(r)
}
return r.strstart  +=  r.lookahead,
r.block_start = r.strstart,
r.insert = r.lookahead,
r.lookahead = 0,
r.match_length = r.prev_length = 2,
r.match_available = 0,
e.next_in = s,
e.input = o,
e.avail_in = i,
r.wrap = a,
p
},
e.exports.deflateInfo = "pako deflate (from Nodeca project)"
}
