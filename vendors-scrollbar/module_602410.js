/**
 * Module: module_602410
 * Original ID: 602410
 */

(e, t, n) => {

    "use strict";
    const r = n(527252),
    a = n(709758),
    i = n(160453),
    s = n(759399),
    o = n(29325),
    d = Object.prototype.toString,
    {

        Z_NO_FLUSH: l,
        Z_SYNC_FLUSH: u,
        Z_FULL_FLUSH: _,
        Z_FINISH: c,
        Z_OK: m,
        Z_STREAM_END: h,
        Z_DEFAULT_COMPRESSION: f,
        Z_DEFAULT_STRATEGY: p,
        Z_DEFLATED: y
    } = n(491818);

function M(e) {

    this.options = a.assign({

        level: f,
        method: y,
        chunkSize: 16384,
        windowBits: 15,
        memLevel: 8,
        strategy: p
    }, e  ||  {
});
let t = this.options;
t.raw  &&  t.windowBits > 0 ? t.windowBits = -t.windowBits : t.gzip  &&  t.windowBits > 0  &&  t.windowBits < 16  &&  (t.windowBits  +=  16),
this.err = 0,
this.msg = "",
this.ended = !1,
this.chunks = [],
this.strm = new o,
this.strm.avail_out = 0;
let n = r.deflateInit2(this.strm, t.level, t.method, t.windowBits, t.memLevel, t.strategy);
if (n  ! ==   m) throw new Error(s[n]);
if (t.header  &&  r.deflateSetHeader(this.strm, t.header), t.dictionary) {

    let e;
    if (e = "string"  ==  typeof t.dictionary ? i.string2buf(t.dictionary) : "[object ArrayBuffer]"   == =  d.call(t.dictionary) ? new Uint8Array(t.dictionary) : t.dictionary, n = r.deflateSetDictionary(this.strm, e), n  ! ==   m) throw new Error(s[n]);
    this._dict_set = !0
}
}

function L(e, t) {

    const n = new M(t);
    if (n.push(e, !0), n.err) throw n.msg  ||  s[n.err];
    return n.result
}
M.prototype.push = function(e, t) {

    const n = this.strm,
    a = this.options.chunkSize;
    let s,
    o;
    if (this.ended) return !1;
    for (o = t   == =  ~~t ? t : !0   == =  t ? c : l, "string"  ==  typeof e ? n.input = i.string2buf(e) : "[object ArrayBuffer]"   == =  d.call(e) ? n.input = new Uint8Array(e) : n.input = e, n.next_in = 0, n.avail_in = n.input.length;;)
    if (0   == =  n.avail_out  &&  (n.output = new Uint8Array(a), n.next_out = 0, n.avail_out = a), (o   == =  u  ||  o   == =  _)  &&  n.avail_out  <=  6) this.onData(n.output.subarray(0, n.next_out)),
    n.avail_out = 0;
    else {

        if (s = r.deflate(n, o), s   == =  h) return n.next_out > 0  &&  this.onData(n.output.subarray(0, n.next_out)),
        s = r.deflateEnd(this.strm),
        this.onEnd(s),
        this.ended = !0,
        s   == =  m;
        if (0  ! ==   n.avail_out) {

            if (o > 0  &&  n.next_out > 0) this.onData(n.output.subarray(0, n.next_out)),
            n.avail_out = 0;
            else if (0   == =  n.avail_in) break
        } else this.onData(n.output)
}
return !0
},
M.prototype.onData = function(e) {

    this.chunks.push(e)
},
M.prototype.onEnd = function(e) {

    e   == =  m  &&  (this.result = a.flattenChunks(this.chunks)),
    this.chunks = [],
    this.err = e,
    this.msg = this.strm.msg
},
e.exports.Deflate = M,
e.exports.deflate = L,
e.exports.deflateRaw = function(e, t) {

    return (t = t  ||  {
    }).raw = !0,
L(e, t)
},
e.exports.gzip = function(e, t) {

    return (t = t  ||  {
    }).gzip = !0,
L(e, t)
},
e.exports.constants = n(491818)
}
