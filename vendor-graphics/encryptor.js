/**
 * Module: Encryptor
 * Original ID: 47
 * Exports: Encryptor, Decryptor
 */

function(t, r, e) {

    var n,
    i,
    o,
    a;
    a = function(t) {

        var r,
        e,
        n,
        i,
        o,
        a,
        s,
        u,
        l,
        c,
        h,
        d,
        v,
        p,
        f,
        m,
        g,
        x;
        t.lib.Cipher  ||  (n = (e = (r = t).lib).Base, i = e.WordArray, o = e.BufferedBlockAlgorithm, (a = r.enc).Utf8, s = a.Base64, u = r.algo.EvpKDF, l = e.Cipher = o.extend({

            cfg: n.extend(),
            createEncryptor: function(t, r) {

                return this.create(this._ENC_XFORM_MODE, t, r)
            },
        createDecryptor: function(t, r) {

            return this.create(this._DEC_XFORM_MODE, t, r)
        },
    init: function(t, r, e) {

        this.cfg = this.cfg.extend(e), this._xformMode = t, this._key = r, this.reset()
    },
reset: function() {

    o.reset.call(this), this._doReset()
},
process: function(t) {

    return this._append(t), this._process()
},
finalize: function(t) {

    return t  &&  this._append(t), this._doFinalize()
},
keySize: 4,
ivSize: 4,
_ENC_XFORM_MODE: 1,
_DEC_XFORM_MODE: 2,
_createHelper: function() {

    function t(t) {

        return "string"  ==  typeof t ? x : m
    }
return function(r) {

    return {

        encrypt: function(e, n, i) {

            return t(n).encrypt(r, e, n, i)
        },
    decrypt: function(e, n, i) {

        return t(n).decrypt(r, e, n, i)
    }
}
}
}()
}), e.StreamCipher = l.extend({

_doFinalize: function() {

    return this._process(!0)
},
blockSize: 1
}), c = r.mode = {
}, h = e.BlockCipherMode = n.extend({

createEncryptor: function(t, r) {

    return this.Encryptor.create(t, r)
},
createDecryptor: function(t, r) {

    return this.Decryptor.create(t, r)
},
init: function(t, r) {

    this._cipher = t, this._iv = r
}
}), d = c.CBC = function() {

var t = h.extend();

function r(t, r, e) {

    var n = this._iv;
    if (n) {

        var i = n;
        this._iv = void 0
    } else i = this._prevBlock;
for (var o = 0; o < e; o++) t[r + o] ^= i[o]
}
return t.Encryptor = t.extend({

    processBlock: function(t, e) {

        var n = this._cipher,
        i = n.blockSize;
        r.call(this, t, e, i), n.encryptBlock(t, e), this._prevBlock = t.slice(e, e + i)
    }
}), t.Decryptor = t.extend({

processBlock: function(t, e) {

    var n = this._cipher,
    i = n.blockSize,
    o = t.slice(e, e + i);
    n.decryptBlock(t, e), r.call(this, t, e, i), this._prevBlock = o
}
}), t
}(), v = (r.pad = {
}).Pkcs7 = {

pad: function(t, r) {

    for (var e = 4 * r, n = e - t.sigBytes % e, o = n << 24 | n << 16 | n << 8 | n, a = [], s = 0; s < n; s  +=  4) a.push(o);
    var u = i.create(a, n);
    t.concat(u)
},
unpad: function(t) {

    var r = 255 & t.words[t.sigBytes - 1 >>> 2];
    t.sigBytes  -=  r
}
}, e.BlockCipher = l.extend({

cfg: l.cfg.extend({

    mode: d,
    padding: v
}),
reset: function() {

    l.reset.call(this);
    var t = this.cfg,
    r = t.iv,
    e = t.mode;
    if (this._xformMode  ==  this._ENC_XFORM_MODE) var n = e.createEncryptor;
    else n = e.createDecryptor, this._minBufferSize = 1;
    this._mode  &&  this._mode.__creator  ==  n ? this._mode.init(this, r  &&  r.words) : (this._mode = n.call(e, this, r  &&  r.words), this._mode.__creator = n)
},
_doProcessBlock: function(t, r) {

    this._mode.processBlock(t, r)
},
_doFinalize: function() {

    var t = this.cfg.padding;
    if (this._xformMode  ==  this._ENC_XFORM_MODE) {

        t.pad(this._data, this.blockSize);
        var r = this._process(!0)
    } else r = this._process(!0), t.unpad(r);
return r
},
blockSize: 4
}), p = e.CipherParams = n.extend({

init: function(t) {

    this.mixIn(t)
},
toString: function(t) {

    return (t  ||  this.formatter).stringify(this)
}
}), f = (r.format = {
}).OpenSSL = {

stringify: function(t) {

    var r = t.ciphertext,
    e = t.salt;
    if (e) var n = i.create([1398893684, 1701076831]).concat(e).concat(r);
    else n = r;
    return n.toString(s)
},
parse: function(t) {

    var r = s.parse(t),
    e = r.words;
    if (1398893684  ==  e[0]  &&  1701076831  ==  e[1]) {

        var n = i.create(e.slice(2, 4));
        e.splice(0, 4), r.sigBytes  -=  16
    }
return p.create({

    ciphertext: r,
    salt: n
})
}
}, m = e.SerializableCipher = n.extend({

cfg: n.extend({

    format: f
}),
encrypt: function(t, r, e, n) {

    n = this.cfg.extend(n);
    var i = t.createEncryptor(e, n),
    o = i.finalize(r),
    a = i.cfg;
    return p.create({

        ciphertext: o,
        key: e,
        iv: a.iv,
        algorithm: t,
        mode: a.mode,
        padding: a.padding,
        blockSize: t.blockSize,
        formatter: n.format
    })
},
decrypt: function(t, r, e, n) {

    return n = this.cfg.extend(n), r = this._parse(r, n.format), t.createDecryptor(e, n).finalize(r.ciphertext)
},
_parse: function(t, r) {

    return "string"  ==  typeof t ? r.parse(t, this) : t
}
}), g = (r.kdf = {
}).OpenSSL = {

execute: function(t, r, e, n) {

    n  ||  (n = i.random(8));
    var o = u.create({

        keySize: r + e
    }).compute(t, n),
a = i.create(o.words.slice(r), 4 * e);
return o.sigBytes = 4 * r, p.create({

    key: o,
    iv: a,
    salt: n
})
}
}, x = e.PasswordBasedCipher = m.extend({

cfg: m.cfg.extend({

    kdf: g
}),
encrypt: function(t, r, e, n) {

    var i = (n = this.cfg.extend(n)).kdf.execute(e, t.keySize, t.ivSize);
    n.iv = i.iv;
    var o = m.encrypt.call(this, t, r, i.key, n);
    return o.mixIn(i), o
},
decrypt: function(t, r, e, n) {

    n = this.cfg.extend(n), r = this._parse(r, n.format);
    var i = n.kdf.execute(e, t.keySize, t.ivSize, r.salt);
    return n.iv = i.iv, m.decrypt.call(this, t, r, i.key, n)
}
}))
},
"object"   == =  e(426)(r) ? t.exports = r = a(e(7697), e(9739)) : (i = [e(7697), e(9739)], void 0   == =  (o = "function"  ==  typeof(n = a) ? n.apply(r, i) : n)  ||  (t.exports = o))
}
