/**
 * Module: module_onKeyDown
 * Original ID: onKeyDown
 */

function(e) {

    [u.default.SPACE,
        u.default.ENTER].includes(e.which)  &&  (e.preventDefault(), M(e))
}
