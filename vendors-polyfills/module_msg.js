/**
 * Module: module_msg
 * Original ID: msg
 */

function(e, n) {

    if (e  &&  !(e.length > 180)) return this.custom({

        msg: e
    }, n)
}
