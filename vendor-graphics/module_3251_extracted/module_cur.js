/**
 * Module: module_cur
 * Original ID: cur
 */

function() {

    var t = rr.propHooks[this.prop];
    return t  &&  t.get ? t.get(this) : rr.propHooks._default.get(this)
}
