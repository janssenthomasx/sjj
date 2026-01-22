/**
 * Module: module_queryChildren
 * Original ID: queryChildren
 */

function(t, r) {

    return Array.prototype.filter.call(t.childNodes, (function(t) {

        return i.matches(t, r)
    }))
}
