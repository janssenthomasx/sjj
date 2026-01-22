/**
 * Module: module_x
 * Original ID: x
 */

function(e) {

    return null  ==  e ? this.transform("x") : this.transform({

        x: e - this.x()
    }, !0)
}
