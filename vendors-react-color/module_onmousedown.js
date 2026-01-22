/**
 * Module: module_onMouseDown
 * Original ID: onMouseDown
 */

function(e) {

    e.preventDefault(),
    e.stopPropagation(),
    Y.current.deltaX = e.pageX - B.x,
    Y.current.deltaY = e.pageY - B.y,
    Y.current.originX = B.x,
    Y.current.originY = B.y,
    q(!0)
}
