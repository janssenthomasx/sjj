/**
 * Module: module_addBack
 * Original ID: addBack
 */

function(t) {

    return this.add(null  ==  t ? this.prevObject : this.prevObject.filter(t))
}
