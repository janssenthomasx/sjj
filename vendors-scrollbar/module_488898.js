/**
 * Module: module_488898
 * Original ID: 488898
 */

(e, t, n) => {

    "use strict";
    const r = n(921736),
    a = n(709758),
    i = n(160453),
    s = n(759399),
    o = n(29325),
    d = n(523083),
    l = Object.prototype.toString,
    {

        Z_NO_FLUSH: u,
        Z_FINISH: _,
        Z_OK: c,
        Z_STREAM_END: m,
        Z_NEED_DICT: h,
        Z_STREAM_ERROR: f,
        Z_DATA_ERROR: p,
        Z_MEM_ERROR: y
    } = n(491818);

function M(e) {

    this.options = a.assign({

        chunkSize: 65536,
        windowBits: 15,
        to: ""
    }, e  ||  {
});
const t = this.options;
t.raw  &&  t.windowBits  >=  0  &&  t.windowBits < 16  &&  (t.windowBits = -t.windowBits, 0   == =  t.windowBits  &&  (t.windowBits = -15)),
!(t.windowBits  >=  0  &&  t.windowBits < 16)  ||  e  &&  e.windowBits  ||  (t.windowBits  +=  32),
t.windowBits > 15  &&  t.windowBits < 48  &&  0  ==  (15 & t.windowBits)  &&  (t.windowBits |= 15),
this.err = 0,
this.msg = "",
this.ended = !1,
this.chunks = [],
this.strm = new o,
this.strm.avail_out = 0;
let n = r.inflateInit2(this.strm, t.windowBits);
if (n  ! ==   c) throw new Error(s[n]);
if (this.header = new d, r.inflateGetHeader(this.strm, this.header), t.dictionary  &&  ("string"  ==  typeof t.dictionary ? t.dictionary = i.string2buf(t.dictionary) : "[object ArrayBuffer]"   == =  l.call(t.dictionary)  &&  (t.dictionary = new Uint8Array(t.dictionary)), t.raw  &&  (n = r.inflateSetDictionary(this.strm, t.dictionary), n  ! ==   c))) throw new Error(s[n])
}

function L(e, t) {

    const n = new M(t);
    if (n.push(e), n.err) throw n.msg  ||  s[n.err];
    return n.result
}
M.prototype.push = function(e, t) {

    const n = this.strm,
    a = this.options.chunkSize,
    s = this.options.dictionary;
    let o,
    d,
    M;
    if (this.ended) return !1;
    for (d = t   == =  ~~t ? t : !0   == =  t ? _ : u, "[object ArrayBuffer]"   == =  l.call(e) ? n.input = new Uint8Array(e) : n.input = e, n.next_in = 0, n.avail_in = n.input.length;;) {

        for (0   == =  n.avail_out  &&  (n.output = new Uint8Array(a), n.next_out = 0, n.avail_out = a), o = r.inflate(n, d), o   == =  h  &&  s  &&  (o = r.inflateSetDictionary(n, s), o   == =  c ? o = r.inflate(n, d) : o   == =  p  &&  (o = h)); n.avail_in > 0  &&  o   == =  m  &&  n.state.wrap > 0  &&  0  ! ==   e[n.next_in];) r.inflateReset(n),
        o = r.inflate(n, d);
        switch (o) {

            case f:
            case p:
            case h:
            case y:
            return this.onEnd(o),
            this.ended = !0,
            !1
        }
    if (M = n.avail_out, n.next_out  &&  (0   == =  n.avail_out  ||  o   == =  m))
    if ("string"   == =  this.options.to) {

        let e = i.utf8border(n.output, n.next_out),
        t = n.next_out - e,
        r = i.buf2string(n.output, e);
        n.next_out = t,
        n.avail_out = a - t,
        t  &&  n.output.set(n.output.subarray(e, e + t), 0),
        this.onData(r)
    } else this.onData(n.output.length   == =  n.next_out ? n.output : n.output.subarray(0, n.next_out));
if (o  ! ==   c  ||  0  ! ==   M) {

    if (o   == =  m) return o = r.inflateEnd(this.strm),
    this.onEnd(o),
    this.ended = !0,
    !0;
    if (0   == =  n.avail_in) break
}
}
return !0
},
M.prototype.onData = function(e) {

    this.chunks.push(e)
},
M.prototype.onEnd = function(e) {

    e   == =  c  &&  ("string"   == =  this.options.to ? this.result = this.chunks.join("") : this.result = a.flattenChunks(this.chunks)),
    this.chunks = [],
    this.err = e,
    this.msg = this.strm.msg
},
e.exports.Inflate = M,
e.exports.inflate = L,
e.exports.inflateRaw = function(e, t) {

    return (t = t  ||  {
    }).raw = !0,
L(e, t)
},
e.exports.ungzip = L,
e.exports.constants = n(491818)
}
