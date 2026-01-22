/**
 * Module: module_has
 * Original ID: has
 */

function (e) {

    if (h(e)  &&  !y(e)) {

        var t = u(this);
        return t.frozen  ||  (t.frozen = new i),
        D(this, e)  ||  t.frozen.has(e)
    }
return D(this, e)
}
