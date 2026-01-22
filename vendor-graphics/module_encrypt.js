/**
 * Module: module_encrypt
 * Original ID: encrypt
 */

function(t, r, e, n) {

    var i = (n = this.cfg.extend(n)).kdf.execute(e, t.keySize, t.ivSize);
    n.iv = i.iv;
    var o = m.encrypt.call(this, t, r, i.key, n);
    return o.mixIn(i),
    o
}
