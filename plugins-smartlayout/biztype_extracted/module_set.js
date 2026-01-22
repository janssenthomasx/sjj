/**
 * Module: module_set
 * Original ID: set
 */

function(e) {

    e ? this._dimensions.forEach((function(e) {

        return e.show()
    })) : this._dimensions.forEach((function(e) {

    return e.hide()
})),
this._dimensionVisible = e
}
