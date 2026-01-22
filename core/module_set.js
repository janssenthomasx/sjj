/**
 * Module: module_set
 * Original ID: set
 */

function (e, t) {

    if (h(e)  &&  !y(e)) {

        var o = u(this);
        o.frozen  ||  (o.frozen = new i),
        D(this, e) ? I(this, e, t) : o.frozen.set(e, t)
    } else I(this, e, t);
return this
}
