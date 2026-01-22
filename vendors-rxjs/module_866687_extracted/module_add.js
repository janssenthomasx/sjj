/**
 * Module: module_add
 * Original ID: add
 */

function(e, t) {

    return null  ==  t ? this.node.appendChild(e.node) : e.node  !=  this.node.childNodes[t]  &&  this.node.insertBefore(e.node, this.node.childNodes[t]),
    this
}
