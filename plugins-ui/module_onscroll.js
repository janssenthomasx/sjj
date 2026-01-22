/**
 * Module: module_onScroll
 * Original ID: onScroll
 */

function() {

    var e = We.current;
    e.scrollWidth  <=  e.clientWidth ? te(L.None) : 0  ==  e.scrollLeft ? te(L.Right) : e.scrollLeft + e.clientWidth  ==  e.scrollWidth ? te(L.Left) : te(L.Both)
}
