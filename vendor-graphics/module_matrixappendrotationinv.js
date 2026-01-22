/**
 * Module: module_matrixAppendRotationInv
 * Original ID: matrixAppendRotationInv
 */

function(t, r, e, n) {

    void 0   == =  e  &&  (e = 0),
    void 0   == =  n  &&  (n = 0);
    var i = p[m.inv(r)];
    i.tx = e,
    i.ty = n,
    t.append(i)
}
