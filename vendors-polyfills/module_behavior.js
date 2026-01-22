/**
 * Module: module_behavior
 * Original ID: behavior
 */

function(e) {

    if (e) {

        var n = "object"  ==  typeof e  &&  e.behavior ? e : {

            behavior: e
        };
    return this.beforeSend  &&  this.beforeSend("behavior", n),
    this._lg("behavior", n, 1)
}
}
