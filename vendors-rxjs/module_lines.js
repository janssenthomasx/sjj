/**
 * Module: module_lines
 * Original ID: lines
 */

function() {

    var e = (this.textPath  &&  this.textPath()  ||  this).node,
    t = n.utils.map(n.utils.filterSVGElements(e.childNodes), (function(e) {

        return n.adopt(e)
    }));
return new n.Set(t)
}
