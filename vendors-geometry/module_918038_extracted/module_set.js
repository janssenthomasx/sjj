/**
 * Module: module_set
 * Original ID: set
 */

function(e) {

    this._agent = e,
    this.forEachChild((function(t) {

        t._agent = e
    }))
}
