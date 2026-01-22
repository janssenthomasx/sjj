/**
 * Module: module_value
 * Original ID: value
 */

function() {

    var e = this,
    t = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0];
    this._children.forEach((function(n, o) {

        e.removeChild(n, t)
    }))
}
