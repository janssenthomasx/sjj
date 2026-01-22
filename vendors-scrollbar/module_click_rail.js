/**
 * Module: module_click_rail
 * Original ID: click-rail
 */

function(e) {

    e.event.bind(e.scrollbarY, "mousedown", (function(e) {

        return e.stopPropagation()
    })),
e.event.bind(e.scrollbarYRail, "mousedown", (function(t) {

    var n = t.pageY - window.pageYOffset - e.scrollbarYRail.getBoundingClientRect().top > e.scrollbarYTop ? 1 : -1;
    e.element.scrollTop  +=  n * e.containerHeight, g(e), t.stopPropagation()
})),
e.event.bind(e.scrollbarX, "mousedown", (function(e) {

    return e.stopPropagation()
})),
e.event.bind(e.scrollbarXRail, "mousedown", (function(t) {

    var n = t.pageX - window.pageXOffset - e.scrollbarXRail.getBoundingClientRect().left > e.scrollbarXLeft ? 1 : -1;
    e.element.scrollLeft  +=  n * e.containerWidth, g(e), t.stopPropagation()
}))
}
