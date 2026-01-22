/**
 * Module: module_get
 * Original ID: get
 */

function() {

    return this._identityReadOnly  ||  (this._identityReadOnly = I.Identity()),
    this._identityReadOnly
}
