/**
 * Module: module_clear
 * Original ID: clear
 */

function() {

    for (; this.node.hasChildNodes();) this.node.removeChild(this.node.lastChild);
    return delete this._defs,
    this
}
