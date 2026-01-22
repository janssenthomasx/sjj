/**
 * Module: module_fire
 * Original ID: fire
 */

function(t, r) {

    return t instanceof e.Event ? this.node.dispatchEvent(t) : this.node.dispatchEvent(t = new n.CustomEvent(t, {

        detail: r,
        cancelable: !0
    })),
this._event = t,
this
}
