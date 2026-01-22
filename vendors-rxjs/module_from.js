/**
 * Module: module_from
 * Original ID: from
 */

function(e, t) {

    return "radial"  ==  (this._target  ||  this).type ? this.attr({

        fx: new n.Number(e),
        fy: new n.Number(t)
    }) : this.attr({

    x1: new n.Number(e),
    y1: new n.Number(t)
})
}
