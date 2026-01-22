/**
 * Module: module_index
 * Original ID: index
 */

function(t) {

    return t ? "string"  ==  typeof t ? d.call(b(t), this[0]) : d.call(this, t.jquery ? t[0] : t) : this[0]  &&  this[0].parentNode ? this.first().prevAll().length : -1
}
