/**
 * Module: module_onClick
 * Original ID: onClick
 */

function(t) {

    return function(e, t) {

        t.callback  &&  t.callback(),
        e.stopPropagation()
    }(t, e)
}
