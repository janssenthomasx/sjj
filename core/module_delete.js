/**
 * Module: module_delete
 * Original ID: delete
 */

function (e) {

    if (h(e)  &&  !y(e)) {

        var t = u(this);
        return t.frozen  ||  (t.frozen = new i),
        w(this, e)  ||  t.frozen.delete(e)
    }
return w(this, e)
}
