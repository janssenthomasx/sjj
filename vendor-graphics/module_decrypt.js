/**
 * Module: module_decrypt
 * Original ID: decrypt
 */

function(t, r, e, n) {

    n = this.cfg.extend(n),
    r = this._parse(r, n.format);
    var i = n.kdf.execute(e, t.keySize, t.ivSize, r.salt);
    return n.iv = i.iv,
    m.decrypt.call(this, t, r, i.key, n)
}
