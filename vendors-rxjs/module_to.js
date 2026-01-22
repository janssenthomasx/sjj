/**
 * Module: module_to
 * Original ID: to
 */

function(e, t) {

    return "radial"  ==  (this._target  ||  this).type ? this.attr({

        cx: new n.Number(e),
        cy: new n.Number(t)
    }) : this.attr({

    x2: new n.Number(e),
    y2: new n.Number(t)
})
}
