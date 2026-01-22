/**
 * Module: module_children
 * Original ID: children
 */

function() {

    return n.utils.map(n.utils.filterSVGElements(this.node.childNodes), (function(e) {

        return n.adopt(e)
    }))
}
